import { prisma } from "./prisma";

export interface TopicUnlockState {
  topicId: string;
  orderIndex: number;
  title: string;
  unlocked: boolean;
  lessonCompleted: boolean;
  practicalCompleted: boolean;
  quizPassed: boolean;
  topicCompleted: boolean;
  videoProgressSec: number;
  videoCompleted: boolean;
  bestQuizScore: number | null;
}

export interface ModuleUnlockState {
  moduleId: string;
  orderIndex: number;
  title: string;
  description: string;
  unlocked: boolean;
  allTopicsCompleted: boolean;
  examUnlocked: boolean;
  examPassed: boolean;
  bestExamScore: number | null;
  moduleExamId: string | null;
  examPublished: boolean;
  topics: TopicUnlockState[];
}

export interface CourseProgressionState {
  courseId: string;
  enrolled: boolean;
  completedModulesCount: number;
  totalModulesCount: number;
  completedTopicsCount: number;
  totalTopicsCount: number;
  progressPercent: number;
  finalExamUnlocked: boolean;
  finalExamPassed: boolean;
  finalExamId: string | null;
  finalExamPublished: boolean;
  bestFinalScore: number | null;
  certificateCode: string | null;
  lastModuleId: string | null;
  lastTopicId: string | null;
  modules: ModuleUnlockState[];
}

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

let cachedStructuresAt = 0;
let cachedStructuresMap: Map<string, any> | null = null;
let loadingStructures: Promise<Map<string, any>> | null = null;

const progressionCache = new Map<string, { at: number; state: CourseProgressionState }>();
const progressionInflight = new Map<string, Promise<CourseProgressionState>>();
const PROGRESSION_TTL_MS = 5 * 60_000;

export function invalidateUserProgression(userId: string) {
  const prefix = `${userId}:`;
  for (const key of progressionCache.keys()) {
    if (key.startsWith(prefix)) progressionCache.delete(key);
  }
}

export function invalidateAllProgressionCaches() {
  progressionCache.clear();
}

export function invalidateCourseStructureCache() {
  cachedStructuresMap = null;
  cachedStructuresAt = 0;
  progressionCache.clear();
}

export async function getAllCourseStructures(): Promise<Map<string, any>> {
  if (cachedStructuresMap && Date.now() - cachedStructuresAt < 30 * 60_000) {
    return cachedStructuresMap;
  }
  if (loadingStructures) return loadingStructures;

  loadingStructures = (async () => {
    try {
      // 6 flat parallel queries instead of 4-level deep nested Prisma include (cuts load time from ~3.8s to ~0.4s)
      const [courses, modules, topics, topicQuizzes, moduleExams, finalExams] = await Promise.all([
        prisma.course.findMany({ orderBy: { orderIndex: "asc" } }),
        prisma.module.findMany({
          where: { isPublished: true },
          orderBy: { orderIndex: "asc" },
        }),
        prisma.topic.findMany({
          where: { isPublished: true },
          orderBy: { orderIndex: "asc" },
        }),
        prisma.topicQuiz.findMany(),
        prisma.moduleExam.findMany(),
        prisma.finalExam.findMany(),
      ]);

      const quizByTopicId = new Map(topicQuizzes.map((q) => [q.topicId, q]));
      const modExamByModId = new Map(moduleExams.map((e) => [e.moduleId, e]));
      const finalExamByCourseId = new Map(finalExams.map((e) => [e.courseId, e]));

      const topicsByModId = new Map<string, any[]>();
      for (const t of topics) {
        const list = topicsByModId.get(t.moduleId) || [];
        list.push({
          ...t,
          topicQuiz: quizByTopicId.get(t.id) ?? null,
        });
        topicsByModId.set(t.moduleId, list);
      }

      const modsByCourseId = new Map<string, any[]>();
      for (const m of modules) {
        const list = modsByCourseId.get(m.courseId) || [];
        list.push({
          ...m,
          moduleExam: modExamByModId.get(m.id) ?? null,
          topics: topicsByModId.get(m.id) || [],
        });
        modsByCourseId.set(m.courseId, list);
      }

      const map = new Map<string, any>();
      for (const c of courses) {
        map.set(c.id, {
          ...c,
          finalExam: finalExamByCourseId.get(c.id) ?? null,
          modules: modsByCourseId.get(c.id) || [],
        });
      }

      cachedStructuresMap = map;
      cachedStructuresAt = Date.now();
      return map;
    } finally {
      loadingStructures = null;
    }
  })();

  return loadingStructures;
}

export async function getCourseStructure(courseId: string) {
  const map = await getAllCourseStructures();
  return map.get(courseId) ?? null;
}

