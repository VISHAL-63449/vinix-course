-- ============================================================================
-- 03. STUDENT COURSE ENROLLMENTS & COURSE/TOPIC PROGRESS
-- ============================================================================

CREATE TABLE IF NOT EXISTS "Enrollment" (
    "id"           TEXT PRIMARY KEY,
    "userId"       TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "courseId"     TEXT NOT NULL REFERENCES "Course"("id") ON DELETE CASCADE,
    "status"       TEXT NOT NULL DEFAULT 'ACTIVE', -- ACTIVE | COMPLETED
    "lastModuleId" TEXT,
    "lastTopicId"  TEXT,
    "enrolledAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt"  TIMESTAMP(3),
    UNIQUE ("userId", "courseId")
);
CREATE INDEX IF NOT EXISTS "Enrollment_userId_idx" ON "Enrollment"("userId");
CREATE INDEX IF NOT EXISTS "Enrollment_courseId_idx" ON "Enrollment"("courseId");

CREATE TABLE IF NOT EXISTS "Progress" (
    "id"                 TEXT PRIMARY KEY,
    "userId"             TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "courseId"           TEXT NOT NULL REFERENCES "Course"("id") ON DELETE CASCADE,
    "moduleId"           TEXT NOT NULL REFERENCES "Module"("id") ON DELETE CASCADE,
    "topicId"            TEXT NOT NULL REFERENCES "Topic"("id") ON DELETE CASCADE,
    "videoProgressSec"   INTEGER NOT NULL DEFAULT 0,
    "videoCompleted"     BOOLEAN NOT NULL DEFAULT FALSE,
    "lessonCompleted"    BOOLEAN NOT NULL DEFAULT FALSE,
    "practicalCompleted" BOOLEAN NOT NULL DEFAULT FALSE,
    "quizPassed"         BOOLEAN NOT NULL DEFAULT FALSE,
    "topicCompleted"     BOOLEAN NOT NULL DEFAULT FALSE,
    "updatedAt"          TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE ("userId", "topicId")
);
CREATE INDEX IF NOT EXISTS "Progress_user_course_idx" ON "Progress"("userId", "courseId");
CREATE INDEX IF NOT EXISTS "Progress_user_module_idx" ON "Progress"("userId", "moduleId");
