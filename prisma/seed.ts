import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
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

async function main() {
  console.log("Seeding VINIX Technology Online Learning Platform...");

  const adminHash = await bcrypt.hash("Admin@123", 10);
  const studentHash = await bcrypt.hash("Student@123", 10);
  const vishalHash = await bcrypt.hash("vis@2007", 10);

  await prisma.user.upsert({
    where: { email: "admin@vinix.edu" },
    update: {},
    create: {
      name: "VINIX Administrator",
      email: "admin@vinix.edu",
      passwordHash: adminHash,
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: "vinix.admin@gmail.com" },
    update: {},
    create: {
      name: "VINIX Administrator",
      email: "vinix.admin@gmail.com",
      passwordHash: adminHash,
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: "vishal@vinix.com" },
    update: { passwordHash: vishalHash, role: "ADMIN" },
    create: {
      name: "Vishal Admin",
      email: "vishal@vinix.com",
      passwordHash: vishalHash,
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: "student@vinix.edu" },
    update: {},
    create: {
      name: "Demo Student",
      email: "student@vinix.edu",
      passwordHash: studentHash,
      role: "STUDENT",
    },
  });

  await prisma.user.upsert({
    where: { email: "vinix.student@gmail.com" },
    update: {},
    create: {
      name: "VINIX Student",
      email: "vinix.student@gmail.com",
      passwordHash: studentHash,
      role: "STUDENT",
    },
  });

  const defaultSettings: Record<string, unknown> = {
    defaultQuizPassMark: 4,
    defaultModuleExamPassMark: 40,
    defaultModuleExamDuration: 60,
    defaultFinalExamPassMark: 80,
    defaultFinalExamDuration: 120,
    defaultRetakeLimit: 5,
  };
  for (const [key, val] of Object.entries(defaultSettings)) {
    await prisma.adminSettings.upsert({
      where: { key },
      update: {},
      create: { key, valueJson: JSON.stringify(val) },
    });
  }

  for (let cIdx = 0; cIdx < VINIX_CURRICULUM.length; cIdx++) {
    const spec = VINIX_CURRICULUM[cIdx];
    const existingCourse = await prisma.course.findUnique({ where: { slug: spec.slug } });
    if (existingCourse) {
      console.log(`Course ${spec.title} already exists, skipping.`);
      continue;
    }

    const course = await prisma.course.create({
      data: {
        title: spec.title,
        slug: spec.slug,
        thumbnail: spec.thumbnail,
        description: spec.description,
        category: spec.category,
        level: "Beginner to Advanced",
        isPublished: true,
        orderIndex: cIdx + 1,
        finalExam: {
          create: {
            title: `${spec.title} Final Course Examination`,
            totalQuestions: 100,
            passingScore: 80,
            durationMinutes: 120,
            maxRetakes: 3,
            isPublished: true,
          },
        },
      },
    });

    for (let mIdx = 0; mIdx < spec.modules.length; mIdx++) {
      const modSpec = spec.modules[mIdx];
      const mod = await prisma.module.create({
        data: {
          courseId: course.id,
          title: modSpec.title,
          description: modSpec.description,
          orderIndex: mIdx + 1,
          isPublished: true,
          moduleExam: {
            create: {
              title: `${spec.title} — ${modSpec.title} Exam`,
              totalQuestions: 50,
              passingScore: 40,
              durationMinutes: 60,
              maxRetakes: 5,
              isPublished: true,
            },
          },
        },
      });

      const moduleBank = await prisma.questionBank.create({
        data: {
          courseId: course.id,
          moduleId: mod.id,
          title: `${spec.title} ${modSpec.title} Question Bank`,
          scope: "MODULE",
          status: "APPROVED",
        },
      });

      const createdTopics: { id: string; title: string; subtopics: string }[] = [];
      const quizBatch: any[] = [];

      for (let tIdx = 0; tIdx < modSpec.topics.length; tIdx++) {
        const tSpec = modSpec.topics[tIdx];
        const topicSlug = `${spec.slug}-m${mIdx + 1}-t${tIdx + 1}-${slugify(tSpec.title)}`;
        const code = spec.codeForTopic(tSpec.title, tSpec.subtopics);
        const subtopicList = tSpec.subtopics.split(",").map((s) => s.trim());

        const topic = await prisma.topic.create({
          data: {
            moduleId: mod.id,
            title: tSpec.title,
            slug: topicSlug,
            orderIndex: tIdx + 1,
            isPublished: true,
            lesson: {
              create: {
                introduction: `Welcome to "${tSpec.title}" in ${spec.title}. Covers: ${tSpec.subtopics}.`,
                objectives: JSON.stringify(
                  subtopicList.map((s) => `Understand and apply ${s} in ${spec.title}`)
                ),
                explanation: `Topic Focus: ${tSpec.title}\nSubtopics: ${tSpec.subtopics}\n\n${tSpec.title} is an essential building block in ${spec.title}.`,
                importantConcepts: JSON.stringify(subtopicList),
                examples: `Example 1: Standard usage of ${subtopicList[0] || tSpec.title}.\nExample 2: Handling edge cases cleanly.`,
                practicalDemo: `1. Study the code example.\n2. Test with valid and edge-case inputs.`,
                codeExamples: code,
                realWorldUseCases: `Used across production ${spec.title} applications and technical interviews.`,
                summary: `Complete the practical lab and score >= 4/5 on the Topic Quiz to unlock the next topic.`,
                practicalExercise: `Implement ${tSpec.subtopics} in ${spec.title}.`,
              },
            },
            videos: {
              create: {
                title: `${tSpec.title} — Video Lesson`,
                description: `Guided walkthrough of ${tSpec.subtopics} in ${spec.title}.`,
                url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
                durationSec: 420 + tIdx * 45,
                isUploaded: false,
              },
            },
            learningMaterials: {
              create: {
                title: `${tSpec.title} — Study Slides`,
                type: "SLIDES",
                contentMarkdown: JSON.stringify([{ title: tSpec.title, bullets: subtopicList }]),
              },
            },
            assignments: {
              create: {
                title: `Practical Lab: ${tSpec.title}`,
                instructions: `Implement ${tSpec.subtopics} in ${spec.title}.`,
                starterCode: code,
              },
            },
            topicQuiz: {
              create: {
                title: `${tSpec.title} — 5-Question Quiz`,
                totalQuestions: 5,
                passingScore: 4,
                isPublished: true,
              },
            },
          },
        });

        createdTopics.push({ id: topic.id, title: tSpec.title, subtopics: tSpec.subtopics });

        for (const q of buildTopicQuizQuestions(spec.title, tSpec.title, tSpec.subtopics)) {
          quizBatch.push({
            courseId: course.id,
            moduleId: mod.id,
            topicId: topic.id,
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

      await prisma.question.createMany({ data: quizBatch });

      const modQs = buildModuleExamQuestions(spec.title, createdTopics);
      await prisma.question.createMany({
        data: modQs.map((q) => ({
          bankId: moduleBank.id,
          courseId: course.id,
          moduleId: mod.id,
          topicId: q.topicId,
          scope: "MODULE_EXAM",
          difficulty: q.difficulty,
          prompt: q.prompt,
          optionsJson: JSON.stringify(q.options),
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          status: "APPROVED",
          source: "MANUAL",
        })),
      });
    }

    console.log(`Seeded course ${cIdx + 1}/14: ${spec.title}`);
  }

  console.log("VINIX Technology seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
