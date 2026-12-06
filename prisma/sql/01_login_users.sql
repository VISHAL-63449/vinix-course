-- ============================================================================
-- 01. LOGIN & USER ACCOUNTS (PostgreSQL - Contabo VPS)
-- ============================================================================

CREATE TABLE IF NOT EXISTS "User" (
    "id"           TEXT PRIMARY KEY,
    "name"         TEXT NOT NULL,
    "email"        TEXT NOT NULL UNIQUE,
    "passwordHash" TEXT NOT NULL,
    "role"         TEXT NOT NULL DEFAULT 'STUDENT', -- STUDENT | ADMIN
    "createdAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS "User_role_idx" ON "User"("role");
