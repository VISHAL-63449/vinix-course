import { PrismaClient } from "@prisma/client";

if (!process.env.VERCEL && !process.env.DATABASE_URL) {
  try {
    (process as any).loadEnvFile?.();
  } catch {
    // Ignore when .env is absent
  }
}

function getPooledDatabaseUrl(): string | undefined {
  const raw = process.env.DATABASE_URL;
  if (!raw) return undefined;
  try {
    const parsed = new URL(raw);
    // Keep per-process pool small so shared Contabo PostgreSQL max_connections never exhausts across Lambdas
    parsed.searchParams.set("connection_limit", process.env.VERCEL ? "2" : "4");
    if (!parsed.searchParams.has("pool_timeout")) {
      parsed.searchParams.set("pool_timeout", "30");
    }
    return parsed.toString();
  } catch {
    return raw;
  }
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const pooledUrl = getPooledDatabaseUrl();

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    ...(pooledUrl ? { datasources: { db: { url: pooledUrl } } } : {}),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
