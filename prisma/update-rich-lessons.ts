import { PrismaClient } from "@prisma/client";
import { VINIX_CURRICULUM } from "./curriculum-data";
import type { RichTopicContent } from "./content/web-frontend";
import { DEEP_HTML_CSS } from "./content/deep-html-css";
import { DEEP_JS_REACT } from "./content/deep-js-react";
import { DEEP_MONGO_SQL } from "./content/deep-mongo-sql";
import { DEEP_NODE_EXPRESS } from "./content/deep-node-express";
import { DEEP_PYTHON_JAVA } from "./content/deep-python-java";
import { DEEP_C_CPP } from "./content/deep-c-cpp";
import { DEEP_UIUX_AI } from "./content/deep-uiux-ai";
import { EXPAND_HTML_CONTENT } from "./content/expand-html";
import { EXPAND_CSS_CONTENT } from "./content/expand-css";
import { EXPAND_JAVA_CONTENT } from "./content/expand-java";
import { EXPAND_PYTHON_AI_CONTENT } from "./content/expand-python-ai";
import { EXPAND_JS_REACT_NODE_CONTENT } from "./content/expand-js-react-node";
import { EXPAND_C_CPP_CONTENT } from "./content/expand-c-cpp";

const prisma = new PrismaClient();

export const ALL_RICH_CONTENT: Record<string, Record<string, RichTopicContent>> = {
  ...DEEP_HTML_CSS,
  ...DEEP_JS_REACT,
  ...DEEP_MONGO_SQL,
  ...DEEP_NODE_EXPRESS,
  ...DEEP_PYTHON_JAVA,
  ...DEEP_C_CPP,
  ...DEEP_UIUX_AI,
  HTML: {
    ...(DEEP_HTML_CSS["HTML"] || {}),
    ...EXPAND_HTML_CONTENT,
  },
  CSS: {
    ...(DEEP_HTML_CSS["CSS"] || {}),
    ...EXPAND_CSS_CONTENT,
  },
  JavaScript: {
    ...(DEEP_JS_REACT["JavaScript"] || {}),
    ...(EXPAND_JS_REACT_NODE_CONTENT["JavaScript"] || {}),
  },
  "React.js": {
    ...(DEEP_JS_REACT["React.js"] || {}),
    ...(EXPAND_JS_REACT_NODE_CONTENT["React.js"] || {}),
  },
  "Node.js": {
    ...(DEEP_NODE_EXPRESS["Node.js"] || {}),
    ...(EXPAND_JS_REACT_NODE_CONTENT["Node.js"] || {}),
  },
  Python: {
    ...(DEEP_PYTHON_JAVA["Python"] || {}),
    ...(EXPAND_PYTHON_AI_CONTENT["Python"] || {}),
  },
  Java: {
    ...(DEEP_PYTHON_JAVA["Java"] || {}),
    ...EXPAND_JAVA_CONTENT,
  },
  "C Programming": {
    ...(DEEP_C_CPP["C Programming"] || {}),
    ...(EXPAND_C_CPP_CONTENT["C Programming"] || {}),
  },
  "C++ Programming": {
    ...(DEEP_C_CPP["C++ Programming"] || {}),
    ...(EXPAND_C_CPP_CONTENT["C++ Programming"] || {}),
  },
  "Artificial Intelligence (AI)": {
    ...(DEEP_UIUX_AI["Artificial Intelligence (AI)"] || {}),
    ...(EXPAND_PYTHON_AI_CONTENT["Artificial Intelligence (AI)"] || {}),
  },
};

