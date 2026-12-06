import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../src/lib/prisma";
import {
  computeCourseProgression,
  getAllCourseStructures,
  getCourseProgression,
  getCourseStructure,
  invalidateAllProgressionCaches,
  invalidateCourseStructureCache,
  invalidateUserProgression,
  shuffleArray,
} from "../../src/lib/progression";
import { gradeAndFinalizeExamAttempt } from "../../src/lib/exam-grading";
import { generateTopicNotesPdf, generateCertificatePdf } from "../../src/lib/pdf";
import { TEMP_VERIFY_BYPASS } from "../../src/lib/temp-verify";
import {
  clearSessionCookie,
  getSessionUser,
  hashPassword,
  requireUser,
  sendApiError,
  setSessionCookie,
  verifyPassword,
} from "../auth";

export const publicStudentRouter = Router();

// Stale-while-revalidate caches so /courses, /auth/login, & /dashboard render in <5ms instead of repeated remote DB round-trips
let cachedCoursesAt = 0;
let cachedCoursesData: any[] | null = null;
let refreshingCourses: Promise<void> | null = null;

interface CachedAuthUser {
  id: string;
  email: string;
  name: string;
  mobileNumber: string | null;
  passwordHash: string;
  role: string;
}

let authUsersCacheAt = 0;
let refreshingAuthUsers: Promise<void> | null = null;
const authUsersByEmail = new Map<string, CachedAuthUser>();

const courseDetailCache = new Map<string, { at: number; course: any }>();
const userEnrollmentsCache = new Map<string, { at: number; map: Map<string, string> }>();
const userDashboardCache = new Map<string, { at: number; payload: any }>();
const topicContentCache = new Map<string, any>();
let topicContentCacheAt = 0;
let refreshingTopicContent: Promise<void> | null = null;
let adminCacheInvalidator: (() => void) | null = null;

export const DEFAULT_UPI_ID = "vr271028-1@okhdfcbank";

export async function getCertificatePaymentSettings(): Promise<{
  upiId: string;
  amountInr: number;
}> {
  try {
    const rows = await prisma.adminSettings.findMany({
      where: { key: { in: ["certificate_upi_id", "certificate_fee_inr"] } },
    });
    const map = new Map(rows.map((r) => [r.key, r.valueJson]));
    let upiId = DEFAULT_UPI_ID;
    let amountInr = 0;
    const rawUpi = map.get("certificate_upi_id");
    if (rawUpi) {
      try {
        const parsed = JSON.parse(rawUpi);
        if (typeof parsed === "string" && parsed.trim()) upiId = parsed.trim();
      } catch {
        if (rawUpi.trim()) upiId = rawUpi.trim();
      }
    }
    const rawFee = map.get("certificate_fee_inr");
    if (rawFee) {
      const n = Number(JSON.parse(rawFee));
      if (Number.isFinite(n) && n >= 0) amountInr = Math.round(n);
    }
    return { upiId, amountInr };
  } catch {
    return { upiId: DEFAULT_UPI_ID, amountInr: 0 };
  }
}

export function registerAdminCacheInvalidator(fn: () => void) {
  adminCacheInvalidator = fn;
}

export async function withDbRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  try {
    return await fn();
  } catch (err: any) {
    const msg = String(err?.message || err?.code || "");
    const isTransient =
      retries > 0 &&
      /P1001|P1017|ECONNRESET|ETIMEDOUT|ECONNREFUSED|Connection terminated|Can't reach database|too many clients|too many database connections|remaining connection slots/i.test(
        msg
      );
    if (!isTransient) throw err;
    await new Promise((r) => setTimeout(r, 250 * (3 - retries)));
    return withDbRetry(fn, retries - 1);
  }
}

export async function refreshAuthUsersCache() {
  if (refreshingAuthUsers) return refreshingAuthUsers;
  refreshingAuthUsers = (async () => {
    try {
      const users = await withDbRetry(() =>
        prisma.user.findMany({
          select: { id: true, email: true, name: true, mobileNumber: true, passwordHash: true, role: true },
        })
      );
      authUsersByEmail.clear();
      for (const u of users) {
        authUsersByEmail.set(u.email.toLowerCase(), u);
      }
      authUsersCacheAt = Date.now();
    } catch (err) {
      console.error("Failed to refresh auth users cache:", err);
    } finally {
      refreshingAuthUsers = null;
    }
  })();
  return refreshingAuthUsers;
}

export function invalidateUserCaches(userId: string) {
  userEnrollmentsCache.delete(userId);
  userDashboardCache.delete(userId);
  invalidateUserProgression(userId);
  adminCacheInvalidator?.();
}

export function invalidateCoursesCache() {
  cachedCoursesData = null;
  cachedCoursesAt = 0;
  courseDetailCache.clear();
  userEnrollmentsCache.clear();
  userDashboardCache.clear();
  topicContentCache.clear();
  topicContentCacheAt = 0;
  invalidateCourseStructureCache();
  invalidateAllProgressionCaches();
  adminCacheInvalidator?.();
}

export async function refreshTopicContentCache() {
  if (refreshingTopicContent) return refreshingTopicContent;
  refreshingTopicContent = (async () => {
    try {
      const [structuresMap, lessons, assignments, videos, materials] = await withDbRetry(() =>
        Promise.all([
          getAllCourseStructures(),
          prisma.lesson.findMany(),
          prisma.assignment.findMany({ orderBy: { createdAt: "asc" } }),
          prisma.video.findMany({ orderBy: { createdAt: "asc" } }),
          prisma.learningMaterial.findMany({ orderBy: { createdAt: "asc" } }),
        ])
      );

      const lessonByTopic = new Map(lessons.map((l) => [l.topicId, l]));
      const assignsByTopic = new Map<string, any[]>();
      for (const a of assignments) {
        const list = assignsByTopic.get(a.topicId) || [];
        list.push(a);
        assignsByTopic.set(a.topicId, list);
      }
      const videosByTopic = new Map<string, any[]>();
      for (const v of videos) {
        const list = videosByTopic.get(v.topicId) || [];
        list.push(v);
        videosByTopic.set(v.topicId, list);
      }
      const matsByTopic = new Map<string, any[]>();
      for (const m of materials) {
        const list = matsByTopic.get(m.topicId) || [];
        list.push(m);
        matsByTopic.set(m.topicId, list);
      }

      topicContentCache.clear();
      for (const course of structuresMap.values()) {
        const courseRef = { id: course.id, title: course.title, slug: course.slug };
        for (const mod of course.modules || []) {
          for (const t of mod.topics || []) {
            topicContentCache.set(t.id, {
              ...t,
              module: {
                id: mod.id,
                title: mod.title,
                courseId: course.id,
                course: courseRef,
              },
              lesson: lessonByTopic.get(t.id) ?? null,
              assignments: assignsByTopic.get(t.id) || [],
              videos: videosByTopic.get(t.id) || [],
              learningMaterials: matsByTopic.get(t.id) || [],
              topicQuiz: t.topicQuiz
                ? {
                    id: t.topicQuiz.id,
                    title: t.topicQuiz.title,
                    totalQuestions: t.topicQuiz.totalQuestions,
                    passingScore: t.topicQuiz.passingScore,
                    isPublished: t.topicQuiz.isPublished,
                  }
                : null,
            });
          }
        }
      }
      topicContentCacheAt = Date.now();
    } catch (err) {
      console.error("Failed to refresh topic content cache:", err);
    } finally {
      refreshingTopicContent = null;
    }
  })();
  return refreshingTopicContent;
}

