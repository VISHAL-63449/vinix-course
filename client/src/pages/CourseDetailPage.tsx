import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { assetUrl } from "@/lib/api";
import {
  UpiCertificateClaimCard,
  type CertificatePaymentRecord,
} from "@/components/UpiCertificateClaimCard";
import {
  Lock,
  CheckCircle2,
  PlayCircle,
  FileCheck,
  Award,
  ArrowRight,
  ArrowLeft,
  Clock,
  ShieldAlert,
  ChevronDown,
  Search,
  Layers,
  BookOpen,
  X,
} from "lucide-react";

interface TopicState {
  topicId: string;
  orderIndex: number;
  title: string;
  unlocked: boolean;
  lessonCompleted: boolean;
  practicalCompleted: boolean;
  quizPassed: boolean;
  topicCompleted: boolean;
  bestQuizScore: number | null;
}

interface ModuleState {
  moduleId: string;
  orderIndex: number;
  title: string;
  description: string;
  unlocked: boolean;
  allTopicsCompleted: boolean;
  examUnlocked: boolean;
  examPassed: boolean;
  bestExamScore: number | null;
  moduleExamId: string | null;
  examPublished: boolean;
  topics: TopicState[];
}

interface Progression {
  enrolled: boolean;
  progressPercent: number;
  completedModulesCount: number;
  totalModulesCount: number;
  completedTopicsCount: number;
  totalTopicsCount: number;
  finalExamUnlocked: boolean;
  finalExamPassed: boolean;
  finalExamId: string | null;
  finalExamPublished: boolean;
  bestFinalScore: number | null;
  certificateCode: string | null;
  lastTopicId: string | null;
  modules: ModuleState[];
}

interface CourseDetail {
  id: string;
  slug: string;
  title: string;
  description: string;
  thumbnail: string | null;
  category: string;
  level: string;
  finalExam: {
    id: string;
    title: string;
    totalQuestions: number;
    passingScore: number;
    durationMinutes: number;
  } | null;
  modules: {
    id: string;
    title: string;
    description: string;
    orderIndex: number;
    moduleExam: {
      id: string;
      title: string;
      totalQuestions: number;
      passingScore: number;
      durationMinutes: number;
    } | null;
    topics: {
      id: string;
      title: string;
      orderIndex: number;
    }[];
  }[];
}