function sqlEscape(val: string): string {
  return "'" + val.replace(/'/g, "''") + "'";
}

async function main() {
  // 1. Strict 100% coverage verification across all 14 domains / 173 topics
  const missing: string[] = [];
  let totalSpecs = 0;

  for (const spec of VINIX_CURRICULUM) {
    const courseContent = ALL_RICH_CONTENT[spec.title];
    for (const mod of spec.modules) {
      for (const topic of mod.topics) {
        totalSpecs++;
        const entry = courseContent?.[topic.title];
        if (!entry) {
          missing.push(`${spec.title} -> ${topic.title}`);
        } else if (
          !entry.introduction ||
          !entry.explanation ||
          entry.concepts.length < 3 ||
          entry.syntaxBlocks.length < 1 ||
          !entry.examples
        ) {
          missing.push(`INCOMPLETE: ${spec.title} -> ${topic.title}`);
        }
      }
    }
  }

  if (missing.length > 0) {
    console.error("Missing or incomplete topics:", missing);
    process.exit(1);
  }
  console.log(`Verified 100% rich content coverage across all ${VINIX_CURRICULUM.length} courses (${totalSpecs} topics)!`);

  // 2. Batch-update every Lesson & Assignment in Contabo PostgreSQL (1 SQL round-trip per course)
  let totalUpdated = 0;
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
    if (!course) {
      console.warn(`Course not found in DB: ${spec.slug}`);
      continue;
    }

    const lessonRows: string[] = [];
    const assignmentRows: string[] = [];

    for (let mIdx = 0; mIdx < spec.modules.length; mIdx++) {
      const modSpec = spec.modules[mIdx];
      const dbMod = course.modules[mIdx];
      if (!dbMod) continue;

      for (let tIdx = 0; tIdx < modSpec.topics.length; tIdx++) {
        const tSpec = modSpec.topics[tIdx];
        const dbTopic = dbMod.topics[tIdx];
        if (!dbTopic) continue;

        const c = ALL_RICH_CONTENT[spec.title][tSpec.title];
        const importantConceptsJson = JSON.stringify(c.concepts.map((x) => x.term));
        const objectivesJson = JSON.stringify(c.concepts.map((x) => x.detail));
        const codeExamples = c.syntaxBlocks.join("\n---BLOCK---\n");
        const starterCode = c.syntaxBlocks[0] || codeExamples;

        lessonRows.push(
          `(${sqlEscape(dbTopic.id)}, ${sqlEscape(c.introduction)}, ${sqlEscape(objectivesJson)}, ${sqlEscape(
            c.explanation
          )}, ${sqlEscape(importantConceptsJson)}, ${sqlEscape(c.examples)}, ${sqlEscape(
            c.practicalDemo
          )}, ${sqlEscape(codeExamples)}, ${sqlEscape(c.realWorldUseCases)}, ${sqlEscape(c.summary)}, ${sqlEscape(
            c.practicalDemo
          )})`
        );

        assignmentRows.push(
          `(${sqlEscape(dbTopic.id)}, ${sqlEscape(c.practicalDemo)}, ${sqlEscape(starterCode)})`
        );
      }
    }

    if (lessonRows.length > 0) {
      const lessonValues = lessonRows.join(", ");
      await prisma.$executeRawUnsafe(`
        UPDATE "Lesson" AS l
        SET
          "introduction" = v.intro,
          "objectives" = v.obj,
          "explanation" = v.expl,
          "importantConcepts" = v.concepts,
          "examples" = v.examples,
          "practicalDemo" = v.demo,
          "codeExamples" = v.code,
          "realWorldUseCases" = v.usecases,
          "summary" = v.summary,
          "practicalExercise" = v.exercise,
          "updatedAt" = NOW()
        FROM (VALUES ${lessonValues}) AS v(tid, intro, obj, expl, concepts, examples, demo, code, usecases, summary, exercise)
        WHERE l."topicId" = v.tid;
      `);

      const assignmentValues = assignmentRows.join(", ");
      await prisma.$executeRawUnsafe(`
        UPDATE "Assignment" AS a
        SET
          "instructions" = v.instr,
          "starterCode" = v.starter
        FROM (VALUES ${assignmentValues}) AS v(tid, instr, starter)
        WHERE a."topicId" = v.tid;
      `);
    }

    totalUpdated += lessonRows.length;
    console.log(`Updated ${spec.title}: ${lessonRows.length} rich lessons + assignments`);
  }

  console.log(`DONE! Updated ${totalUpdated} lessons across all ${VINIX_CURRICULUM.length} courses in PostgreSQL.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