export async function refreshCoursesCache() {
  if (refreshingCourses) return refreshingCourses;
  refreshingCourses = (async () => {
    try {
      const [structuresMap, enrollGroups] = await withDbRetry(() =>
        Promise.all([
          getAllCourseStructures(),
          prisma.enrollment.groupBy({
            by: ["courseId"],
            where: { user: { role: "STUDENT" } },
            _count: true,
          }),
        ])
      );
      const enrollCountMap = new Map(enrollGroups.map((g) => [g.courseId, g._count]));
      const list = Array.from(structuresMap.values())
        .filter((c) => c.isPublished)
        .sort((a, b) => a.orderIndex - b.orderIndex)
        .map((c) => {
          const mods = c.modules || [];
          const firstTopicId = mods[0]?.topics?.[0]?.id ?? null;
          return {
            id: c.id,
            slug: c.slug,
            title: c.title,
            description: c.description,
            thumbnail: c.thumbnail,
            category: c.category,
            level: c.level,
            moduleCount: mods.length,
            topicCount: mods.reduce((acc: number, m: any) => acc + (m.topics?.length || 0), 0),
            enrolledCount: enrollCountMap.get(c.id) || 0,
            firstTopicId,
          };
        });
      cachedCoursesData = list;
      cachedCoursesAt = Date.now();
    } catch (err) {
      console.error("Failed to refresh courses cache:", err);
    } finally {
      refreshingCourses = null;
    }
  })();
  return refreshingCourses;
}

// ---------------- AUTH ----------------
const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().toLowerCase(),
  mobileNumber: z.string().trim().min(7, "Enter a valid mobile number").max(20),
  password: z.string().min(6).max(100),
});

publicStudentRouter.post("/auth/register", async (req, res) => {
  try {
    const { name, email, mobileNumber, password } = registerSchema.parse(req.body);
    const existing = await withDbRetry(() => prisma.user.findUnique({ where: { email } }));
    if (existing) {
      return res.status(409).json({ error: "An account with this email already exists" });
    }
    const passwordHash = await hashPassword(password);
    const user = await withDbRetry(() =>
      prisma.user.create({
        data: { name, email, mobileNumber, passwordHash, role: "STUDENT" },
        select: { id: true, name: true, email: true, mobileNumber: true, role: true },
      })
    );
    authUsersByEmail.set(user.email.toLowerCase(), {
      ...user,
      passwordHash,
    });
    const token = await setSessionCookie(res, {
      userId: user.id,
      email: user.email,
      name: user.name,
      mobileNumber: user.mobileNumber,
      role: "STUDENT",
    });
    adminCacheInvalidator?.();
    void buildAndCacheUserDashboard({ ...user, role: "STUDENT" }).catch(() => {});
    return res.status(201).json({ user, token });
  } catch (err) {
    return sendApiError(res, err);
  }
});

const loginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1),
});

publicStudentRouter.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    if (authUsersByEmail.size === 0) {
      await refreshAuthUsersCache();
    } else if (Date.now() - authUsersCacheAt > 60_000) {
      void refreshAuthUsersCache();
    }

    let user: CachedAuthUser | null = authUsersByEmail.get(email) ?? null;
    if (!user) {
      user = await withDbRetry(() =>
        prisma.user.findUnique({
          where: { email },
          select: { id: true, email: true, name: true, mobileNumber: true, passwordHash: true, role: true },
        })
      );
      if (user) {
        authUsersByEmail.set(user.email.toLowerCase(), user);
      }
    }

    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const role = user.role === "ADMIN" ? "ADMIN" : "STUDENT";
    const sessionUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      mobileNumber: user.mobileNumber ?? null,
      role: role as "ADMIN" | "STUDENT",
    };
    const token = await setSessionCookie(res, {
      userId: user.id,
      email: user.email,
      name: user.name,
      mobileNumber: user.mobileNumber ?? null,
      role,
    });
    if (role === "STUDENT") {
      void buildAndCacheUserDashboard(sessionUser).catch(() => {});
    }
    return res.json({ user: sessionUser, token });
  } catch (err) {
    return sendApiError(res, err);
  }
});

