import { Router } from "express";
import { z } from "zod";
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { prisma } from "../../src/lib/prisma";
import { getAllCourseStructures, validateModuleExamPublishable } from "../../src/lib/progression";
import { issueCertificateForCourse } from "../../src/lib/exam-grading";
import { generateAICourseContent, type GeneratedTopicPackage } from "../../src/lib/ai-generator";
import { requireAdmin, sendApiError } from "../auth";
import {
  invalidateCoursesCache,
  invalidateUserCaches,
  registerAdminCacheInvalidator,
  withDbRetry,
} from "./public-student";

export const adminRouter = Router();

let adminOverviewCache: { at: number; payload: any } | null = null;
let adminOverviewInflight: Promise<any> | null = null;
let adminQuestionsCache: { at: number; questions: any[] } | null = null;

export function invalidateAdminCaches() {
  adminOverviewCache = null;
  adminQuestionsCache = null;
}

registerAdminCacheInvalidator(invalidateAdminCaches);

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const uploadDir = process.env.VERCEL
  ? "/tmp/vinix-uploads"
  : path.join(process.cwd(), "public", "uploads");
try {
  fs.mkdirSync(uploadDir, { recursive: true });
} catch {
  // Ignore on read-only serverless filesystems
}

const ALLOWED_TYPES = new Set([
  "application/pdf",
  "video/mp4",
  "video/webm",
  "image/png",
  "image/jpeg",
  "image/webp",
]);

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname) || ".bin";
      cb(null, `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`);
    },
  }),
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_TYPES.has(file.mimetype)) {
      cb(new Error(`Unsupported file type: ${file.mimetype}`));
    } else {
      cb(null, true);
    }
  },
});

