if (!process.env.VERCEL && !process.env.DATABASE_URL) {
  try {
    (process as any).loadEnvFile?.();
  } catch {
    // Ignore when .env is absent
  }
}
import express, { type NextFunction, type Request, type Response } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import fs from "fs";
import zlib from "zlib";
import {
  publicStudentRouter,
  refreshAuthUsersCache,
  refreshCoursesCache,
  refreshTopicContentCache,
} from "./routes/public-student";
import { adminRouter, refreshAdminOverviewCache } from "./routes/admin";
import { prisma } from "../src/lib/prisma";
import { getAllCourseStructures } from "../src/lib/progression";

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Promise Rejection:", reason);
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
});

export const app = express();
const PORT = Number(process.env.API_PORT || process.env.PORT || 3000);

// Lightweight gzip middleware for JSON & text payloads (>1KB) so bundles/APIs transfer 4x faster
app.use((req: Request, res: Response, next: NextFunction) => {
  const accept = req.headers["accept-encoding"] || "";
  if (!accept.includes("gzip")) return next();

  const origJson = res.json.bind(res);
  res.json = (body: any) => {
    const raw = JSON.stringify(body);
    if (raw.length < 1024) return origJson(body);
    try {
      const zipped = zlib.gzipSync(raw, { level: 6 });
      res.setHeader("Content-Encoding", "gzip");
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.setHeader("Vary", "Accept-Encoding");
      return res.send(zipped);
    } catch {
      return origJson(body);
    }
  };
  next();
});

app.use(
  cors({
    origin: (origin, cb) => cb(null, origin || true),
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());

// Serve uploaded media & static assets with aggressive browser caching for immutable images/assets
app.use("/uploads", express.static(path.join(process.cwd(), "public", "uploads"), { maxAge: "1d" }));
app.use("/images", express.static(path.join(process.cwd(), "public", "images"), { maxAge: "1d" }));

// Health check endpoint before DB guard
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ ok: true, dbConfigured: Boolean(process.env.DATABASE_URL) });
});

// Ensure DATABASE_URL is present before Prisma queries on serverless deployments
app.use("/api", (_req: Request, res: Response, next: NextFunction) => {
  if (!process.env.DATABASE_URL) {
    return res.status(500).json({
      error: "Database is not configured. Add DATABASE_URL in Vercel Project Settings -> Environment Variables.",
    });
  }
  next();
});

// API Routes
app.use("/api", publicStudentRouter);
app.use("/api/admin", adminRouter);

// API JSON error safety net
app.use("/api", (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Express API error:", err);
  const msg = err instanceof Error ? err.message : "Internal server error";
  if (!res.headersSent) {
    res.status(500).json({ error: msg });
  }
});

// Serve built Vite React SPA in non-serverless production if dist/ exists
const distDir = path.join(process.cwd(), "dist");
if (!process.env.VERCEL && fs.existsSync(distDir)) {
  app.use(
    "/assets",
    express.static(path.join(distDir, "assets"), { maxAge: "7d", immutable: true })
  );
  app.use(express.static(distDir, { maxAge: "1h" }));
  app.get("/{*splat}", (_req, res) => {
    res.setHeader("Cache-Control", "no-cache");
    res.sendFile(path.join(distDir, "index.html"));
  });
}

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`VINIX Express API running on http://localhost:${PORT}`);
    // Pre-warm all shared caches immediately on boot in staged sequence so DB pool stays fast
    void (async () => {
      await getAllCourseStructures().catch(() => {});
      await Promise.all([
        refreshCoursesCache(),
        refreshAuthUsersCache(),
        refreshTopicContentCache(),
      ]).catch(() => {});
      await refreshAdminOverviewCache().catch(() => {});
    })();

    // Keep remote Contabo PostgreSQL TCP socket warm
    setInterval(() => {
      prisma.$queryRaw`SELECT 1`.catch(() => {});
    }, 30_000);
  });
}

export default app;
