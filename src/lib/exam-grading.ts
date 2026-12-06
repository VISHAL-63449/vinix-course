import { prisma } from "./prisma";
import crypto from "crypto";

export async function issueCertificateForCourse(params: {
  userId: string;
  courseId: string;
  studentName: string;
  courseName: string;
  score: number;
  total: number;
}) {
  const existingCert = await prisma.certificate.findUnique({
    where: {
      userId_courseId: { userId: params.userId, courseId: params.courseId },
    },
  });
  if (existingCert) return existingCert;

  const code = `VNX-CRS-${new Date().getFullYear()}-${crypto
    .randomBytes(3)
    .toString("hex")
    .toUpperCase()}`;

  return prisma.certificate.create({
    data: {
      certificateCode: code,
      userId: params.userId,
      courseId: params.courseId,
      studentName: params.studentName,
      courseName: params.courseName,
      score: params.score,
      total: params.total,
    },
  });
}

export async function gradeAndFinalizeExamAttempt(
  attemptId: string,
  overrideAnswers?: Record<string, number>
) {
  const attempt = await prisma.examAttempt.findUnique({
    where: { id: attemptId },
    include: {
      moduleExam: true,
      finalExam: true,
      course: true,
      user: { select: { id: true, name: true } },
    },
  });

  if (!attempt) {
    throw new Error("Exam attempt not found");
  }
  if (attempt.status === "SUBMITTED") {
    return attempt;
  }

  const questionIds: string[] = JSON.parse(attempt.questionIdsJson);
  const optionOrder: Record<string, number[]> = JSON.parse(attempt.optionOrderJson);
  const answers: Record<string, number> =
    overrideAnswers ?? JSON.parse(attempt.answersJson || "{}");

  const questions = await prisma.question.findMany({
    where: { id: { in: questionIds } },
    include: { topic: { select: { id: true, title: true } } },
  });
  const qMap = new Map(questions.map((q) => [q.id, q]));

  let score = 0;
  const topicStats: Record<
    string,
    { topicId: string; topicTitle: string; correct: number; total: number }
  > = {};

  for (const qId of questionIds) {
    const q = qMap.get(qId);
    if (!q) continue;
    const perm = optionOrder[qId] || [0, 1, 2, 3];
    const selectedDisplayed = answers[qId] ?? -1;
    const selectedOrig =
      selectedDisplayed >= 0 && selectedDisplayed < 4 ? perm[selectedDisplayed] : -1;
    const isCorrect = selectedOrig === q.correctIndex;
    if (isCorrect) score += 1;

    const tKey = q.topicId || "general";
    if (!topicStats[tKey]) {
      topicStats[tKey] = {
        topicId: tKey,
        topicTitle: q.topic?.title || "General Course Concepts",
        correct: 0,
        total: 0,
      };
    }
    topicStats[tKey].total += 1;
    if (isCorrect) topicStats[tKey].correct += 1;
  }

  const passingScore =
    attempt.examType === "FINAL"
      ? attempt.finalExam?.passingScore ?? 80
      : attempt.moduleExam?.passingScore ?? 40;
  const passed = score >= passingScore;

  const updated = await prisma.examAttempt.update({
    where: { id: attempt.id },
    data: {
      answersJson: JSON.stringify(answers),
      score,
      passed,
      topicBreakdownJson: JSON.stringify(Object.values(topicStats)),
      status: "SUBMITTED",
      submittedAt: new Date(),
    },
  });

  // If Final Exam passed -> mark enrollment COMPLETED.
  // Certificate is issued ONLY after student completes UPI payment & Admin verifies it
  // (or immediately if payment is already APPROVED).
  if (attempt.examType === "FINAL" && passed) {
    await prisma.enrollment.updateMany({
      where: { userId: attempt.userId, courseId: attempt.courseId },
      data: { status: "COMPLETED", completedAt: new Date() },
    });

    const approvedPayment = await prisma.certificatePayment.findUnique({
      where: {
        userId_courseId: { userId: attempt.userId, courseId: attempt.courseId },
      },
      select: { status: true },
    });

    if (approvedPayment?.status === "APPROVED") {
      await issueCertificateForCourse({
        userId: attempt.userId,
        courseId: attempt.courseId,
        studentName: attempt.user.name,
        courseName: attempt.course.title,
        score,
        total: attempt.total,
      });
    }
  }

  return updated;
}
