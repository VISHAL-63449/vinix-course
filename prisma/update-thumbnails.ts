import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const THUMBNAILS: Record<string, string> = {
  html: "/images/courses/html.png",
  css: "/images/courses/css.png",
  javascript: "/images/courses/javascript.png",
  reactjs: "/images/courses/react.png",
  mongodb: "/images/courses/mongodb.png",
  sql: "/images/courses/sql.png",
  python: "/images/courses/python.png",
  java: "/images/courses/java.png",
  "c-programming": "/images/courses/c.png",
  "cpp-programming": "/images/courses/cpp.png",
  nodejs: "/images/courses/node.png",
  expressjs: "/images/courses/express.png",
  "ui-ux-design": "/images/courses/ui.png",
  "artificial-intelligence": "/images/courses/ai.png",
};

async function main() {
  for (const [slug, thumbnail] of Object.entries(THUMBNAILS)) {
    await prisma.course.updateMany({ where: { slug }, data: { thumbnail } });
    console.log(`Updated thumbnail for ${slug}: ${thumbnail}`);
  }
  console.log("All 14 course thumbnails updated in Contabo PostgreSQL!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