export async function refreshAdminOverviewCache(): Promise<any> {
  if (adminOverviewInflight) return adminOverviewInflight;
  adminOverviewInflight = (async () => {
    try {
      const [
        structuresMap,
        approvedQGroups,
        enrollGroups,
        students,
        enrollments,
        certificates,
        pendingQuestionsCount,
        aiContents,
        recentExamAttempts,
        recentQuizAttempts,
        certificatePayments,
        settings,
      ] = await withDbRetry(() =>
        Promise.all([
          getAllCourseStructures(),
          prisma.question.groupBy({
            by: ["courseId", "moduleId", "scope"],
            where: { status: "APPROVED" },
            _count: true,
          }),
          prisma.enrollment.groupBy({
            by: ["courseId"],
            where: { user: { role: "STUDENT" } },
            _count: true,
          }),
          prisma.user.findMany({
            where: { role: "STUDENT" },
            orderBy: { createdAt: "desc" },
            select: {
              id: true,
              name: true,
              email: true,
              mobileNumber: true,
              role: true,
              createdAt: true,
              enrollments: {
                orderBy: { enrolledAt: "desc" },
                select: {
                  id: true,
                  courseId: true,
                  status: true,
                  enrolledAt: true,
                  completedAt: true,
                  course: { select: { id: true, slug: true, title: true, category: true } },
                },
              },
              certificates: {
                orderBy: { issuedAt: "desc" },
                select: {
                  id: true,
                  certificateCode: true,
                  courseId: true,
                  courseName: true,
                  score: true,
                  total: true,
                  issuedAt: true,
                },
              },
              _count: {
                select: {
                  progress: { where: { topicCompleted: true } },
                  quizAttempts: true,
                  examAttempts: true,
                },
              },
            },
          }),
          prisma.enrollment.findMany({
            where: { user: { role: "STUDENT" } },
            orderBy: { enrolledAt: "desc" },
            take: 250,
            include: {
              user: { select: { id: true, name: true, email: true, mobileNumber: true } },
              course: { select: { id: true, slug: true, title: true, category: true } },
            },
          }),
          prisma.certificate.findMany({
            orderBy: { issuedAt: "desc" },
            take: 250,
            include: {
              user: { select: { id: true, name: true, email: true, mobileNumber: true } },
              course: { select: { id: true, slug: true, title: true } },
            },
          }),
          prisma.question.count({ where: { status: "PENDING" } }),
          prisma.aIContent.findMany({
            orderBy: { createdAt: "desc" },
            take: 30,
            include: {
              course: { select: { title: true } },
              module: { select: { title: true } },
              topic: { select: { title: true } },
            },
          }),
          prisma.examAttempt.findMany({
            where: { status: "SUBMITTED", user: { role: "STUDENT" } },
            orderBy: { submittedAt: "desc" },
            take: 30,
            include: {
              user: { select: { id: true, name: true, email: true, mobileNumber: true } },
              course: { select: { id: true, title: true } },
              moduleExam: { select: { title: true } },
              finalExam: { select: { title: true } },
            },
          }),
          prisma.quizAttempt.findMany({
            where: { submittedAt: { not: null }, user: { role: "STUDENT" } },
            orderBy: { submittedAt: "desc" },
            take: 30,
            include: {
              user: { select: { id: true, name: true, email: true, mobileNumber: true } },
              topic: {
                select: {
                  title: true,
                  module: { select: { course: { select: { id: true, title: true } } } },
                },
              },
            },
          }),
          prisma.certificatePayment.findMany({
            orderBy: { submittedAt: "desc" },
            take: 250,
            include: {
              user: { select: { id: true, name: true, email: true, mobileNumber: true } },
              course: { select: { id: true, slug: true, title: true } },
            },
          }),
          prisma.adminSettings.findMany(),
        ])
      );

      const settingsMap = new Map(settings.map((s) => [s.key, s.valueJson]));
      let upiId = "vr271028-1@okhdfcbank";
      const rawUpi = settingsMap.get("certificate_upi_id");
      if (rawUpi) {
        try {
          const parsed = JSON.parse(rawUpi);
          if (typeof parsed === "string" && parsed.trim()) upiId = parsed.trim();
        } catch {
          if (rawUpi.trim()) upiId = rawUpi.trim();
        }
      }
      let amountInr = 0;
      const rawFee = settingsMap.get("certificate_fee_inr");
      if (rawFee) {
        try {
          const n = Number(JSON.parse(rawFee));
          if (Number.isFinite(n) && n >= 0) amountInr = Math.round(n);
        } catch {
          // Keep 0 default
        }
      }
      const upiConfig = { upiId, amountInr };

      const pendingPaymentsCount = certificatePayments.filter((p) => p.status === "PENDING").length;

      const modQMap = new Map<string, number>();
      const courseQMap = new Map<string, number>();
      for (const g of approvedQGroups) {
        courseQMap.set(g.courseId, (courseQMap.get(g.courseId) || 0) + g._count);
        if (g.scope === "MODULE_EXAM" && g.moduleId) {
          modQMap.set(g.moduleId, (modQMap.get(g.moduleId) || 0) + g._count);
        }
      }
      const enrollMap = new Map(enrollGroups.map((g) => [g.courseId, g._count]));

      const courses = Array.from(structuresMap.values())
        .sort((a, b) => a.orderIndex - b.orderIndex)
        .map((c) => ({
          id: c.id,
          slug: c.slug,
          title: c.title,
          category: c.category,
          level: c.level,
          isPublished: c.isPublished,
          finalExam: c.finalExam,
          modules: (c.modules || []).map((m: any) => ({
            id: m.id,
            title: m.title,
            orderIndex: m.orderIndex,
            moduleExam: m.moduleExam,
            topics: (m.topics || []).map((t: any) => ({
              id: t.id,
              title: t.title,
              orderIndex: t.orderIndex,
            })),
            _count: { questions: modQMap.get(m.id) || 0 },
          })),
          _count: {
            enrollments: enrollMap.get(c.id) || 0,
            questions: courseQMap.get(c.id) || 0,
          },
        }));

      const payload = {
        stats: {
          totalCourses: courses.length,
          studentCount: students.length,
          enrollmentCount: enrollments.length,
          certificateCount: certificates.length,
          pendingQuestionsCount,
          pendingPaymentsCount,
        },
        courses,
        students,
        enrollments,
        certificates,
        certificatePayments,
        upiConfig,
        aiContents,
        recentExamAttempts,
        recentQuizAttempts,
        settings,
      };
      adminOverviewCache = { at: Date.now(), payload };
      return payload;
    } finally {
      adminOverviewInflight = null;
    }
  })();
  return adminOverviewInflight;
}