export function computeCourseProgression(params: {
  course: any;
  enrollment: { lastModuleId: string | null; lastTopicId: string | null } | null;
  progressRows: Array<{
    topicId: string;
    quizPassed: boolean;
    lessonCompleted: boolean;
    practicalCompleted: boolean;
    topicCompleted: boolean;
    videoProgressSec: number;
    videoCompleted: boolean;
  }>;
  quizAttempts: Array<{ topicId: string; score: number }>;
  examAttempts: Array<{
    examType: string;
    moduleExamId: string | null;
    score: number;
    passed: boolean;
  }>;
  certificate: { certificateCode: string } | null;
}): CourseProgressionState {
  const { course, enrollment, progressRows, quizAttempts, examAttempts, certificate } = params;
  const courseId = course.id;

  const progressMap = new Map(progressRows.map((p) => [p.topicId, p]));

  const bestQuizByTopic = new Map<string, number>();
  for (const qa of quizAttempts) {
    const prev = bestQuizByTopic.get(qa.topicId);
    if (prev === undefined || qa.score > prev) {
      bestQuizByTopic.set(qa.topicId, qa.score);
    }
  }

  const passedModuleExams = new Set<string>();
  const bestModuleExamScore = new Map<string, number>();
  let finalExamPassed = false;
  let bestFinalScore: number | null = null;

  for (const ea of examAttempts) {
    if (ea.examType === "MODULE" && ea.moduleExamId) {
      if (ea.passed) passedModuleExams.add(ea.moduleExamId);
      const prev = bestModuleExamScore.get(ea.moduleExamId);
      if (prev === undefined || ea.score > prev) {
        bestModuleExamScore.set(ea.moduleExamId, ea.score);
      }
    } else if (ea.examType === "FINAL") {
      if (ea.passed) finalExamPassed = true;
      if (bestFinalScore === null || ea.score > bestFinalScore) {
        bestFinalScore = ea.score;
      }
    }
  }

  let previousModulePassed = true;
  let completedModulesCount = 0;
  let completedTopicsCount = 0;
  let totalTopicsCount = 0;

  const modules: ModuleUnlockState[] = course.modules.map((mod: any, modIdx: number) => {
    const moduleUnlocked = Boolean(enrollment) && (modIdx === 0 || previousModulePassed);
    let prevTopicCompleted = true;

    const topics: TopicUnlockState[] = mod.topics.map((topic: any, tIdx: number) => {
      totalTopicsCount += 1;
      const p = progressMap.get(topic.id);
      const topicUnlocked = moduleUnlocked && (tIdx === 0 || prevTopicCompleted);
      const quizPassed = Boolean(p?.quizPassed);
      const lessonCompleted = Boolean(p?.lessonCompleted);
      const practicalCompleted = Boolean(p?.practicalCompleted);
      const topicCompleted =
        Boolean(p?.topicCompleted) || (lessonCompleted && practicalCompleted && quizPassed);

      if (topicCompleted) {
        completedTopicsCount += 1;
      }
      prevTopicCompleted = topicCompleted;

      return {
        topicId: topic.id,
        orderIndex: topic.orderIndex,
        title: topic.title,
        unlocked: topicUnlocked,
        lessonCompleted,
        practicalCompleted,
        quizPassed,
        topicCompleted,
        videoProgressSec: p?.videoProgressSec ?? 0,
        videoCompleted: Boolean(p?.videoCompleted),
        bestQuizScore: bestQuizByTopic.get(topic.id) ?? null,
      };
    });

    const allTopicsCompleted = topics.length > 0 && topics.every((t) => t.topicCompleted);
    const moduleExamId = mod.moduleExam?.id ?? null;
    const examPublished = Boolean(mod.moduleExam?.isPublished);
    const examUnlocked = moduleUnlocked && allTopicsCompleted && Boolean(moduleExamId) && examPublished;
    const examPassed = moduleExamId ? passedModuleExams.has(moduleExamId) : false;

    if (examPassed) {
      completedModulesCount += 1;
    }
    previousModulePassed = examPassed;

    return {
      moduleId: mod.id,
      orderIndex: mod.orderIndex,
      title: mod.title,
      description: mod.description,
      unlocked: moduleUnlocked,
      allTopicsCompleted,
      examUnlocked,
      examPassed,
      bestExamScore: moduleExamId ? (bestModuleExamScore.get(moduleExamId) ?? null) : null,
      moduleExamId,
      examPublished,
      topics,
    };
  });

  const totalModulesCount = modules.length;
  const allModulesPassed = totalModulesCount > 0 && modules.every((m) => m.examPassed);
  const finalExamUnlocked =
    Boolean(enrollment) &&
    allModulesPassed &&
    Boolean(course.finalExam?.id) &&
    Boolean(course.finalExam?.isPublished);

  const progressPercent =
    totalTopicsCount > 0
      ? Math.round((completedTopicsCount / totalTopicsCount) * 100)
      : 0;

  return {
    courseId,
    enrolled: Boolean(enrollment),
    completedModulesCount,
    totalModulesCount,
    completedTopicsCount,
    totalTopicsCount,
    progressPercent,
    finalExamUnlocked,
    finalExamPassed,
    finalExamId: course.finalExam?.id ?? null,
    finalExamPublished: Boolean(course.finalExam?.isPublished),
    bestFinalScore,
    certificateCode: certificate?.certificateCode ?? null,
    lastModuleId: enrollment?.lastModuleId ?? null,
    lastTopicId: enrollment?.lastTopicId ?? null,
    modules,
  };
}

