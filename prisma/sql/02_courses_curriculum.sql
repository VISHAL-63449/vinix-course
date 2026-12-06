-- ============================================================================
-- 02. COURSES, MODULES, TOPICS, LESSONS, VIDEOS & MATERIALS
-- ============================================================================

CREATE TABLE IF NOT EXISTS "Course" (
    "id"          TEXT PRIMARY KEY,
    "slug"        TEXT NOT NULL UNIQUE,
    "title"       TEXT NOT NULL UNIQUE,
    "description" TEXT NOT NULL,
    "thumbnail"   TEXT,
    "category"    TEXT NOT NULL DEFAULT 'Programming',
    "level"       TEXT NOT NULL DEFAULT 'Beginner to Advanced',
    "isPublished" BOOLEAN NOT NULL DEFAULT TRUE,
    "orderIndex"  INTEGER NOT NULL DEFAULT 0,
    "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "Course_isPublished_orderIndex_idx" ON "Course"("isPublished", "orderIndex");

CREATE TABLE IF NOT EXISTS "Module" (
    "id"          TEXT PRIMARY KEY,
    "courseId"    TEXT NOT NULL REFERENCES "Course"("id") ON DELETE CASCADE,
    "title"       TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "orderIndex"  INTEGER NOT NULL,
    "isPublished" BOOLEAN NOT NULL DEFAULT TRUE,
    "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE ("courseId", "orderIndex")
);
CREATE INDEX IF NOT EXISTS "Module_courseId_isPublished_idx" ON "Module"("courseId", "isPublished");

CREATE TABLE IF NOT EXISTS "Topic" (
    "id"          TEXT PRIMARY KEY,
    "moduleId"    TEXT NOT NULL REFERENCES "Module"("id") ON DELETE CASCADE,
    "title"       TEXT NOT NULL,
    "slug"        TEXT NOT NULL,
    "orderIndex"  INTEGER NOT NULL,
    "isPublished" BOOLEAN NOT NULL DEFAULT TRUE,
    "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE ("moduleId", "orderIndex")
);
CREATE INDEX IF NOT EXISTS "Topic_moduleId_isPublished_idx" ON "Topic"("moduleId", "isPublished");

CREATE TABLE IF NOT EXISTS "Lesson" (
    "id"                TEXT PRIMARY KEY,
    "topicId"           TEXT NOT NULL UNIQUE REFERENCES "Topic"("id") ON DELETE CASCADE,
    "introduction"      TEXT NOT NULL,
    "objectives"        TEXT NOT NULL,
    "explanation"       TEXT NOT NULL,
    "importantConcepts" TEXT NOT NULL,
    "examples"          TEXT NOT NULL,
    "practicalDemo"     TEXT NOT NULL,
    "codeExamples"      TEXT NOT NULL,
    "realWorldUseCases" TEXT NOT NULL,
    "summary"           TEXT NOT NULL,
    "practicalExercise" TEXT NOT NULL,
    "updatedAt"         TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "Video" (
    "id"          TEXT PRIMARY KEY,
    "topicId"     TEXT NOT NULL REFERENCES "Topic"("id") ON DELETE CASCADE,
    "title"       TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "url"         TEXT NOT NULL,
    "durationSec" INTEGER NOT NULL DEFAULT 600,
    "isUploaded"  BOOLEAN NOT NULL DEFAULT FALSE,
    "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "Video_topicId_idx" ON "Video"("topicId");

CREATE TABLE IF NOT EXISTS "LearningMaterial" (
    "id"              TEXT PRIMARY KEY,
    "topicId"         TEXT NOT NULL REFERENCES "Topic"("id") ON DELETE CASCADE,
    "title"           TEXT NOT NULL,
    "type"            TEXT NOT NULL DEFAULT 'PDF',
    "fileUrl"         TEXT,
    "contentMarkdown" TEXT,
    "createdAt"       TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "LearningMaterial_topicId_idx" ON "LearningMaterial"("topicId");
