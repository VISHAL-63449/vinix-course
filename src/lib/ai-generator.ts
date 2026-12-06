export interface GeneratedQuestion {
  difficulty: "BASIC" | "CONCEPTUAL" | "PRACTICAL" | "SCENARIO";
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface GeneratedTopicPackage {
  courseTitle: string;
  moduleTitle: string;
  topicTitle: string;
  difficulty: string;
  introduction: string;
  objectives: string[];
  explanation: string;
  importantConcepts: string[];
  lessonScript: string;
  slides: { title: string; bullets: string[] }[];
  examples: string;
  practicalDemo: string;
  codeExamples: string;
  realWorldUseCases: string;
  assignment: {
    title: string;
    instructions: string;
    starterCode: string;
  };
  summary: string;
  pdfNotesMarkdown: string;
  topicQuizQuestions: GeneratedQuestion[];
  moduleBankQuestions: GeneratedQuestion[];
}

function buildCodeSnippet(courseTitle: string, topicTitle: string): string {
  const lower = courseTitle.toLowerCase();
  if (lower.includes("html")) {
    return `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <title>${topicTitle}</title>\n</head>\n<body>\n  <main>\n    <h1>${topicTitle}</h1>\n    <p>Semantic HTML5 demonstration for VINIX Technology.</p>\n  </main>\n</body>\n</html>`;
  }
  if (lower.includes("css")) {
    return `.vinix-card {\n  display: grid;\n  gap: 1rem;\n  padding: 1.5rem;\n  border-radius: 12px;\n  background: linear-gradient(135deg, #0f172a, #1e3a8a);\n  color: #f8fafc;\n}`;
  }
  if (lower.includes("python")) {
    return `# ${topicTitle} - Python Example\ndef analyze_topic(items: list[str]) -> dict[str, int]:\n    return {item: len(item) for item in items}\n\nprint(analyze_topic(["VINIX", "${topicTitle}"]))`;
  }
  if (lower.includes("java") && !lower.includes("javascript")) {
    return `// ${topicTitle} - Java Example\npublic class VinixDemo {\n    public static void main(String[] args) {\n        System.out.println("Mastering ${topicTitle} at VINIX Technology");\n    }\n}`;
  }
  if (lower.includes("c++")) {
    return `// ${topicTitle} - C++ Example\n#include <iostream>\n#include <string>\nint main() {\n    std::string topic = "${topicTitle}";\n    std::cout << "Learning " << topic << std::endl;\n    return 0;\n}`;
  }
  if (lower === "c programming" || lower.startsWith("c ")) {
    return `/* ${topicTitle} - C Example */\n#include <stdio.h>\nint main(void) {\n    printf("VINIX C Lab: %s\\n", "${topicTitle}");\n    return 0;\n}`;
  }
  if (lower.includes("sql")) {
    return `-- ${topicTitle} - SQL Example\nSELECT student_id, full_name, score\nFROM exam_results\nWHERE score >= 80\nORDER BY score DESC;`;
  }
  if (lower.includes("mongodb")) {
    return `// ${topicTitle} - MongoDB Query\ndb.enrollments.aggregate([\n  { $match: { status: "ACTIVE" } },\n  { $group: { _id: "$courseId", totalStudents: { $sum: 1 } } }\n]);`;
  }
  if (lower.includes("react")) {
    return `// ${topicTitle} - React Component\nexport function TopicBanner({ title }: { title: string }) {\n  return (\n    <section className="p-4 rounded-xl bg-slate-900 text-white">\n      <h2>{title}</h2>\n    </section>\n  );\n}`;
  }
  if (lower.includes("ui/ux")) {
    return `/* Design Token & Accessibility Spec for ${topicTitle} */\nContrast Ratio: >= 4.5:1 (WCAG AA)\nTouch Target: >= 44x44px\n8pt Spacing Scale: 8px, 16px, 24px, 32px`;
  }
  return `// ${topicTitle} - ${courseTitle} Example\nfunction runDemo(topic) {\n  return \`Executing \${topic} workflow in ${courseTitle}\`;\n}\nconsole.log(runDemo("${topicTitle}"));`;
}

export async function generateAICourseContent(params: {
  courseTitle: string;
  moduleTitle: string;
  topicTitle: string;
  difficulty: string;
  bankQuestionCount?: number;
}): Promise<GeneratedTopicPackage> {
  const { courseTitle, moduleTitle, topicTitle, difficulty, bankQuestionCount = 12 } = params;

  // 1. Optional live Google Gemini API integration if GEMINI_API_KEY is configured
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            generationConfig: { responseMimeType: "application/json" },
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `You are an expert curriculum architect for VINIX Technology. Return ONLY valid JSON matching fields: introduction, explanation (use ### subheadings and detailed multi-paragraph study notes), importantConcepts (6 strings), objectives (6 detailed explanations matching concepts), codeExamples (3 syntax blocks joined by \\n---BLOCK---\\n), examples (3 complete worked examples with outputs), practicalDemo, realWorldUseCases, summary, lessonScript, slides, assignment {title, instructions, starterCode}, pdfNotesMarkdown, topicQuizQuestions (5 items), moduleBankQuestions (${bankQuestionCount} items). Course: "${courseTitle}", Module: "${moduleTitle}", Topic: "${topicTitle}", Difficulty: "${difficulty}".`,
                  },
                ],
              },
            ],
          }),
        }
      );
      if (geminiRes.ok) {
        const gData = await geminiRes.json();
        const rawText = gData?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const parsed = JSON.parse(rawText);
          if (parsed?.topicQuizQuestions?.length === 5) {
            return { courseTitle, moduleTitle, topicTitle, difficulty, ...parsed };
          }
        }
      }
    } catch {
      // Fallback gracefully to OpenAI or rich local generator
    }
  }

  // 2. Optional live OpenAI API integration if OPENAI_API_KEY is configured
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (apiKey) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content:
                "You are an expert curriculum architect for VINIX Technology. Return valid JSON matching the exact requested educational structure with 5 unique topicQuizQuestions and moduleBankQuestions.",
            },
            {
              role: "user",
              content: `Generate a ${difficulty}-level lesson package for Course: "${courseTitle}", Module: "${moduleTitle}", Topic: "${topicTitle}" with ${bankQuestionCount} moduleBankQuestions distributed across BASIC, CONCEPTUAL, PRACTICAL, and SCENARIO difficulties.`,
            },
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const raw = data?.choices?.[0]?.message?.content;
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.topicQuizQuestions?.length === 5) {
            return {
              courseTitle,
              moduleTitle,
              topicTitle,
              difficulty,
              ...parsed,
            };
          }
        }
      }
    } catch {
      // Fallback gracefully to deterministic generator
    }
  }

  const codeSnippet = buildCodeSnippet(courseTitle, topicTitle);

  const topicQuizQuestions: GeneratedQuestion[] = [
    {
      difficulty: "BASIC",
      prompt: `[${topicTitle}] What is the primary purpose of ${topicTitle} in ${courseTitle}?`,
      options: [
        `To structure, implement, or optimize ${topicTitle.toLowerCase()} workflows cleanly and reliably`,
        `To bypass compiler or runtime validation checks`,
        `To replace all operating system kernel drivers`,
        `To disable error handling across the application`,
      ],
      correctIndex: 0,
      explanation: `${topicTitle} provides structured, maintainable mechanisms within ${courseTitle} for building reliable solutions.`,
    },
    {
      difficulty: "CONCEPTUAL",
      prompt: `[${topicTitle}] Which principle is most important when applying ${topicTitle} at the ${difficulty} level?`,
      options: [
        `Avoiding modular design and keeping all logic in one block`,
        `Following clear separation of concerns, predictable state/behavior, and edge-case handling`,
        `Hardcoding environment credentials directly inside source files`,
        `Ignoring performance and accessibility standards`,
      ],
      correctIndex: 1,
      explanation: `Clean separation of concerns and predictable edge-case handling are core best practices for ${topicTitle}.`,
    },
    {
      difficulty: "PRACTICAL",
      prompt: `[${topicTitle}] When implementing ${topicTitle} in a production ${courseTitle} project, what should you verify first?`,
      options: [
        `That all inputs, edge cases, and expected outputs are validated against requirements`,
        `That all automated tests are deleted before deployment`,
        `That every variable is named with a single random letter`,
        `That error messages are silently swallowed`,
      ],
      correctIndex: 0,
      explanation: `Validating inputs, edge cases, and expected outputs ensures your ${topicTitle} implementation works reliably in production.`,
    },
    {
      difficulty: "CONCEPTUAL",
      prompt: `[${topicTitle}] Why do teams standardize ${topicTitle} patterns across a ${courseTitle} codebase?`,
      options: [
        `To increase code duplication across modules`,
        `To improve readability, maintainability, and onboarding speed for engineers`,
        `To prevent version control systems from tracking changes`,
        `To force manual deployment without CI/CD`,
      ],
      correctIndex: 1,
      explanation: `Consistent ${topicTitle} patterns make the codebase easier to read, debug, and maintain.`,
    },
    {
      difficulty: "SCENARIO",
      prompt: `[${topicTitle}] A team notices regressions after modifying a ${topicTitle} component in ${courseTitle}. What is the best engineering response?`,
      options: [
        `Revert without investigating and never write tests`,
        `Isolate the failing behavior, write a targeted regression test, and fix the root cause`,
        `Disable logging and monitoring in production`,
        `Ask users to clear their browser cache permanently`,
      ],
      correctIndex: 1,
      explanation: `Isolating the issue, adding a regression test, and fixing the root cause prevents the bug from recurring.`,
    },
  ];

  const difficulties: Array<"BASIC" | "CONCEPTUAL" | "PRACTICAL" | "SCENARIO"> = [
    "BASIC",
    "CONCEPTUAL",
    "PRACTICAL",
    "SCENARIO",
  ];

  const moduleBankQuestions: GeneratedQuestion[] = Array.from(
    { length: bankQuestionCount },
    (_, idx) => {
      const diff = difficulties[idx % difficulties.length];
      return {
        difficulty: diff,
        prompt: `[${courseTitle} • ${topicTitle} • ${diff} #${idx + 1}] Which statement accurately describes a ${diff.toLowerCase()} aspect of ${topicTitle}?`,
        options: [
          `It applies ${courseTitle} standards for ${topicTitle} with predictable, testable behavior`,
          `It requires disabling all type and runtime checks`,
          `It is only valid when network connectivity is offline`,
          `It prohibits reusing modular functions or components`,
        ],
        correctIndex: 0,
        explanation: `In ${courseTitle}, ${topicTitle} relies on predictable, testable, and modular patterns.`,
      };
    }
  );

  return {
    courseTitle,
    moduleTitle,
    topicTitle,
    difficulty,
    introduction: `Welcome to ${topicTitle} in ${courseTitle} (${difficulty} Level). This lesson equips you with both foundational theory and hands-on engineering skills used in modern software teams.`,
    objectives: [
      `Understand the core architecture and role of ${topicTitle} in ${courseTitle}`,
      `Apply ${topicTitle} patterns to solve realistic ${difficulty.toLowerCase()}-level problems`,
      `Debug common pitfalls and follow industry best practices`,
      `Demonstrate mastery through practical exercises and the 5-question topic quiz`,
    ],
    explanation: `${topicTitle} is a critical building block within ${moduleTitle} of ${courseTitle}. At the ${difficulty} level, engineers focus on writing clean, composable, and maintainable implementations that handle both normal flows and edge cases gracefully. By understanding how data flows through ${topicTitle}, you can diagnose bottlenecks early and build scalable solutions.`,
    importantConcepts: [
      `Core syntax and mental model of ${topicTitle}`,
      `Input validation, error handling, and boundary conditions`,
      `Performance and maintainability trade-offs in ${courseTitle}`,
      `Testing and debugging strategies for ${topicTitle}`,
    ],
    lessonScript: `Instructor Script:\n1. Introduce ${topicTitle} and explain why it matters in ${courseTitle}.\n2. Walk through the core mental model and syntax.\n3. Demonstrate the live code example step-by-step.\n4. Highlight common mistakes and how to avoid them.\n5. Summarize key takeaways and transition to the practical exercise.`,
    slides: [
      {
        title: `Slide 1: What is ${topicTitle}?`,
        bullets: [
          `Part of ${moduleTitle} in ${courseTitle}`,
          `Solves key architectural and implementation challenges`,
          `Essential for ${difficulty}-level mastery`,
        ],
      },
      {
        title: `Slide 2: Core Principles & Best Practices`,
        bullets: [
          `Keep logic modular and single-purpose`,
          `Validate inputs and handle edge cases explicitly`,
          `Write clean, self-documenting code`,
        ],
      },
      {
        title: `Slide 3: Real-World Application`,
        bullets: [
          `Used in production web, backend, and enterprise systems`,
          `Pairs with automated testing and code review`,
        ],
      },
    ],
    examples: `Example 1: Standard implementation of ${topicTitle} showing clean structure.\nExample 2: Handling invalid or empty inputs safely in ${courseTitle}.`,
    practicalDemo: `Step 1: Set up a clean workspace file for ${topicTitle}.\nStep 2: Implement the core logic shown in the code demonstration.\nStep 3: Test with both valid and edge-case inputs and verify output.`,
    codeExamples: codeSnippet,
    realWorldUseCases: `Production engineering teams use ${topicTitle} in ${courseTitle} to build scalable user-facing features, reliable APIs, data pipelines, and automated workflows.`,
    assignment: {
      title: `Practical Lab: Implementing ${topicTitle}`,
      instructions: `Build a working ${courseTitle} solution demonstrating ${topicTitle} (${difficulty} level). Include input validation, clear output, and a brief explanation of your approach.`,
      starterCode: codeSnippet,
    },
    summary: `In this topic, you learned the fundamentals, practical patterns, and real-world applications of ${topicTitle} in ${courseTitle}. Complete the practical exercise and score at least 4/5 on the Topic Quiz to unlock the next topic.`,
    pdfNotesMarkdown: `# ${courseTitle} — ${topicTitle}\n\n## Module\n${moduleTitle}\n\n## Difficulty\n${difficulty}\n\n## Summary\nMaster ${topicTitle} with clean architecture, practical code, and verified assessments.`,
    topicQuizQuestions,
    moduleBankQuestions,
  };
}