adminRouter.get("/overview", async (req, res) => {
  try {
    const adminUser = await requireAdmin(req);
    const now = Date.now();
    if (adminOverviewCache) {
      if (now - adminOverviewCache.at > 60_000) {
        void refreshAdminOverviewCache().catch(() => {});
      }
      return res.json({ ...adminOverviewCache.payload, adminUser });
    }
    const payload = await refreshAdminOverviewCache();
    return res.json({ ...payload, adminUser });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.post("/courses", async (req, res) => {
  try {
    await requireAdmin(req);
    const data = z
      .object({
        title: z.string().trim().min(2).max(120),
        description: z.string().trim().min(10),
        category: z.string().trim().min(2).default("Programming"),
        level: z.string().trim().default("Beginner to Advanced"),
        thumbnail: z.string().optional(),
        isPublished: z.boolean().default(true),
      })
      .parse(req.body);

    const baseSlug = slugify(data.title);
    const existingSlug = await prisma.course.findUnique({ where: { slug: baseSlug } });
    const slug = existingSlug ? `${baseSlug}-${Date.now()}` : baseSlug;
    const maxOrder = await prisma.course.aggregate({ _max: { orderIndex: true } });

    const course = await prisma.course.create({
      data: {
        title: data.title,
        slug,
        description: data.description,
        category: data.category,
        level: data.level,
        thumbnail: data.thumbnail || null,
        isPublished: data.isPublished,
        orderIndex: (maxOrder._max.orderIndex ?? 0) + 1,
        finalExam: {
          create: {
            title: `${data.title} Final Course Examination`,
            totalQuestions: 100,
            passingScore: 80,
            durationMinutes: 120,
            maxRetakes: 3,
            isPublished: false,
          },
        },
      },
      include: { finalExam: true },
    });
    invalidateCoursesCache();
    res.status(201).json({ course });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.patch("/courses/:courseId", async (req, res) => {
  try {
    await requireAdmin(req);
    const { courseId } = req.params;
    const data = z
      .object({
        title: z.string().trim().min(2).max(120).optional(),
        description: z.string().trim().min(10).optional(),
        category: z.string().trim().optional(),
        level: z.string().trim().optional(),
        thumbnail: z.string().nullable().optional(),
        isPublished: z.boolean().optional(),
        finalExam: z
          .object({
            passingScore: z.number().int().min(1).max(100).optional(),
            durationMinutes: z.number().int().min(10).max(300).optional(),
            maxRetakes: z.number().int().min(1).max(50).optional(),
            isPublished: z.boolean().optional(),
          })
          .optional(),
      })
      .parse(req.body);

    if (data.finalExam?.isPublished) {
      const approvedCount = await prisma.question.count({
        where: { courseId, status: "APPROVED", scope: { in: ["FINAL_EXAM", "MODULE_EXAM"] } },
      });
      if (approvedCount < 100) {
        return res
          .status(400)
          .json({ error: `Cannot publish Final Exam: requires >=100 approved questions (${approvedCount}).` });
      }
    }

    const { finalExam, ...courseFields } = data;
    const course = await prisma.course.update({
      where: { id: courseId },
      data: {
        ...courseFields,
        ...(finalExam ? { finalExam: { update: finalExam } } : {}),
      },
      include: { finalExam: true },
    });
    invalidateCoursesCache();
    res.json({ course });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.delete("/courses/:courseId", async (req, res) => {
  try {
    await requireAdmin(req);
    await prisma.course.delete({ where: { id: req.params.courseId } });
    invalidateCoursesCache();
    res.json({ ok: true });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.post("/modules", async (req, res) => {
  try {
    await requireAdmin(req);
    const data = z
      .object({
        courseId: z.string().min(1),
        title: z.string().trim().min(2).max(150),
        description: z.string().trim().min(5),
        isPublished: z.boolean().default(true),
      })
      .parse(req.body);

    const maxOrder = await prisma.module.aggregate({
      where: { courseId: data.courseId },
      _max: { orderIndex: true },
    });

    const mod = await prisma.module.create({
      data: {
        courseId: data.courseId,
        title: data.title,
        description: data.description,
        orderIndex: (maxOrder._max.orderIndex ?? 0) + 1,
        isPublished: data.isPublished,
        moduleExam: {
          create: {
            title: `${data.title} Examination`,
            totalQuestions: 50,
            passingScore: 40,
            durationMinutes: 60,
            maxRetakes: 5,
            isPublished: false,
          },
        },
      },
      include: { moduleExam: true },
    });
    invalidateCoursesCache();
    res.status(201).json({ module: mod });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.patch("/modules/:moduleId", async (req, res) => {
  try {
    await requireAdmin(req);
    const { moduleId } = req.params;
    const data = z
      .object({
        title: z.string().trim().min(2).optional(),
        description: z.string().trim().min(5).optional(),
        isPublished: z.boolean().optional(),
        moduleExam: z
          .object({
            passingScore: z.number().int().min(1).max(50).optional(),
            durationMinutes: z.number().int().min(10).max(240).optional(),
            maxRetakes: z.number().int().min(1).max(50).optional(),
            isPublished: z.boolean().optional(),
          })
          .optional(),
      })
      .parse(req.body);

    if (data.moduleExam?.isPublished) {
      const check = await validateModuleExamPublishable(moduleId);
      if (!check.ok) {
        return res.status(400).json({ error: check.reason, validation: check });
      }
    }

    const { moduleExam, ...moduleFields } = data;
    const mod = await prisma.module.update({
      where: { id: moduleId },
      data: { ...moduleFields, ...(moduleExam ? { moduleExam: { update: moduleExam } } : {}) },
      include: { moduleExam: true },
    });
    invalidateCoursesCache();
    res.json({ module: mod });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.delete("/modules/:moduleId", async (req, res) => {
  try {
    await requireAdmin(req);
    await prisma.module.delete({ where: { id: req.params.moduleId } });
    invalidateCoursesCache();
    res.json({ ok: true });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.post("/topics", async (req, res) => {
  try {
    await requireAdmin(req);
    const data = z
      .object({
        moduleId: z.string().min(1),
        title: z.string().trim().min(2).max(160),
        introduction: z.string().default("Introduction to this topic."),
        objectives: z.array(z.string()).default(["Understand core concepts", "Apply in practical lab"]),
        explanation: z.string().default("Detailed explanation of the topic."),
        importantConcepts: z.array(z.string()).default(["Key Concept 1", "Key Concept 2"]),
        examples: z.string().default("Step-by-step example."),
        practicalDemo: z.string().default("Practical demonstration."),
        codeExamples: z.string().default(""),
        realWorldUseCases: z.string().default("Used in modern production systems."),
        summary: z.string().default("Topic summary."),
        practicalExercise: z.string().default("Complete the hands-on exercise."),
        videoTitle: z.string().optional(),
        videoDescription: z.string().optional(),
        videoUrl: z.string().optional(),
        videoDurationSec: z.number().int().min(1).default(600),
      })
      .parse(req.body);

    const maxOrder = await prisma.topic.aggregate({
      where: { moduleId: data.moduleId },
      _max: { orderIndex: true },
    });
    const orderIndex = (maxOrder._max.orderIndex ?? 0) + 1;
    const topic = await prisma.topic.create({
      data: {
        moduleId: data.moduleId,
        title: data.title,
        slug: `${slugify(data.title)}-${orderIndex}`,
        orderIndex,
        isPublished: true,
        lesson: {
          create: {
            introduction: data.introduction,
            objectives: JSON.stringify(data.objectives),
            explanation: data.explanation,
            importantConcepts: JSON.stringify(data.importantConcepts),
            examples: data.examples,
            practicalDemo: data.practicalDemo,
            codeExamples: data.codeExamples,
            realWorldUseCases: data.realWorldUseCases,
            summary: data.summary,
            practicalExercise: data.practicalExercise,
          },
        },
        topicQuiz: {
          create: {
            title: `${data.title} — 5-Question Quiz`,
            totalQuestions: 5,
            passingScore: 4,
            isPublished: true,
          },
        },
        assignments: {
          create: {
            title: `${data.title} Practical Exercise`,
            instructions: data.practicalExercise,
            starterCode: data.codeExamples || null,
          },
        },
        ...(data.videoUrl
          ? {
              videos: {
                create: {
                  title: data.videoTitle || `${data.title} Video Lesson`,
                  description: data.videoDescription || `Video lesson covering ${data.title}.`,
                  url: data.videoUrl,
                  durationSec: data.videoDurationSec,
                  isUploaded: data.videoUrl.startsWith("/uploads/"),
                },
              },
            }
          : {}),
      },
      include: { lesson: true, topicQuiz: true, videos: true, assignments: true },
    });
    invalidateCoursesCache();
    res.status(201).json({ topic });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.patch("/topics/:topicId", async (req, res) => {
  try {
    await requireAdmin(req);
    const data = z
      .object({
        title: z.string().trim().min(2).optional(),
        isPublished: z.boolean().optional(),
        video: z
          .object({
            title: z.string().min(2),
            description: z.string().default(""),
            url: z.string().min(1),
            durationSec: z.number().int().min(1).default(600),
            isUploaded: z.boolean().default(false),
          })
          .optional(),
        material: z
          .object({
            title: z.string().min(2),
            type: z.enum(["PDF", "SLIDES", "RESOURCE"]).default("PDF"),
            fileUrl: z.string().optional(),
            contentMarkdown: z.string().optional(),
          })
          .optional(),
      })
      .parse(req.body);

    const topic = await prisma.topic.update({
      where: { id: req.params.topicId },
      data: {
        ...(data.title ? { title: data.title } : {}),
        ...(data.isPublished !== undefined ? { isPublished: data.isPublished } : {}),
        ...(data.video ? { videos: { create: data.video } } : {}),
        ...(data.material ? { learningMaterials: { create: data.material } } : {}),
      },
      include: { videos: true, learningMaterials: true },
    });
    invalidateCoursesCache();
    res.json({ topic });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.delete("/topics/:topicId", async (req, res) => {
  try {
    await requireAdmin(req);
    await prisma.topic.delete({ where: { id: req.params.topicId } });
    invalidateCoursesCache();
    res.json({ ok: true });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.get("/questions", async (req, res) => {
  try {
    await requireAdmin(req);
    const courseId = req.query.courseId ? String(req.query.courseId) : undefined;
    const status = req.query.status ? String(req.query.status) : undefined;
    const scope = req.query.scope ? String(req.query.scope) : undefined;
    const hasFilter = Boolean(courseId || status || scope);
    if (!hasFilter && adminQuestionsCache && Date.now() - adminQuestionsCache.at < 120_000) {
      return res.json({ questions: adminQuestionsCache.questions });
    }
    const questions = await prisma.question.findMany({
      where: { ...(courseId ? { courseId } : {}), ...(status ? { status } : {}), ...(scope ? { scope } : {}) },
      orderBy: { createdAt: "desc" },
      take: 100,
      include: {
        course: { select: { title: true } },
        module: { select: { title: true } },
        topic: { select: { title: true } },
      },
    });
    if (!hasFilter) {
      adminQuestionsCache = { at: Date.now(), questions };
    }
    res.json({ questions });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.post("/questions", async (req, res) => {
  try {
    await requireAdmin(req);
    const data = z
      .object({
        courseId: z.string().min(1),
        moduleId: z.string().optional().nullable(),
        topicId: z.string().optional().nullable(),
        scope: z.enum(["TOPIC_QUIZ", "MODULE_EXAM", "FINAL_EXAM"]),
        difficulty: z.enum(["BASIC", "CONCEPTUAL", "PRACTICAL", "SCENARIO"]),
        prompt: z.string().trim().min(5),
        options: z.tuple([z.string(), z.string(), z.string(), z.string()]),
        correctIndex: z.number().int().min(0).max(3),
        explanation: z.string().trim().min(3),
        status: z.enum(["APPROVED", "PENDING"]).default("APPROVED"),
      })
      .parse(req.body);

    const question = await prisma.question.create({
      data: {
        courseId: data.courseId,
        moduleId: data.moduleId || null,
        topicId: data.topicId || null,
        scope: data.scope,
        difficulty: data.difficulty,
        prompt: data.prompt,
        optionsJson: JSON.stringify(data.options),
        correctIndex: data.correctIndex,
        explanation: data.explanation,
        status: data.status,
        source: "MANUAL",
      },
    });
    invalidateAdminCaches();
    res.status(201).json({ question });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.patch("/questions/:questionId", async (req, res) => {
  try {
    await requireAdmin(req);
    const data = z
      .object({
        prompt: z.string().trim().min(5).optional(),
        options: z.tuple([z.string(), z.string(), z.string(), z.string()]).optional(),
        correctIndex: z.number().int().min(0).max(3).optional(),
        explanation: z.string().trim().min(3).optional(),
        difficulty: z.enum(["BASIC", "CONCEPTUAL", "PRACTICAL", "SCENARIO"]).optional(),
        status: z.enum(["APPROVED", "PENDING", "REJECTED"]).optional(),
      })
      .parse(req.body);

    const question = await prisma.question.update({
      where: { id: req.params.questionId },
      data: {
        ...(data.prompt ? { prompt: data.prompt } : {}),
        ...(data.options ? { optionsJson: JSON.stringify(data.options) } : {}),
        ...(data.correctIndex !== undefined ? { correctIndex: data.correctIndex } : {}),
        ...(data.explanation ? { explanation: data.explanation } : {}),
        ...(data.difficulty ? { difficulty: data.difficulty } : {}),
        ...(data.status ? { status: data.status } : {}),
      },
    });
    invalidateAdminCaches();
    res.json({ question });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.delete("/questions/:questionId", async (req, res) => {
  try {
    await requireAdmin(req);
    await prisma.question.delete({ where: { id: req.params.questionId } });
    invalidateAdminCaches();
    res.json({ ok: true });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.post("/ai/generate", async (req, res) => {
  try {
    const admin = await requireAdmin(req);
    const data = z
      .object({
        courseId: z.string().min(1),
        moduleId: z.string().min(1),
        topicId: z.string().optional(),
        topicTitle: z.string().optional(),
        difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]).default("Beginner"),
        bankQuestionCount: z.number().int().min(4).max(50).default(12),
      })
      .parse(req.body);

    const course = await prisma.course.findUnique({ where: { id: data.courseId } });
    const mod = await prisma.module.findUnique({ where: { id: data.moduleId } });
    const topic = data.topicId
      ? await prisma.topic.findUnique({ where: { id: data.topicId } })
      : null;
    if (!course || !mod) return res.status(404).json({ error: "Course or module not found" });

    const topicTitle = topic?.title || data.topicTitle || "New AI Topic";
    const pkg = await generateAICourseContent({
      courseTitle: course.title,
      moduleTitle: mod.title,
      topicTitle,
      difficulty: data.difficulty,
      bankQuestionCount: data.bankQuestionCount,
    });

    const aiContent = await prisma.aIContent.create({
      data: {
        courseId: course.id,
        moduleId: mod.id,
        topicId: topic?.id || null,
        difficulty: data.difficulty,
        contentType: "FULL_TOPIC_PACKAGE",
        payloadJson: JSON.stringify(pkg),
        status: "PENDING",
        createdById: admin.id,
      },
    });
    invalidateAdminCaches();
    res.status(201).json({ aiContent, package: pkg });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.post("/ai/:aiContentId/review", async (req, res) => {
  try {
    await requireAdmin(req);
    const { aiContentId } = req.params;
    const { action } = z.object({ action: z.enum(["APPROVE", "REJECT"]) }).parse(req.body);

    const aiRecord = await prisma.aIContent.findUnique({ where: { id: aiContentId } });
    if (!aiRecord) return res.status(404).json({ error: "AI content record not found" });
    if (aiRecord.status !== "PENDING") return res.status(400).json({ error: "Already reviewed" });

    if (action === "REJECT") {
      const updated = await prisma.aIContent.update({
        where: { id: aiContentId },
        data: { status: "REJECTED", reviewedAt: new Date() },
      });
      return res.json({ aiContent: updated });
    }

    const pkg: GeneratedTopicPackage = JSON.parse(aiRecord.payloadJson);
    let targetTopicId = aiRecord.topicId;

    if (!targetTopicId && aiRecord.moduleId) {
      const maxOrder = await prisma.topic.aggregate({
        where: { moduleId: aiRecord.moduleId },
        _max: { orderIndex: true },
      });
      const orderIndex = (maxOrder._max.orderIndex ?? 0) + 1;
      const newTopic = await prisma.topic.create({
        data: {
          moduleId: aiRecord.moduleId,
          title: pkg.topicTitle,
          slug: `${slugify(pkg.topicTitle)}-${orderIndex}`,
          orderIndex,
          isPublished: true,
          topicQuiz: {
            create: {
              title: `${pkg.topicTitle} — 5-Question Quiz`,
              totalQuestions: 5,
              passingScore: 4,
              isPublished: true,
            },
          },
        },
      });
      targetTopicId = newTopic.id;
    }

    if (targetTopicId) {
      await prisma.lesson.upsert({
        where: { topicId: targetTopicId },
        update: {
          introduction: pkg.introduction,
          objectives: JSON.stringify(pkg.objectives),
          explanation: pkg.explanation,
          importantConcepts: JSON.stringify(pkg.importantConcepts),
          examples: pkg.examples,
          practicalDemo: pkg.practicalDemo,
          codeExamples: pkg.codeExamples,
          realWorldUseCases: pkg.realWorldUseCases,
          summary: pkg.summary,
          practicalExercise: pkg.assignment.instructions,
        },
        create: {
          topicId: targetTopicId,
          introduction: pkg.introduction,
          objectives: JSON.stringify(pkg.objectives),
          explanation: pkg.explanation,
          importantConcepts: JSON.stringify(pkg.importantConcepts),
          examples: pkg.examples,
          practicalDemo: pkg.practicalDemo,
          codeExamples: pkg.codeExamples,
          realWorldUseCases: pkg.realWorldUseCases,
          summary: pkg.summary,
          practicalExercise: pkg.assignment.instructions,
        },
      });
      await prisma.assignment.create({
        data: {
          topicId: targetTopicId,
          title: pkg.assignment.title,
          instructions: pkg.assignment.instructions,
          starterCode: pkg.assignment.starterCode,
        },
      });
      await prisma.learningMaterial.create({
        data: {
          topicId: targetTopicId,
          title: `${pkg.topicTitle} — Slides & Study Notes`,
          type: "SLIDES",
          contentMarkdown: JSON.stringify(pkg.slides),
        },
      });
      await prisma.question.createMany({
        data: pkg.topicQuizQuestions.slice(0, 5).map((q) => ({
          courseId: aiRecord.courseId,
          moduleId: aiRecord.moduleId,
          topicId: targetTopicId,
          scope: "TOPIC_QUIZ",
          difficulty: q.difficulty,
          prompt: q.prompt,
          optionsJson: JSON.stringify(q.options),
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          status: "APPROVED",
          source: "AI",
        })),
      });
    }

    await prisma.question.createMany({
      data: pkg.moduleBankQuestions.map((q) => ({
        courseId: aiRecord.courseId,
        moduleId: aiRecord.moduleId,
        topicId: targetTopicId,
        scope: "MODULE_EXAM",
        difficulty: q.difficulty,
        prompt: q.prompt,
        optionsJson: JSON.stringify(q.options),
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        status: "APPROVED",
        source: "AI",
      })),
    });

    const updated = await prisma.aIContent.update({
      where: { id: aiContentId },
      data: { status: "APPROVED", topicId: targetTopicId, reviewedAt: new Date() },
    });
    invalidateCoursesCache();
    res.json({ aiContent: updated, targetTopicId });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.post("/upload", async (req, res, next) => {
  try {
    await requireAdmin(req);
    next();
  } catch (err) {
    sendApiError(res, err);
  }
}, upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  res.json({
    url: `/uploads/${req.file.filename}`,
    fileName: req.file.originalname,
    size: req.file.size,
    mimeType: req.file.mimetype,
  });
});

adminRouter.get("/settings", async (req, res) => {
  try {
    await requireAdmin(req);
    const settings = await prisma.adminSettings.findMany();
    res.json({ settings });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.put("/settings", async (req, res) => {
  try {
    await requireAdmin(req);
    const { key, value } = z.object({ key: z.string().min(1), value: z.unknown() }).parse(req.body);
    const setting = await prisma.adminSettings.upsert({
      where: { key },
      update: { valueJson: JSON.stringify(value) },
      create: { key, valueJson: JSON.stringify(value) },
    });
    invalidateAdminCaches();
    res.json({ setting });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.post("/settings/certificate-payment", async (req, res) => {
  try {
    await requireAdmin(req);
    const { upiId, amountInr } = z
      .object({
        upiId: z.string().trim().min(3).max(120),
        amountInr: z.number().int().min(0).max(50000),
      })
      .parse(req.body);

    await Promise.all([
      prisma.adminSettings.upsert({
        where: { key: "certificate_upi_id" },
        update: { valueJson: JSON.stringify(upiId) },
        create: { key: "certificate_upi_id", valueJson: JSON.stringify(upiId) },
      }),
      prisma.adminSettings.upsert({
        where: { key: "certificate_fee_inr" },
        update: { valueJson: JSON.stringify(amountInr) },
        create: { key: "certificate_fee_inr", valueJson: JSON.stringify(amountInr) },
      }),
    ]);

    invalidateCoursesCache();
    res.json({ ok: true, upiId, amountInr });
  } catch (err) {
    sendApiError(res, err);
  }
});

adminRouter.post("/payments/:paymentId/review", async (req, res) => {
  try {
    const admin = await requireAdmin(req);
    const { paymentId } = req.params;
    const { action, adminNote } = z
      .object({
        action: z.enum(["APPROVE", "REJECT"]),
        adminNote: z.string().trim().max(300).optional(),
      })
      .parse(req.body);

    const payment = await prisma.certificatePayment.findUnique({
      where: { id: paymentId },
      include: {
        user: { select: { id: true, name: true, email: true } },
        course: { select: { id: true, title: true } },
      },
    });
    if (!payment) {
      return res.status(404).json({ error: "Payment record not found" });
    }

    if (action === "REJECT") {
      const updated = await prisma.certificatePayment.update({
        where: { id: paymentId },
        data: {
          status: "REJECTED",
          adminNote:
            adminNote ||
            "UPI Transaction / UTR number could not be verified. Please double-check and re-submit.",
          verifiedAt: new Date(),
          verifiedById: admin.id,
        },
      });
      invalidateUserCaches(payment.userId);
      invalidateAdminCaches();
      return res.json({ ok: true, payment: updated });
    }

    const bestFinal = await prisma.examAttempt.findFirst({
      where: {
        userId: payment.userId,
        courseId: payment.courseId,
        examType: "FINAL",
        passed: true,
      },
      orderBy: { score: "desc" },
      select: { score: true, total: true },
    });

    const updatedPayment = await prisma.certificatePayment.update({
      where: { id: paymentId },
      data: {
        status: "APPROVED",
        adminNote: adminNote || "Payment verified by VINIX Admin",
        verifiedAt: new Date(),
        verifiedById: admin.id,
      },
    });

    const certificate = await issueCertificateForCourse({
      userId: payment.userId,
      courseId: payment.courseId,
      studentName: payment.user.name,
      courseName: payment.course.title,
      score: bestFinal?.score ?? 85,
      total: bestFinal?.total ?? 100,
    });

    invalidateUserCaches(payment.userId);
    invalidateAdminCaches();
    res.json({ ok: true, payment: updatedPayment, certificate });
  } catch (err) {
    sendApiError(res, err);
  }
});
