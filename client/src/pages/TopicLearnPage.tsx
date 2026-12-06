import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  Sparkles,
  Send,
  X,
  XCircle,
  Lock,
  BookOpen,
  Search,
  Award,
  Copy,
  Check,
  PanelLeft,
  ChevronRight,
} from "lucide-react";
import { TEMP_VERIFY_BYPASS } from "@/lib/tempVerify";

interface QuizQuestion {
  id: string;
  prompt: string;
  difficulty: string;
  options: string[];
}

interface QuizReviewItem {
  questionId: string;
  prompt: string;
  options: string[];
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string;
}

function renderInlineFormatting(line: string) {
  const tokens = line.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("`") && tok.endsWith("`") && tok.length > 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-100 text-rose-700 font-mono text-[12px] border border-slate-200/80"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      return (
        <strong key={i} className="font-bold text-slate-900">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{tok}</span>;
  });
}

function RichLessonText({ text }: { text: string }) {
  const blocks = text.split(/\n\n+/);
  return (
    <div className="space-y-4">
      {blocks.map((block, bIdx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;
        const lines = trimmed.split("\n");

        if (lines[0].startsWith("### ")) {
          const heading = lines[0].replace(/^###\s+/, "");
          const rest = lines.slice(1);
          return (
            <div key={bIdx} className="pt-2 space-y-2.5">
              <h4 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
                <span className="w-1.5 h-4 rounded-full bg-red-600 inline-block" />
                {heading}
              </h4>
              {rest.length > 0 && <RichLessonBlockLines lines={rest} />}
            </div>
          );
        }

        if (/^Example\s+\d+/i.test(lines[0])) {
          const [titleLine, ...bodyLines] = lines;
          return (
            <div
              key={bIdx}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-2"
            >
              <p className="text-sm font-extrabold text-emerald-800">{titleLine}</p>
              {bodyLines.length > 0 && (
                <pre className="text-xs sm:text-[13px] font-mono bg-[#0b1220] text-slate-100 rounded-xl p-4 overflow-x-auto leading-relaxed">
                  <code>{bodyLines.join("\n")}</code>
                </pre>
              )}
            </div>
          );
        }

        return <RichLessonBlockLines key={bIdx} lines={lines} />;
      })}
    </div>
  );
}

function RichLessonBlockLines({ lines }: { lines: string[] }) {
  const isBulletList = lines.every((l) => /^[-*•]\s+/.test(l.trim()));
  if (isBulletList) {
    return (
      <ul className="space-y-2 pl-5 list-disc text-sm text-slate-700 leading-relaxed">
        {lines.map((l, idx) => (
          <li key={idx}>{renderInlineFormatting(l.trim().replace(/^[-*•]\s+/, ""))}</li>
        ))}
      </ul>
    );
  }
  return (
    <div className="space-y-2">
      {lines.map((l, idx) => {
        const t = l.trim();
        if (/^[-*•]\s+/.test(t)) {
          return (
            <p key={idx} className="text-sm text-slate-700 leading-relaxed pl-4">
              <span className="font-bold text-red-600 mr-2">•</span>
              {renderInlineFormatting(t.replace(/^[-*•]\s+/, ""))}
            </p>
          );
        }
        return (
          <p key={idx} className="text-sm text-slate-600 leading-relaxed">
            {renderInlineFormatting(l)}
          </p>
        );
      })}
    </div>
  );
}

export default function TopicLearnPage() {
  const { courseSlug = "", topicId = "" } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(
    () => (typeof window !== "undefined" ? window.innerWidth >= 1024 : true)
  );
  const [chapterFilter, setChapterFilter] = useState<"ALL" | "UNLOCKED">("ALL");
  const [topicSearch, setTopicSearch] = useState("");
  const activeTopicRef = useRef<HTMLAnchorElement | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const [solutionText, setSolutionText] = useState("");
  const [solutionCode, setSolutionCode] = useState("");
  const [submittingLab, setSubmittingLab] = useState(false);
  const [markingRead, setMarkingRead] = useState(false);

  const [quizOpen, setQuizOpen] = useState(false);
  const [quizAttemptId, setQuizAttemptId] = useState<string | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<{
    score: number;
    total: number;
    passed: boolean;
    passingScore: number;
    review: QuizReviewItem[];
  } | null>(null);
  const [quizLoading, setQuizLoading] = useState(false);

  async function loadTopic(silent = false) {
    if (!silent) setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/topics/${topicId}`);
      if (res.status === 401) {
        navigate("/login");
        return;
      }
      const json = await res.json();
      if (!res.ok) {
        if (!silent) setError(json.error || "Unable to load topic");
        return;
      }
      setData(json);
      try {
        sessionStorage.setItem(`vinix_topic_${topicId}`, JSON.stringify(json));
      } catch {
        // Ignore quota limits
      }
      if (json.course?.id) {
        try {
          sessionStorage.setItem("vinix_active_course_id", json.course.id);
        } catch {
          // Ignore storage errors
        }
      }
      if (json.topic?.assignments?.[0]?.starterCode) {
        setSolutionCode(json.topic.assignments[0].starterCode);
      }
    } catch {
      if (!silent) setError("Failed to load topic");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setQuizOpen(false);
    setQuizResult(null);
    setQuizAnswers({});
    try {
      const raw = sessionStorage.getItem(`vinix_topic_${topicId}`);
      const cached = raw ? JSON.parse(raw) : null;
      if (cached?.topic) {
        setData(cached);
        setLoading(false);
        if (cached.topic?.assignments?.[0]?.starterCode) {
          setSolutionCode(cached.topic.assignments[0].starterCode);
        }
        void loadTopic(true);
        return;
      }
    } catch {
      // Ignore cache read error
    }
    void loadTopic(false);
  }, [topicId]);

  async function updateProgress(payload: Record<string, unknown>) {
    await fetch(`/api/topics/${topicId}/progress`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    try {
      sessionStorage.removeItem("vinix_dashboard_cache_v3");
    } catch {
      // Ignore storage errors
    }
    await loadTopic();
  }

  // // TEMP_VERIFY_BYPASS_START: Mark topic + practical task + quiz done & auto-go next
  async function handleMarkAsReadAndNext() {
    if (markingRead) return;
    setMarkingRead(true);
    try {
      const res = await fetch(`/api/topics/${topicId}/progress`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonCompleted: true,
          practicalCompleted: true,
          completeAndNext: TEMP_VERIFY_BYPASS,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Could not mark topic as completed");
        return;
      }
      try {
        sessionStorage.removeItem("vinix_dashboard_cache_v3");
        sessionStorage.removeItem(`vinix_topic_${topicId}`);
        sessionStorage.removeItem(`vinix_course_${courseSlug}`);
        if (json.nextTopicId) {
          sessionStorage.removeItem(`vinix_topic_${json.nextTopicId}`);
        }
      } catch {
        // Ignore storage errors
      }
      if (TEMP_VERIFY_BYPASS && json.nextTopicId) {
        navigate(`/learn/${courseSlug}/${json.nextTopicId}`);
        return;
      }
      if (TEMP_VERIFY_BYPASS && json.courseCompleted) {
        navigate("/dashboard?tab=certificates");
        return;
      }
      await loadTopic();
    } finally {
      setMarkingRead(false);
    }
  }
  // // TEMP_VERIFY_BYPASS_END

  async function handleSubmitAssignment(e: FormEvent) {
    e.preventDefault();
    const assignmentId = data?.topic?.assignments?.[0]?.id;
    if (!assignmentId) return;
    setSubmittingLab(true);
    try {
      const res = await fetch(`/api/topics/${topicId}/assignment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assignmentId,
          content: solutionText,
          code: solutionCode,
        }),
      });
      if (res.ok) {
        setSolutionText("");
        await loadTopic();
      }
    } finally {
      setSubmittingLab(false);
    }
  }

  async function startQuiz() {
    setQuizLoading(true);
    setQuizResult(null);
    setQuizAnswers({});
    try {
      const res = await fetch(`/api/topics/${topicId}/quiz/start`, { method: "POST" });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Could not start quiz");
        return;
      }
      setQuizAttemptId(json.attemptId);
      setQuizQuestions(json.questions);
      setQuizOpen(true);
    } finally {
      setQuizLoading(false);
    }
  }

  async function submitQuiz() {
    if (!quizAttemptId) return;
    setQuizLoading(true);
    try {
      const res = await fetch(`/api/topics/${topicId}/quiz/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ attemptId: quizAttemptId, answers: quizAnswers }),
      });
      const json = await res.json();
      if (res.ok) {
        try {
          sessionStorage.removeItem("vinix_dashboard_cache_v3");
        } catch {
          // Ignore storage errors
        }
        setQuizResult(json);
        await loadTopic();
      }
    } finally {
      setQuizLoading(false);
    }
  }

  async function startModuleExam(moduleExamId: string) {
    const res = await fetch(`/api/exams/module/${moduleExamId}/start`, { method: "POST" });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || "Unable to start module exam");
      return;
    }
    sessionStorage.setItem(`vinix_exam_${json.attemptId}`, JSON.stringify(json));
    navigate(`/exam/${json.attemptId}`);
  }

  async function startFinalExam(finalExamId: string) {
    const res = await fetch(`/api/exams/final/${finalExamId}/start`, { method: "POST" });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || "Unable to start final exam");
      return;
    }
    sessionStorage.setItem(`vinix_exam_${json.attemptId}`, JSON.stringify(json));
    navigate(`/exam/${json.attemptId}`);
  }

  function handleCopyCode(text: string, idx: number) {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  }

  const allTopics = useMemo(() => {
    if (!data?.progression?.modules) return [];
    let counter = 0;
    const list: any[] = [];
    for (const mod of data.progression.modules) {
      for (const t of mod.topics) {
        counter += 1;
        list.push({
          ...t,
          globalIndex: counter,
          moduleTitle: mod.title,
          moduleId: mod.moduleId,
        });
      }
    }
    return list;
  }, [data]);

  const filteredTopics = useMemo(() => {
    const q = topicSearch.trim().toLowerCase();
    return allTopics.filter((t) => {
      if (chapterFilter === "UNLOCKED" && !t.unlocked) return false;
      if (q && !t.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [allTopics, chapterFilter, topicSearch]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const t = window.setTimeout(() => {
      activeTopicRef.current?.scrollIntoView({ block: "center", behavior: "auto" });
    }, 60);
    return () => window.clearTimeout(t);
  }, [sidebarOpen, topicId, chapterFilter]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 h-[520px] rounded-2xl bg-slate-200 animate-pulse" />
        <div className="lg:col-span-9 h-[520px] rounded-2xl bg-slate-200 animate-pulse" />
      </div>
    );
  }

  if (error || !data?.topic) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-lg font-bold text-rose-700">{error || "Topic unavailable"}</p>
        <Link
          to={`/courses/${courseSlug}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Course Syllabus
        </Link>
      </div>
    );
  }

  const { topic, topicState, progression, quizAttempts } = data;
  const lesson = topic.lesson;
  const objectives: string[] = lesson ? JSON.parse(lesson.objectives || "[]") : [];
  const concepts: string[] = lesson ? JSON.parse(lesson.importantConcepts || "[]") : [];

  const currentIdx = allTopics.findIndex((t) => t.topicId === topic.id);
  const prevTopic = currentIdx > 0 ? allTopics[currentIdx - 1] : null;
  const nextTopic = currentIdx >= 0 ? allTopics[currentIdx + 1] : null;
  const currentMod = progression.modules.find((m: any) => m.moduleId === topic.moduleId);
  const unlockedCount = allTopics.filter((t) => t.unlocked).length;

  // Split multi-block code examples if separated by ---BLOCK---
  const syntaxBlocks: string[] = lesson?.codeExamples
    ? lesson.codeExamples.split(/\n---BLOCK---\n/g).filter((s: string) => s.trim())
    : [];

  const sidebarContent = (
    <>
      <div className="p-4 border-b border-slate-100 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-800">
            <BookOpen className="w-4 h-4 text-blue-600" />
            CHAPTERS ({allTopics.length})
          </span>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold">
              {progression.progressPercent}% Done
            </span>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              aria-label="Close chapters menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all"
            style={{ width: `${progression.progressPercent}%` }}
          />
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setChapterFilter("ALL")}
            className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
              chapterFilter === "ALL"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All ({allTopics.length})
          </button>
          <button
            type="button"
            onClick={() => setChapterFilter("UNLOCKED")}
            className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
              chapterFilter === "UNLOCKED"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Unlocked ({unlockedCount})
          </button>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={topicSearch}
            onChange={(e) => setTopicSearch(e.target.value)}
            placeholder="Search chapters..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {filteredTopics.map((t: any) => {
          const isCurrent = t.topicId === topic.id;
          return t.unlocked ? (
            <Link
              key={t.topicId}
              ref={isCurrent ? activeTopicRef : undefined}
              to={`/learn/${courseSlug}/${t.topicId}`}
              onClick={() => {
                if (typeof window !== "undefined" && window.innerWidth < 1024) {
                  setSidebarOpen(false);
                }
              }}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs transition ${
                isCurrent
                  ? "bg-blue-50 text-blue-700 font-bold ring-1 ring-blue-200"
                  : "text-slate-700 hover:bg-slate-50 font-medium"
              }`}
            >
              {t.topicCompleted ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                    isCurrent ? "border-blue-600 bg-blue-600/10" : "border-slate-300"
                  }`}
                />
              )}
              <span className="truncate">
                {t.globalIndex}. {t.title}
              </span>
            </Link>
          ) : (
            <div
              key={t.topicId}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs text-slate-400"
            >
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {t.globalIndex}. {t.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom Assessment CTA inside Sidebar */}
      <div className="p-4 border-t border-slate-100 bg-white">
        {progression.finalExamUnlocked && progression.finalExamId ? (
          <button
            onClick={() => startFinalExam(progression.finalExamId)}
            className="w-full py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <Award className="w-4 h-4" />
            Take Final Quiz (100 Q)
          </button>
        ) : currentMod?.examUnlocked && currentMod?.moduleExamId ? (
          <button
            onClick={() => startModuleExam(currentMod.moduleExamId)}
            className="w-full py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <Award className="w-4 h-4" />
            Take Module Exam (50 Q)
          </button>
        ) : (
          <div className="w-full py-2.5 px-3 rounded-xl bg-rose-400/90 text-white text-xs font-bold inline-flex items-center justify-center gap-2 opacity-85">
            <Award className="w-4 h-4" />
            Complete Topics for Exam
          </div>
        )}
      </div>
    </>
  );

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-65px)] flex flex-col">
      {/* Top Breadcrumb Toolbar (Matching Reference Design) */}
      <div className="bg-white border-b border-slate-200 sticky top-[57px] lg:top-[61px] z-30">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-13 sm:h-14 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:p-2 rounded-lg border border-slate-200 lg:border-transparent bg-slate-50 lg:bg-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 cursor-pointer shrink-0 text-xs font-bold"
              title="Toggle Chapters"
            >
              <PanelLeft className="w-4 h-4" />
              <span className="lg:hidden">
                Chapters ({currentIdx + 1}/{allTopics.length})
              </span>
            </button>

            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 truncate">
              <Link to="/courses" className="hover:text-slate-900 font-medium">
                Courses
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              <Link to={`/courses/${courseSlug}`} className="hover:text-slate-900 font-medium truncate">
                {topic.module.course.title}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              <span className="font-bold text-slate-900 truncate">{topic.title}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={`/api/topics/${topic.id}/notes-pdf`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
            >
              <Download className="w-3.5 h-3.5 text-red-600" />
              PDF Notes
            </a>

            {progression.finalExamUnlocked && progression.finalExamId ? (
              <button
                onClick={() => startFinalExam(progression.finalExamId)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                Final Quiz
              </button>
            ) : currentMod?.examUnlocked && currentMod?.moduleExamId ? (
              <button
                onClick={() => startModuleExam(currentMod.moduleExamId)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                Module Exam
              </button>
            ) : (
              <a
                href="#topic-quiz"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold"
              >
                <Award className="w-3.5 h-3.5" />
                Topic Quiz
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Split Workspace: Left Curriculum Sidebar + Right Document Lesson Reader */}
      <div className="max-w-[1440px] w-full mx-auto flex-1 flex flex-col lg:flex-row">
        {/* DESKTOP LEFT SIDEBAR */}
        {sidebarOpen && (
          <aside className="hidden lg:flex lg:w-72 xl:w-80 bg-white border-r border-slate-200 flex-col shrink-0 lg:sticky lg:top-[117px] lg:h-[calc(100vh-117px)]">
            {sidebarContent}
          </aside>
        )}

        {/* MOBILE SLIDE-OVER CHAPTERS DRAWER (Does not push lesson off-screen) */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="relative z-10 w-[88vw] max-w-sm bg-white h-full flex flex-col shadow-2xl">
              {sidebarContent}
            </aside>
          </div>
        )}

        {/* RIGHT MAIN AREA: CLEAN LESSON READER (NO VIDEO PLAYER) */}
        <main className="flex-1 p-4 sm:p-8 lg:p-10 pb-24 lg:pb-10 overflow-y-auto">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Lesson Eyebrow & Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
              <div>
                <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-blue-600">
                  CHAPTER {currentIdx + 1} OF {allTopics.length} • {topic.module.title}
                </p>
                <h1 className="text-xl sm:text-3xl font-black text-slate-900 mt-1">
                  {topic.title}
                </h1>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={`/api/topics/${topic.id}/notes-pdf`}
                  className="sm:hidden px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-red-600" />
                  PDF Notes
                </a>
                {TEMP_VERIFY_BYPASS ? (
                  <button
                    type="button"
                    disabled={markingRead}
                    onClick={handleMarkAsReadAndNext}
                    className={`px-5 py-2.5 rounded-full text-sm font-bold inline-flex items-center gap-2 transition cursor-pointer shrink-0 shadow-sm ${
                      topicState?.topicCompleted
                        ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                        : "bg-[#0f8a5f] hover:bg-[#0c744f] text-white"
                    } disabled:opacity-60`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {markingRead
                      ? "Completing..."
                      : topicState?.topicCompleted
                      ? "Completed • Go Next →"
                      : "Mark as Read"}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => updateProgress({ lessonCompleted: true })}
                    className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition cursor-pointer shrink-0 ${
                      topicState?.lessonCompleted
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {topicState?.lessonCompleted ? "Chapter Done" : "Mark Chapter Done"}
                  </button>
                )}
              </div>
            </div>

            {/* White Lesson Content Card */}
            {lesson && (
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 sm:p-10 space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                    {currentIdx + 1}. {topic.title}
                  </h2>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                      {Math.max(
                        4,
                        Math.ceil(
                          `${lesson.introduction} ${lesson.explanation} ${lesson.examples}`
                            .split(/\s+/)
                            .filter(Boolean).length / 160
                        )
                      )}{" "}
                      min study guide
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
                      {syntaxBlocks.length} Syntax Blocks
                    </span>
                  </div>
                </div>

                {/* Introduction & Detailed Concept Guide */}
                <section className="space-y-4">
                  <h3 className="text-base font-extrabold text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
                    <span>📘</span> Introduction &amp; Core Theory
                  </h3>
                  <RichLessonText text={lesson.introduction} />
                  <RichLessonText text={lesson.explanation} />
                </section>

                {/* Key Concepts */}
                <section className="space-y-3">
                  <h3 className="text-base font-extrabold text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
                    <span>🧠</span> Key Concepts &amp; Rules ({concepts.length})
                  </h3>
                  <ul className="space-y-3 text-sm text-slate-700 list-disc pl-5">
                    {concepts.map((c, i) => (
                      <li key={i} className="leading-relaxed">
                        <strong className="text-slate-900">{c}:</strong>{" "}
                        <span className="text-slate-600">
                          {renderInlineFormatting(
                            objectives[i] || `Core concept covered in ${topic.title} of ${topic.module.course.title}.`
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Syntax Code Blocks */}
                {syntaxBlocks.length > 0 && (
                  <section className="space-y-4">
                    <h3 className="text-base font-extrabold text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
                      <span>💻</span> Syntax &amp; Code Reference
                    </h3>
                    {syntaxBlocks.map((block, idx) => (
                      <div
                        key={idx}
                        className="relative rounded-2xl bg-[#0b1220] text-slate-100 p-5 shadow-md overflow-x-auto"
                      >
                        <button
                          type="button"
                          onClick={() => handleCopyCode(block, idx)}
                          className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedIdx === idx ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              Copy
                            </>
                          )}
                        </button>
                        <pre className="text-xs sm:text-[13px] font-mono leading-relaxed pr-16">
                          <code>{block}</code>
                        </pre>
                      </div>
                    ))}
                  </section>
                )}

                {/* Examples & Practical Demonstration */}
                <section className="space-y-4">
                  <h3 className="text-base font-extrabold text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
                    <span>✅</span> Worked Examples &amp; Lab Walkthrough
                  </h3>
                  <RichLessonText text={lesson.examples} />
                  <div className="p-5 rounded-xl bg-blue-50/70 border border-blue-100 text-sm text-blue-950 space-y-2">
                    <RichLessonText text={lesson.practicalDemo} />
                  </div>
                </section>

                {/* Real-World Use Cases & Summary */}
                <section className="space-y-3">
                  <h3 className="text-base font-extrabold text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
                    <span>🌍</span> Real-World Use Cases &amp; Summary
                  </h3>
                  <RichLessonText text={lesson.realWorldUseCases} />
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 leading-relaxed">
                    <strong>Summary &amp; Key Takeaway:</strong>{" "}
                    {renderInlineFormatting(lesson.summary)}
                  </div>
                  <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs sm:text-sm text-amber-950 space-y-1.5">
                    <p className="font-extrabold text-amber-900">
                      🎯 Student Exam &amp; Interview Quick Checklist
                    </p>
                    <p className="text-amber-900/90">
                      Make sure you can explain <strong>{concepts.slice(0, 3).join(", ")}</strong>{" "}
                      with a concrete code snippet, avoid the pitfalls listed above, and score at
                      least <strong>4/5 (80%)</strong> on this chapter&apos;s quiz to unlock Chapter{" "}
                      {Math.min(allTopics.length, currentIdx + 2)}.
                    </p>
                  </div>
                </section>
              </div>
            )}

            {/* Practical Exercise Card */}
            {topic.assignments?.[0] && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-slate-900">
                    🛠️ {topic.assignments[0].title}
                  </h3>
                  {topicState?.practicalCompleted && (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                      Submitted ✓
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600">{topic.assignments[0].instructions}</p>
                <form onSubmit={handleSubmitAssignment} className="space-y-3">
                  <textarea
                    required
                    rows={2}
                    value={solutionText}
                    onChange={(e) => setSolutionText(e.target.value)}
                    placeholder="Briefly explain your implementation..."
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <textarea
                    rows={4}
                    value={solutionCode}
                    onChange={(e) => setSolutionCode(e.target.value)}
                    placeholder="Your code..."
                    className="w-full p-3 rounded-xl border border-slate-300 font-mono text-xs bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    disabled={submittingLab}
                    className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {submittingLab ? "Submitting..." : "Submit Practical Exercise"}
                  </button>
                </form>
              </div>
            )}

            {/* 5-Question Topic Quiz Card */}
            <div
              id="topic-quiz"
              className="bg-white rounded-2xl border border-blue-200 p-6 sm:p-8 shadow-xs space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                    Topic Quiz — 5 Questions (Score ≥ 4/5 to Unlock Next Topic)
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Randomized questions &amp; options. Explanations are revealed after submission.
                  </p>
                </div>
                <button
                  onClick={startQuiz}
                  disabled={quizLoading}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer shrink-0"
                >
                  {quizLoading ? "Loading..." : quizOpen ? "Restart Quiz" : "Start 5-Question Quiz"}
                </button>
              </div>

              {quizOpen && !quizResult && (
                <div className="space-y-4 pt-3 border-t border-slate-100">
                  {quizQuestions.map((q, idx) => (
                    <div key={q.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <p className="font-semibold text-sm text-slate-900">
                        {idx + 1}. {q.prompt}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => (
                          <label
                            key={optIdx}
                            className={`flex items-start gap-2.5 p-3 rounded-xl border text-sm cursor-pointer transition ${
                              quizAnswers[q.id] === optIdx
                                ? "bg-blue-50 border-blue-500 text-blue-950 font-medium"
                                : "bg-white border-slate-200 hover:border-slate-300"
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              checked={quizAnswers[q.id] === optIdx}
                              onChange={() =>
                                setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              }
                              className="mt-0.5"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={submitQuiz}
                    disabled={Object.keys(quizAnswers).length < 5 || quizLoading}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                  >
                    Submit Quiz ({Object.keys(quizAnswers).length}/5 Answered)
                  </button>
                </div>
              )}

              {quizResult && (
                <div className="space-y-4 pt-3 border-t border-slate-100">
                  <div
                    className={`p-4 rounded-xl border ${
                      quizResult.passed
                        ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                        : "bg-rose-50 border-rose-200 text-rose-900"
                    }`}
                  >
                    <p className="font-bold text-sm">
                      Score: {quizResult.score}/{quizResult.total} —{" "}
                      {quizResult.passed
                        ? "PASSED! Next topic is now unlocked."
                        : "FAILED (Need 4/5). Please retake the quiz."}
                    </p>
                  </div>

                  {quizResult.review.map((item, idx) => (
                    <div key={item.questionId} className="p-4 rounded-xl border border-slate-200 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-sm text-slate-900">
                          {idx + 1}. {item.prompt}
                        </p>
                        {item.isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-slate-600">
                        Your answer: <strong>{item.options[item.selectedIndex] ?? "None"}</strong>
                      </p>
                      {!item.isCorrect && (
                        <p className="text-xs text-emerald-700">
                          Correct answer: <strong>{item.options[item.correctIndex]}</strong>
                        </p>
                      )}
                      <p className="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg">
                        {item.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {quizAttempts?.length > 0 && (
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Attempt History
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quizAttempts.map((att: any) => (
                      <span
                        key={att.id}
                        className={`text-xs px-3 py-1 rounded-full font-semibold border ${
                          att.passed
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-rose-50 text-rose-700 border-rose-200"
                        }`}
                      >
                        {att.score}/{att.total} ({att.passed ? "Pass" : "Fail"})
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {TEMP_VERIFY_BYPASS && (
              <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold text-emerald-950">
                    Quick Verification Mode Active (Temp)
                  </p>
                  <p className="text-xs text-emerald-800">
                    Clicking <strong>Mark as Read</strong> completes this chapter &amp; practical task, skips exams, and automatically goes to the next step.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={markingRead}
                  onClick={handleMarkAsReadAndNext}
                  className="px-5 py-2.5 rounded-full bg-[#0f8a5f] hover:bg-[#0c744f] disabled:opacity-60 text-white text-sm font-bold inline-flex items-center gap-2 shadow-sm cursor-pointer transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {markingRead
                    ? "Completing..."
                    : nextTopic
                    ? "Mark as Read"
                    : "Mark as Read & Claim Certificate →"}
                </button>
              </div>
            )}

            {nextTopic && nextTopic.unlocked && (
              <div className="flex justify-end pb-6">
                <Link
                  to={`/learn/${courseSlug}/${nextTopic.topicId}`}
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold inline-flex items-center gap-2 shadow-sm"
                >
                  Next Lesson: {nextTopic.title}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* MOBILE STICKY BOTTOM QUICK-ACCESS BAR */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-slate-200 px-3 py-2.5 flex items-center justify-between gap-2 shadow-[0_-4px_20px_rgba(15,23,42,0.08)]">
        <div className="flex items-center gap-1.5 min-w-0">
          {prevTopic && prevTopic.unlocked && (
            <Link
              to={`/learn/${courseSlug}/${prevTopic.topicId}`}
              className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 shrink-0"
              aria-label="Previous chapter"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
          )}
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer truncate"
          >
            <BookOpen className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span className="truncate">
              Ch {currentIdx + 1}/{allTopics.length}
            </span>
          </button>
        </div>

        {TEMP_VERIFY_BYPASS ? (
          <button
            type="button"
            disabled={markingRead}
            onClick={handleMarkAsReadAndNext}
            className="px-4 py-2 rounded-full bg-[#0f8a5f] hover:bg-[#0c744f] disabled:opacity-60 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm cursor-pointer shrink-0"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {markingRead
              ? "Completing..."
              : nextTopic
              ? "Mark as Read"
              : "Finish & Claim →"}
          </button>
        ) : nextTopic && nextTopic.unlocked ? (
          <Link
            to={`/learn/${courseSlug}/${nextTopic.topicId}`}
            className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm shrink-0"
          >
            Next Lesson
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => updateProgress({ lessonCompleted: true })}
            className="px-4 py-2 rounded-full bg-[#0f8a5f] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm cursor-pointer shrink-0"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {topicState?.lessonCompleted ? "Done" : "Mark Done"}
          </button>
        )}
      </div>
    </div>
  );
}
