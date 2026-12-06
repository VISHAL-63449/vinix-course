import { PrismaClient } from "@prisma/client";

if (!process.env.VERCEL && !process.env.DATABASE_URL) {
  try {
    (process as any).loadEnvFile?.();
  } catch {
    // Ignore when .env is absent
  }
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
