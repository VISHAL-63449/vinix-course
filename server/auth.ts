import crypto from "crypto";
import bcrypt from "bcryptjs";
import type { Request, Response } from "express";
import { prisma } from "../src/lib/prisma";

const COOKIE_NAME = "vinix_session";

function getJwtSecret(): string {
  return process.env.JWT_SECRET || "vinix-tech-lms-super-secret-jwt-key-2026-prod";
}

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  mobileNumber?: string | null;
  role: "STUDENT" | "ADMIN";
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const nowSec = Math.floor(Date.now() / 1000);
  const body = Buffer.from(
    JSON.stringify({ ...payload, iat: nowSec, exp: nowSec + 60 * 60 * 24 * 7 })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getJwtSecret())
    .update(`${header}.${body}`)
    .digest("base64url");
  return `${header}.${body}.${sig}`;
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [header, body, sig] = parts;
    const expectedSig = crypto
      .createHmac("sha256", getJwtSecret())
      .update(`${header}.${body}`)
      .digest("base64url");
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (typeof payload.exp === "number" && payload.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }
    if (!payload.userId || !payload.email || !payload.role) return null;
    return {
      userId: String(payload.userId),
      email: String(payload.email),
      name: String(payload.name || ""),
      mobileNumber: payload.mobileNumber ? String(payload.mobileNumber) : null,
      role: payload.role === "ADMIN" ? "ADMIN" : "STUDENT",
    };
  } catch {
    return null;
  }
}

export async function setSessionCookie(res: Response, payload: SessionPayload): Promise<string> {
  const token = await createSessionToken(payload);
  const proto = String((res as any).req?.headers?.["x-forwarded-proto"] || "");
  const isHttps =
    process.env.COOKIE_SECURE === "true" || proto.includes("https") || Boolean((res as any).req?.secure);
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: isHttps ? "none" : "lax",
    secure: isHttps,
    path: "/",
    maxAge: 1000 * 60 * 60 * 24 * 7,
  });
  return token;
}

export function clearSessionCookie(res: Response) {
  const proto = String((res as any).req?.headers?.["x-forwarded-proto"] || "");
  const isHttps =
    process.env.COOKIE_SECURE === "true" || proto.includes("https") || Boolean((res as any).req?.secure);
  res.clearCookie(COOKIE_NAME, {
    path: "/",
    sameSite: isHttps ? "none" : "lax",
    secure: isHttps,
  });
}

export async function getSessionUser(req: Request) {
  const authHeader = req.headers.authorization;
  const bearerToken =
    typeof authHeader === "string" && authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : "";
  const token = req.cookies?.[COOKIE_NAME] || bearerToken;
  if (!token) return null;
  const payload = await verifySessionToken(token);
  if (!payload) return null;

  return {
    id: payload.userId,
    name: payload.name,
    email: payload.email,
    mobileNumber: payload.mobileNumber ?? null,
    role: payload.role,
  };
}

export async function requireUser(req: Request) {
  const user = await getSessionUser(req);
  if (!user) throw new Error("UNAUTHORIZED");
  return user;
}

export async function requireAdmin(req: Request) {
  const user = await requireUser(req);
  if (user.role !== "ADMIN") throw new Error("FORBIDDEN");
  return user;
}

export function sendApiError(res: Response, err: unknown) {
  if (err instanceof Error) {
    if (err.message === "UNAUTHORIZED") {
      return res.status(401).json({ error: "Authentication required" });
    }
    if (err.message === "FORBIDDEN") {
      return res.status(403).json({ error: "Admin access required" });
    }
    if (err.message === "COURSE_NOT_FOUND") {
      return res.status(404).json({ error: "Course not found" });
    }
    return res.status(400).json({ error: err.message });
  }
  return res.status(500).json({ error: "Internal server error" });
}
