import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { assetUrl, fetchJson, setAuthToken } from "@/lib/api";
import { UpiCertificateClaimCard } from "@/components/UpiCertificateClaimCard";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Compass,
  Copy,
  CreditCard,
  Crown,
  Download,
  Flag,
  GraduationCap,
  Instagram,
  Layers,
  LayoutDashboard,
  ListChecks,
  Lock,
  LogOut,
  MessageCircle,
  MessageSquare,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Target,
  User as UserIcon,
} from "lucide-react";

const DASHBOARD_CACHE_KEY = "vinix_dashboard_cache_v3";

function readCachedDashboard(): any | null {
  try {
    const raw = sessionStorage.getItem(DASHBOARD_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.user ? parsed : null;
  } catch {
    return null;
  }
}

function getInitials(name: string): string {
  const parts = String(name || "VN").trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return parts[0].slice(0, 2).toUpperCase();
}

export default function StudentDashboardPage() {
  const cached = readCachedDashboard();
  const [data, setData] = useState<any>(cached);
  const [loading, setLoading] = useState(!cached);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(() => {
    try {
      return sessionStorage.getItem("vinix_active_course_id") || "";
    } catch {
      return "";
    }
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const rightPaneRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  const activeTab = searchParams.get("tab") || "overview";

  const [loadError, setLoadError] = useState("");

  async function loadDashboard(silent = Boolean(cached)) {
    if (!silent) setLoading(true);
    setLoadError("");
    const res = await fetchJson<any>("/api/student/dashboard", undefined, 2);
    if (res.status === 401) {
      sessionStorage.removeItem(DASHBOARD_CACHE_KEY);
      sessionStorage.removeItem("vinix_auth_user");
      navigate("/login");
      return;
    }
    if (!res.ok || !res.data?.user) {
      if (!cached) {
        setLoadError(res.error || "Unable to load student dashboard.");
      }
      setLoading(false);
      return;
    }
    setData(res.data);
    try {
      sessionStorage.setItem(DASHBOARD_CACHE_KEY, JSON.stringify(res.data));
      sessionStorage.setItem("vinix_auth_user", JSON.stringify(res.data.user));
    } catch {
      // Ignore storage limits
    }
    setLoading(false);
  }

  useEffect(() => {
    void loadDashboard();
  }, [navigate]);

  const enrolledCourses = data?.enrolledCourses ?? [];

  const activeCourseIndex = useMemo(() => {
    if (!enrolledCourses.length) return 0;
    const idx = enrolledCourses.findIndex((c: any) => c.course.id === selectedCourseId);
    return idx >= 0 ? idx : 0;
  }, [enrolledCourses, selectedCourseId]);

  const activeCourse = enrolledCourses[activeCourseIndex] || null;

  function selectActiveCourse(courseId: string) {
    setSelectedCourseId(courseId);
    try {
      sessionStorage.setItem("vinix_active_course_id", courseId);
    } catch {
      // Ignore storage errors
    }
  }

  function cycleActiveCourse(delta: -1 | 1) {
    if (enrolledCourses.length <= 1) return;
    const nextIdx = (activeCourseIndex + delta + enrolledCourses.length) % enrolledCourses.length;
    selectActiveCourse(enrolledCourses[nextIdx].course.id);
  }

  const activeProg = activeCourse?.progression;
  const activeNextLessonUrl = useMemo(() => {
    if (!activeCourse || !activeProg) return "/courses";
    const flatTopics = (activeProg.modules || []).flatMap((m: any) => m.topics || []);
    const nextUnlocked =
      flatTopics.find((t: any) => t.unlocked && !t.topicCompleted) || flatTopics[0];
    const targetTopicId = flatTopics.some((t: any) => t.topicId === activeProg.lastTopicId)
      ? activeProg.lastTopicId
      : nextUnlocked?.topicId;
    return targetTopicId
      ? `/learn/${activeCourse.course.slug}/${targetTopicId}`
      : `/courses/${activeCourse.course.slug}`;
  }, [activeCourse, activeProg]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setAuthToken(null);
    try {
      sessionStorage.removeItem("vinix_auth_user");
      sessionStorage.removeItem("vinix_auth_checked_at");
      sessionStorage.removeItem("vinix_dashboard_cache_v2");
      sessionStorage.removeItem(DASHBOARD_CACHE_KEY);
      sessionStorage.removeItem("vinix_courses_cache_v2");
    } catch {
      // Ignore storage errors
    }
    navigate("/");
  }

  function switchTab(tab: string) {
    if (tab === "overview") {
      setSearchParams({});
    } else {
      setSearchParams({ tab });
    }
    rightPaneRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (loading) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-6">
        <div className="hidden lg:block w-64 h-[580px] rounded-3xl bg-slate-200 animate-pulse shrink-0" />
        <div className="flex-1 space-y-6">
          <div className="h-36 rounded-3xl bg-slate-200 animate-pulse" />
          <div className="h-24 rounded-2xl bg-slate-200 animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-20 rounded-2xl bg-slate-200 animate-pulse" />
            <div className="h-20 rounded-2xl bg-slate-200 animate-pulse" />
          </div>
          <div className="h-52 rounded-3xl bg-slate-200 animate-pulse" />
        </div>
      </div>
    );
  }

  if (!data || !data.user) {
    if (loadError) {
      return (
        <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
          <div className="bg-white rounded-3xl border border-rose-200 p-8 shadow-sm space-y-3">
            <p className="text-base font-extrabold text-rose-700">{loadError}</p>
            <button
              type="button"
              onClick={() => void loadDashboard(false)}
              className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer transition"
            >
              Retry Dashboard
            </button>
          </div>
        </div>
      );
    }
    return null;
  }

  const {
    user,
    quizResults = [],
    moduleExamResults = [],
    finalExamResults = [],
    certificates = [],
  } = data;

  const firstName = String(user.name || "Student").trim().split(/\s+/)[0];
  const studentIdBadge = `VNX-${String(user.id || "").slice(-6).toUpperCase()}`;

  const enrolledDateLabel = activeCourse?.enrolledAt
    ? new Date(activeCourse.enrolledAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Ready to Start";

  const activePercent: number = activeProg?.progressPercent ?? 0;

  const overallPercent =
    enrolledCourses.length > 0
      ? Math.round(
          enrolledCourses.reduce(
            (acc: number, item: any) => acc + (item.progression?.progressPercent ?? 0),
            0
          ) / enrolledCourses.length
        )
      : 0;

  const totalTopicsCompleted = enrolledCourses.reduce(
    (acc: number, item: any) => acc + (item.progression?.completedTopicsCount ?? 0),
    0
  );
  const totalTopicsAssigned = enrolledCourses.reduce(
    (acc: number, item: any) => acc + (item.progression?.totalTopicsCount ?? 0),
    0
  );
  const completedCoursesCount = enrolledCourses.filter(
    (item: any) => item.status === "COMPLETED" || item.progression?.certificateCode
  ).length;
  const quizAvgPercent =
    quizResults.length > 0
      ? Math.round(
          (quizResults.reduce((acc: number, q: any) => acc + q.score / (q.total || 5), 0) /
            quizResults.length) *
            100
        )
      : null;

  const ringPercent = activeCourse ? activePercent : overallPercent;
  const ringRadius = 26;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc - (ringPercent / 100) * ringCirc;

  const allModulesCleared =
    activeProg &&
    activeProg.totalModulesCount > 0 &&
    activeProg.completedModulesCount >= activeProg.totalModulesCount;
  const hasCert = Boolean(activeProg?.certificateCode);

  const activeTopicsDone = activeProg?.completedTopicsCount ?? 0;
  const activeTopicsTotal = activeProg?.totalTopicsCount ?? 0;

  const copyStudentId = () => {
    navigator.clipboard?.writeText(studentIdBadge);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1800);
  };

  return (
    <div className="bg-slate-50/80 min-h-[calc(100vh-61px)] lg:h-[calc(100vh-61px)] lg:overflow-hidden overflow-x-clip">
      <div className="w-full h-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-5 sm:gap-6">
        {/* LEFT STUDENT SIDEBAR (Fixed on Laptop) */}
        <aside
          className={`hidden lg:flex flex-col justify-between bg-white rounded-3xl border border-slate-200/90 shadow-xs my-5 transition-all duration-200 shrink-0 overflow-y-auto no-scrollbar ${
            sidebarCollapsed ? "w-20 p-3" : "w-64 p-3.5 2xl:p-4"
          }`}
        >
          <div className="space-y-3.5 2xl:space-y-5">
            {/* Sidebar User Mini Card */}
            <div
              className={`rounded-2xl border border-slate-100 bg-slate-50/70 p-3 ${
                sidebarCollapsed ? "flex justify-center" : "space-y-3"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-rose-600 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-sm shadow-red-500/25">
                  {getInitials(user.name)}
                </div>
                {!sidebarCollapsed && (
                  <div className="min-w-0">
                    <p className="text-xs font-black text-slate-900 truncate lowercase">
                      {firstName}
                    </p>
                    <p className="text-[10px] font-mono font-bold text-red-600 truncate">
                      {studentIdBadge}
                    </p>
                    <p className="text-[11px] font-semibold text-slate-500 truncate">
                      {activeCourse ? activeCourse.course.title : "No Course Enrolled"}
                    </p>
                  </div>
                )}
              </div>

              {!sidebarCollapsed && (
                <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 text-[10px]">
                  <span className="px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-700 font-bold">
                    {enrolledCourses.length > 0
                      ? `${enrolledCourses.length} Track${enrolledCourses.length > 1 ? "s" : ""}`
                      : "Student Account"}
                  </span>
                  <span
                    className={`font-bold flex items-center gap-1 ${
                      enrolledCourses.length > 0 ? "text-emerald-600" : "text-slate-400"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        enrolledCourses.length > 0 ? "bg-emerald-500" : "bg-slate-300"
                      }`}
                    />
                    {enrolledCourses.length > 0 ? "Active Track" : "Not Enrolled"}
                  </span>
                </div>
              )}
            </div>

            {/* WORKSPACE Nav */}
            <div className="space-y-1">
              {!sidebarCollapsed && (
                <p className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
                  Workspace
                </p>
              )}
              <button
                type="button"
                onClick={() => switchTab("overview")}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeTab === "overview"
                    ? "bg-[#0b101b] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Dashboard</span>}
              </button>

              <button
                type="button"
                onClick={() => switchTab("courses")}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeTab === "courses"
                    ? "bg-[#0b101b] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <ListChecks className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && (
                  <span className="flex-1 text-left flex items-center justify-between">
                    My Courses
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                        activeTab === "courses"
                          ? "bg-white/15 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {enrolledCourses.length}
                    </span>
                  </span>
                )}
              </button>
            </div>

            {/* ACADEMIC & RECORDS Nav */}
            <div className="space-y-1">
              {!sidebarCollapsed && (
                <p className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
                  Academic &amp; Records
                </p>
              )}

              <Link
                to="/courses"
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
              >
                <Compass className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Browse Courses</span>}
              </Link>

              <button
                type="button"
                onClick={() => switchTab("exams")}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeTab === "exams"
                    ? "bg-[#0b101b] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <ClipboardCheck className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Exams &amp; Quizzes</span>}
              </button>

              <button
                type="button"
                onClick={() => switchTab("certificates")}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeTab === "certificates"
                    ? "bg-[#0b101b] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Award className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && (
                  <span className="flex-1 text-left flex items-center justify-between">
                    Certificates
                    {certificates.length > 0 && (
                      <span className="px-1.5 py-0.5 rounded-md text-[10px] bg-emerald-100 text-emerald-700 font-extrabold">
                        {certificates.length}
                      </span>
                    )}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => switchTab("profile")}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeTab === "profile"
                    ? "bg-[#0b101b] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <UserIcon className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Profile &amp; ID Card</span>}
              </button>

              <Link
                to="/reviews"
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Reviews</span>}
              </Link>
            </div>
          </div>

          {/* Bottom Sidebar Progress Box + Collapse Footer */}
          <div className="space-y-3 pt-4">
            {!sidebarCollapsed && (
              <div className="rounded-2xl border border-rose-100 bg-gradient-to-b from-white to-rose-50/40 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-extrabold text-slate-900 flex items-center gap-1.5 truncate">
                    <Crown className="w-3.5 h-3.5 text-red-600 shrink-0" />
                    <span className="truncate">
                      {activeCourse ? activeCourse.course.title : "Start Track"}
                    </span>
                  </span>
                  <span className="font-black text-red-600 shrink-0">{ringPercent}%</span>
                </div>

                {enrolledCourses.length > 1 && (
                  <div className="flex items-center justify-between gap-1 bg-white/80 border border-rose-100 rounded-xl px-2 py-1 text-[10px]">
                    <button
                      type="button"
                      onClick={() => cycleActiveCourse(-1)}
                      aria-label="Previous enrolled course"
                      className="p-0.5 rounded-md hover:bg-rose-50 text-slate-600 hover:text-red-600 cursor-pointer transition"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-slate-600">
                      Swap Course ({activeCourseIndex + 1}/{enrolledCourses.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => cycleActiveCourse(1)}
                      aria-label="Next enrolled course"
                      className="p-0.5 rounded-md hover:bg-rose-50 text-slate-600 hover:text-red-600 cursor-pointer transition"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span>Chapters Progress</span>
                  <span className="font-extrabold text-slate-800">
                    {activeTopicsDone}/{activeTopicsTotal} Done
                  </span>
                </div>

                <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-500 transition-all duration-300"
                    style={{ width: `${ringPercent}%` }}
                  />
                </div>

                <Link
                  to={activeCourse ? activeNextLessonUrl : "/courses"}
                  className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm shadow-red-600/20 transition"
                >
                  <PlayCircle className="w-3.5 h-3.5" />
                  {activeCourse ? "Continue Learning" : "Explore Courses"}
                </Link>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-500">
              <button
                type="button"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="inline-flex items-center gap-1.5 font-semibold hover:text-slate-900 px-2 py-1 rounded-lg hover:bg-slate-100 transition cursor-pointer"
                title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
              >
                {sidebarCollapsed ? (
                  <ChevronRight className="w-4 h-4" />
                ) : (
                  <>
                    <span>Collapse Sidebar</span>
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

              {!sidebarCollapsed && (
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Logout"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-rose-50 transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN WORKSPACE (Scrollable on Laptop) */}
        <div
          ref={rightPaneRef}
          className="w-full flex-1 min-w-0 py-4 sm:py-6 lg:h-full lg:overflow-y-auto lg:pr-1 space-y-5 sm:space-y-6"
        >
          {/* Mobile Tab Bar */}
          <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
            {[
              { id: "overview", label: "Dashboard" },
              { id: "courses", label: `My Courses (${enrolledCourses.length})` },
              { id: "exams", label: "Exams" },
              { id: "certificates", label: "Certificates" },
              { id: "profile", label: "Profile" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => switchTab(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  activeTab === t.id
                    ? "bg-[#0b101b] text-white"
                    : "bg-white border border-slate-200 text-slate-600"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* 1. Welcome Hero Banner (Always Shown on Overview & Courses) */}
          {(activeTab === "overview" || activeTab === "courses") && (
            <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#120b10] via-[#1c0f15] to-[#340d17] text-white p-4 sm:p-7 shadow-xl w-full">
              <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-red-600/15 blur-2xl" />
              <div className="relative flex flex-col xl:flex-row xl:items-center justify-between gap-4 sm:gap-6">
                <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
                  <div className="relative shrink-0">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center text-lg sm:text-xl font-black tracking-tight shadow-lg shadow-red-600/30">
                      {getInitials(user.name)}
                    </div>
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#120b10]" />
                  </div>

                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-600 text-[10px] font-extrabold uppercase tracking-wider">
                        <Sparkles className="w-3 h-3" />
                        Welcome Student
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-amber-300">
                        {activeCourse ? activeCourse.course.title : "No Course Enrolled"}
                      </span>
                      {enrolledCourses.length > 1 && (
                        <div className="inline-flex items-center gap-1 bg-white/10 border border-white/15 rounded-full px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => cycleActiveCourse(-1)}
                            title="Previous Course"
                            className="p-0.5 rounded-full hover:bg-white/15 text-white cursor-pointer transition"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-[10px] font-bold text-slate-200 px-1">
                            {activeCourseIndex + 1}/{enrolledCourses.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => cycleActiveCourse(1)}
                            title="Next Course"
                            className="p-0.5 rounded-full hover:bg-white/15 text-white cursor-pointer transition"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                      Hi, <span className="text-rose-400">{firstName}!</span>
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-300">
                      Keep learning, keep growing with VINIX
                    </p>
                  </div>
                </div>

                {/* Live Metadata Glass Pill */}
                <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur px-4 sm:px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-red-500/15 text-rose-400 flex items-center justify-center shrink-0">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                        Enrolled On
                      </p>
                      <p className="text-xs font-extrabold text-white mt-0.5">
                        {enrolledDateLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 border-t sm:border-t-0 sm:border-l border-white/10 pt-3 sm:pt-0 sm:pl-4">
                    <span className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-300 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                        Tracks
                      </p>
                      <p className="text-xs font-extrabold text-white mt-0.5">
                        {enrolledCourses.length} Enrolled • {certificates.length} Cert
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 border-t sm:border-t-0 sm:border-l border-white/10 pt-3 sm:pt-0 sm:pl-4">
                    <span className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center shrink-0">
                      <Award className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                        Student ID
                      </p>
                      <p className="text-xs font-mono font-extrabold text-rose-300 mt-0.5 truncate">
                        {studentIdBadge}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Animated SVG Progress Ring */}
                <div className="flex xl:flex-col items-center justify-between sm:justify-start gap-3 xl:gap-1.5 shrink-0 pt-1 xl:pt-0">
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                      <circle
                        cx="32"
                        cy="32"
                        r={ringRadius}
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="5"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r={ringRadius}
                        fill="none"
                        stroke={ringPercent === 100 ? "#10b981" : "#ef4444"}
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={ringCirc}
                        strokeDashoffset={ringOffset}
                        className="transition-all duration-500"
                      />
                    </svg>
                    <span className="absolute text-xs font-black text-white">{ringPercent}%</span>
                  </div>
                  <span className="text-[11px] font-bold text-slate-300">Course Progress</span>
                </div>
              </div>

              {enrolledCourses.length > 1 && (
                <div className="relative mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mr-1">
                    Switch Progress View:
                  </span>
                  {enrolledCourses.map((c: any) => {
                    const isFocused = activeCourse?.course.id === c.course.id;
                    return (
                      <button
                        key={c.course.id}
                        type="button"
                        onClick={() => selectActiveCourse(c.course.id)}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                          isFocused
                            ? "bg-red-600 text-white shadow-sm shadow-red-600/30"
                            : "bg-white/10 text-slate-200 hover:bg-white/20"
                        }`}
                      >
                        {c.course.title}{" "}
                        <span className={isFocused ? "text-amber-200" : "text-slate-400"}>
                          ({c.progression.progressPercent}%)
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* OVERVIEW TAB EXCLUSIVE TOP BLOCKS: QUICK ACCESS + COMMUNITY + VERIFIED CALLOUT */}
          {activeTab === "overview" && (
            <>
              {/* 2. QUICK ACCESS Strip */}
              <section className="relative rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden">
                <div className="inline-block bg-gradient-to-r from-red-600 to-rose-700 text-white text-[10px] font-extrabold uppercase tracking-wider px-4 py-1 rounded-br-xl">
                  Quick Access
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 px-2 pb-3 pt-1">
                  <Link
                    to="/courses"
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-rose-50 text-red-600 flex items-center justify-center shrink-0">
                        <Compass className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-900">Browse Courses</p>
                        <p className="text-[11px] text-slate-500 truncate">
                          Explore 14 tech tracks
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-red-600 transition shrink-0" />
                  </Link>

                  <Link
                    to={activeCourse ? activeNextLessonUrl : "/courses"}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-rose-50 text-red-600 flex items-center justify-center shrink-0">
                        <BookOpen className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-900">
                          {activeCourse ? "Resume Lesson" : "Start Learning"}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {activeCourse
                            ? `${activeTopicsDone}/${activeTopicsTotal} chapters done`
                            : "Enroll in a course first"}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-red-600 transition shrink-0" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => switchTab("profile")}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl hover:bg-slate-50 transition group text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-rose-50 text-red-600 flex items-center justify-center shrink-0">
                        <CreditCard className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-900">Student ID Card</p>
                        <p className="text-[11px] text-slate-500 truncate">{studentIdBadge}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-red-600 transition shrink-0" />
                  </button>

                  {hasCert && activeProg?.certificateCode ? (
                    <a
                      href={`/api/certificates/${activeProg.certificateCode}/pdf`}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl hover:bg-emerald-50/60 transition group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                          <Award className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-slate-900">Certificate</p>
                          <p className="text-[11px] text-emerald-600 font-semibold truncate">
                            Download PDF
                          </p>
                        </div>
                      </div>
                      <Download className="w-4 h-4 text-emerald-500 shrink-0" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => switchTab("certificates")}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl hover:bg-slate-50 transition group text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-full bg-rose-50 text-red-600 flex items-center justify-center shrink-0">
                          <Award className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-slate-900">Certificates</p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {certificates.length > 0
                              ? `${certificates.length} earned`
                              : "Complete course to unlock"}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-red-600 transition shrink-0" />
                    </button>
                  )}
                </div>
              </section>

              {/* 3. Community & Instagram Dual Banners */}
              <section className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-4">
                <div className="rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white px-4 sm:px-6 py-4 shadow-md shadow-red-600/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                  <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                    <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-sm shrink-0">
                      <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-extrabold leading-snug">
                        Join Our Learning Community
                      </h2>
                      <p className="text-xs text-rose-100 leading-snug">
                        Get course updates, exam notices and support
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="self-start sm:self-center px-4 py-2 rounded-full bg-white hover:bg-rose-50 text-red-700 text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 shadow-xs transition"
                  >
                    Join Now <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-white via-white to-rose-50/80 border border-slate-200/90 px-4 sm:px-6 py-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                  <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                    <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shadow-sm shrink-0">
                      <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                        Follow Us on Instagram
                      </h2>
                      <p className="text-xs text-slate-500 leading-snug">
                        Stay connected for syntax cheat sheets &amp; latest updates
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="self-start sm:self-center px-4 py-2 rounded-full bg-white hover:bg-rose-50 border border-red-200 text-red-600 text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 transition"
                  >
                    Follow <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </section>

              {/* 4. Dynamic Live Status / Verified Credential Callout Strip */}
              <section
                className={`rounded-2xl border px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 shadow-xs ${
                  hasCert
                    ? "bg-gradient-to-r from-rose-50/70 via-white to-rose-50 border-emerald-200"
                    : "bg-gradient-to-r from-white via-rose-50/40 to-white border-slate-200/90"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      hasCert
                        ? "bg-emerald-500 text-white shadow-sm shadow-emerald-500/25"
                        : activeProg?.finalExamUnlocked
                        ? "bg-amber-500 text-white shadow-sm"
                        : "bg-red-600 text-white shadow-sm"
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-black text-slate-900">
                      {hasCert
                        ? "Course Completed & Certified!"
                        : activeProg?.finalExamUnlocked
                        ? `Final Exam Ready — ${activeCourse?.course.title}`
                        : activeCourse
                        ? `Active Learning Track — ${activeCourse.course.title}`
                        : "Ready to Start Learning"}
                    </p>
                    <p className="text-xs text-slate-600">
                      {hasCert
                        ? "Your module assessments and final certification exam are verified. Download your verified completion certificate!"
                        : activeProg?.finalExamUnlocked
                        ? "You cleared all modules! Take the 100-question Final Exam to unlock your MSME-verified certificate."
                        : activeCourse
                        ? `${activeTopicsDone} of ${activeTopicsTotal} chapters completed (${activePercent}%). Pass each 5-MCQ chapter quiz and module exam to advance.`
                        : "Browse our 14 structured programming and AI courses to enroll and unlock Lesson 1 immediately."}
                    </p>
                  </div>
                </div>

                {hasCert && activeProg?.certificateCode ? (
                  <a
                    href={`/api/certificates/${activeProg.certificateCode}/pdf`}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm shrink-0 transition"
                  >
                    <Download className="w-4 h-4" />
                    Download Certificate
                  </a>
                ) : activeCourse ? (
                  <Link
                    to={activeNextLessonUrl}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm shrink-0 transition"
                  >
                    <PlayCircle className="w-4 h-4" />
                    Continue Lesson
                  </Link>
                ) : (
                  <Link
                    to="/courses"
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm shrink-0 transition"
                  >
                    <Compass className="w-4 h-4" />
                    Explore Courses
                  </Link>
                )}
              </section>

              {/* 5. Live Student Analytics KPI Strip */}
              <section className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
                <div className="rounded-2xl bg-white border border-slate-200/90 border-t-[3px] border-t-red-500 p-3.5 sm:p-5 shadow-2xs flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                  <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-rose-50 text-red-600 flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 truncate">
                      Enrolled Courses
                    </p>
                    <p className="text-lg sm:text-xl font-black text-slate-900">{enrolledCourses.length}</p>
                    <p className="text-[10px] sm:text-[11px] text-slate-500 truncate">{completedCoursesCount} completed</p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/90 border-t-[3px] border-t-indigo-500 p-3.5 sm:p-5 shadow-2xs flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                  <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4 sm:w-5 sm:h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 truncate">
                      Chapters Done
                    </p>
                    <p className="text-lg sm:text-xl font-black text-slate-900">
                      {totalTopicsCompleted}
                      <span className="text-xs sm:text-sm font-bold text-slate-400">
                        /{totalTopicsAssigned}
                      </span>
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-slate-500 truncate">
                      {overallPercent}% mastery
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/90 border-t-[3px] border-t-emerald-500 p-3.5 sm:p-5 shadow-2xs flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                  <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 truncate">
                      Quiz Score
                    </p>
                    <p className="text-lg sm:text-xl font-black text-slate-900">
                      {quizAvgPercent !== null ? `${quizAvgPercent}%` : "—"}
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-slate-500 truncate">
                      {quizResults.length} taken
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/90 border-t-[3px] border-t-amber-500 p-3.5 sm:p-5 shadow-2xs flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                  <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 truncate">
                      Certificates
                    </p>
                    <p className="text-lg sm:text-xl font-black text-slate-900">{certificates.length}</p>
                    <p className="text-[10px] sm:text-[11px] text-slate-500 truncate">MSME verified</p>
                  </div>
                </div>
              </section>

              {/* 6. Course Learning Progress Stepper */}
              {activeCourse && activeProg && (
                <section className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <Flag className="w-4 h-4 text-red-600" />
                      <h2 className="text-base font-extrabold text-slate-900">
                        Course Progress — {activeCourse.course.title}
                      </h2>
                      {enrolledCourses.length > 1 && (
                        <div className="inline-flex items-center gap-1.5 ml-1">
                          <button
                            type="button"
                            onClick={() => cycleActiveCourse(-1)}
                            title="Previous Course"
                            className="p-1.5 rounded-full bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-red-600 border border-slate-200 cursor-pointer transition"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <select
                            value={activeCourse.course.id}
                            onChange={(e) => selectActiveCourse(e.target.value)}
                            aria-label="Select course for milestone view"
                            className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500"
                          >
                            {enrolledCourses.map((c: any) => (
                              <option key={c.course.id} value={c.course.id}>
                                {c.course.title} ({c.progression.progressPercent}%)
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => cycleActiveCourse(1)}
                            title="Next Course"
                            className="p-1.5 rounded-full bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-red-600 border border-slate-200 cursor-pointer transition"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                        hasCert
                          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                          : activeProg.finalExamUnlocked
                          ? "bg-amber-50 border-amber-200 text-amber-700"
                          : "bg-indigo-50 border-indigo-200 text-indigo-700"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          hasCert
                            ? "bg-emerald-500"
                            : activeProg.finalExamUnlocked
                            ? "bg-amber-500"
                            : "bg-indigo-500"
                        }`}
                      />
                      {hasCert
                        ? "Certified & Complete"
                        : activeProg.finalExamUnlocked
                        ? "Final Exam Unlocked"
                        : `${activeProg.completedTopicsCount}/${activeProg.totalTopicsCount} Chapters Completed`}
                    </span>
                  </div>

                  <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                    <div className="hidden md:block absolute top-6 left-[16%] right-[16%] h-0.5 bg-slate-200 z-0">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-500"
                        style={{
                          width: hasCert
                            ? "100%"
                            : allModulesCleared
                            ? "75%"
                            : `${Math.max(15, activePercent / 2)}%`,
                        }}
                      />
                    </div>

                    <div className="relative z-10 flex flex-col items-center text-center space-y-2">
                      <span className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/25">
                        <Check className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-sm font-extrabold text-slate-900">
                          Enrolled &amp; Active
                        </p>
                        <p className="text-xs font-semibold text-emerald-600">
                          Started {enrolledDateLabel}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex flex-col items-center text-center space-y-2">
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md ${
                          allModulesCleared
                            ? "bg-emerald-500 text-white shadow-emerald-500/25"
                            : "bg-indigo-600 text-white shadow-indigo-500/25"
                        }`}
                      >
                        {allModulesCleared ? (
                          <Check className="w-5 h-5" />
                        ) : (
                          <Layers className="w-5 h-5" />
                        )}
                      </span>
                      <div>
                        <p className="text-sm font-extrabold text-slate-900">
                          Chapters &amp; Module Exams ({activeProg.completedTopicsCount}/
                          {activeProg.totalTopicsCount})
                        </p>
                        <p
                          className={`text-xs font-semibold ${
                            allModulesCleared ? "text-emerald-600" : "text-indigo-600"
                          }`}
                        >
                          {activeProg.completedModulesCount}/{activeProg.totalModulesCount}{" "}
                          Module Exams Passed
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex flex-col items-center text-center space-y-2">
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md ${
                          hasCert
                            ? "bg-emerald-500 text-white shadow-emerald-500/25"
                            : activeProg.finalExamUnlocked
                            ? "bg-amber-500 text-white shadow-amber-500/25"
                            : "bg-slate-200 text-slate-500"
                        }`}
                      >
                        {hasCert ? <Check className="w-5 h-5" /> : <Award className="w-5 h-5" />}
                      </span>
                      <div>
                        <p className="text-sm font-extrabold text-slate-900">
                          Final Exam &amp; Certificate
                        </p>
                        {hasCert ? (
                          <a
                            href={`/api/certificates/${activeProg.certificateCode}/pdf`}
                            className="text-xs font-bold text-emerald-600 hover:underline inline-flex items-center gap-1"
                          >
                            Ready to Download <Download className="w-3 h-3" />
                          </a>
                        ) : (
                          <p className="text-xs font-semibold text-slate-500">
                            {activeProg.finalExamUnlocked
                              ? "100-Question Final Exam Ready"
                              : "Complete All Modules to Unlock"}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </section>
              )}
            </>
          )}

          {/* STRICTLY ENROLLED COURSES ONLY (Shown on Overview and My Courses tabs) */}
          {(activeTab === "overview" || activeTab === "courses") && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-black text-slate-900">
                    My Enrolled Courses ({enrolledCourses.length})
                  </h2>
                  <p className="text-xs text-slate-500">
                    Only courses you have enrolled in appear here with live module and topic
                    tracking.
                  </p>
                </div>
                <Link
                  to="/courses"
                  className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-red-200 text-xs font-bold text-slate-700 hover:text-red-600 inline-flex items-center gap-1.5 shadow-2xs transition"
                >
                  Browse More Courses <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {enrolledCourses.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-200/90 p-12 text-center space-y-4 shadow-xs">
                  <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-100 text-red-500 flex items-center justify-center mx-auto">
                    <BookOpen className="w-8 h-8" />
                  </div>
                  <div className="space-y-1 max-w-md mx-auto">
                    <p className="text-lg font-extrabold text-slate-900">
                      No Courses Enrolled Yet
                    </p>
                    <p className="text-sm text-slate-500">
                      Pick any of our 14 independent technology courses to start reading deep
                      syntax guides, completing labs, and earning certificates.
                    </p>
                  </div>
                  <Link
                    to="/courses"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-sm font-extrabold shadow-md shadow-red-600/20 transition"
                  >
                    Explore Course Catalog <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {enrolledCourses.map((item: any) => {
                    const p = item.progression;
                    const modules: any[] = p.modules || [];
                    const flatTopics = modules.flatMap((m: any) => m.topics || []);
                    const nextUnlockedTopic =
                      flatTopics.find((t: any) => t.unlocked && !t.topicCompleted) ||
                      flatTopics[0];
                    const resumeTopicId = flatTopics.some(
                      (t: any) => t.topicId === p.lastTopicId
                    )
                      ? p.lastTopicId
                      : nextUnlockedTopic?.topicId;

                    const isFocusedCourse = activeCourse?.course.id === item.course.id;

                    return (
                      <div
                        key={item.enrollmentId}
                        className={`bg-white rounded-3xl p-6 transition space-y-5 flex flex-col justify-between ${
                          isFocusedCourse
                            ? "border-2 border-red-300 ring-4 ring-red-500/10 shadow-md"
                            : "border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-rose-200"
                        }`}
                      >
                        <div className="space-y-4">
                          {/* Card Header */}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3.5 min-w-0">
                              {item.course.thumbnail && (
                                <img
                                  src={item.course.thumbnail}
                                  alt={item.course.title}
                                  className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shrink-0"
                                />
                              )}
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-red-600">
                                    {item.course.category}
                                  </span>
                                  <span className="text-[10px] text-slate-400">
                                    • Enrolled {new Date(item.enrolledAt).toLocaleDateString()}
                                  </span>
                                </div>
                                <h3 className="text-xl font-black text-slate-900 truncate mt-0.5">
                                  {item.course.title}
                                </h3>
                              </div>
                            </div>

                            <div className="flex flex-col items-end gap-1.5 shrink-0">
                              <span
                                className={`text-[11px] font-extrabold px-3 py-1 rounded-full ${
                                  item.status === "COMPLETED" || p.certificateCode
                                    ? "bg-emerald-100 text-emerald-800"
                                    : "bg-indigo-50 text-indigo-700 border border-indigo-200"
                                }`}
                              >
                                {p.certificateCode ? "CERTIFIED" : item.status}
                              </span>
                              {enrolledCourses.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => selectActiveCourse(item.course.id)}
                                  className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full cursor-pointer transition ${
                                    isFocusedCourse
                                      ? "bg-red-600 text-white"
                                      : "bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-red-600"
                                  }`}
                                >
                                  {isFocusedCourse ? "★ Active Top View" : "Set Top View ↑"}
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Overall Bar */}
                          <div>
                            <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5">
                              <span>
                                Course Completion ({p.completedTopicsCount}/{p.totalTopicsCount}{" "}
                                Chapters)
                              </span>
                              <span className="text-red-600 font-black">{p.progressPercent}%</span>
                            </div>
                            <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-red-600 to-rose-500 transition-all duration-300"
                                style={{ width: `${p.progressPercent}%` }}
                              />
                            </div>
                          </div>

                          {/* Module-by-Module Live Breakdown */}
                          <div className="space-y-2">
                            <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                              Module Breakdown
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              {modules.map((m: any, mIdx: number) => {
                                const mTopics = m.topics || [];
                                const mDone = mTopics.filter((t: any) => t.topicCompleted).length;
                                return (
                                  <div
                                    key={m.moduleId}
                                    className={`p-2.5 rounded-xl border text-xs ${
                                      m.examPassed
                                        ? "bg-emerald-50/70 border-emerald-200"
                                        : m.unlocked
                                        ? "bg-slate-50 border-slate-200"
                                        : "bg-slate-50/50 border-slate-100 opacity-70"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-1 font-extrabold text-slate-800">
                                      <span>Module {mIdx + 1}</span>
                                      {m.examPassed ? (
                                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                      ) : !m.unlocked ? (
                                        <Lock className="w-3 h-3 text-slate-400" />
                                      ) : (
                                        <span className="text-[10px] text-indigo-600 font-bold">
                                          Active
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-[11px] text-slate-600 mt-1">
                                      {mDone}/{mTopics.length} Chapters
                                    </p>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* Next Up Banner */}
                          {nextUnlockedTopic && (
                            <div className="rounded-xl bg-rose-50/60 border border-rose-100 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                              <div className="truncate">
                                <span className="font-extrabold text-red-700">Next Lesson: </span>
                                <span className="font-semibold text-slate-800">
                                  {nextUnlockedTopic.orderIndex}. {nextUnlockedTopic.title}
                                </span>
                              </div>
                              {nextUnlockedTopic.bestQuizScore !== null && (
                                <span className="px-2 py-0.5 rounded-full bg-white text-emerald-700 font-bold border border-emerald-200 shrink-0">
                                  Best Quiz: {nextUnlockedTopic.bestQuizScore}/5
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100">
                          <Link
                            to={
                              resumeTopicId
                                ? `/learn/${item.course.slug}/${resumeTopicId}`
                                : `/courses/${item.course.slug}`
                            }
                            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm transition"
                          >
                            <PlayCircle className="w-4 h-4" />
                            {p.completedTopicsCount > 0 ? "Continue Learning" : "Start Chapter 1"}
                          </Link>
                          <Link
                            to={`/courses/${item.course.slug}`}
                            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
                          >
                            View Full Syllabus
                          </Link>
                          {p.certificateCode && (
                            <div className="flex items-center gap-2 ml-auto">
                              <Link
                                to={`/certificates/${p.certificateCode}`}
                                className="px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 transition"
                              >
                                <Award className="w-3.5 h-3.5" />
                                View
                              </Link>
                              <a
                                href={`/api/certificates/${p.certificateCode}/pdf`}
                                className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition"
                              >
                                <Download className="w-3.5 h-3.5" />
                                PDF
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* CERTIFICATES TAB OR OVERVIEW EARNED / PENDING CERTIFICATES */}
          {(activeTab === "certificates" ||
            (activeTab === "overview" &&
              (certificates.length > 0 ||
                enrolledCourses.some(
                  (c: any) => c.progression?.finalExamPassed && !c.progression?.certificateCode
                )))) && (
            <section className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  Certificates &amp; UPI Verification ({certificates.length})
                </h2>
                <Link
                  to="/certificates/verify"
                  className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-red-200 text-xs font-bold text-slate-700 hover:text-red-600 inline-flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Public Verify Portal
                </Link>
              </div>

              {/* Completed Courses Ready for UPI Payment & Admin Certificate Issuance */}
              {enrolledCourses
                .filter((c: any) => c.progression?.finalExamPassed && !c.progression?.certificateCode)
                .map((c: any) => (
                  <UpiCertificateClaimCard
                    key={c.course.id}
                    courseId={c.course.id}
                    courseTitle={c.course.title}
                    studentName={user.name}
                    upiId={data?.upiConfig?.upiId}
                    amountInr={data?.upiConfig?.amountInr}
                    payment={c.certificatePayment}
                    onSuccess={() => void loadDashboard(true)}
                  />
                ))}

              {certificates.length === 0 &&
              enrolledCourses.every(
                (c: any) => !(c.progression?.finalExamPassed && !c.progression?.certificateCode)
              ) ? (
                <div className="bg-white rounded-3xl border border-slate-200/90 p-10 text-center space-y-3 shadow-xs">
                  <Award className="w-10 h-10 text-amber-500 mx-auto" />
                  <p className="text-base font-extrabold text-slate-900">
                    No Certificates Earned Yet
                  </p>
                  <p className="text-sm text-slate-500 max-w-md mx-auto">
                    Complete all 3 modules and pass the 100-question final certification exam in
                    any enrolled course, then complete UPI payment verification to unlock your
                    MSME-verified certificate.
                  </p>
                </div>
              ) : certificates.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {certificates.map((cert: any) => (
                    <div
                      key={cert.id}
                      className="bg-gradient-to-br from-amber-50 to-white border border-amber-200 rounded-2xl p-5 flex items-center justify-between gap-4 shadow-2xs"
                    >
                      <div>
                        <p className="font-extrabold text-slate-900">{cert.courseName}</p>
                        <p className="text-xs font-mono text-slate-600 mt-0.5">
                          {cert.certificateCode}
                        </p>
                        <p className="text-xs text-slate-600 mt-1">
                          Score: {cert.score}/{cert.total} • Issued{" "}
                          {new Date(cert.issuedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          to={`/certificates/${cert.certificateCode}`}
                          className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition"
                        >
                          <Award className="w-4 h-4" />
                          View
                        </Link>
                        <a
                          href={`/api/certificates/${cert.certificateCode}/pdf`}
                          className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition"
                        >
                          <Download className="w-4 h-4" />
                          PDF
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>
          )}

          {/* QUIZ & EXAM RESULTS (Shown on Overview & Exams Tabs) */}
          {(activeTab === "overview" || activeTab === "exams") && (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200/90 border-t-[3px] border-t-indigo-500 p-6 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <ClipboardCheck className="w-4 h-4 text-indigo-600" />
                    Recent Topic Quiz Results (5 MCQs)
                  </h3>
                  <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                    {quizResults.length} Total
                  </span>
                </div>
                {quizResults.length === 0 ? (
                  <p className="text-sm text-slate-500 py-2">
                    No topic quizzes attempted yet. Complete any lesson quiz (4/5 pass) to see
                    scores here.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {quizResults.slice(0, 8).map((q: any) => (
                      <div key={q.id} className="py-2.5 flex items-center justify-between text-sm">
                        <div>
                          <p className="font-bold text-slate-800">{q.topic.title}</p>
                          <p className="text-xs text-slate-500">{q.topic.module.course.title}</p>
                        </div>
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            q.passed
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-700"
                          }`}
                        >
                          {q.score}/{q.total} ({q.passed ? "Pass" : "Fail"})
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 border-t-[3px] border-t-emerald-500 p-6 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <Award className="w-4 h-4 text-emerald-600" />
                    Module &amp; Final Exam Results
                  </h3>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    {moduleExamResults.length + finalExamResults.length} Total
                  </span>
                </div>
                {moduleExamResults.length === 0 && finalExamResults.length === 0 ? (
                  <p className="text-sm text-slate-500 py-2">
                    No module (50Q) or final (100Q) exams submitted yet.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {[...finalExamResults, ...moduleExamResults].slice(0, 8).map((ex: any) => (
                      <div
                        key={ex.id}
                        className="py-2.5 flex items-center justify-between text-sm"
                      >
                        <div>
                          <p className="font-bold text-slate-800">
                            {ex.finalExam?.title || ex.moduleExam?.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            {ex.course.title} • {ex.examType}
                          </p>
                        </div>
                        <Link
                          to={`/exam/${ex.id}`}
                          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            ex.passed
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-700"
                          }`}
                        >
                          {ex.score}/{ex.total} ({ex.passed ? "Pass" : "Fail"})
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* PROFILE & STUDENT ID CARD TAB */}
          {activeTab === "profile" && (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Digital Student ID Card */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#120b10] via-[#1c0f15] to-[#3a0d19] text-white p-7 shadow-xl space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-red-600 text-[10px] font-extrabold uppercase tracking-wider">
                      VINIX Official ID
                    </span>
                    <span className="text-[11px] font-bold text-emerald-300">
                      • Verified Account
                    </span>
                  </div>
                  <img
                    src={assetUrl("/images/vinix-logo.png")}
                    alt="VINIX"
                    className="h-7 w-auto brightness-0 invert opacity-90"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center text-xl font-black shadow-lg">
                    {getInitials(user.name)}
                  </div>
                  <div>
                    <h3 className="text-xl font-black">{user.name}</h3>
                    <p className="text-xs text-slate-300">{user.email}</p>
                    {user.mobileNumber && (
                      <p className="text-xs text-slate-300 mt-0.5">{user.mobileNumber}</p>
                    )}
                    <p className="text-xs font-bold text-amber-300 mt-1">
                      {activeCourse ? activeCourse.course.title : "VINIX Course Platform Member"}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/10 border border-white/15 p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-slate-300">
                      Student Registration ID
                    </p>
                    <p className="text-base font-mono font-black text-white mt-0.5">
                      {studentIdBadge}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={copyStudentId}
                    className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copiedId ? "Copied!" : "Copy ID"}
                  </button>
                </div>
              </div>

              {/* Account Details Summary */}
              <div className="bg-white rounded-3xl border border-slate-200/90 p-7 shadow-xs space-y-5">
                <h3 className="text-lg font-black text-slate-900">Academic Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500">Enrolled Courses</p>
                    <p className="text-2xl font-black text-slate-900 mt-1">
                      {enrolledCourses.length}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500">Chapters Mastered</p>
                    <p className="text-2xl font-black text-slate-900 mt-1">
                      {totalTopicsCompleted}/{totalTopicsAssigned}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500">Quizzes Completed</p>
                    <p className="text-2xl font-black text-slate-900 mt-1">{quizResults.length}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-xs text-slate-500">Certificates Issued</p>
                    <p className="text-2xl font-black text-slate-900 mt-1">{certificates.length}</p>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