export default function CourseDetailPage() {
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const cacheKey = `vinix_course_${slug}`;
  const initialCached = (() => {
    try {
      const raw = sessionStorage.getItem(cacheKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();

  const [course, setCourse] = useState<CourseDetail | null>(initialCached?.course || null);
  const [progression, setProgression] = useState<Progression | null>(
    initialCached?.progression || null
  );
  const [certPayment, setCertPayment] = useState<CertificatePaymentRecord | null>(
    initialCached?.certificatePayment || null
  );
  const [upiConfig, setUpiConfig] = useState<{ upiId: string; amountInr: number }>(
    initialCached?.upiConfig || { upiId: "vr271028-1@okhdfcbank", amountInr: 0 }
  );
  const [loading, setLoading] = useState(!initialCached?.course);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState("");
  const [chapterQuery, setChapterQuery] = useState("");
  const [openModuleIds, setOpenModuleIds] = useState<Record<string, boolean>>(() => {
    const firstMod = initialCached?.course?.modules?.[0]?.id;
    return firstMod ? { [firstMod]: true } : {};
  });

  async function load(silent = Boolean(initialCached?.course)) {
    if (!silent) setLoading(true);
    try {
      const res = await fetch(`/api/courses/${slug}`);
      const data = await res.json();
      if (!res.ok) {
        if (!silent) setError(data.error || "Course not found");
        return;
      }
      setCourse(data.course);
      setProgression(data.progression);
      setCertPayment(data.certificatePayment || null);
      if (data.upiConfig) setUpiConfig(data.upiConfig);
      try {
        sessionStorage.setItem(cacheKey, JSON.stringify(data));
      } catch {
        // Ignore storage limits
      }
      const mods = data.course?.modules || [];
      if (mods.length > 0 && Object.keys(openModuleIds).length === 0) {
        const defaultOpen: Record<string, boolean> = {};
        defaultOpen[mods[0].id] = true;
        setOpenModuleIds(defaultOpen);
      }
    } catch {
      if (!silent) setError("Failed to load course");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(`vinix_course_${slug}`);
      const cached = raw ? JSON.parse(raw) : null;
      if (cached?.course) {
        setCourse(cached.course);
        setProgression(cached.progression || null);
        setCertPayment(cached.certificatePayment || null);
        if (cached.upiConfig) setUpiConfig(cached.upiConfig);
        setLoading(false);
        const firstMod = cached.course.modules?.[0]?.id;
        if (firstMod) setOpenModuleIds({ [firstMod]: true });
        void load(true);
        return;
      }
    } catch {
      // Ignore storage error
    }
    void load(false);
  }, [slug]);

  async function handleEnroll() {
    if (!course) return;
    setEnrolling(true);
    setError("");
    try {
      const res = await fetch(`/api/courses/${course.id}/enroll`, { method: "POST" });
      if (res.status === 401) {
        navigate("/login");
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not enroll");
        return;
      }
      if (data.firstTopicId) {
        navigate(`/learn/${course.slug}/${data.firstTopicId}`);
      } else {
        await load();
      }
    } finally {
      setEnrolling(false);
    }
  }

  async function startModuleExam(moduleExamId: string) {
    setError("");
    const res = await fetch(`/api/exams/module/${moduleExamId}/start`, { method: "POST" });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Unable to start module exam");
      return;
    }
    sessionStorage.setItem(`vinix_exam_${data.attemptId}`, JSON.stringify(data));
    navigate(`/exam/${data.attemptId}`);
  }

  async function startFinalExam(finalExamId: string) {
    setError("");
    const res = await fetch(`/api/exams/final/${finalExamId}/start`, { method: "POST" });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Unable to start final exam");
      return;
    }
    sessionStorage.setItem(`vinix_exam_${data.attemptId}`, JSON.stringify(data));
    navigate(`/exam/${data.attemptId}`);
  }

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-4">
        <div className="h-40 rounded-2xl bg-slate-200 animate-pulse" />
        <div className="h-64 rounded-2xl bg-slate-200 animate-pulse" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-lg font-bold text-slate-800">{error || "Course not found"}</p>
        <Link to="/courses" className="text-red-600 text-sm font-semibold mt-3 inline-block">
          Back to Courses
        </Link>
      </div>
    );
  }

  const resumeTopicId =
    progression?.lastTopicId ||
    progression?.modules?.[0]?.topics?.[0]?.topicId ||
    course.modules?.[0]?.topics?.[0]?.id;

  const totalChapters = course.modules.reduce((acc, m) => acc + m.topics.length, 0);
  const estHours = Math.max(1.5, Math.round(totalChapters * 0.12 * 10) / 10).toFixed(1);
  const allExpanded =
    course.modules.length > 0 && course.modules.every((m) => Boolean(openModuleIds[m.id]));

  const toggleAllModules = () => {
    if (allExpanded) {
      setOpenModuleIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const m of course.modules) next[m.id] = true;
      setOpenModuleIds(next);
    }
  };

  const toggleModule = (id: string) => {
    setOpenModuleIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Clean Light-Theme VINIX Course Hero Card */}
        <div className="relative overflow-hidden bg-white text-slate-900 rounded-3xl p-6 sm:p-9 shadow-xl shadow-slate-900/5 border border-slate-200/90">
          <div className="pointer-events-none absolute -top-20 -right-12 w-72 h-72 rounded-full bg-rose-100/60 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-12 w-64 h-64 rounded-full bg-amber-50/70 blur-3xl" />
          <div className="relative space-y-6">
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-red-600 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to All Courses
            </Link>

            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-red-700">
                    {course.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700">
                    {course.level}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                    {totalChapters} Chapters • 100% Free
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                  {course.title}
                </h1>
                <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
                  {course.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-600 font-semibold">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <BookOpen className="w-3.5 h-3.5 text-red-600" />
                    {totalChapters} Interactive Chapters
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <Layers className="w-3.5 h-3.5 text-amber-600" />
                    {course.modules.length} Progressive Modules
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <Clock className="w-3.5 h-3.5 text-sky-600" />
                    ~{estHours} Hours Total
                  </span>
                </div>
              </div>
              {course.thumbnail && (
                <div className="w-full md:w-64 rounded-2xl p-1.5 bg-slate-50 border border-slate-200 shrink-0 shadow-md">
                  <img
                    src={assetUrl(course.thumbnail)}
                    alt={course.title}
                    className="w-full h-36 object-cover rounded-xl"
                  />
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              {!progression?.enrolled ? (
                <button
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 font-extrabold text-sm text-white inline-flex items-center gap-2 shadow-lg shadow-red-600/20 transition cursor-pointer"
                >
                  {enrolling ? "Enrolling..." : "Enroll Free & Start Chapter 1"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <>
                  {resumeTopicId && (
                    <Link
                      to={`/learn/${course.slug}/${resumeTopicId}`}
                      className="px-6 py-3 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 font-extrabold text-sm text-white inline-flex items-center gap-2 shadow-lg shadow-red-600/20 transition"
                    >
                      <PlayCircle className="w-4 h-4" />
                      Continue Learning
                    </Link>
                  )}
                  <div className="flex-1 min-w-[200px] max-w-xs bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5">
                    <div className="flex justify-between text-xs text-slate-600 mb-1.5">
                      <span>Course Progress</span>
                      <span className="font-extrabold text-slate-900">{progression.progressPercent}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
                        style={{ width: `${progression.progressPercent}%` }}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Syllabus Toolbar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-black text-slate-900">Complete Course Syllabus</h2>
            <p className="text-xs text-slate-500">
              Click any module header to expand chapters, labs, and 50-question module exams.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={chapterQuery}
                onChange={(e) => setChapterQuery(e.target.value)}
                placeholder="Filter chapters..."
                className="w-full pl-8 pr-8 py-2 rounded-full border border-slate-200 bg-slate-50 focus:bg-white text-xs focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              {chapterQuery && (
                <button
                  type="button"
                  onClick={() => setChapterQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={toggleAllModules}
              className="px-3.5 py-2 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 whitespace-nowrap cursor-pointer"
            >
              {allExpanded ? "Collapse All" : "Expand All"}
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <div className="space-y-5">
          {course.modules.map((mod, mIdx) => {
            const modState = progression?.modules.find((m) => m.moduleId === mod.id);
            const isUnlocked = progression?.enrolled ? Boolean(modState?.unlocked) : false;
            const query = chapterQuery.trim().toLowerCase();
            const visibleTopics = query
              ? mod.topics.filter((t) => t.title.toLowerCase().includes(query))
              : mod.topics;
            const isExpanded = query ? visibleTopics.length > 0 : Boolean(openModuleIds[mod.id]);

            if (query && visibleTopics.length === 0) return null;

            return (
              <div
                key={mod.id}
                className={`bg-white rounded-3xl border ${
                  isUnlocked ? "border-slate-200" : "border-slate-200/80"
                } shadow-xs overflow-hidden transition`}
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="w-full text-left p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition cursor-pointer"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-[11px] font-extrabold uppercase tracking-wider">
                        Module {mIdx + 1}
                      </span>
                      <span className="text-[11px] font-bold text-slate-500">
                        {mod.topics.length} Chapters
                      </span>
                      {modState?.examPassed && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Module Passed ({modState.bestExamScore}/50)
                        </span>
                      )}
                      {progression?.enrolled && !isUnlocked && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                          <Lock className="w-3 h-3" />
                          Locked
                        </span>
                      )}
                    </div>
                    <h2 className="text-lg sm:text-xl font-black text-slate-900 mt-1.5">
                      {mod.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{mod.description}</p>
                  </div>

                  <span
                    className={`w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 shrink-0 transition-transform ${
                      isExpanded ? "rotate-180 bg-slate-100" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {isExpanded && (
                  <>
                    <div className="divide-y divide-slate-100">
                      {visibleTopics.map((topic, tIdx) => {
                        const tState = modState?.topics.find((t) => t.topicId === topic.id);
                        const topicUnlocked = Boolean(tState?.unlocked);
                        const chapterNumber = mod.topics.findIndex((x) => x.id === topic.id) + 1;

                        return (
                          <div
                            key={topic.id}
                            className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 transition"
                          >
                            <div className="flex items-center gap-3">
                              {tState?.topicCompleted ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                              ) : topicUnlocked ? (
                                <PlayCircle className="w-5 h-5 text-red-600 shrink-0" />
                              ) : (
                                <Lock className="w-5 h-5 text-slate-400 shrink-0" />
                              )}
                              <div>
                                <p className="font-bold text-sm text-slate-900">
                                  Chapter {chapterNumber || tIdx + 1}: {topic.title}
                                </p>
                                <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500">
                                  <span>Study Guide + Worked Code + Practical Lab</span>
                                  <span>•</span>
                                  <span>5-Question Quiz (4/5 to pass)</span>
                                  {tState?.bestQuizScore !== null && tState?.bestQuizScore !== undefined && (
                                    <span
                                      className={`font-semibold ${
                                        tState.quizPassed ? "text-emerald-700" : "text-amber-700"
                                      }`}
                                    >
                                      • Best Quiz: {tState.bestQuizScore}/5
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            {topicUnlocked ? (
                              <Link
                                to={`/learn/${course.slug}/${topic.id}`}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs transition self-start sm:self-auto"
                              >
                                {tState?.topicCompleted ? "Review Chapter" : "Start Chapter"}
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            ) : (
                              <span className="text-xs font-medium text-slate-400">
                                {progression?.enrolled
                                  ? "Complete previous chapter"
                                  : "Enroll to unlock"}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {mod.moduleExam && (
                      <div className="px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                            <FileCheck className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-sm text-slate-900">{mod.moduleExam.title}</p>
                            <p className="text-xs text-slate-600 flex items-center gap-2 mt-0.5">
                              <span>50 MCQs • Pass: {mod.moduleExam.passingScore}/50 (80%)</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {mod.moduleExam.durationMinutes} min
                              </span>
                            </p>
                          </div>
                        </div>

                        {modState?.examUnlocked ? (
                          <button
                            onClick={() => startModuleExam(mod.moduleExam!.id)}
                            className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            {modState.examPassed ? "Retake Module Exam" : "Start 50-Question Exam"}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                            <Lock className="w-3.5 h-3.5" />
                            Complete all chapters &amp; quizzes to unlock
                          </span>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {course.finalExam && (
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">{course.finalExam.title}</h3>
                <p className="text-sm text-slate-600 mt-0.5">
                  100 MCQs • Passing Score: {course.finalExam.passingScore}/100 (80%) •{" "}
                  {course.finalExam.durationMinutes} minutes
                </p>
                {progression?.finalExamPassed && (
                  <p className="text-xs font-bold text-emerald-700 mt-1">
                    Passed! Score: {progression.bestFinalScore}/100
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {progression?.certificateCode && (
                <a
                  href={`/api/certificates/${progression.certificateCode}/pdf`}
                  className="px-4 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Award className="w-4 h-4" />
                  Download Certificate PDF
                </a>
              )}
              {progression?.finalExamUnlocked ? (
                <button
                  onClick={() => startFinalExam(course.finalExam!.id)}
                  className="px-5 py-2.5 rounded-full bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {progression.finalExamPassed
                    ? "Retake Final Exam"
                    : "Start 100-Question Final Exam"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-100 px-3.5 py-2 rounded-full">
                  <Lock className="w-3.5 h-3.5" />
                  Pass all Module Exams to unlock
                </span>
              )}
            </div>
          </div>
        )}
        {progression?.finalExamPassed && !progression?.certificateCode && (
          <UpiCertificateClaimCard
            courseId={course.id}
            courseTitle={course.title}
            upiId={upiConfig.upiId}
            amountInr={upiConfig.amountInr}
            payment={certPayment}
            onSuccess={() => void load(true)}
          />
        )}
      </div>
    </div>
  );
}
