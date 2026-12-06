-- ============================================================================
-- 04. PRACTICAL TASKS, ASSIGNMENTS & STUDENT SUBMISSIONS
-- ============================================================================

CREATE TABLE IF NOT EXISTS "Assignment" (
    "id"           TEXT PRIMARY KEY,
    "topicId"      TEXT NOT NULL REFERENCES "Topic"("id") ON DELETE CASCADE,
    "title"        TEXT NOT NULL,
    "instructions" TEXT NOT NULL,
    "starterCode"  TEXT,
    "createdAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "Assignment_topicId_idx" ON "Assignment"("topicId");

CREATE TABLE IF NOT EXISTS "StudentSubmission" (
    "id"           TEXT PRIMARY KEY,
    "assignmentId" TEXT NOT NULL REFERENCES "Assignment"("id") ON DELETE CASCADE,
    "userId"       TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "content"      TEXT NOT NULL,
    "code"         TEXT,
    "status"       TEXT NOT NULL DEFAULT 'SUBMITTED', -- SUBMITTED | REVIEWED
    "feedback"     TEXT,
    "submittedAt"  TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "StudentSubmission_user_assignment_idx" ON "StudentSubmission"("userId", "assignmentId");
