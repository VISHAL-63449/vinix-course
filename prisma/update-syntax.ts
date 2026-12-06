import { PrismaClient } from "@prisma/client";
import { VINIX_CURRICULUM } from "./curriculum-data";
import { getTopicSyntax } from "./topic-syntax";

const prisma = new PrismaClient();

function sqlEscape(val: string): string {
  return "'" + val.replace(/'/g, "''") + "'";
}

async function main() {
  console.log("Batch-updating topic-specific syntax across all 14 courses...");
  for (const spec of VINIX_CURRICULUM) {
    const course = await prisma.course.findUnique({
      where: { slug: spec.slug },
      include: {
        modules: {
          orderBy: { orderIndex: "asc" },
          include: { topics: { orderBy: { orderIndex: "asc" } } },
        },
      },
    });
    if (!course) continue;

    const pairs: string[] = [];
    for (let mIdx = 0; mIdx < spec.modules.length; mIdx++) {
      const modSpec = spec.modules[mIdx];
      const dbMod = course.modules[mIdx];
      if (!dbMod) continue;
      for (let tIdx = 0; tIdx < modSpec.topics.length; tIdx++) {
        const tSpec = modSpec.topics[tIdx];
        const dbTopic = dbMod.topics[tIdx];
        if (!dbTopic) continue;
        const syntax = getTopicSyntax(spec.title, tSpec.title, tSpec.subtopics);
        pairs.push(`(${sqlEscape(dbTopic.id)}, ${sqlEscape(syntax)})`);
      }
    }

    if (pairs.length > 0) {
      const valuesSql = pairs.join(", ");
      await prisma.$executeRawUnsafe(
        `UPDATE "Lesson" AS l SET "codeExamples" = v.code FROM (VALUES ${valuesSql}) AS v(tid, code) WHERE l."topicId" = v.tid;`
      );
      await prisma.$executeRawUnsafe(
        `UPDATE "Assignment" AS a SET "starterCode" = v.code FROM (VALUES ${valuesSql}) AS v(tid, code) WHERE a."topicId" = v.tid;`
      );
    }
    console.log(`Updated syntax for ${spec.title} (${pairs.length} topics)`);
  }
  console.log("All 14 courses updated with topic-specific syntax!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
