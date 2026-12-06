import { PrismaClient } from "@prisma/client";
import crypto from "crypto";
import {
  VINIX_CURRICULUM,
  buildTopicQuizQuestions,
  buildModuleExamQuestions,
} from "./curriculum-data";

const prisma = new PrismaClient();

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function uid() {
  return crypto.randomUUID();
}

async function main() {
  const startArg = process.argv.find((a) => a.startsWith("--start="));
  const startIdx = startArg ? Math.max(0, Number(startArg.split("=")[1]) || 0) : 0;
  console.log(`Fast-updating VINIX domains from index ${startIdx} with the expanded curriculum...`);

  for (let cIdx = startIdx; cIdx < VINIX_CURRICULUM.length; cIdx++) {
    const spec = VINIX_CURRICULUM[cIdx];

    let course = await prisma.course.findFirst({
      where: { OR: [{ slug: spec.slug }, { title: spec.title }] },
    });

    let savedProgress: Array<{
      userId: string;
      topicTitle: string;
      videoProgressSec: number;
      videoCompleted: boolean;
      lessonCompleted: boolean;
      practicalCompleted: boolean;
      quizPassed: boolean;
      topicCompleted: boolean;
    }> = [];

    if (course) {
      const existingProgress = await prisma.progress.findMany({
        where: { courseId: course.id },
        include: { topic: { select: { title: true } } },
      });
      savedProgress = existingProgress.map((p) => ({
        userId: p.userId,
        topicTitle: p.topic.title,
        videoProgressSec: p.videoProgressSec,
        videoCompleted: p.videoCompleted,
        lessonCompleted: p.lessonCompleted,
        practicalCompleted: p.practicalCompleted,
        quizPassed: p.quizPassed,
        topicCompleted: p.topicCompleted,
      }));

      course = await prisma.course.update({
        where: { id: course.id },
        data: {
          title: spec.title,
          slug: spec.slug,
          category: spec.category,
          description: spec.description,
          level: "Beginner to Advanced",
          isPublished: true,
          orderIndex: cIdx + 1,
        },
      });
      await prisma.question.deleteMany({ where: { courseId: course.id } });
      await prisma.questionBank.deleteMany({ where: { courseId: course.id } });
      await prisma.module.deleteMany({ where: { courseId: course.id } });
    } else {
      course = await prisma.course.create({
        data: {
          title: spec.title,
          slug: spec.slug,
          thumbnail: spec.thumbnail,
          category: spec.category,
          description: spec.description,
          level: "Beginner to Advanced",
          isPublished: true,
          orderIndex: cIdx + 1,
        },
      });
    }

    await prisma.finalExam.upsert({
      where: { courseId: course.id },
      update: {
        title: `${spec.title} Final Course Examination`,
        totalQuestions: 100,
        passingScore: 80,
        durationMinutes: 120,
        maxRetakes: 3,
        isPublished: true,
      },
      create: {
        courseId: course.id,
        title: `${spec.title} Final Course Examination`,
        totalQuestions: 100,
        passingScore: 80,
        durationMinutes: 120,
        maxRetakes: 3,
        isPublished: true,
      },
    });

    // Prepare bulk arrays for the entire course!
    const modulesRows: any[] = [];
    const moduleExamRows: any[] = [];
    const bankRows: any[] = [];
    const topicRows: any[] = [];
    const lessonRows: any[] = [];
    const videoRows: any[] = [];
    const materialRows: any[] = [];
    const assignmentRows: any[] = [];
    const topicQuizRows: any[] = [];
    const questionRows: any[] = [];

    for (let mIdx = 0; mIdx < spec.modules.length; mIdx++) {
      const modSpec = spec.modules[mIdx];
      const modId = uid();
      const bankId = uid();

      modulesRows.push({
        id: modId,
        courseId: course.id,
        title: modSpec.title,
        description: modSpec.description,
        orderIndex: mIdx + 1,
        isPublished: true,
      });

      moduleExamRows.push({
        id: uid(),
        moduleId: modId,
        title: `${spec.title} — ${modSpec.title} Exam`,
        totalQuestions: 50,
        passingScore: 40,
        durationMinutes: 60,
        maxRetakes: 5,
        isPublished: true,
      });

      bankRows.push({
        id: bankId,
        courseId: course.id,
        moduleId: modId,
        title: `${spec.title} ${modSpec.title} Question Bank`,
        scope: "MODULE",
        status: "APPROVED",
      });

      const createdTopics: { id: string; title: string; subtopics: string }[] = [];

      for (let tIdx = 0; tIdx < modSpec.topics.length; tIdx++) {
        const tSpec = modSpec.topics[tIdx];
        const topicId = uid();
        const topicSlug = `${spec.slug}-m${mIdx + 1}-t${tIdx + 1}-${slugify(tSpec.title)}`;
        const code = spec.codeForTopic(tSpec.title, tSpec.subtopics);
        const subtopicList = tSpec.subtopics.split(",").map((s) => s.trim());

        topicRows.push({
          id: topicId,
          moduleId: modId,
          title: tSpec.title,
          slug: topicSlug,
          orderIndex: tIdx + 1,
          isPublished: true,
        });

        lessonRows.push({
          id: uid(),
          topicId,
          introduction: `Welcome to "${tSpec.title}" in ${spec.title}. In this topic, you will master: ${tSpec.subtopics}.`,
          objectives: JSON.stringify([
            ...subtopicList.map((s) => `Understand and apply ${s} in ${spec.title}`),
            `Pass the 5-question ${tSpec.title} Topic Quiz with at least 4/5 (80%)`,
          ]),
          explanation: `Topic Focus: ${tSpec.title}\nKey Areas Covered: ${tSpec.subtopics}\n\n${tSpec.title} is an essential building block in ${spec.title}. Mastering ${tSpec.subtopics} equips you to write clean, maintainable, and production-ready solutions. Work carefully through each concept below and test the code demonstration before attempting the 5-question quiz.`,
          importantConcepts: JSON.stringify(subtopicList),
          examples: `Example 1: Implementing ${subtopicList[0] || tSpec.title} in ${spec.title}.\nExample 2: Combining ${tSpec.subtopics} cleanly with proper edge-case handling.`,
          practicalDemo: `1. Study how ${tSpec.subtopics} works in the code sample below.\n2. Run or trace the output for normal and edge-case inputs.\n3. Complete the practical exercise to mark your lab complete.`,
          codeExamples: code,
          realWorldUseCases: `${tSpec.title} (${tSpec.subtopics}) is used across production ${spec.title} applications, real-world engineering projects, and technical interviews.`,
          summary: `You reviewed ${tSpec.title} (${tSpec.subtopics}) in ${spec.title}. Submit the practical lab and score >= 4/5 on the 5-question Topic Quiz to unlock the next topic.`,
          practicalExercise: `Practical Exercise (${tSpec.title}): Build a working ${spec.title} solution covering ${tSpec.subtopics}. Submit your explanation and code below.`,
        });

        videoRows.push({
          id: uid(),
          topicId,
          title: `${tSpec.title} — ${spec.title} Video Lesson`,
          description: `Video lesson covering ${tSpec.subtopics} in ${spec.title}.`,
          url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          durationSec: 420 + tIdx * 45,
          isUploaded: false,
        });

        materialRows.push({
          id: uid(),
          topicId,
          title: `${tSpec.title} — Study Slides & PDF Reference`,
          type: "SLIDES",
          contentMarkdown: JSON.stringify([
            { title: `${spec.title}: ${tSpec.title}`, bullets: subtopicList },
            { title: "Mastery Checklist", bullets: ["Study Notes", "Code Demo", "Practical Lab", "5-Question Quiz (4/5 Pass)"] },
          ]),
        });

        assignmentRows.push({
          id: uid(),
          topicId,
          title: `Practical Lab: ${tSpec.title}`,
          instructions: `Implement ${tSpec.subtopics} in ${spec.title}. Include comments explaining your solution.`,
          starterCode: code,
        });

        topicQuizRows.push({
          id: uid(),
          topicId,
          title: `${tSpec.title} — 5-Question Quiz`,
          totalQuestions: 5,
          passingScore: 4,
          isPublished: true,
        });

        createdTopics.push({ id: topicId, title: tSpec.title, subtopics: tSpec.subtopics });

        for (const q of buildTopicQuizQuestions(spec.title, tSpec.title, tSpec.subtopics)) {
          questionRows.push({
            id: uid(),
            courseId: course.id,
            moduleId: modId,
            topicId,
            scope: "TOPIC_QUIZ",
            difficulty: q.difficulty,
            prompt: q.prompt,
            optionsJson: JSON.stringify(q.options),
            correctIndex: q.correctIndex,
            explanation: q.explanation,
            status: "APPROVED",
            source: "MANUAL",
          });
        }
      }

      for (const q of buildModuleExamQuestions(spec.title, createdTopics)) {
        questionRows.push({
          id: uid(),
          bankId,
          courseId: course.id,
          moduleId: modId,
          topicId: q.topicId,
          scope: "MODULE_EXAM",
          difficulty: q.difficulty,
          prompt: q.prompt,
          optionsJson: JSON.stringify(q.options),
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          status: "APPROVED",
          source: "MANUAL",
        });
      }
    }

    // Execute bulk inserts sequentially (1 connection at a time — zero pool contention)
    await prisma.module.createMany({ data: modulesRows });
    await prisma.moduleExam.createMany({ data: moduleExamRows });
    await prisma.questionBank.createMany({ data: bankRows });
    await prisma.topic.createMany({ data: topicRows });
    await prisma.lesson.createMany({ data: lessonRows });
    await prisma.video.createMany({ data: videoRows });
    await prisma.learningMaterial.createMany({ data: materialRows });
    await prisma.assignment.createMany({ data: assignmentRows });
    await prisma.topicQuiz.createMany({ data: topicQuizRows });
    await prisma.question.createMany({ data: questionRows });

    // Restore student progress cleanly mapped by topic title
    if (savedProgress.length > 0 && topicRows.length > 0) {
      const titleToTopic = new Map<string, { id: string; moduleId: string }>();
      for (const t of topicRows) titleToTopic.set(t.title, { id: t.id, moduleId: t.moduleId });

      const restoreRows: any[] = [];
      const seenUserTopic = new Set<string>();
      for (const sp of savedProgress) {
        const matched = titleToTopic.get(sp.topicTitle);
        if (matched && !seenUserTopic.has(`${sp.userId}:${matched.id}`)) {
          seenUserTopic.add(`${sp.userId}:${matched.id}`);
          restoreRows.push({
            userId: sp.userId,
            courseId: course.id,
            moduleId: matched.moduleId,
            topicId: matched.id,
            videoProgressSec: sp.videoProgressSec,
            videoCompleted: sp.videoCompleted,
            lessonCompleted: sp.lessonCompleted,
            practicalCompleted: sp.practicalCompleted,
            quizPassed: sp.quizPassed,
            topicCompleted: sp.topicCompleted,
          });
        }
      }
      if (restoreRows.length > 0) {
        await prisma.progress.createMany({ data: restoreRows, skipDuplicates: true });
      }
    }

    console.log(`Updated ${cIdx + 1}/14: ${spec.title} (${topicRows.length} topics, ${questionRows.length} questions)`);
  }

  console.log("All 14 domains updated cleanly with full PDF curriculum!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