publicStudentRouter.post("/auth/logout", (_req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

publicStudentRouter.get("/auth/me", async (req, res) => {
  try {
    const user = await getSessionUser(req);
    res.json({ user });
  } catch {
    res.json({ user: null });
  }
});

// ---------------- COURSES ----------------
publicStudentRouter.get("/courses", async (req, res) => {
  try {
    const q = String(req.query.q || "").trim().toLowerCase();
    const category = String(req.query.category || "").trim();
    const user = await getSessionUser(req);

    if (!cachedCoursesData) {
      await refreshCoursesCache();
    } else if (Date.now() - cachedCoursesAt > 15 * 60_000) {
      void refreshCoursesCache();
    }

    let enrollmentMap = new Map<string, string>();
    if (user) {
      const cached = userEnrollmentsCache.get(user.id);
      if (cached && Date.now() - cached.at < 120_000) {
        enrollmentMap = cached.map;
      } else {
        try {
          const enrollments = await prisma.enrollment.findMany({
            where: { userId: user.id },
            select: { courseId: true, status: true },
          });
          enrollmentMap = new Map(enrollments.map((e) => [e.courseId, e.status]));
          userEnrollmentsCache.set(user.id, { at: Date.now(), map: enrollmentMap });
        } catch {
          // Return catalog even if enrollment lookup fails transiently
        }
      }
    }

    const filtered = (cachedCoursesData || [])
      .filter((c) => {
        const catOk = !category || category === "ALL" || c.category === category;
        const qOk =
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q);
        return catOk && qOk;
      })
      .map((c) => ({
        ...c,
        enrollmentStatus: enrollmentMap.get(c.id) ?? null,
      }));

    res.json({ courses: filtered });
  } catch (err) {
    sendApiError(res, err);
  }
});

publicStudentRouter.get("/courses/:courseId", async (req, res) => {
  try {
    const { courseId } = req.params;
    const cachedDetail = courseDetailCache.get(courseId);
    let course = cachedDetail && Date.now() - cachedDetail.at < 15 * 60_000 ? cachedDetail.course : null;

    if (!course) {
      const structuresMap = await getAllCourseStructures();
      for (const c of structuresMap.values()) {
        if (c.id === courseId || c.slug === courseId) {
          course = {
            ...c,
            finalExam: c.finalExam
              ? {
                  id: c.finalExam.id,
                  title: c.finalExam.title,
                  totalQuestions: c.finalExam.totalQuestions,
                  passingScore: c.finalExam.passingScore,
                  durationMinutes: c.finalExam.durationMinutes,
                  maxRetakes: c.finalExam.maxRetakes,
                  isPublished: c.finalExam.isPublished,
                }
              : null,
            modules: (c.modules || []).map((m: any) => ({
              ...m,
              moduleExam: m.moduleExam
                ? {
                    id: m.moduleExam.id,
                    title: m.moduleExam.title,
                    totalQuestions: m.moduleExam.totalQuestions,
                    passingScore: m.moduleExam.passingScore,
                    durationMinutes: m.moduleExam.durationMinutes,
                    maxRetakes: m.moduleExam.maxRetakes,
                    isPublished: m.moduleExam.isPublished,
                  }
                : null,
              topics: (m.topics || []).map((t: any) => ({
                id: t.id,
                title: t.title,
                slug: t.slug,
                orderIndex: t.orderIndex,
                videos: [],
                topicQuiz: t.topicQuiz
                  ? {
                      id: t.topicQuiz.id,
                      title: t.topicQuiz.title,
                      totalQuestions: t.topicQuiz.totalQuestions,
                      passingScore: t.topicQuiz.passingScore,
                    }
                  : null,
              })),
            })),
          };
          break;
        }
      }

      if (course && course.isPublished) {
        const now = Date.now();
        courseDetailCache.set(course.id, { at: now, course });
        courseDetailCache.set(course.slug, { at: now, course });
      }
    }

    if (!course || !course.isPublished) {
      return res.status(404).json({ error: "Course not found" });
    }

    const user = await getSessionUser(req);
    const [progression, certificatePayment, upiConfig] = await Promise.all([
      user ? withDbRetry(() => getCourseProgression(user.id, course.id)) : Promise.resolve(null),
      user
        ? withDbRetry(() =>
            prisma.certificatePayment.findUnique({
              where: { userId_courseId: { userId: user.id, courseId: course.id } },
            })
          )
        : Promise.resolve(null),
      getCertificatePaymentSettings(),
    ]);
    res.json({ course, progression, certificatePayment, upiConfig });
  } catch (err) {
    sendApiError(res, err);
  }
});

publicStudentRouter.post("/courses/:courseId/enroll", async (req, res) => {
  try {
    const user = await requireUser(req);
    const { courseId } = req.params;

    const structuresMap = await getAllCourseStructures();
    let course: any = null;
    for (const c of structuresMap.values()) {
      if ((c.id === courseId || c.slug === courseId) && c.isPublished) {
        course = c;
        break;
      }
    }
    if (!course) return res.status(404).json({ error: "Course not found" });

    const firstTopicId = course.modules?.[0]?.topics?.[0]?.id ?? null;
    const enrollment = await prisma.enrollment.upsert({
      where: { userId_courseId: { userId: user.id, courseId: course.id } },
      update: {},
      create: {
        userId: user.id,
        courseId: course.id,
        status: "ACTIVE",
        lastModuleId: course.modules?.[0]?.id ?? null,
        lastTopicId: firstTopicId,
      },
    });
    invalidateUserCaches(user.id);
    res.status(201).json({ enrollment, firstTopicId, slug: course.slug });
  } catch (err) {
    sendApiError(res, err);
  }
});

// ---------------- TOPICS & PROGRESS & QUIZZES ----------------
publicStudentRouter.get("/topics/:topicId", async (req, res) => {
  try {
    const user = await requireUser(req);
    const { topicId } = req.params;

    if (topicContentCache.size === 0) {
      await refreshTopicContentCache();
    } else if (Date.now() - topicContentCacheAt > 30 * 60_000) {
      void refreshTopicContentCache();
    }

    let topic = topicContentCache.get(topicId);
    if (!topic) {
      topic = await prisma.topic.findUnique({
        where: { id: topicId },
        include: {
          module: { include: { course: { select: { id: true, title: true, slug: true } } } },
          lesson: true,
          videos: { orderBy: { createdAt: "asc" } },
          learningMaterials: { orderBy: { createdAt: "asc" } },
          assignments: { orderBy: { createdAt: "asc" } },
          topicQuiz: {
            select: { id: true, title: true, totalQuestions: true, passingScore: true, isPublished: true },
          },
        },
      });
      if (topic && topic.isPublished) {
        topicContentCache.set(topicId, topic);
      }
    }
    if (!topic || !topic.isPublished) {
      return res.status(404).json({ error: "Topic not found" });
    }

    const assignmentIds = (topic.assignments || []).map((a: any) => a.id);
    const [progression, submissions, quizAttempts] = await Promise.all([
      getCourseProgression(user.id, topic.module.courseId),
      assignmentIds.length > 0
        ? prisma.studentSubmission.findMany({
            where: { userId: user.id, assignmentId: { in: assignmentIds } },
            orderBy: { submittedAt: "desc" },
          })
        : Promise.resolve([]),
      prisma.quizAttempt.findMany({
        where: { userId: user.id, topicId: topic.id, submittedAt: { not: null } },
        orderBy: { submittedAt: "desc" },
        select: { id: true, score: true, total: true, passed: true, submittedAt: true },
      }),
    ]);

    if (!progression.enrolled && user.role !== "ADMIN") {
      return res.status(403).json({ error: "Please enroll in this course first" });
    }
    const modState = progression.modules.find((m) => m.moduleId === topic.moduleId);
    const topicState = modState?.topics.find((t) => t.topicId === topic.id);

    if ((!topicState || !topicState.unlocked) && user.role !== "ADMIN") {
      return res.status(403).json({
        error: "This topic is locked. Complete previous topics and quizzes first.",
      });
    }

    // Update last-visited topic asynchronously so chapter navigation responds in <15ms
    if (progression.enrolled && progression.lastTopicId !== topic.id) {
      void prisma.enrollment
        .update({
          where: { userId_courseId: { userId: user.id, courseId: topic.module.courseId } },
          data: { lastModuleId: topic.moduleId, lastTopicId: topic.id },
        })
        .catch(() => {});
    }

    res.json({ topic, topicState, progression, submissions, quizAttempts });
  } catch (err) {
    sendApiError(res, err);
  }
});

const progressSchema = z.object({
  videoProgressSec: z.number().int().min(0).optional(),
  videoCompleted: z.boolean().optional(),
  lessonCompleted: z.boolean().optional(),
  practicalCompleted: z.boolean().optional(),
  completeAndNext: z.boolean().optional(),
});

publicStudentRouter.post("/topics/:topicId/progress", async (req, res) => {
  try {
    const user = await requireUser(req);
    const { topicId } = req.params;
    const body = progressSchema.parse(req.body);

    const cachedTopic = topicContentCache.get(topicId);
    const topic =
      cachedTopic ||
      (await prisma.topic.findUnique({
        where: { id: topicId },
        include: { module: true },
      }));
    if (!topic) return res.status(404).json({ error: "Topic not found" });

    const progression = await getCourseProgression(user.id, topic.module.courseId);
    const modState = progression.modules.find((m) => m.moduleId === topic.moduleId);
    const topicState = modState?.topics.find((t) => t.topicId === topic.id);
    if (!topicState?.unlocked && user.role !== "ADMIN") {
      return res.status(403).json({ error: "Topic is locked" });
    }

    const existing = await prisma.progress.findUnique({
      where: { userId_topicId: { userId: user.id, topicId } },
    });

    // // TEMP_VERIFY_BYPASS_START: Mark topic + practical task + quiz complete & auto-unlock next
    if (TEMP_VERIFY_BYPASS && body.completeAndNext) {
      const updated = await prisma.progress.upsert({
        where: { userId_topicId: { userId: user.id, topicId } },
        update: {
          lessonCompleted: true,
          practicalCompleted: true,
          quizPassed: true,
          topicCompleted: true,
        },
        create: {
          userId: user.id,
          courseId: topic.module.courseId,
          moduleId: topic.moduleId,
          topicId,
          videoProgressSec: Math.max(existing?.videoProgressSec ?? 0, body.videoProgressSec ?? 0),
          videoCompleted: true,
          lessonCompleted: true,
          practicalCompleted: true,
          quizPassed: true,
          topicCompleted: true,
        },
      });

      // Auto-submit the topic's practical task if it exists and hasn't been submitted yet
      const firstAssignment = await prisma.assignment.findFirst({ where: { topicId } });
      if (firstAssignment) {
        const existingSub = await prisma.studentSubmission.findFirst({
          where: { userId: user.id, assignmentId: firstAssignment.id },
        });
        if (!existingSub) {
          await prisma.studentSubmission.create({
            data: {
              assignmentId: firstAssignment.id,
              userId: user.id,
              content: "Completed practical task (Quick Verify mode)",
              code: firstAssignment.starterCode || "// Completed",
              status: "SUBMITTED",
            },
          });
        }
      }

      let nextTopicId: string | null = null;
      let courseCompleted = false;
      const structure = await getCourseStructure(topic.module.courseId);
      if (structure?.modules?.length) {
        const flatTopics: Array<{ id: string; moduleId: string }> = [];
        for (const m of structure.modules) {
          for (const t of m.topics || []) {
            flatTopics.push({ id: t.id, moduleId: m.id });
          }
        }
        const curIdx = flatTopics.findIndex((t) => t.id === topicId);
        const nextEntry = curIdx >= 0 && curIdx + 1 < flatTopics.length ? flatTopics[curIdx + 1] : null;
        nextTopicId = nextEntry?.id ?? null;

        // If finishing current module (or crossing to a new module), auto-pass module exam so next module opens with NO exam needed
        const curMod = structure.modules.find((m: any) => m.id === topic.moduleId);
        const modTopicIds: string[] = (curMod?.topics || []).map((t: any) => t.id);
        const modDoneCount = await prisma.progress.count({
          where: { userId: user.id, topicId: { in: modTopicIds }, topicCompleted: true },
        });
        if (
          curMod?.moduleExam &&
          (modDoneCount >= modTopicIds.length || (nextEntry && nextEntry.moduleId !== topic.moduleId))
        ) {
          const alreadyPassedMod = await prisma.examAttempt.findFirst({
            where: { userId: user.id, moduleExamId: curMod.moduleExam.id, passed: true },
          });
          if (!alreadyPassedMod) {
            await prisma.examAttempt.create({
              data: {
                userId: user.id,
                courseId: topic.module.courseId,
                examType: "MODULE",
                moduleExamId: curMod.moduleExam.id,
                questionIdsJson: "[]",
                optionOrderJson: "{}",
                answersJson: "{}",
                topicBreakdownJson: "[]",
                score: curMod.moduleExam.passingScore || 40,
                total: curMod.moduleExam.totalQuestions || 50,
                passed: true,
                status: "SUBMITTED",
                expiresAt: new Date(),
                submittedAt: new Date(),
              },
            });
          }
        }

        // If last topic in the entire course, ensure Final Exam is marked passed & enrollment COMPLETED (still waits for UPI payment!)
        if (!nextEntry) {
          courseCompleted = true;
          if (structure.finalExam) {
            const alreadyPassedFinal = await prisma.examAttempt.findFirst({
              where: { userId: user.id, finalExamId: structure.finalExam.id, passed: true },
            });
            if (!alreadyPassedFinal) {
              await prisma.examAttempt.create({
                data: {
                  userId: user.id,
                  courseId: topic.module.courseId,
                  examType: "FINAL",
                  finalExamId: structure.finalExam.id,
                  questionIdsJson: "[]",
                  optionOrderJson: "{}",
                  answersJson: "{}",
                  topicBreakdownJson: "[]",
                  score: structure.finalExam.passingScore || 80,
                  total: structure.finalExam.totalQuestions || 100,
                  passed: true,
                  status: "SUBMITTED",
                  expiresAt: new Date(),
                  submittedAt: new Date(),
                },
              });
            }
          }
          await prisma.enrollment
            .update({
              where: { userId_courseId: { userId: user.id, courseId: topic.module.courseId } },
              data: { status: "COMPLETED", completedAt: new Date() },
            })
            .catch(() => {});
        } else {
          await prisma.enrollment
            .update({
              where: { userId_courseId: { userId: user.id, courseId: topic.module.courseId } },
              data: { lastModuleId: nextEntry.moduleId, lastTopicId: nextEntry.id },
            })
            .catch(() => {});
        }
      }

      invalidateUserCaches(user.id);
      return res.json({ progress: updated, nextTopicId, courseCompleted });
    }
    // // TEMP_VERIFY_BYPASS_END

    const videoProgressSec = Math.max(existing?.videoProgressSec ?? 0, body.videoProgressSec ?? 0);
    const videoCompleted = Boolean(existing?.videoCompleted || body.videoCompleted);
    const lessonCompleted = Boolean(existing?.lessonCompleted || body.lessonCompleted);
    const practicalCompleted = Boolean(existing?.practicalCompleted || body.practicalCompleted);
    const quizPassed = Boolean(existing?.quizPassed);
    const topicCompleted = lessonCompleted && practicalCompleted && quizPassed;

    const updated = await prisma.progress.upsert({
      where: { userId_topicId: { userId: user.id, topicId } },
      update: { videoProgressSec, videoCompleted, lessonCompleted, practicalCompleted, topicCompleted },
      create: {
        userId: user.id,
        courseId: topic.module.courseId,
        moduleId: topic.moduleId,
        topicId,
        videoProgressSec,
        videoCompleted,
        lessonCompleted,
        practicalCompleted,
        quizPassed: false,
        topicCompleted: false,
      },
    });
    invalidateUserCaches(user.id);
    res.json({ progress: updated });
  } catch (err) {
    sendApiError(res, err);
  }
});

const submissionSchema = z.object({
  assignmentId: z.string().min(1),
  content: z.string().trim().min(5),
  code: z.string().optional(),
});

publicStudentRouter.post("/topics/:topicId/assignment", async (req, res) => {
  try {
    const user = await requireUser(req);
    const { topicId } = req.params;
    const { assignmentId, content, code } = submissionSchema.parse(req.body);

    const cachedTopic = topicContentCache.get(topicId);
    const topic =
      cachedTopic ||
      (await prisma.topic.findUnique({
        where: { id: topicId },
        include: { module: true },
      }));
    if (!topic) return res.status(404).json({ error: "Topic not found" });

    const submission = await prisma.studentSubmission.create({
      data: { assignmentId, userId: user.id, content, code: code || null, status: "SUBMITTED" },
    });

    const existing = await prisma.progress.findUnique({
      where: { userId_topicId: { userId: user.id, topicId } },
    });
    const topicCompleted = Boolean(existing?.lessonCompleted) && Boolean(existing?.quizPassed);

    await prisma.progress.upsert({
      where: { userId_topicId: { userId: user.id, topicId } },
      update: { practicalCompleted: true, topicCompleted },
      create: {
        userId: user.id,
        courseId: topic.module.courseId,
        moduleId: topic.moduleId,
        topicId,
        practicalCompleted: true,
      },
    });
    res.status(201).json({ submission });
  } catch (err) {
    sendApiError(res, err);
  }
});

publicStudentRouter.get("/topics/:topicId/notes-pdf", async (req, res) => {
  try {
    await requireUser(req);
    const { topicId } = req.params;
    const topic = await prisma.topic.findUnique({
      where: { id: topicId },
      include: { module: { include: { course: true } }, lesson: true },
    });
    if (!topic || !topic.lesson) return res.status(404).json({ error: "Topic notes not found" });

    const pdfBytes = await generateTopicNotesPdf({
      courseTitle: topic.module.course.title,
      moduleTitle: topic.module.title,
      topicTitle: topic.title,
      introduction: topic.lesson.introduction,
      objectives: JSON.parse(topic.lesson.objectives || "[]"),
      explanation: topic.lesson.explanation,
      importantConcepts: JSON.parse(topic.lesson.importantConcepts || "[]"),
      examples: topic.lesson.examples,
      codeExamples: topic.lesson.codeExamples,
      realWorldUseCases: topic.lesson.realWorldUseCases,
      summary: topic.lesson.summary,
    });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${topic.slug}-notes.pdf"`);
    res.send(Buffer.from(pdfBytes));
  } catch (err) {
    sendApiError(res, err);
  }
});

publicStudentRouter.post("/topics/:topicId/quiz/start", async (req, res) => {
  try {
    const user = await requireUser(req);
    const { topicId } = req.params;
    const topic = await prisma.topic.findUnique({
      where: { id: topicId },
      include: { module: true, topicQuiz: true },
    });
    if (!topic || !topic.topicQuiz || !topic.topicQuiz.isPublished) {
      return res.status(404).json({ error: "Topic quiz not available" });
    }
    const progression = await getCourseProgression(user.id, topic.module.courseId);
    const modState = progression.modules.find((m) => m.moduleId === topic.moduleId);
    const topicState = modState?.topics.find((t) => t.topicId === topic.id);
    if (!topicState?.unlocked && user.role !== "ADMIN") {
      return res.status(403).json({ error: "Topic is locked." });
    }

    const approvedQuestions = await prisma.question.findMany({
      where: { topicId: topic.id, scope: "TOPIC_QUIZ", status: "APPROVED" },
    });
    if (approvedQuestions.length < 5) {
      return res.status(400).json({ error: "Topic quiz does not have 5 approved questions yet." });
    }

    const selected = shuffleArray(approvedQuestions).slice(0, 5);
    const questionIds = selected.map((q) => q.id);
    const optionOrder: Record<string, number[]> = {};
    const clientQuestions = selected.map((q) => {
      const origOptions: string[] = JSON.parse(q.optionsJson);
      const perm = shuffleArray([0, 1, 2, 3]);
      optionOrder[q.id] = perm;
      return {
        id: q.id,
        prompt: q.prompt,
        difficulty: q.difficulty,
        options: perm.map((idx) => origOptions[idx]),
      };
    });

    const attempt = await prisma.quizAttempt.create({
      data: {
        userId: user.id,
        topicQuizId: topic.topicQuiz.id,
        topicId: topic.id,
        questionIdsJson: JSON.stringify(questionIds),
        optionOrderJson: JSON.stringify(optionOrder),
        total: 5,
      },
    });
    res.json({
      attemptId: attempt.id,
      title: topic.topicQuiz.title,
      passingScore: topic.topicQuiz.passingScore,
      totalQuestions: 5,
      questions: clientQuestions,
    });
  } catch (err) {
    sendApiError(res, err);
  }
});

const quizSubmitSchema = z.object({
  attemptId: z.string().min(1),
  answers: z.record(z.string(), z.number().int().min(0).max(3)),
});

publicStudentRouter.post("/topics/:topicId/quiz/submit", async (req, res) => {
  try {
    const user = await requireUser(req);
    const { topicId } = req.params;
    const { attemptId, answers } = quizSubmitSchema.parse(req.body);

    const attempt = await prisma.quizAttempt.findUnique({
      where: { id: attemptId },
      include: { topicQuiz: true, topic: { include: { module: true } } },
    });
    if (!attempt || attempt.userId !== user.id || attempt.topicId !== topicId) {
      return res.status(404).json({ error: "Quiz attempt not found" });
    }
    if (attempt.submittedAt) {
      return res.status(400).json({ error: "Quiz attempt already submitted" });
    }

    const questionIds: string[] = JSON.parse(attempt.questionIdsJson);
    const optionOrder: Record<string, number[]> = JSON.parse(attempt.optionOrderJson);
    const questions = await prisma.question.findMany({ where: { id: { in: questionIds } } });
    const qMap = new Map(questions.map((q) => [q.id, q]));

    let score = 0;
    const review = questionIds.map((qId) => {
      const q = qMap.get(qId)!;
      const origOptions: string[] = JSON.parse(q.optionsJson);
      const perm = optionOrder[qId] || [0, 1, 2, 3];
      const displayedOptions = perm.map((idx) => origOptions[idx]);
      const selectedDisplayedIdx = answers[qId] ?? -1;
      const selectedOrigIdx =
        selectedDisplayedIdx >= 0 && selectedDisplayedIdx < 4 ? perm[selectedDisplayedIdx] : -1;
      const isCorrect = selectedOrigIdx === q.correctIndex;
      if (isCorrect) score += 1;
      return {
        questionId: q.id,
        prompt: q.prompt,
        options: displayedOptions,
        selectedIndex: selectedDisplayedIdx,
        correctIndex: perm.indexOf(q.correctIndex),
        isCorrect,
        explanation: q.explanation,
      };
    });

    const passingScore = attempt.topicQuiz.passingScore || 4;
    const passed = score >= passingScore;

    await prisma.quizAttempt.update({
      where: { id: attempt.id },
      data: { answersJson: JSON.stringify(answers), score, passed, submittedAt: new Date() },
    });

    if (passed) {
      const existing = await prisma.progress.findUnique({
        where: { userId_topicId: { userId: user.id, topicId } },
      });
      await prisma.progress.upsert({
        where: { userId_topicId: { userId: user.id, topicId } },
        update: {
          quizPassed: true,
          lessonCompleted: Boolean(existing?.lessonCompleted ?? true),
          practicalCompleted: Boolean(existing?.practicalCompleted ?? true),
          topicCompleted: true,
        },
        create: {
          userId: user.id,
          courseId: attempt.topic.module.courseId,
          moduleId: attempt.topic.moduleId,
          topicId,
          lessonCompleted: true,
          practicalCompleted: true,
          quizPassed: true,
          topicCompleted: true,
        },
      });
    }

    const history = await prisma.quizAttempt.findMany({
      where: { userId: user.id, topicId, submittedAt: { not: null } },
      orderBy: { submittedAt: "desc" },
      select: { id: true, score: true, total: true, passed: true, submittedAt: true },
    });
    invalidateUserCaches(user.id);
    res.json({ score, total: attempt.total, passingScore, passed, review, history });
  } catch (err) {
    sendApiError(res, err);
  }
});

// ---------------- MODULE & FINAL EXAMS ----------------
publicStudentRouter.post("/exams/module/:moduleExamId/start", async (req, res) => {
  try {
    const user = await requireUser(req);
    const { moduleExamId } = req.params;
    const moduleExam = await prisma.moduleExam.findUnique({
      where: { id: moduleExamId },
      include: { module: { include: { course: true } } },
    });
    if (!moduleExam || !moduleExam.isPublished) {
      return res.status(404).json({ error: "Module examination not available" });
    }
    const progression = await getCourseProgression(user.id, moduleExam.module.courseId);
    const modState = progression.modules.find((m) => m.moduleId === moduleExam.moduleId);
    if (!modState?.examUnlocked && user.role !== "ADMIN") {
      return res.status(403).json({ error: "Complete all topics and quizzes in this module first." });
    }

    const activeAttempt = await prisma.examAttempt.findFirst({
      where: { userId: user.id, moduleExamId, status: "IN_PROGRESS", expiresAt: { gt: new Date() } },
      orderBy: { startedAt: "desc" },
    });
    if (activeAttempt) {
      const qIds: string[] = JSON.parse(activeAttempt.questionIdsJson);
      const optOrder: Record<string, number[]> = JSON.parse(activeAttempt.optionOrderJson);
      const savedAnswers: Record<string, number> = JSON.parse(activeAttempt.answersJson || "{}");
      const qs = await prisma.question.findMany({ where: { id: { in: qIds } } });
      const qMap = new Map(qs.map((q) => [q.id, q]));
      return res.json({
        attemptId: activeAttempt.id,
        title: moduleExam.title,
        totalQuestions: activeAttempt.total,
        passingScore: moduleExam.passingScore,
        expiresAt: activeAttempt.expiresAt,
        savedAnswers,
        questions: qIds.map((id) => {
          const q = qMap.get(id)!;
          const opts: string[] = JSON.parse(q.optionsJson);
          const perm = optOrder[id] || [0, 1, 2, 3];
          return {
            id: q.id,
            prompt: q.prompt,
            difficulty: q.difficulty,
            topicId: q.topicId,
            options: perm.map((i) => opts[i]),
          };
        }),
      });
    }

    const pastCount = await prisma.examAttempt.count({
      where: { userId: user.id, moduleExamId, status: { in: ["SUBMITTED", "EXPIRED"] } },
    });
    if (pastCount >= moduleExam.maxRetakes && user.role !== "ADMIN") {
      return res.status(403).json({ error: `Maximum retake limit (${moduleExam.maxRetakes}) reached.` });
    }

    const allApproved = await prisma.question.findMany({
      where: { moduleId: moduleExam.moduleId, scope: "MODULE_EXAM", status: "APPROVED" },
    });
    const byDiff = {
      BASIC: shuffleArray(allApproved.filter((q) => q.difficulty === "BASIC")),
      CONCEPTUAL: shuffleArray(allApproved.filter((q) => q.difficulty === "CONCEPTUAL")),
      PRACTICAL: shuffleArray(allApproved.filter((q) => q.difficulty === "PRACTICAL")),
      SCENARIO: shuffleArray(allApproved.filter((q) => q.difficulty === "SCENARIO")),
    };
    if (
      byDiff.BASIC.length < 10 ||
      byDiff.CONCEPTUAL.length < 15 ||
      byDiff.PRACTICAL.length < 15 ||
      byDiff.SCENARIO.length < 10
    ) {
      return res.status(400).json({ error: "Module question bank needs 10 Basic, 15 Conceptual, 15 Practical, 10 Scenario questions." });
    }

    const selected = shuffleArray([
      ...byDiff.BASIC.slice(0, 10),
      ...byDiff.CONCEPTUAL.slice(0, 15),
      ...byDiff.PRACTICAL.slice(0, 15),
      ...byDiff.SCENARIO.slice(0, 10),
    ]);
    const questionIds = selected.map((q) => q.id);
    const optionOrder: Record<string, number[]> = {};
    const clientQuestions = selected.map((q) => {
      const opts: string[] = JSON.parse(q.optionsJson);
      const perm = shuffleArray([0, 1, 2, 3]);
      optionOrder[q.id] = perm;
      return {
        id: q.id,
        prompt: q.prompt,
        difficulty: q.difficulty,
        topicId: q.topicId,
        options: perm.map((idx) => opts[idx]),
      };
    });

    const expiresAt = new Date(Date.now() + moduleExam.durationMinutes * 60 * 1000);
    const attempt = await prisma.examAttempt.create({
      data: {
        userId: user.id,
        courseId: moduleExam.module.courseId,
        examType: "MODULE",
        moduleExamId,
        questionIdsJson: JSON.stringify(questionIds),
        optionOrderJson: JSON.stringify(optionOrder),
        answersJson: "{}",
        total: 50,
        expiresAt,
      },
    });
    res.json({
      attemptId: attempt.id,
      title: moduleExam.title,
      totalQuestions: 50,
      passingScore: moduleExam.passingScore,
      expiresAt: attempt.expiresAt,
      savedAnswers: {},
      questions: clientQuestions,
    });
  } catch (err) {
    sendApiError(res, err);
  }
});

publicStudentRouter.post("/exams/final/:finalExamId/start", async (req, res) => {
  try {
    const user = await requireUser(req);
    const { finalExamId } = req.params;
    const finalExam = await prisma.finalExam.findUnique({
      where: { id: finalExamId },
      include: { course: true },
    });
    if (!finalExam || !finalExam.isPublished) {
      return res.status(404).json({ error: "Final examination not available" });
    }
    const progression = await getCourseProgression(user.id, finalExam.courseId);
    if (!progression.finalExamUnlocked && user.role !== "ADMIN") {
      return res.status(403).json({ error: "Pass all module examinations first." });
    }

    const activeAttempt = await prisma.examAttempt.findFirst({
      where: { userId: user.id, finalExamId, status: "IN_PROGRESS", expiresAt: { gt: new Date() } },
      orderBy: { startedAt: "desc" },
    });
    if (activeAttempt) {
      const qIds: string[] = JSON.parse(activeAttempt.questionIdsJson);
      const optOrder: Record<string, number[]> = JSON.parse(activeAttempt.optionOrderJson);
      const savedAnswers: Record<string, number> = JSON.parse(activeAttempt.answersJson || "{}");
      const qs = await prisma.question.findMany({ where: { id: { in: qIds } } });
      const qMap = new Map(qs.map((q) => [q.id, q]));
      return res.json({
        attemptId: activeAttempt.id,
        title: finalExam.title,
        totalQuestions: activeAttempt.total,
        passingScore: finalExam.passingScore,
        expiresAt: activeAttempt.expiresAt,
        savedAnswers,
        questions: qIds.map((id) => {
          const q = qMap.get(id)!;
          const opts: string[] = JSON.parse(q.optionsJson);
          const perm = optOrder[id] || [0, 1, 2, 3];
          return {
            id: q.id,
            prompt: q.prompt,
            difficulty: q.difficulty,
            topicId: q.topicId,
            options: perm.map((i) => opts[i]),
          };
        }),
      });
    }

    const pastCount = await prisma.examAttempt.count({
      where: { userId: user.id, finalExamId, status: { in: ["SUBMITTED", "EXPIRED"] } },
    });
    if (pastCount >= finalExam.maxRetakes && user.role !== "ADMIN") {
      return res.status(403).json({ error: `Maximum retake limit (${finalExam.maxRetakes}) reached.` });
    }

    const pool = await prisma.question.findMany({
      where: { courseId: finalExam.courseId, status: "APPROVED", scope: { in: ["FINAL_EXAM", "MODULE_EXAM"] } },
    });
    if (pool.length < 100) {
      return res.status(400).json({ error: `Requires >= 100 approved questions (currently ${pool.length}).` });
    }

    const selected = shuffleArray(pool).slice(0, 100);
    const questionIds = selected.map((q) => q.id);
    const optionOrder: Record<string, number[]> = {};
    const clientQuestions = selected.map((q) => {
      const opts: string[] = JSON.parse(q.optionsJson);
      const perm = shuffleArray([0, 1, 2, 3]);
      optionOrder[q.id] = perm;
      return {
        id: q.id,
        prompt: q.prompt,
        difficulty: q.difficulty,
        topicId: q.topicId,
        options: perm.map((idx) => opts[idx]),
      };
    });
    const expiresAt = new Date(Date.now() + finalExam.durationMinutes * 60 * 1000);
    const attempt = await prisma.examAttempt.create({
      data: {
        userId: user.id,
        courseId: finalExam.courseId,
        examType: "FINAL",
        finalExamId,
        questionIdsJson: JSON.stringify(questionIds),
        optionOrderJson: JSON.stringify(optionOrder),
        answersJson: "{}",
        total: 100,
        expiresAt,
      },
    });
    res.json({
      attemptId: attempt.id,
      title: finalExam.title,
      totalQuestions: 100,
      passingScore: finalExam.passingScore,
      expiresAt: attempt.expiresAt,
      savedAnswers: {},
      questions: clientQuestions,
    });
  } catch (err) {
    sendApiError(res, err);
  }
});

publicStudentRouter.patch("/exams/attempts/:attemptId/save", async (req, res) => {
  try {
    const user = await requireUser(req);
    const { attemptId } = req.params;
    const { answers } = z
      .object({ answers: z.record(z.string(), z.number().int().min(0).max(3)) })
      .parse(req.body);
    const attempt = await prisma.examAttempt.findUnique({ where: { id: attemptId } });
    if (!attempt || attempt.userId !== user.id) {
      return res.status(404).json({ error: "Attempt not found" });
    }
    if (attempt.status !== "IN_PROGRESS") {
      return res.status(400).json({ error: "Exam already submitted" });
    }
    if (new Date() >= attempt.expiresAt) {
      const finalized = await gradeAndFinalizeExamAttempt(attempt.id, answers);
      return res.json({ autoSubmitted: true, attempt: finalized });
    }
    await prisma.examAttempt.update({
      where: { id: attempt.id },
      data: { answersJson: JSON.stringify(answers), savedAt: new Date() },
    });
    res.json({ ok: true, savedAt: new Date().toISOString() });
  } catch (err) {
    sendApiError(res, err);
  }
});

publicStudentRouter.post("/exams/attempts/:attemptId/submit", async (req, res) => {
  try {
    const user = await requireUser(req);
    const { attemptId } = req.params;
    const body = z
      .object({ answers: z.record(z.string(), z.number().int().min(0).max(3)).optional() })
      .parse(req.body || {});
    const attempt = await prisma.examAttempt.findUnique({ where: { id: attemptId } });
    if (!attempt || attempt.userId !== user.id) {
      return res.status(404).json({ error: "Attempt not found" });
    }
    const finalized = await gradeAndFinalizeExamAttempt(attempt.id, body.answers);
    res.json({ attempt: finalized });
  } catch (err) {
    sendApiError(res, err);
  }
});

// // TEMP_VERIFY_BYPASS_START: Skip exam page directly during verification testing
publicStudentRouter.post("/exams/attempts/:attemptId/skip-verify", async (req, res) => {
  try {
    if (!TEMP_VERIFY_BYPASS) {
      return res.status(404).json({ error: "Verification skip mode is disabled" });
    }
    const user = await requireUser(req);
    const { attemptId } = req.params;
    const attempt = await prisma.examAttempt.findUnique({
      where: { id: attemptId },
      include: {
        course: { select: { id: true, slug: true } },
        moduleExam: { select: { id: true, moduleId: true, passingScore: true } },
        finalExam: { select: { id: true, passingScore: true } },
      },
    });
    if (!attempt || attempt.userId !== user.id) {
      return res.status(404).json({ error: "Attempt not found" });
    }

    const passingScore =
      attempt.moduleExam?.passingScore ?? attempt.finalExam?.passingScore ?? attempt.total;
    const updated =
      attempt.status === "SUBMITTED"
        ? attempt
        : await prisma.examAttempt.update({
            where: { id: attempt.id },
            data: {
              score: passingScore,
              passed: true,
              topicBreakdownJson: "[]",
              status: "SUBMITTED",
              submittedAt: new Date(),
            },
          });

    let nextTopicId: string | null = null;
    if (attempt.examType === "FINAL") {
      await prisma.enrollment
        .update({
          where: { userId_courseId: { userId: user.id, courseId: attempt.courseId } },
          data: { status: "COMPLETED", completedAt: new Date() },
        })
        .catch(() => {});
    } else if (attempt.moduleExam?.moduleId) {
      const structure = await getCourseStructure(attempt.courseId);
      const mods: any[] = structure?.modules || [];
      const curModIdx = mods.findIndex((m) => m.id === attempt.moduleExam?.moduleId);
      if (curModIdx >= 0 && curModIdx + 1 < mods.length) {
        nextTopicId = mods[curModIdx + 1]?.topics?.[0]?.id ?? null;
      }
    }

    invalidateUserCaches(user.id);
    res.json({
      ok: true,
      attempt: updated,
      examType: attempt.examType,
      courseSlug: attempt.course.slug,
      nextTopicId,
    });
  } catch (err) {
    sendApiError(res, err);
  }
});
// // TEMP_VERIFY_BYPASS_END

publicStudentRouter.get("/exams/attempts/:attemptId", async (req, res) => {
  try {
    const user = await requireUser(req);
    const { attemptId } = req.params;
    const attempt = await prisma.examAttempt.findUnique({
      where: { id: attemptId },
      include: {
        course: { select: { id: true, title: true, slug: true } },
        moduleExam: { select: { id: true, title: true, passingScore: true } },
        finalExam: { select: { id: true, title: true, passingScore: true } },
      },
    });
    if (!attempt || (attempt.userId !== user.id && user.role !== "ADMIN")) {
      return res.status(404).json({ error: "Attempt not found" });
    }
    if (attempt.status !== "SUBMITTED") {
      return res.status(403).json({ error: "Results are only available after submission." });
    }
    const questionIds: string[] = JSON.parse(attempt.questionIdsJson);
    const optionOrder: Record<string, number[]> = JSON.parse(attempt.optionOrderJson);
    const answers: Record<string, number> = JSON.parse(attempt.answersJson || "{}");
    const topicBreakdown = JSON.parse(attempt.topicBreakdownJson || "[]");
    const questions = await prisma.question.findMany({ where: { id: { in: questionIds } } });
    const qMap = new Map(questions.map((q) => [q.id, q]));

    const review = questionIds.map((qId) => {
      const q = qMap.get(qId)!;
      const origOpts: string[] = JSON.parse(q.optionsJson);
      const perm = optionOrder[qId] || [0, 1, 2, 3];
      const selectedIndex = answers[qId] ?? -1;
      const correctIndex = perm.indexOf(q.correctIndex);
      return {
        questionId: q.id,
        difficulty: q.difficulty,
        prompt: q.prompt,
        options: perm.map((idx) => origOpts[idx]),
        selectedIndex,
        correctIndex,
        isCorrect: selectedIndex === correctIndex,
        explanation: q.explanation,
      };
    });

    const certificate =
      attempt.examType === "FINAL" && attempt.passed
        ? await prisma.certificate.findUnique({
            where: { userId_courseId: { userId: attempt.userId, courseId: attempt.courseId } },
          })
        : null;

    invalidateUserCaches(attempt.userId);
    res.json({
      attempt: {
        id: attempt.id,
        examType: attempt.examType,
        score: attempt.score,
        total: attempt.total,
        passed: attempt.passed,
        passingScore:
          attempt.examType === "FINAL"
            ? attempt.finalExam?.passingScore ?? 80
            : attempt.moduleExam?.passingScore ?? 40,
        submittedAt: attempt.submittedAt,
        course: attempt.course,
        title:
          attempt.examType === "FINAL" ? attempt.finalExam?.title : attempt.moduleExam?.title,
      },
      topicBreakdown,
      review,
      certificate,
    });
  } catch (err) {
    sendApiError(res, err);
  }
});

// ---------------- STUDENT DASHBOARD & CERTIFICATES ----------------
const dashboardBuildInflight = new Map<string, Promise<any>>();

export async function buildAndCacheUserDashboard(user: {
  id: string;
  name: string;
  email: string;
  mobileNumber?: string | null;
  role: "STUDENT" | "ADMIN";
}) {
  const cachedDash = userDashboardCache.get(user.id);
  if (cachedDash && Date.now() - cachedDash.at < 5 * 60_000) {
    return cachedDash.payload;
  }
  const existingPromise = dashboardBuildInflight.get(user.id);
  if (existingPromise) return existingPromise;

  const job = (async () => {
    if (!cachedCoursesData) {
      await refreshCoursesCache();
    }

    const [
      structuresMap,
      enrollments,
      allProgress,
      rawQuizAttempts,
      rawExamAttempts,
      certificates,
      certificatePayments,
      upiConfig,
    ] = await withDbRetry(() =>
      Promise.all([
        getAllCourseStructures(),
        prisma.enrollment.findMany({
          where: { userId: user.id },
          orderBy: { enrolledAt: "desc" },
        }),
        prisma.progress.findMany({
          where: { userId: user.id },
          select: {
            courseId: true,
            topicId: true,
            quizPassed: true,
            lessonCompleted: true,
            practicalCompleted: true,
            topicCompleted: true,
            videoProgressSec: true,
            videoCompleted: true,
          },
        }),
        prisma.quizAttempt.findMany({
          where: { userId: user.id, submittedAt: { not: null } },
          orderBy: { submittedAt: "desc" },
          select: { id: true, topicId: true, score: true, total: true, passed: true },
        }),
        prisma.examAttempt.findMany({
          where: { userId: user.id, status: "SUBMITTED" },
          orderBy: { submittedAt: "desc" },
          select: {
            id: true,
            courseId: true,
            examType: true,
            moduleExamId: true,
            finalExamId: true,
            score: true,
            total: true,
            passed: true,
          },
        }),
        prisma.certificate.findMany({ where: { userId: user.id }, orderBy: { issuedAt: "desc" } }),
        prisma.certificatePayment.findMany({
          where: { userId: user.id },
          orderBy: { submittedAt: "desc" },
        }),
        getCertificatePaymentSettings(),
      ])
    );

    // Build fast O(1) lookup maps from cached course structures
    const topicMetaById = new Map<string, { courseId: string; title: string; courseTitle: string }>();
    const moduleExamTitleById = new Map<string, string>();
    const finalExamTitleById = new Map<string, string>();
    for (const c of structuresMap.values()) {
      if (c.finalExam) finalExamTitleById.set(c.finalExam.id, c.finalExam.title);
      for (const m of c.modules || []) {
        if (m.moduleExam) moduleExamTitleById.set(m.moduleExam.id, m.moduleExam.title);
        for (const t of m.topics || []) {
          topicMetaById.set(t.id, { courseId: c.id, title: t.title, courseTitle: c.title });
        }
      }
    }

    const progressByCourse = new Map<string, typeof allProgress>();
    for (const pr of allProgress) {
      const list = progressByCourse.get(pr.courseId) || [];
      list.push(pr);
      progressByCourse.set(pr.courseId, list);
    }

    const quizzesByCourse = new Map<string, Array<{ topicId: string; score: number }>>();
    for (const qa of rawQuizAttempts) {
      const meta = topicMetaById.get(qa.topicId);
      if (!meta) continue;
      const list = quizzesByCourse.get(meta.courseId) || [];
      list.push({ topicId: qa.topicId, score: qa.score });
      quizzesByCourse.set(meta.courseId, list);
    }

    const examsByCourse = new Map<string, typeof rawExamAttempts>();
    for (const ea of rawExamAttempts) {
      const list = examsByCourse.get(ea.courseId) || [];
      list.push(ea);
      examsByCourse.set(ea.courseId, list);
    }

    const certByCourse = new Map(certificates.map((c) => [c.courseId, c]));
    const paymentByCourse = new Map(certificatePayments.map((p) => [p.courseId, p]));
    userEnrollmentsCache.set(user.id, {
      at: Date.now(),
      map: new Map(enrollments.map((e) => [e.courseId, e.status])),
    });

    const enrolledCourses = enrollments
      .map((enr) => {
        const c = structuresMap.get(enr.courseId);
        if (!c) return null;
        return {
          enrollmentId: enr.id,
          status: enr.status,
          enrolledAt: enr.enrolledAt,
          completedAt: enr.completedAt,
          course: {
            id: c.id,
            slug: c.slug,
            title: c.title,
            description: c.description,
            category: c.category,
            level: c.level,
            thumbnail: c.thumbnail,
          },
          certificatePayment: paymentByCourse.get(c.id) ?? null,
          progression: computeCourseProgression({
            course: c,
            enrollment: enr,
            progressRows: progressByCourse.get(c.id) || [],
            quizAttempts: quizzesByCourse.get(c.id) || [],
            examAttempts: examsByCourse.get(c.id) || [],
            certificate: certByCourse.get(c.id) ?? null,
          }),
        };
      })
      .filter(Boolean);

    const enrolledIds = new Set(enrollments.map((e) => e.courseId));
    const availableCourses = (cachedCoursesData || []).filter((c) => !enrolledIds.has(c.id));

    const quizResults = rawQuizAttempts.slice(0, 25).map((q) => {
      const meta = topicMetaById.get(q.topicId);
      return {
        id: q.id,
        score: q.score,
        total: q.total,
        passed: q.passed,
        topic: {
          title: meta?.title || "Topic Quiz",
          module: { course: { title: meta?.courseTitle || "" } },
        },
      };
    });

    const formattedExams = rawExamAttempts.slice(0, 40).map((ex) => {
      const c = structuresMap.get(ex.courseId);
      return {
        id: ex.id,
        examType: ex.examType,
        score: ex.score,
        total: ex.total,
        passed: ex.passed,
        course: { title: c?.title || "" },
        moduleExam: ex.moduleExamId
          ? { title: moduleExamTitleById.get(ex.moduleExamId) || "Module Exam" }
          : null,
        finalExam: ex.finalExamId
          ? { title: finalExamTitleById.get(ex.finalExamId) || "Final Exam" }
          : null,
      };
    });

    const payload = {
      user,
      enrolledCourses,
      availableCourses,
      quizResults,
      moduleExamResults: formattedExams.filter((e) => e.examType === "MODULE"),
      finalExamResults: formattedExams.filter((e) => e.examType === "FINAL"),
      certificates,
      certificatePayments,
      upiConfig,
    };

    userDashboardCache.set(user.id, { at: Date.now(), payload });
    return payload;
  })();

  dashboardBuildInflight.set(user.id, job);
  try {
    return await job;
  } finally {
    dashboardBuildInflight.delete(user.id);
  }
}

publicStudentRouter.get("/student/dashboard", async (req, res) => {
  try {
    const user = await requireUser(req);
    const payload = await buildAndCacheUserDashboard(user);
    res.json(payload);
  } catch (err) {
    sendApiError(res, err);
  }
});

const certificatePaymentSchema = z.object({
  courseId: z.string().min(1),
  utrNumber: z
    .string()
    .trim()
    .min(6, "Enter a valid UPI Transaction / UTR number (at least 6 characters)")
    .max(50, "Transaction number is too long")
    .regex(/^[A-Za-z0-9._-]+$/, "Only letters, numbers, dots, hyphens, and underscores allowed"),
  payerName: z.string().trim().max(80).optional(),
});

publicStudentRouter.post("/certificates/payment", async (req, res) => {
  try {
    const user = await requireUser(req);
    const { courseId, utrNumber, payerName } = certificatePaymentSchema.parse(req.body);

    const [progression, existingCert, upiConfig] = await Promise.all([
      getCourseProgression(user.id, courseId),
      prisma.certificate.findUnique({ where: { userId_courseId: { userId: user.id, courseId } } }),
      getCertificatePaymentSettings(),
    ]);

    if (existingCert) {
      return res.status(400).json({ error: "Certificate has already been issued for this course" });
    }
    if (!progression.enrolled) {
      return res.status(403).json({ error: "You are not enrolled in this course" });
    }
    if (!progression.finalExamPassed) {
      return res.status(403).json({
        error: "Complete all chapters, module exams, and pass the 100-question Final Exam first.",
      });
    }

    const payment = await prisma.certificatePayment.upsert({
      where: { userId_courseId: { userId: user.id, courseId } },
      update: {
        upiId: upiConfig.upiId,
        amountInr: upiConfig.amountInr,
        utrNumber: utrNumber.toUpperCase(),
        payerName: payerName || user.name,
        status: "PENDING",
        adminNote: null,
        submittedAt: new Date(),
        verifiedAt: null,
        verifiedById: null,
      },
      create: {
        userId: user.id,
        courseId,
        upiId: upiConfig.upiId,
        amountInr: upiConfig.amountInr,
        utrNumber: utrNumber.toUpperCase(),
        payerName: payerName || user.name,
        status: "PENDING",
      },
    });

    invalidateUserCaches(user.id);
    res.status(201).json({ ok: true, payment });
  } catch (err) {
    sendApiError(res, err);
  }
});

publicStudentRouter.get("/certificates/verify", async (req, res) => {
  try {
    const code = String(req.query.code || "").trim();
    if (!code) return res.status(400).json({ error: "Certificate ID is required" });
    const [cert, structures] = await Promise.all([
      withDbRetry(() => prisma.certificate.findUnique({ where: { certificateCode: code } })),
      getAllCourseStructures(),
    ]);
    if (!cert) return res.status(404).json({ valid: false, error: "No certificate found for this ID" });
    const courseStruct = structures.get(cert.courseId);
    const moduleCount = courseStruct?.modules?.length || 3;
    const topicCount =
      courseStruct?.modules?.reduce((acc: number, m: any) => acc + (m.topics?.length || 0), 0) || 18;
    const estHours = Math.max(1.5, Math.round(topicCount * 0.12 * 10) / 10);
    const durationLabel = `${Number.isInteger(estHours) ? estHours : estHours.toFixed(1)} Hours`;
    res.json({
      valid: true,
      certificate: {
        ...cert,
        moduleCount,
        topicCount,
        durationLabel,
      },
    });
  } catch (err) {
    sendApiError(res, err);
  }
});

publicStudentRouter.get("/certificates/:code/pdf", async (req, res) => {
  try {
    const { code } = req.params;
    const [cert, structures] = await Promise.all([
      withDbRetry(() => prisma.certificate.findUnique({ where: { certificateCode: code } })),
      getAllCourseStructures(),
    ]);
    if (!cert) return res.status(404).json({ error: "Certificate not found" });
    const courseStruct = structures.get(cert.courseId);
    const moduleCount = courseStruct?.modules?.length || 3;
    const topicCount =
      courseStruct?.modules?.reduce((acc: number, m: any) => acc + (m.topics?.length || 0), 0) || 18;
    const estHours = Math.max(1.5, Math.round(topicCount * 0.12 * 10) / 10);
    const durationLabel = `${Number.isInteger(estHours) ? estHours : estHours.toFixed(1)} Hours`;
    const host = req.get("host") || "localhost:3000";
    const origin = `${req.protocol}://${host}`;
    const pdfBytes = await generateCertificatePdf({
      certificateCode: cert.certificateCode,
      studentName: cert.studentName,
      courseName: cert.courseName,
      issuedAt: cert.issuedAt,
      score: cert.score,
      total: cert.total,
      moduleCount,
      topicCount,
      durationLabel,
      origin,
      hostLabel: host,
    });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${cert.certificateCode}.pdf"`);
    res.send(Buffer.from(pdfBytes));
  } catch (err) {
    sendApiError(res, err);
  }
});
