-- ============================================================================
-- 06. CERTIFICATES, AI CONTENT GENERATOR & ADMIN SETTINGS
-- ============================================================================

CREATE TABLE IF NOT EXISTS "Certificate" (
    "id"              TEXT PRIMARY KEY,
    "certificateCode" TEXT NOT NULL UNIQUE,
    "userId"          TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "courseId"        TEXT NOT NULL REFERENCES "Course"("id") ON DELETE CASCADE,
    "studentName"     TEXT NOT NULL,
    "courseName"      TEXT NOT NULL,
    "score"           INTEGER NOT NULL,
    "total"           INTEGER NOT NULL,
    "issuedAt"        TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE ("userId", "courseId")
);
CREATE INDEX IF NOT EXISTS "Certificate_code_idx" ON "Certificate"("certificateCode");

CREATE TABLE IF NOT EXISTS "AIContent" (
    "id"          TEXT PRIMARY KEY,
    "courseId"    TEXT NOT NULL REFERENCES "Course"("id") ON DELETE CASCADE,
    "moduleId"    TEXT REFERENCES "Module"("id") ON DELETE CASCADE,
    "topicId"     TEXT REFERENCES "Topic"("id") ON DELETE CASCADE,
    "difficulty"  TEXT NOT NULL DEFAULT 'Beginner',
    "contentType" TEXT NOT NULL DEFAULT 'FULL_TOPIC_PACKAGE',
    "payloadJson" TEXT NOT NULL,
    "status"      TEXT NOT NULL DEFAULT 'PENDING', -- PENDING | APPROVED | REJECTED
    "createdById" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt"  TIMESTAMP(3)
);
CREATE INDEX IF NOT EXISTS "AIContent_status_course_idx" ON "AIContent"("status", "courseId");

CREATE TABLE IF NOT EXISTS "AdminSettings" (
    "id"        TEXT PRIMARY KEY,
    "key"       TEXT NOT NULL UNIQUE,
    "valueJson" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
