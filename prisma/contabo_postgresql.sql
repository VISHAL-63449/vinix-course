-- ============================================================================
-- VINIX TECHNOLOGY ONLINE LEARNING PLATFORM — POSTGRESQL SCHEMA (CONTABO VPS)
-- Run inside database: vinix_lms
-- ============================================================================

-- 1. USERS (Login & Role-Based Access: STUDENT | ADMIN)
CREATE TABLE IF NOT EXISTS "User" (
    "id"           TEXT PRIMARY KEY,
    "name"         TEXT NOT NULL,
    "email"        TEXT NOT NULL UNIQUE,
    "passwordHash" TEXT NOT NULL,
    "role"         TEXT NOT NULL DEFAULT 'STUDENT',
    "createdAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "User_role_idx" ON "User"("role");

-- 2. COURSES (14 Initial Independent Courses + Unlimited Future Courses)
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

-- 3. ENROLLMENTS (Student Course Enrollment & Resume Tracking)
CREATE TABLE IF NOT EXISTS "Enrollment" (
    "id"           TEXT PRIMARY KEY,
    "userId"       TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "courseId"     TEXT NOT NULL REFERENCES "Course"("id") ON DELETE CASCADE,
    "status"       TEXT NOT NULL DEFAULT 'ACTIVE',
    "lastModuleId" TEXT,
    "lastTopicId"  TEXT,
    "enrolledAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt"  TIMESTAMP(3),
    UNIQUE ("userId", "courseId")
);
CREATE INDEX IF NOT EXISTS "Enrollment_userId_idx" ON "Enrollment"("userId");
CREATE INDEX IF NOT EXISTS "Enrollment_courseId_idx" ON "Enrollment"("courseId");

-- 4. MODULES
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

-- 5. TOPICS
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

-- 6. LESSONS (Full Topic Content Structure)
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

-- 7. VIDEOS (Video Learning System)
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

-- 8. LEARNING MATERIALS (PDF Notes, Slides, Resources)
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

-- 9. TOPIC QUIZZES (Exactly 5 Questions, 4/5 = 80% Pass)
CREATE TABLE IF NOT EXISTS "TopicQuiz" (
    "id"             TEXT PRIMARY KEY,
    "topicId"        TEXT NOT NULL UNIQUE REFERENCES "Topic"("id") ON DELETE CASCADE,
    "title"          TEXT NOT NULL,
    "totalQuestions" INTEGER NOT NULL DEFAULT 5,
    "passingScore"   INTEGER NOT NULL DEFAULT 4,
    "isPublished"    BOOLEAN NOT NULL DEFAULT TRUE,
    "createdAt"      TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 10. QUESTION BANKS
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

-- 11. QUESTIONS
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

-- 12. QUIZ ATTEMPTS (5-Question Topic Quiz History)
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

-- 13. MODULE EXAMS (50 Questions, 40/50 = 80% Pass)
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

-- 14. FINAL EXAMS (100 Questions, 80/100 = 80% Pass)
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

-- 15. EXAM ATTEMPTS (Module & Final Exam Sessions + Timer + Auto-Save)
CREATE TABLE IF NOT EXISTS "ExamAttempt" (
    "id"                 TEXT PRIMARY KEY,
    "userId"             TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "courseId"           TEXT NOT NULL REFERENCES "Course"("id") ON DELETE CASCADE,
    "examType"           TEXT NOT NULL,
    "moduleExamId"       TEXT REFERENCES "ModuleExam"("id") ON DELETE CASCADE,
    "finalExamId"        TEXT REFERENCES "FinalExam"("id") ON DELETE CASCADE,
    "questionIdsJson"    TEXT NOT NULL,
    "optionOrderJson"    TEXT NOT NULL,
    "answersJson"        TEXT NOT NULL DEFAULT '{}',
    "score"              INTEGER NOT NULL DEFAULT 0,
    "total"              INTEGER NOT NULL DEFAULT 50,
    "passed"             BOOLEAN NOT NULL DEFAULT FALSE,
    "topicBreakdownJson" TEXT,
    "status"             TEXT NOT NULL DEFAULT 'IN_PROGRESS',
    "startedAt"          TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt"          TIMESTAMP(3) NOT NULL,
    "savedAt"            TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "submittedAt"        TIMESTAMP(3)
);
CREATE INDEX IF NOT EXISTS "ExamAttempt_user_course_type_idx" ON "ExamAttempt"("userId", "courseId", "examType");

-- 16. ASSIGNMENTS & PRACTICAL TASKS
CREATE TABLE IF NOT EXISTS "Assignment" (
    "id"           TEXT PRIMARY KEY,
    "topicId"      TEXT NOT NULL REFERENCES "Topic"("id") ON DELETE CASCADE,
    "title"        TEXT NOT NULL,
    "instructions" TEXT NOT NULL,
    "starterCode"  TEXT,
    "createdAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "Assignment_topicId_idx" ON "Assignment"("topicId");

-- 17. STUDENT SUBMISSIONS (Practical Task Submissions)
CREATE TABLE IF NOT EXISTS "StudentSubmission" (
    "id"           TEXT PRIMARY KEY,
    "assignmentId" TEXT NOT NULL REFERENCES "Assignment"("id") ON DELETE CASCADE,
    "userId"       TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "content"      TEXT NOT NULL,
    "code"         TEXT,
    "status"       TEXT NOT NULL DEFAULT 'SUBMITTED',
    "feedback"     TEXT,
    "submittedAt"  TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "StudentSubmission_user_assignment_idx" ON "StudentSubmission"("userId", "assignmentId");

-- 18. PROGRESS (Video, Lesson, Practical Task & Topic Completion Tracking)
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

-- 19. CERTIFICATES (Issued Upon Passing 100-Question Final Exam)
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

-- 20. AI CONTENT QUEUE (Pending Admin Approval)
CREATE TABLE IF NOT EXISTS "AIContent" (
    "id"          TEXT PRIMARY KEY,
    "courseId"    TEXT NOT NULL REFERENCES "Course"("id") ON DELETE CASCADE,
    "moduleId"    TEXT REFERENCES "Module"("id") ON DELETE CASCADE,
    "topicId"     TEXT REFERENCES "Topic"("id") ON DELETE CASCADE,
    "difficulty"  TEXT NOT NULL DEFAULT 'Beginner',
    "contentType" TEXT NOT NULL DEFAULT 'FULL_TOPIC_PACKAGE',
    "payloadJson" TEXT NOT NULL,
    "status"      TEXT NOT NULL DEFAULT 'PENDING',
    "createdById" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt"  TIMESTAMP(3)
);
CREATE INDEX IF NOT EXISTS "AIContent_status_course_idx" ON "AIContent"("status", "courseId");

-- 21. ADMIN SETTINGS
CREATE TABLE IF NOT EXISTS "AdminSettings" (
    "id"        TEXT PRIMARY KEY,
    "key"       TEXT NOT NULL UNIQUE,
    "valueJson" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