export async function getCourseProgression(
  userId: string,
  courseId: string
): Promise<CourseProgressionState> {
  const cacheKey = `${userId}:${courseId}`;
  const cached = progressionCache.get(cacheKey);
  if (cached && Date.now() - cached.at < PROGRESSION_TTL_MS) {
    return cached.state;
  }

  const inflight = progressionInflight.get(cacheKey);
  if (inflight) return inflight;

  const job = (async () => {
    const [course, enrollment, progressRows, quizAttempts, examAttempts, certificate] =
      await Promise.all([
        getCourseStructure(courseId),
        prisma.enrollment.findUnique({
          where: { userId_courseId: { userId, courseId } },
        }),
        prisma.progress.findMany({
          where: { userId, courseId },
        }),
        prisma.quizAttempt.findMany({
          where: { userId, topic: { module: { courseId } }, submittedAt: { not: null } },
          select: { topicId: true, score: true },
        }),
        prisma.examAttempt.findMany({
          where: { userId, courseId, status: "SUBMITTED" },
          select: { examType: true, moduleExamId: true, score: true, passed: true },
        }),
        prisma.certificate.findUnique({
          where: { userId_courseId: { userId, courseId } },
        }),
      ]);

    if (!course) {
      throw new Error("COURSE_NOT_FOUND");
    }

    const state = computeCourseProgression({
      course,
      enrollment,
      progressRows,
      quizAttempts,
      examAttempts,
      certificate,
    });
    progressionCache.set(cacheKey, { at: Date.now(), state });
    return state;
  })();

  progressionInflight.set(cacheKey, job);
  try {
    return await job;
  } finally {
    progressionInflight.delete(cacheKey);
  }
}

export async function validateModuleExamPublishable(moduleId: string): Promise<{
  ok: boolean;
  totalApproved: number;
  countsByDifficulty: Record<string, number>;
  missingTopics: string[];
  reason?: string;
}> {
  const mod = await prisma.module.findUnique({
    where: { id: moduleId },
    include: {
      topics: { where: { isPublished: true }, select: { id: true, title: true } },
    },
  });

  if (!mod) {
    return { ok: false, totalApproved: 0, countsByDifficulty: {}, missingTopics: [], reason: "Module not found" };
  }

  const questions = await prisma.question.findMany({
    where: {
      moduleId,
      scope: "MODULE_EXAM",
      status: "APPROVED",
    },
    select: { id: true, difficulty: true, topicId: true },
  });

  const countsByDifficulty: Record<string, number> = {
    BASIC: 0,
    CONCEPTUAL: 0,
    PRACTICAL: 0,
    SCENARIO: 0,
  };
  const coveredTopics = new Set<string>();

  for (const q of questions) {
    countsByDifficulty[q.difficulty] = (countsByDifficulty[q.difficulty] || 0) + 1;
    if (q.topicId) coveredTopics.add(q.topicId);
  }

  const missingTopics = mod.topics
    .filter((t) => !coveredTopics.has(t.id))
    .map((t) => t.title);

  const hasEnough =
    questions.length >= 50 &&
    countsByDifficulty.BASIC >= 10 &&
    countsByDifficulty.CONCEPTUAL >= 15 &&
    countsByDifficulty.PRACTICAL >= 15 &&
    countsByDifficulty.SCENARIO >= 10 &&
    missingTopics.length === 0;

  let reason: string | undefined;
  if (!hasEnough) {
    reason = `Requires >=50 approved questions (10 BASIC, 15 CONCEPTUAL, 15 PRACTICAL, 10 SCENARIO) covering every topic. Currently: ${questions.length} total (B:${countsByDifficulty.BASIC}, C:${countsByDifficulty.CONCEPTUAL}, P:${countsByDifficulty.PRACTICAL}, S:${countsByDifficulty.SCENARIO}), missing topics: ${missingTopics.length}.`;
  }

  return {
    ok: hasEnough,
    totalApproved: questions.length,
    countsByDifficulty,
    missingTopics,
    reason,
  };
}
