-- ============================================================================
-- 05. TOPIC QUIZZES (5 Q), MODULE EXAMS (50 Q), FINAL EXAMS (100 Q) & BANKS
-- ============================================================================

CREATE TABLE IF NOT EXISTS "TopicQuiz" (
    "id"             TEXT PRIMARY KEY,
    "topicId"        TEXT NOT NULL UNIQUE REFERENCES "Topic"("id") ON DELETE CASCADE,
    "title"          TEXT NOT NULL,
    "totalQuestions" INTEGER NOT NULL DEFAULT 5,
    "passingScore"   INTEGER NOT NULL DEFAULT 4,
    "isPublished"    BOOLEAN NOT NULL DEFAULT TRUE,
    "createdAt"      TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "QuestionBank" (
    "id"        TEXT PRIMARY KEY,
    "courseId"  TEXT NOT NULL REFERENCES "Course"("id") ON DELETE CASCADE,
    "moduleId"  TEXT REFERENCES "Module"("id") ON DELETE CASCADE,
    "topicId"   TEXT REFERENCES "Topic"("id") ON DELETE CASCADE,
    "title"     TEXT NOT NULL,
    "scope"     TEXT NOT NULL DEFAULT 'MODULE',
    "status"    TEXT NOT NULL DEFAULT 'APPROVED',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "QuestionBank_course_mod_topic_idx" ON "QuestionBank"("courseId", "moduleId", "topicId");

CREATE TABLE IF NOT EXISTS "Question" (
    "id"           TEXT PRIMARY KEY,
    "bankId"       TEXT REFERENCES "QuestionBank"("id") ON DELETE SET NULL,
    "courseId"     TEXT NOT NULL REFERENCES "Course"("id") ON DELETE CASCADE,
    "moduleId"     TEXT REFERENCES "Module"("id") ON DELETE CASCADE,
    "topicId"      TEXT REFERENCES "Topic"("id") ON DELETE CASCADE,
    "scope"        TEXT NOT NULL DEFAULT 'MODULE_EXAM',
    "difficulty"   TEXT NOT NULL DEFAULT 'BASIC',
    "prompt"       TEXT NOT NULL,
    "optionsJson"  TEXT NOT NULL,
    "correctIndex" INTEGER NOT NULL,
    "explanation"  TEXT NOT NULL,
    "status"       TEXT NOT NULL DEFAULT 'APPROVED',
    "source"       TEXT NOT NULL DEFAULT 'MANUAL',
    "createdAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "Question_course_scope_status_idx" ON "Question"("courseId", "scope", "status");
CREATE INDEX IF NOT EXISTS "Question_module_scope_status_diff_idx" ON "Question"("moduleId", "scope", "status", "difficulty");
CREATE INDEX IF NOT EXISTS "Question_topic_scope_status_idx" ON "Question"("topicId", "scope", "status");

CREATE TABLE IF NOT EXISTS "QuizAttempt" (
    "id"              TEXT PRIMARY KEY,
    "userId"          TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "topicQuizId"     TEXT NOT NULL REFERENCES "TopicQuiz"("id") ON DELETE CASCADE,
    "topicId"         TEXT NOT NULL REFERENCES "Topic"("id") ON DELETE CASCADE,
    "questionIdsJson" TEXT NOT NULL,
    "optionOrderJson" TEXT NOT NULL,
    "answersJson"     TEXT,
    "score"           INTEGER NOT NULL DEFAULT 0,
    "total"           INTEGER NOT NULL DEFAULT 5,
    "passed"          BOOLEAN NOT NULL DEFAULT FALSE,
    "startedAt"       TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "submittedAt"     TIMESTAMP(3)
);
CREATE INDEX IF NOT EXISTS "QuizAttempt_userId_topicId_idx" ON "QuizAttempt"("userId", "topicId");

CREATE TABLE IF NOT EXISTS "ModuleExam" (
    "id"              TEXT PRIMARY KEY,
    "moduleId"        TEXT NOT NULL UNIQUE REFERENCES "Module"("id") ON DELETE CASCADE,
    "title"           TEXT NOT NULL,
    "totalQuestions"  INTEGER NOT NULL DEFAULT 50,
    "passingScore"    INTEGER NOT NULL DEFAULT 40,
    "durationMinutes" INTEGER NOT NULL DEFAULT 60,
    "maxRetakes"      INTEGER NOT NULL DEFAULT 5,
    "isPublished"     BOOLEAN NOT NULL DEFAULT FALSE,
    "createdAt"       TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "FinalExam" (
    "id"              TEXT PRIMARY KEY,
    "courseId"        TEXT NOT NULL UNIQUE REFERENCES "Course"("id") ON DELETE CASCADE,
    "title"           TEXT NOT NULL,
    "totalQuestions"  INTEGER NOT NULL DEFAULT 100,
    "passingScore"    INTEGER NOT NULL DEFAULT 80,
    "durationMinutes" INTEGER NOT NULL DEFAULT 120,
    "maxRetakes"      INTEGER NOT NULL DEFAULT 3,
    "isPublished"     BOOLEAN NOT NULL DEFAULT FALSE,
    "createdAt"       TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "ExamAttempt" (
    "id"                 TEXT PRIMARY KEY,
    "userId"             TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "courseId"           TEXT NOT NULL REFERENCES "Course"("id") ON DELETE CASCADE,
    "examType"           TEXT NOT NULL, -- MODULE | FINAL
    "moduleExamId"       TEXT REFERENCES "ModuleExam"("id") ON DELETE CASCADE,
    "finalExamId"        TEXT REFERENCES "FinalExam"("id") ON DELETE CASCADE,
    "questionIdsJson"    TEXT NOT NULL,
    "optionOrderJson"    TEXT NOT NULL,
    "answersJson"        TEXT NOT NULL DEFAULT '{}',
    "score"              INTEGER NOT NULL DEFAULT 0,
    "total"              INTEGER NOT NULL DEFAULT 50,
    "passed"             BOOLEAN NOT NULL DEFAULT FALSE,
    "topicBreakdownJson" TEXT,
    "status"             TEXT NOT NULL DEFAULT 'IN_PROGRESS', -- IN_PROGRESS | SUBMITTED | EXPIRED
    "startedAt"          TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt"          TIMESTAMP(3) NOT NULL,
    "savedAt"            TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "submittedAt"        TIMESTAMP(3)
);
CREATE INDEX IF NOT EXISTS "ExamAttempt_user_course_type_idx" ON "ExamAttempt"("userId", "courseId", "examType");
