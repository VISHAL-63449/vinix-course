import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  HelpCircle,
  Home,
  Layers,
  LogOut,
  Mail,
  Menu,
  Phone,
  Plus,
  RefreshCw,
  Rocket,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { assetUrl, fetchJson, setAuthToken } from "@/lib/api";

type AdminTab =
  | "overview"
  | "students"
  | "enrollments"
  | "courses"
  | "payments"
  | "certificates"
  | "results"
  | "questions"
  | "ai"
  | "settings";

function studentShortId(id: string): string {
  return `VNX-${String(id || "").slice(-6).toUpperCase()}`;
}

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [data, setData] = useState<any>(() => {
    try {
      const raw = sessionStorage.getItem("vinix_admin_overview_v1");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [adminUser, setAdminUser] = useState<any>(() => {
    try {
      const raw = sessionStorage.getItem("vinix_auth_user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [questions, setQuestions] = useState<any[]>(() => {
    try {
      const raw = sessionStorage.getItem("vinix_admin_questions_v1");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(() => !sessionStorage.getItem("vinix_admin_overview_v1"));
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
  const [copiedKey, setCopiedKey] = useState<string>("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Course / Module / Topic forms
  const [courseTitle, setCourseTitle] = useState("");
  const [courseCategory, setCourseCategory] = useState("Programming");
  const [courseDesc, setCourseDesc] = useState("");
  const [modCourseId, setModCourseId] = useState("");
  const [modTitle, setModTitle] = useState("");
  const [modDesc, setModDesc] = useState("");
  const [topicModId, setTopicModId] = useState("");
  const [topicTitle, setTopicTitle] = useState("");
  const [topicVideoUrl, setTopicVideoUrl] = useState("");
  const [uploadingVideo, setUploadingVideo] = useState(false);

  // Question form
  const [qCourseId, setQCourseId] = useState("");
  const [qModId, setQModId] = useState("");
  const [qTopicId, setQTopicId] = useState("");
  const [qScope, setQScope] = useState<"TOPIC_QUIZ" | "MODULE_EXAM" | "FINAL_EXAM">("MODULE_EXAM");
  const [qDiff, setQDiff] = useState<"BASIC" | "CONCEPTUAL" | "PRACTICAL" | "SCENARIO">("BASIC");
  const [qPrompt, setQPrompt] = useState("");
  const [qOpts, setQOpts] = useState(["", "", "", ""]);
  const [qCorrect, setQCorrect] = useState(0);
  const [qExpl, setQExpl] = useState("");

  // AI form
  const [aiCourseId, setAiCourseId] = useState("");
  const [aiModId, setAiModId] = useState("");
  const [aiTopicId, setAiTopicId] = useState("");
  const [aiNewTopicTitle, setAiNewTopicTitle] = useState("");
  const [aiDiff, setAiDiff] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");
  const [aiGenerating, setAiGenerating] = useState(false);

  // UPI Certificate Payment verification & settings
  const [upiIdInput, setUpiIdInput] = useState("vr271028-1@okhdfcbank");
  const [upiFeeInput, setUpiFeeInput] = useState("0");
  const [savingUpi, setSavingUpi] = useState(false);
  const [reviewingPaymentId, setReviewingPaymentId] = useState<string | null>(null);
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<
    "ALL" | "PENDING" | "APPROVED" | "REJECTED"
  >("ALL");

  async function loadOverview(silent = false) {
    if (silent) setRefreshing(true);
    else setLoading(true);
    try {
      const ovRes = await fetchJson<any>("/api/admin/overview", undefined, 2);
      if (ovRes.status === 401 || ovRes.status === 403) {
        navigate("/login");
        return;
      }
      if (!ovRes.ok || !ovRes.data) {
        notify(ovRes.error || "Unable to load admin dashboard", true);
        return;
      }
      const json = ovRes.data;
      if (json.adminUser) {
        setAdminUser(json.adminUser);
      }
      setData(json);
      setError("");
      try {
        sessionStorage.setItem("vinix_admin_overview_v1", JSON.stringify(json));
      } catch {
        // Ignore quota limits
      }
      if (json.courses?.length > 0 && !modCourseId) {
        setModCourseId(json.courses[0].id);
        setQCourseId(json.courses[0].id);
        setAiCourseId(json.courses[0].id);
      }
      if (json.upiConfig?.upiId) {
        setUpiIdInput(json.upiConfig.upiId);
      }
      if (typeof json.upiConfig?.amountInr === "number") {
        setUpiFeeInput(String(json.upiConfig.amountInr));
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  async function loadQuestions() {
    const res = await fetchJson<{ questions?: any[] }>("/api/admin/questions", undefined, 1);
    if (res.ok && res.data) {
      const list = res.data.questions || [];
      setQuestions(list);
      try {
        sessionStorage.setItem("vinix_admin_questions_v1", JSON.stringify(list));
      } catch {
        // Ignore quota limits
      }
    }
  }

  useEffect(() => {
    const hasCached = Boolean(data);
    void loadOverview(hasCached);
  }, []);

  useEffect(() => {
    if (tab === "questions" && questions.length === 0) {
      void loadQuestions();
    }
  }, [tab]);

  function notify(msg: string, isErr = false) {
    if (isErr) {
      setError(msg);
      setMessage("");
    } else {
      setMessage(msg);
      setError("");
    }
  }

  function copyValue(val: string) {
    navigator.clipboard?.writeText(val);
    setCopiedKey(val);
    setTimeout(() => setCopiedKey(""), 1600);
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setAuthToken(null);
    try {
      sessionStorage.removeItem("vinix_auth_user");
      sessionStorage.removeItem("vinix_auth_checked_at");
      sessionStorage.removeItem("vinix_dashboard_cache_v2");
      sessionStorage.removeItem("vinix_dashboard_cache_v3");
      sessionStorage.removeItem("vinix_courses_cache_v2");
      sessionStorage.removeItem("vinix_admin_overview_v1");
      sessionStorage.removeItem("vinix_admin_questions_v1");
    } catch {
      // Ignore storage clear errors
    }
    navigate("/login");
  }

  async function handleCreateCourse(e: FormEvent) {
    e.preventDefault();
    const res = await fetchJson<any>("/api/admin/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: courseTitle,
        category: courseCategory,
        description: courseDesc,
        isPublished: true,
      }),
    });
    if (!res.ok) return notify(res.error || "Failed to create course", true);
    setCourseTitle("");
    setCourseDesc("");
    notify(`Created course "${res.data.course.title}"!`);
    void loadOverview(true);
  }

  async function handleDeleteCourse(id: string, title: string) {
    if (!confirm(`Delete course "${title}"?`)) return;
    const res = await fetchJson(`/api/admin/courses/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify(`Deleted course "${title}"`);
      void loadOverview(true);
    } else {
      notify(res.error || "Delete failed", true);
    }
  }

  async function handleToggleCoursePublish(c: any) {
    const res = await fetchJson(`/api/admin/courses/${c.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !c.isPublished }),
    });
    if (res.ok) void loadOverview(true);
  }

  async function handleCreateModule(e: FormEvent) {
    e.preventDefault();
    const res = await fetchJson<any>("/api/admin/modules", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId: modCourseId, title: modTitle, description: modDesc }),
    });
    if (!res.ok) return notify(res.error || "Failed to create module", true);
    setModTitle("");
    setModDesc("");
    notify(`Module "${res.data.module.title}" created.`);
    void loadOverview(true);
  }

  async function handleUploadVideo(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingVideo(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) return notify(json.error || "Upload failed", true);
      setTopicVideoUrl(json.url);
      notify(`Uploaded ${json.fileName}`);
    } finally {
      setUploadingVideo(false);
    }
  }

  async function handleCreateTopic(e: FormEvent) {
    e.preventDefault();
    const res = await fetchJson<any>("/api/admin/topics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        moduleId: topicModId,
        title: topicTitle,
        videoUrl: topicVideoUrl || undefined,
      }),
    });
    if (!res.ok) return notify(res.error || "Failed to create topic", true);
    setTopicTitle("");
    setTopicVideoUrl("");
    notify(`Topic "${res.data.topic.title}" created.`);
    void loadOverview(true);
  }

  async function handleToggleModuleExam(mod: any) {
    const res = await fetchJson<any>(`/api/admin/modules/${mod.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ moduleExam: { isPublished: !mod.moduleExam?.isPublished } }),
    });
    if (!res.ok) return notify(res.error || "Cannot update module exam", true);
    notify("Updated module exam publish status.");
    void loadOverview(true);
  }

  async function handleCreateQuestion(e: FormEvent) {
    e.preventDefault();
    const res = await fetchJson<any>("/api/admin/questions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        courseId: qCourseId,
        moduleId: qModId || null,
        topicId: qTopicId || null,
        scope: qScope,
        difficulty: qDiff,
        prompt: qPrompt,
        options: qOpts,
        correctIndex: qCorrect,
        explanation: qExpl,
        status: "APPROVED",
      }),
    });
    if (!res.ok) return notify(res.error || "Failed to add question", true);
    setQPrompt("");
    setQOpts(["", "", "", ""]);
    setQExpl("");
    notify("Question added and approved.");
    void loadQuestions();
    void loadOverview(true);
  }

  async function handleQuestionStatus(id: string, status: "APPROVED" | "REJECTED") {
    const res = await fetchJson(`/api/admin/questions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      void loadQuestions();
      void loadOverview(true);
    }
  }

  async function handleGenerateAI(e: FormEvent) {
    e.preventDefault();
    setAiGenerating(true);
    try {
      const res = await fetchJson<any>("/api/admin/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId: aiCourseId,
          moduleId: aiModId,
          topicId: aiTopicId || undefined,
          topicTitle: aiNewTopicTitle || undefined,
          difficulty: aiDiff,
          bankQuestionCount: 12,
        }),
      });
      if (!res.ok) return notify(res.error || "AI generation failed", true);
      notify("AI content generated and queued as PENDING for admin review.");
      setAiNewTopicTitle("");
      void loadOverview(true);
    } finally {
      setAiGenerating(false);
    }
  }

  async function handleReviewAI(id: string, action: "APPROVE" | "REJECT") {
    const res = await fetchJson<any>(`/api/admin/ai/${id}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    if (!res.ok) return notify(res.error || "Review failed", true);
    notify(`AI Content ${action === "APPROVE" ? "approved & published!" : "rejected."}`);
    void loadOverview(true);
    void loadQuestions();
  }

  async function handleReviewPayment(paymentId: string, action: "APPROVE" | "REJECT") {
    let adminNote: string | undefined;
    if (action === "REJECT") {
      const reason = window.prompt(
        "Optional reason for rejecting this UTR/payment number (shown to student):",
        "Payment UTR could not be matched. Please check and resubmit."
      );
      if (reason === null) return;
      adminNote = reason.trim();
    }

    setReviewingPaymentId(paymentId);
    try {
      const res = await fetchJson<{ ok?: boolean; error?: string; certificate?: any }>(
        `/api/admin/payments/${paymentId}/review`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, adminNote }),
        }
      );
      if (!res.ok) return notify(res.error || "Unable to review payment", true);
      notify(
        action === "APPROVE"
          ? `Payment verified & Certificate issued (${res.data?.certificate?.certificateCode || "Issued"})!`
          : "Payment rejected. Student can resubmit a corrected UTR number."
      );
      await loadOverview(true);
    } finally {
      setReviewingPaymentId(null);
    }
  }

  async function handleSaveUpiSettings(e: React.FormEvent) {
    e.preventDefault();
    const cleanUpi = upiIdInput.trim();
    if (!cleanUpi || !cleanUpi.includes("@")) {
      return notify("Please enter a valid UPI ID (e.g. vr271028-1@okhdfcbank).", true);
    }
    const fee = Math.max(0, Number(upiFeeInput) || 0);
    setSavingUpi(true);
    try {
      const res = await fetchJson<{ upiId?: string; amountInr?: number; error?: string }>(
        "/api/admin/settings/certificate-payment",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ upiId: cleanUpi, amountInr: fee }),
        }
      );
      if (!res.ok) return notify(res.error || "Failed to update UPI settings", true);
      notify(`UPI settings saved (${res.data?.upiId || cleanUpi}).`);
      await loadOverview(true);
    } finally {
      setSavingUpi(false);
    }
  }

  const students: any[] = data?.students || [];
  const enrollments: any[] = data?.enrollments || [];
  const certificates: any[] = data?.certificates || [];
  const certificatePayments: any[] = data?.certificatePayments || [];
  const courses: any[] = data?.courses || [];

  const qLower = searchQuery.trim().toLowerCase();

  const filteredStudents = useMemo(() => {
    if (!qLower) return students;
    return students.filter((s) => {
      const enrolledText = (s.enrollments || [])
        .map((e: any) => `${e.course?.title || ""} ${e.courseId || ""} ${e.course?.slug || ""}`)
        .join(" ");
      return (
        s.name?.toLowerCase().includes(qLower) ||
        s.email?.toLowerCase().includes(qLower) ||
        (s.mobileNumber || "").toLowerCase().includes(qLower) ||
        studentShortId(s.id).toLowerCase().includes(qLower) ||
        enrolledText.toLowerCase().includes(qLower)
      );
    });
  }, [students, qLower]);

  const filteredEnrollments = useMemo(() => {
    if (!qLower) return enrollments;
    return enrollments.filter(
      (e) =>
        e.user?.name?.toLowerCase().includes(qLower) ||
        e.user?.email?.toLowerCase().includes(qLower) ||
        (e.user?.mobileNumber || "").toLowerCase().includes(qLower) ||
        e.courseId?.toLowerCase().includes(qLower) ||
        e.course?.title?.toLowerCase().includes(qLower) ||
        e.course?.slug?.toLowerCase().includes(qLower)
    );
  }, [enrollments, qLower]);

  const filteredCertificates = useMemo(() => {
    if (!qLower) return certificates;
    return certificates.filter(
      (c) =>
        c.studentName?.toLowerCase().includes(qLower) ||
        c.user?.email?.toLowerCase().includes(qLower) ||
        (c.user?.mobileNumber || "").toLowerCase().includes(qLower) ||
        c.certificateCode?.toLowerCase().includes(qLower) ||
        c.courseId?.toLowerCase().includes(qLower) ||
        c.courseName?.toLowerCase().includes(qLower)
    );
  }, [certificates, qLower]);

  const filteredPayments = useMemo(() => {
    return certificatePayments.filter((p) => {
      if (paymentStatusFilter !== "ALL" && p.status !== paymentStatusFilter) return false;
      if (!qLower) return true;
      return (
        p.utrNumber?.toLowerCase().includes(qLower) ||
        (p.payerName || "").toLowerCase().includes(qLower) ||
        p.user?.name?.toLowerCase().includes(qLower) ||
        p.user?.email?.toLowerCase().includes(qLower) ||
        (p.user?.mobileNumber || "").toLowerCase().includes(qLower) ||
        p.course?.title?.toLowerCase().includes(qLower) ||
        p.course?.slug?.toLowerCase().includes(qLower) ||
        p.courseId?.toLowerCase().includes(qLower) ||
        studentShortId(p.userId || "").toLowerCase().includes(qLower)
      );
    });
  }, [certificatePayments, paymentStatusFilter, qLower]);

  function exportStudentsCsv() {
    const header = [
      "Student ID",
      "Name",
      "Email",
      "Mobile Number",
      "Enrolled Courses",
      "Course IDs",
      "Completed Topics",
      "Certificates",
      "Joined On",
    ];
    const rows = filteredStudents.map((s) => [
      studentShortId(s.id),
      s.name || "",
      s.email || "",
      s.mobileNumber || "Not provided",
      (s.enrollments || []).map((e: any) => e.course?.title).join(" | ") || "None",
      (s.enrollments || []).map((e: any) => e.courseId).join(" | ") || "None",
      String(s._count?.progress ?? 0),
      String(s.certificates?.length ?? 0),
      new Date(s.createdAt).toLocaleDateString("en-IN"),
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vinix-students-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (loading && !data) {
    return (
      <div className="min-h-screen bg-slate-50 flex">
        <div className="hidden lg:block w-64 bg-white border-r border-slate-200 p-5 space-y-4">
          <div className="h-10 rounded-xl bg-slate-200 animate-pulse" />
          <div className="h-64 rounded-2xl bg-slate-100 animate-pulse" />
        </div>
        <div className="flex-1 p-8 space-y-6">
          <div className="h-14 rounded-2xl bg-white border border-slate-200 animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-28 rounded-2xl bg-white border border-slate-200 animate-pulse" />
            ))}
          </div>
          <div className="h-72 rounded-3xl bg-white border border-slate-200 animate-pulse" />
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-rose-200 p-7 text-center space-y-4 shadow-sm">
          <p className="text-base font-black text-slate-900">Unable to Load Admin Dashboard</p>
          <p className="text-xs sm:text-sm text-rose-700 font-medium">
            {error || "The admin overview request did not complete. Please retry."}
          </p>
          <div className="flex items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => void loadOverview(false)}
              className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer transition"
            >
              Retry Now
            </button>
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
            >
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const selectedQCourse = courses.find((c: any) => c.id === qCourseId);
  const selectedQMod = selectedQCourse?.modules?.find((m: any) => m.id === qModId);
  const selectedAiCourse = courses.find((c: any) => c.id === aiCourseId);
  const selectedAiMod = selectedAiCourse?.modules?.find((m: any) => m.id === aiModId);
  const allModules = courses.flatMap((c: any) =>
    (c.modules || []).map((m: any) => ({ ...m, courseTitle: c.title }))
  );

  const adminName = adminUser?.name || "Vishal Admin";
  const adminFirstName = adminName.trim().split(/\s+/)[0];
  const todayFormatted = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const pendingPaymentsCount = data.stats.pendingPaymentsCount ?? certificatePayments.filter((p: any) => p.status === "PENDING").length;

  const mainNav: Array<{ id: AdminTab; label: string; icon: any; badge?: number }> = [
    { id: "overview", label: "Dashboard", icon: BarChart3 },
    { id: "students", label: "Students", icon: Users, badge: students.length },
    { id: "enrollments", label: "Enrollments", icon: GraduationCap, badge: enrollments.length },
    { id: "courses", label: "Courses", icon: BookOpen, badge: courses.length },
    {
      id: "payments",
      label: "UPI Payments",
      icon: CreditCard,
      badge: pendingPaymentsCount > 0 ? pendingPaymentsCount : certificatePayments.length,
    },
    { id: "certificates", label: "Certificates", icon: Award, badge: certificates.length },
    { id: "results", label: "Exam & Quiz Results", icon: ClipboardCheck },
  ];

  const toolsNav: Array<{ id: AdminTab; label: string; icon: any; badge?: number }> = [
    {
      id: "questions",
      label: "Question Bank",
      icon: HelpCircle,
      badge: data.stats.pendingQuestionsCount || undefined,
    },
    { id: "ai", label: "AI Content Studio", icon: Sparkles },
    { id: "settings", label: "Platform Settings", icon: Settings },
  ];

  function selectTab(next: AdminTab) {
    setTab(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-slate-900 flex overflow-x-clip">
      {/* LEFT FIXED VINIXADMIN SIDEBAR */}
      <aside className="hidden lg:flex flex-col justify-between w-64 bg-white border-r border-slate-200/90 sticky top-0 h-screen shrink-0">
        <div className="p-4 space-y-6 overflow-y-auto">
          {/* VinixAdmin Logo */}
          <Link to="/" className="flex items-center gap-2.5 px-2 pt-1">
            <img
              src={assetUrl("/images/vinix-logo.png")}
              alt="VINIX"
              className="h-8 w-auto object-contain"
            />
            <span className="text-lg font-black tracking-tight text-slate-900">
              Vinix<span className="text-red-600">Admin</span>
            </span>
          </Link>

          {/* MAIN Nav */}
          <div className="space-y-1">
            <p className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
              Main
            </p>
            {mainNav.map((item) => {
              const Icon = item.icon;
              const isActive = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    isActive
                      ? "bg-red-600 text-white shadow-md shadow-red-600/20"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`}
                    />
                    {item.label}
                  </span>
                  {typeof item.badge === "number" && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* CONTENT & TOOLS Nav */}
          <div className="space-y-1">
            <p className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
              Content &amp; Tools
            </p>
            {toolsNav.map((item) => {
              const Icon = item.icon;
              const isActive = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    isActive
                      ? "bg-red-600 text-white shadow-md shadow-red-600/20"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`}
                    />
                    {item.label}
                  </span>
                  {typeof item.badge === "number" && item.badge > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                        isActive ? "bg-white/20 text-white" : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Sidebar Footer */}
        <div className="p-4 border-t border-slate-100 space-y-1.5">
          <Link
            to="/dashboard"
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
          >
            <GraduationCap className="w-4 h-4 text-slate-400" />
            Student Dashboard
          </Link>
          <Link
            to="/"
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
          >
            <Home className="w-4 h-4 text-slate-400" />
            Public Home
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-rose-50 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* RIGHT WORKSPACE */}
      <div className="w-full flex-1 min-w-0 flex flex-col">
        {/* TOP ADMIN BAR */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/80 px-4 sm:px-7 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 max-w-xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700"
              aria-label="Toggle admin menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search students, email, mobile number, course ID, or course..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-100/80 border border-slate-200/80 focus:bg-white focus:border-red-400 focus:ring-2 focus:ring-red-500/15 outline-none text-xs sm:text-sm text-slate-800"
              />
            </div>

            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              DB Live Sync Active
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadOverview(true)}
              title="Refresh Live PostgreSQL Data"
              className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer transition"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin text-red-600" : ""}`} />
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  setProfileMenuOpen(false);
                }}
                className="relative w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer transition"
                title="Admin Notifications"
              >
                <Bell className="w-4 h-4" />
                {data.stats.pendingQuestionsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                    {data.stats.pendingQuestionsCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-3.5 z-50 space-y-2 text-xs">
                  <p className="font-black text-slate-900 uppercase tracking-wider">
                    Live Platform Alerts
                  </p>
                  <p className="text-slate-600 bg-slate-50 rounded-xl p-2.5">
                    <strong className="text-slate-900">{students.length}</strong> registered
                    students • <strong className="text-slate-900">{enrollments.length}</strong>{" "}
                    enrollments •{" "}
                    <strong className="text-slate-900">{certificates.length}</strong> certificates
                    issued.
                  </p>
                </div>
              )}
            </div>

            {/* Admin Profile Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen(!profileMenuOpen);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-full hover:bg-slate-100 transition cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shadow-xs">
                  {adminFirstName.charAt(0).toUpperCase()}
                </span>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-extrabold text-slate-900 leading-tight">
                    {adminName}
                  </p>
                  <p className="text-[10px] text-slate-500 leading-tight">
                    Founder &amp; Administrator
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-slate-200 shadow-xl py-2 z-50 text-xs">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="font-black text-slate-900 truncate">{adminName}</p>
                    <p className="text-[11px] text-slate-500 truncate">{adminUser?.email}</p>
                  </div>
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-2 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    Student Dashboard
                  </Link>
                  <Link
                    to="/"
                    className="flex items-center gap-2 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Home className="w-3.5 h-3.5" />
                    Public Home
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 font-bold text-red-600 hover:bg-rose-50 text-left cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex flex-wrap gap-2">
            {[...mainNav, ...toolsNav].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                  tab === item.id ? "bg-red-600 text-white" : "bg-slate-100 text-slate-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        {/* MAIN CONTENT BODY */}
        <main className="p-3.5 sm:p-7 space-y-5 sm:space-y-6 max-w-[1440px] w-full mx-auto">
          {/* Always-Accessible Mobile Quick Tab Strip */}
          <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {[...mainNav, ...toolsNav].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  tab === item.id
                    ? "bg-red-600 text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          {message && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center justify-between">
              <span>{message}</span>
              <button type="button" onClick={() => setMessage("")} className="cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          {error && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-semibold flex items-center justify-between">
              <span>{error}</span>
              <button type="button" onClick={() => setError("")} className="cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* OVERVIEW DASHBOARD VIEW */}
          {tab === "overview" && (
            <div className="space-y-6">
              {/* Welcome Row + Date Pill */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Welcome back, {adminFirstName}! 👋
                </h1>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 shadow-2xs">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {todayFormatted}
                </span>
              </div>

              {/* 4 KPI Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <button
                  type="button"
                  onClick={() => selectTab("students")}
                  className="text-left bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs hover:shadow-md hover:border-purple-200 transition flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Total Students</p>
                    <p className="text-3xl font-black text-slate-900 mt-1">
                      {data.stats.studentCount}
                    </p>
                  </div>
                  <span className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => selectTab("enrollments")}
                  className="text-left bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs hover:shadow-md hover:border-blue-200 transition flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Course Enrollments</p>
                    <p className="text-3xl font-black text-slate-900 mt-1">
                      {data.stats.enrollmentCount}
                    </p>
                  </div>
                  <span className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => selectTab("courses")}
                  className="text-left bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs hover:shadow-md hover:border-emerald-200 transition flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Active Courses</p>
                    <p className="text-3xl font-black text-slate-900 mt-1">
                      {data.stats.totalCourses}
                    </p>
                  </div>
                  <span className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <BookOpen className="w-5 h-5" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => selectTab("certificates")}
                  className="text-left bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs hover:shadow-md hover:border-amber-200 transition flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Certificates Issued</p>
                    <p className="text-3xl font-black text-slate-900 mt-1">
                      {data.stats.certificateCount}
                    </p>
                  </div>
                  <span className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </span>
                </button>
              </div>

              {pendingPaymentsCount > 0 && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/90 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                      <CreditCard className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-black text-slate-900">
                        {pendingPaymentsCount} Student UPI Payment
                        {pendingPaymentsCount > 1 ? "s" : ""} Waiting for Verification
                      </p>
                      <p className="text-xs text-slate-600">
                        Verify submitted UTR / Transaction numbers for{" "}
                        <span className="font-mono font-bold text-slate-800">
                          {data.upiConfig?.upiId || "vr271028-1@okhdfcbank"}
                        </span>{" "}
                        to issue official certificates.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectTab("payments")}
                    className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold cursor-pointer transition shadow-xs"
                  >
                    Verify Payments &rarr;
                  </button>
                </div>
              )}

              {/* Dark Control Hero Banner */}
              <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#070b14] via-[#0d1424] to-[#08101e] text-white px-6 py-9 text-center shadow-lg">
                <Rocket className="hidden md:block w-36 h-36 text-white/[0.04] absolute right-8 top-1/2 -translate-y-1/2 rotate-12 pointer-events-none" />
                <div className="relative max-w-2xl mx-auto space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-[10px] font-extrabold uppercase tracking-wider text-rose-300">
                    VINIX Platform Operations
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                    Manage Students, Courses &amp; Verified Credentials
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Live PostgreSQL directory with student contact details, course IDs, enrollment
                    status, exam submissions, and AI syllabus tools.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => selectTab("students")}
                      className="px-6 py-2.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-xs sm:text-sm font-extrabold shadow-lg shadow-red-600/25 inline-flex items-center gap-1.5 cursor-pointer transition"
                    >
                      View Student Details &rarr;
                    </button>
                    <button
                      type="button"
                      onClick={() => selectTab("ai")}
                      className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-bold cursor-pointer transition"
                    >
                      AI Content Studio
                    </button>
                  </div>
                </div>
              </section>

              {/* Bottom 2-Column Workspace Grid: Recent Student Enrollments + Quick Actions */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Recent Student Enrollments Table */}
                <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
                  <div className="p-5 border-b border-slate-100 flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        Recent Student Enrollments
                      </h3>
                      <p className="text-xs text-slate-500">
                        Live student name, email, mobile number, course ID &amp; enrolled track
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectTab("enrollments")}
                      className="px-3.5 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 text-red-600 text-xs font-extrabold cursor-pointer transition"
                    >
                      View All
                    </button>
                  </div>

                  {filteredEnrollments.length === 0 ? (
                    <div className="p-8 text-center text-sm text-slate-500">
                      No matching student enrollments found yet.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400 bg-slate-50/70">
                            <th className="py-3 px-4 font-bold">Student</th>
                            <th className="py-3 px-4 font-bold">Mobile</th>
                            <th className="py-3 px-4 font-bold">Enrolled Course</th>
                            <th className="py-3 px-4 font-bold">Course ID</th>
                            <th className="py-3 px-4 font-bold">Date</th>
                            <th className="py-3 px-4 font-bold">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {filteredEnrollments.slice(0, 8).map((enr) => (
                            <tr key={enr.id} className="hover:bg-slate-50/80 transition">
                              <td className="py-3 px-4">
                                <p className="font-bold text-slate-900">{enr.user?.name}</p>
                                <p className="text-[11px] text-slate-500">{enr.user?.email}</p>
                              </td>
                              <td className="py-3 px-4 font-medium text-slate-700 whitespace-nowrap">
                                {enr.user?.mobileNumber || (
                                  <span className="text-slate-400 italic">Not provided</span>
                                )}
                              </td>
                              <td className="py-3 px-4 font-bold text-slate-800">
                                {enr.course?.title}
                              </td>
                              <td className="py-3 px-4 font-mono text-[11px] text-slate-600">
                                <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
                                  {enr.courseId}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                                {new Date(enr.enrolledAt).toLocaleDateString("en-IN")}
                              </td>
                              <td className="py-3 px-4">
                                <span
                                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                                    enr.status === "COMPLETED"
                                      ? "bg-emerald-50 text-emerald-700"
                                      : "bg-indigo-50 text-indigo-700"
                                  }`}
                                >
                                  {enr.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Quick Actions Grid */}
                <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-4">
                  <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-red-600" />
                    Quick Actions
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => selectTab("students")}
                      className="p-4 rounded-2xl border border-slate-200/90 hover:border-red-200 hover:bg-rose-50/40 transition text-center space-y-2 cursor-pointer"
                    >
                      <span className="w-10 h-10 rounded-xl bg-rose-50 text-red-600 flex items-center justify-center mx-auto">
                        <Users className="w-5 h-5" />
                      </span>
                      <p className="text-xs font-extrabold text-slate-800">Student Directory</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => selectTab("courses")}
                      className="p-4 rounded-2xl border border-slate-200/90 hover:border-indigo-200 hover:bg-indigo-50/40 transition text-center space-y-2 cursor-pointer"
                    >
                      <span className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
                        <Plus className="w-5 h-5" />
                      </span>
                      <p className="text-xs font-extrabold text-slate-800">Manage Courses</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => selectTab("certificates")}
                      className="p-4 rounded-2xl border border-slate-200/90 hover:border-amber-200 hover:bg-amber-50/40 transition text-center space-y-2 cursor-pointer"
                    >
                      <span className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
                        <Award className="w-5 h-5" />
                      </span>
                      <p className="text-xs font-extrabold text-slate-800">Certificates</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => selectTab("ai")}
                      className="p-4 rounded-2xl border border-slate-200/90 hover:border-purple-200 hover:bg-purple-50/40 transition text-center space-y-2 cursor-pointer"
                    >
                      <span className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto">
                        <Sparkles className="w-5 h-5" />
                      </span>
                      <p className="text-xs font-extrabold text-slate-800">AI Generator</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => selectTab("payments")}
                      className="col-span-2 p-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/60 hover:bg-emerald-50 transition flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <span className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                          <CreditCard className="w-4 h-4" />
                        </span>
                        <div>
                          <p className="text-xs font-extrabold text-slate-900">
                            Verify UPI Payments &amp; Issue Certificates
                          </p>
                          <p className="text-[11px] text-slate-500 font-mono">
                            {data.upiConfig?.upiId || "vr271028-1@okhdfcbank"}
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-white border border-emerald-200 text-emerald-700 text-[11px] font-black">
                        {pendingPaymentsCount} Pending
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STUDENTS DIRECTORY TAB (Full Student Detail: Name, Email, Mobile, Course ID, Enrolled Course Name) */}
          {tab === "students" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-black text-slate-900">
                    Registered Students Directory ({filteredStudents.length})
                  </h1>
                  <p className="text-xs text-slate-500">
                    Complete live student records with contact details, course IDs, and enrollment
                    progress.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={exportStudentsCsv}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                {filteredStudents.length === 0 ? (
                  <div className="p-12 text-center text-sm text-slate-500">
                    No students match your search criteria.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] uppercase tracking-wider text-slate-400">
                          <th className="py-3.5 px-4 font-bold">Student &amp; ID</th>
                          <th className="py-3.5 px-4 font-bold">Email Address</th>
                          <th className="py-3.5 px-4 font-bold">Mobile Number</th>
                          <th className="py-3.5 px-4 font-bold">Enrolled Course(s) &amp; Course ID</th>
                          <th className="py-3.5 px-4 font-bold">Topics / Certs</th>
                          <th className="py-3.5 px-4 font-bold">Joined</th>
                          <th className="py-3.5 px-4 font-bold text-right">Details</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredStudents.map((st) => (
                          <tr key={st.id} className="hover:bg-slate-50/80 transition align-top">
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-2.5">
                                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-rose-600 text-white font-black text-[11px] flex items-center justify-center shrink-0">
                                  {(st.name || "S").slice(0, 2).toUpperCase()}
                                </span>
                                <div>
                                  <p className="font-extrabold text-slate-900">{st.name}</p>
                                  <p className="font-mono text-[10px] text-red-600 font-bold">
                                    {studentShortId(st.id)}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-slate-700 font-medium">
                              <span className="inline-flex items-center gap-1">
                                <Mail className="w-3 h-3 text-slate-400" />
                                {st.email}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap font-semibold text-slate-800">
                              <span className="inline-flex items-center gap-1">
                                <Phone className="w-3 h-3 text-emerald-600" />
                                {st.mobileNumber || (
                                  <span className="text-slate-400 font-normal italic">
                                    Not provided
                                  </span>
                                )}
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              {(st.enrollments || []).length === 0 ? (
                                <span className="text-slate-400 italic">No course enrolled</span>
                              ) : (
                                <div className="space-y-1.5">
                                  {st.enrollments.map((enr: any) => (
                                    <div
                                      key={enr.id}
                                      className="flex flex-wrap items-center gap-1.5"
                                    >
                                      <span className="px-2 py-0.5 rounded-md bg-rose-50 border border-rose-200 text-red-700 font-bold">
                                        {enr.course?.title}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => copyValue(enr.courseId)}
                                        title="Copy Course ID"
                                        className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px] text-slate-600 hover:bg-slate-200 inline-flex items-center gap-1 cursor-pointer"
                                      >
                                        ID: {enr.courseId}
                                        <Copy className="w-2.5 h-2.5" />
                                      </button>
                                      {copiedKey === enr.courseId && (
                                        <span className="text-[10px] text-emerald-600 font-bold">
                                          Copied
                                        </span>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap text-slate-700 font-semibold">
                              {st._count?.progress ?? 0} Chapters •{" "}
                              <span className="text-amber-700">
                                {st.certificates?.length ?? 0} Cert
                              </span>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap text-slate-500">
                              {new Date(st.createdAt).toLocaleDateString("en-IN")}
                            </td>
                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => setSelectedStudent(st)}
                                className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-red-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition"
                              >
                                <Eye className="w-3 h-3" />
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ENROLLMENTS LEDGER TAB */}
          {tab === "enrollments" && (
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-black text-slate-900">
                  Course Enrollments Ledger ({filteredEnrollments.length})
                </h1>
                <p className="text-xs text-slate-500">
                  Every student enrollment mapped with Student ID, Mobile Number, Course ID, and
                  Course Name.
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] uppercase tracking-wider text-slate-400">
                        <th className="py-3.5 px-4 font-bold">Student Name &amp; ID</th>
                        <th className="py-3.5 px-4 font-bold">Email</th>
                        <th className="py-3.5 px-4 font-bold">Mobile Number</th>
                        <th className="py-3.5 px-4 font-bold">Course ID</th>
                        <th className="py-3.5 px-4 font-bold">Enrolled Course Name</th>
                        <th className="py-3.5 px-4 font-bold">Enrolled Date</th>
                        <th className="py-3.5 px-4 font-bold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredEnrollments.map((enr) => (
                        <tr key={enr.id} className="hover:bg-slate-50/80">
                          <td className="py-3 px-4">
                            <p className="font-bold text-slate-900">{enr.user?.name}</p>
                            <p className="font-mono text-[10px] text-red-600 font-bold">
                              {studentShortId(enr.userId)}
                            </p>
                          </td>
                          <td className="py-3 px-4 text-slate-600">{enr.user?.email}</td>
                          <td className="py-3 px-4 font-semibold text-slate-800 whitespace-nowrap">
                            {enr.user?.mobileNumber || "Not provided"}
                          </td>
                          <td className="py-3 px-4 font-mono text-[11px] text-slate-700">
                            {enr.courseId}
                          </td>
                          <td className="py-3 px-4 font-bold text-slate-900">
                            {enr.course?.title}
                          </td>
                          <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                            {new Date(enr.enrolledAt).toLocaleDateString("en-IN")}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                                enr.status === "COMPLETED"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-indigo-50 text-indigo-700"
                              }`}
                            >
                              {enr.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* COURSES & CONTENT MANAGEMENT TAB */}
          {tab === "courses" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900">
                  Courses &amp; Syllabus Builder ({courses.length})
                </h1>
                <p className="text-xs text-slate-500">
                  Create courses, modules, topics, upload lesson videos/PDFs, and toggle exams.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <form
                  onSubmit={handleCreateCourse}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3"
                >
                  <h2 className="font-bold text-slate-900 flex items-center gap-2">
                    <Plus className="w-4 h-4 text-red-600" />
                    Add New Course
                  </h2>
                  <input
                    required
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                    placeholder="Course Title (e.g. TypeScript, Docker)"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    required
                    value={courseCategory}
                    onChange={(e) => setCourseCategory(e.target.value)}
                    placeholder="Category"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <textarea
                    required
                    rows={2}
                    value={courseDesc}
                    onChange={(e) => setCourseDesc(e.target.value)}
                    placeholder="Course description..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold cursor-pointer"
                  >
                    Create Course
                  </button>
                </form>

                <form
                  onSubmit={handleCreateModule}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3"
                >
                  <h2 className="font-bold text-slate-900 flex items-center gap-2">
                    <Plus className="w-4 h-4 text-indigo-600" />
                    Add Module to Course
                  </h2>
                  <select
                    value={modCourseId}
                    onChange={(e) => setModCourseId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  >
                    {courses.map((c: any) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    value={modTitle}
                    onChange={(e) => setModTitle(e.target.value)}
                    placeholder="Module Title"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <textarea
                    required
                    rows={2}
                    value={modDesc}
                    onChange={(e) => setModDesc(e.target.value)}
                    placeholder="Module description..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold cursor-pointer"
                  >
                    Create Module
                  </button>
                </form>

                <form
                  onSubmit={handleCreateTopic}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3"
                >
                  <h2 className="font-bold text-slate-900 flex items-center gap-2">
                    <Plus className="w-4 h-4 text-emerald-600" />
                    Add Topic &amp; Video Lesson
                  </h2>
                  <select
                    required
                    value={topicModId}
                    onChange={(e) => setTopicModId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  >
                    <option value="">Select Module...</option>
                    {allModules.map((m: any) => (
                      <option key={m.id} value={m.id}>
                        {m.courseTitle} — {m.title}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    value={topicTitle}
                    onChange={(e) => setTopicTitle(e.target.value)}
                    placeholder="Topic Title"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    value={topicVideoUrl}
                    onChange={(e) => setTopicVideoUrl(e.target.value)}
                    placeholder="Video URL or upload below"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    {uploadingVideo ? "Uploading..." : "Upload Video/PDF File"}
                    <input type="file" onChange={handleUploadVideo} className="hidden" />
                  </label>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold cursor-pointer"
                  >
                    Create Topic
                  </button>
                </form>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
                <div className="p-5 border-b border-slate-100">
                  <h2 className="font-bold text-slate-900">All Courses ({courses.length})</h2>
                </div>
                <div className="divide-y divide-slate-100">
                  {courses.map((c: any) => (
                    <div key={c.id} className="p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-bold text-slate-900">{c.title}</h3>
                            <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px] text-slate-600">
                              ID: {c.id}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {c.category} • {c.modules.length} Modules •{" "}
                            {c.modules.reduce((acc: number, m: any) => acc + (m.topics?.length || 0), 0)}{" "}
                            Chapters • {c._count.questions} Approved Questions •{" "}
                            {c._count.enrollments} Enrollments
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggleCoursePublish(c)}
                            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                              c.isPublished
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {c.isPublished ? "Published" : "Unpublished"}
                          </button>
                          <button
                            onClick={() => handleDeleteCourse(c.id, c.title)}
                            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                            title="Delete Course"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {c.modules.map((m: any) => (
                          <div
                            key={m.id}
                            className="text-xs px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2"
                          >
                            <span className="font-medium text-slate-700">
                              {m.title} ({m.topics.length} chapters, {m._count.questions}/50 bank)
                            </span>
                            {m.moduleExam && (
                              <button
                                onClick={() => handleToggleModuleExam(m)}
                                className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                                  m.moduleExam.isPublished
                                    ? "bg-indigo-100 text-indigo-800"
                                    : "bg-amber-100 text-amber-800"
                                }`}
                              >
                                {m.moduleExam.isPublished ? "Exam Live" : "Publish Exam"}
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* UPI PAYMENTS VERIFICATION TAB */}
          {tab === "payments" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-black text-slate-900">
                    UPI Payment Verification ({filteredPayments.length})
                  </h1>
                  <p className="text-xs text-slate-500">
                    Verify student UPI payment / UTR numbers sent to{" "}
                    <span className="font-mono font-bold text-slate-800">
                      {data.upiConfig?.upiId || "vr271028-1@okhdfcbank"}
                    </span>{" "}
                    before issuing their official certificate.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(["ALL", "PENDING", "APPROVED", "REJECTED"] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setPaymentStatusFilter(status)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition ${
                        paymentStatusFilter === status
                          ? "bg-slate-900 text-white"
                          : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                {filteredPayments.length === 0 ? (
                  <div className="p-12 text-center text-sm text-slate-500">
                    No certificate payment submissions match this filter.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] uppercase tracking-wider text-slate-400">
                          <th className="py-3.5 px-4 font-bold">Student</th>
                          <th className="py-3.5 px-4 font-bold">Course</th>
                          <th className="py-3.5 px-4 font-bold">UTR / Payment Number</th>
                          <th className="py-3.5 px-4 font-bold">UPI &amp; Amount</th>
                          <th className="py-3.5 px-4 font-bold">Submitted</th>
                          <th className="py-3.5 px-4 font-bold">Status</th>
                          <th className="py-3.5 px-4 font-bold text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredPayments.map((p: any) => (
                          <tr key={p.id} className="hover:bg-slate-50/80">
                            <td className="py-3.5 px-4">
                              <p className="font-bold text-slate-900">{p.user?.name || "Student"}</p>
                              <p className="text-[11px] text-slate-500">{p.user?.email}</p>
                              {p.user?.mobileNumber && (
                                <p className="text-[11px] font-semibold text-slate-600">
                                  {p.user.mobileNumber}
                                </p>
                              )}
                            </td>
                            <td className="py-3.5 px-4">
                              <p className="font-bold text-slate-800">{p.course?.title}</p>
                              <p className="font-mono text-[10px] text-slate-400">
                                {p.course?.slug || p.courseId}
                              </p>
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 font-mono font-black text-slate-900">
                                <span>{p.utrNumber}</span>
                                <button
                                  type="button"
                                  onClick={() => copyValue(p.utrNumber)}
                                  className="text-slate-500 hover:text-slate-800 cursor-pointer"
                                  title="Copy Payment Number"
                                >
                                  {copiedKey === p.utrNumber ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </div>
                              {p.payerName && (
                                <p className="text-[11px] text-slate-500 mt-1">
                                  Payer: {p.payerName}
                                </p>
                              )}
                            </td>
                            <td className="py-3.5 px-4">
                              <p className="font-mono text-[11px] text-slate-700">{p.upiId}</p>
                              <p className="text-[11px] font-bold text-slate-900">
                                {p.amountInr > 0 ? `₹${p.amountInr}` : "Standard Fee"}
                              </p>
                            </td>
                            <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                              {new Date(p.submittedAt).toLocaleString("en-IN", {
                                dateStyle: "medium",
                                timeStyle: "short",
                              })}
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full ${
                                  p.status === "APPROVED"
                                    ? "bg-emerald-100 text-emerald-800"
                                    : p.status === "REJECTED"
                                    ? "bg-rose-100 text-rose-800"
                                    : "bg-amber-100 text-amber-800"
                                }`}
                              >
                                {p.status === "APPROVED" ? (
                                  <CheckCircle2 className="w-3 h-3" />
                                ) : p.status === "REJECTED" ? (
                                  <XCircle className="w-3 h-3" />
                                ) : (
                                  <Clock className="w-3 h-3" />
                                )}
                                {p.status}
                              </span>
                              {p.adminNote && (
                                <p className="text-[11px] text-rose-700 mt-1 max-w-[200px]">
                                  {p.adminNote}
                                </p>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              {p.status !== "APPROVED" ? (
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    disabled={reviewingPaymentId === p.id}
                                    onClick={() => handleReviewPayment(p.id, "APPROVE")}
                                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer transition"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    {reviewingPaymentId === p.id
                                      ? "Issuing..."
                                      : "Verify & Issue Certificate"}
                                  </button>
                                  {p.status === "PENDING" && (
                                    <button
                                      type="button"
                                      disabled={reviewingPaymentId === p.id}
                                      onClick={() => handleReviewPayment(p.id, "REJECT")}
                                      className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-[11px] font-bold cursor-pointer transition"
                                    >
                                      Reject
                                    </button>
                                  )}
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => selectTab("certificates")}
                                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition"
                                >
                                  <Award className="w-3.5 h-3.5 text-amber-600" />
                                  View Certificate
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* CERTIFICATES TAB */}
          {tab === "certificates" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-black text-slate-900">
                    Issued Certificates ({filteredCertificates.length})
                  </h1>
                  <p className="text-xs text-slate-500">
                    Verifiable MSME completion credentials issued from PostgreSQL.
                  </p>
                </div>
                <Link
                  to="/certificates/verify"
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-red-300 inline-flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Verification Portal
                </Link>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                {filteredCertificates.length === 0 ? (
                  <div className="p-12 text-center text-sm text-slate-500">
                    No certificates issued yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] uppercase tracking-wider text-slate-400">
                          <th className="py-3.5 px-4 font-bold">Certificate ID</th>
                          <th className="py-3.5 px-4 font-bold">Student</th>
                          <th className="py-3.5 px-4 font-bold">Mobile Number</th>
                          <th className="py-3.5 px-4 font-bold">Course &amp; Course ID</th>
                          <th className="py-3.5 px-4 font-bold">Final Score</th>
                          <th className="py-3.5 px-4 font-bold">Issued Date</th>
                          <th className="py-3.5 px-4 font-bold text-right">PDF</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredCertificates.map((cert) => (
                          <tr key={cert.id} className="hover:bg-slate-50">
                            <td className="py-3 px-4 font-mono font-bold text-slate-900">
                              {cert.certificateCode}
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-bold text-slate-900">{cert.studentName}</p>
                              <p className="text-[11px] text-slate-500">{cert.user?.email}</p>
                            </td>
                            <td className="py-3 px-4 font-semibold text-slate-700">
                              {cert.user?.mobileNumber || "Not provided"}
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-bold text-slate-800">{cert.courseName}</p>
                              <p className="font-mono text-[10px] text-slate-500">{cert.courseId}</p>
                            </td>
                            <td className="py-3 px-4 font-bold text-emerald-700">
                              {cert.score}/{cert.total}
                            </td>
                            <td className="py-3 px-4 text-slate-500">
                              {new Date(cert.issuedAt).toLocaleDateString("en-IN")}
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <Link
                                  to={`/certificates/${cert.certificateCode}`}
                                  className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold inline-flex items-center gap-1"
                                >
                                  <Eye className="w-3 h-3" />
                                  View
                                </Link>
                                <a
                                  href={`/api/certificates/${cert.certificateCode}/pdf`}
                                  className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-bold inline-flex items-center gap-1"
                                >
                                  <Download className="w-3 h-3" />
                                  PDF
                                </a>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* EXAM & QUIZ RESULTS TAB */}
          {tab === "results" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3">
                <h2 className="font-bold text-slate-900">Recent Student Exam Submissions</h2>
                {(data.recentExamAttempts || []).length === 0 ? (
                  <p className="text-sm text-slate-500">No exam submissions yet.</p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {data.recentExamAttempts.map((ex: any) => (
                      <div key={ex.id} className="py-2.5 flex items-center justify-between text-sm">
                        <div>
                          <p className="font-semibold text-slate-900">
                            {ex.user?.name}{" "}
                            <span className="text-xs font-normal text-slate-500">
                              ({ex.user?.email}
                              {ex.user?.mobileNumber ? ` • ${ex.user.mobileNumber}` : ""})
                            </span>
                          </p>
                          <p className="text-xs text-slate-500">
                            {ex.course?.title} ({ex.courseId}) • {ex.examType}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            ex.passed
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-700"
                          }`}
                        >
                          {ex.score}/{ex.total}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3">
                <h2 className="font-bold text-slate-900">Recent Topic Quiz Attempts</h2>
                {(data.recentQuizAttempts || []).length === 0 ? (
                  <p className="text-sm text-slate-500">No quiz attempts yet.</p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {data.recentQuizAttempts.map((qz: any) => (
                      <div key={qz.id} className="py-2.5 flex items-center justify-between text-sm">
                        <div>
                          <p className="font-semibold text-slate-900">{qz.user?.name}</p>
                          <p className="text-xs text-slate-500">
                            {qz.topic?.module?.course?.title} — {qz.topic?.title}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            qz.passed
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-700"
                          }`}
                        >
                          {qz.score}/{qz.total}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* QUESTION BANK TAB */}
          {tab === "questions" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <form
                onSubmit={handleCreateQuestion}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3 h-fit"
              >
                <h2 className="font-bold text-slate-900">Add MCQ Question</h2>
                <select
                  value={qCourseId}
                  onChange={(e) => {
                    setQCourseId(e.target.value);
                    setQModId("");
                    setQTopicId("");
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  {courses.map((c: any) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
                <select
                  value={qModId}
                  onChange={(e) => {
                    setQModId(e.target.value);
                    setQTopicId("");
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  <option value="">Module (optional)</option>
                  {(selectedQCourse?.modules || []).map((m: any) => (
                    <option key={m.id} value={m.id}>
                      {m.title}
                    </option>
                  ))}
                </select>
                <select
                  value={qTopicId}
                  onChange={(e) => setQTopicId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  <option value="">Topic (optional)</option>
                  {(selectedQMod?.topics || []).map((t: any) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={qScope}
                    onChange={(e) => setQScope(e.target.value as any)}
                    className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  >
                    <option value="TOPIC_QUIZ">Topic Quiz (5)</option>
                    <option value="MODULE_EXAM">Module Exam (50)</option>
                    <option value="FINAL_EXAM">Final Exam (100)</option>
                  </select>
                  <select
                    value={qDiff}
                    onChange={(e) => setQDiff(e.target.value as any)}
                    className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  >
                    <option value="BASIC">BASIC</option>
                    <option value="CONCEPTUAL">CONCEPTUAL</option>
                    <option value="PRACTICAL">PRACTICAL</option>
                    <option value="SCENARIO">SCENARIO</option>
                  </select>
                </div>
                <textarea
                  required
                  rows={2}
                  value={qPrompt}
                  onChange={(e) => setQPrompt(e.target.value)}
                  placeholder="Question prompt..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
                {qOpts.map((opt, idx) => (
                  <input
                    key={idx}
                    required
                    value={opt}
                    onChange={(e) => {
                      const next = [...qOpts];
                      next[idx] = e.target.value;
                      setQOpts(next);
                    }}
                    placeholder={`Option ${idx + 1}`}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-sm"
                  />
                ))}
                <select
                  value={qCorrect}
                  onChange={(e) => setQCorrect(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  <option value={0}>Correct: Option 1</option>
                  <option value={1}>Correct: Option 2</option>
                  <option value={2}>Correct: Option 3</option>
                  <option value={3}>Correct: Option 4</option>
                </select>
                <input
                  required
                  value={qExpl}
                  onChange={(e) => setQExpl(e.target.value)}
                  placeholder="Explanation shown after submission..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-semibold cursor-pointer"
                >
                  Save Question
                </button>
              </form>

              <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3">
                <h2 className="font-bold text-slate-900">Recent Question Bank Entries</h2>
                <div className="divide-y divide-slate-100 max-h-[650px] overflow-y-auto">
                  {questions.map((q) => (
                    <div key={q.id} className="py-3 flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-bold text-red-700">{q.course?.title}</span>
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {q.scope}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                            {q.difficulty}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded font-semibold ${
                              q.status === "APPROVED"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {q.status}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-slate-900 mt-1">{q.prompt}</p>
                      </div>
                      {q.status === "PENDING" && (
                        <div className="flex gap-1 shrink-0">
                          <button
                            onClick={() => handleQuestionStatus(q.id, "APPROVED")}
                            className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleQuestionStatus(q.id, "REJECTED")}
                            className="p-1.5 rounded-lg bg-rose-50 text-rose-700 cursor-pointer"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* AI CONTENT STUDIO TAB */}
          {tab === "ai" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <form
                onSubmit={handleGenerateAI}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4 h-fit"
              >
                <h2 className="font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  AI Course Content Generator
                </h2>
                <p className="text-xs text-slate-600">
                  Generates lesson explanations, scripts, slides, code demos, assignments, 5 topic
                  quiz MCQs, and module exam questions. Remains unpublished until approved.
                </p>
                <select
                  value={aiCourseId}
                  onChange={(e) => {
                    setAiCourseId(e.target.value);
                    setAiModId("");
                    setAiTopicId("");
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  {courses.map((c: any) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
                <select
                  required
                  value={aiModId}
                  onChange={(e) => {
                    setAiModId(e.target.value);
                    setAiTopicId("");
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  <option value="">Select Module...</option>
                  {(selectedAiCourse?.modules || []).map((m: any) => (
                    <option key={m.id} value={m.id}>
                      {m.title}
                    </option>
                  ))}
                </select>
                <select
                  value={aiTopicId}
                  onChange={(e) => setAiTopicId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  <option value="">Create New Topic (or select existing)</option>
                  {(selectedAiMod?.topics || []).map((t: any) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
                {!aiTopicId && (
                  <input
                    required
                    value={aiNewTopicTitle}
                    onChange={(e) => setAiNewTopicTitle(e.target.value)}
                    placeholder="New Topic Title..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                )}
                <select
                  value={aiDiff}
                  onChange={(e) => setAiDiff(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <button
                  type="submit"
                  disabled={aiGenerating}
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold cursor-pointer"
                >
                  {aiGenerating ? "Generating..." : "Generate AI Content Package"}
                </button>
              </form>

              <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
                <h2 className="font-bold text-slate-900">AI Content Review Queue</h2>
                {(data.aiContents || []).length === 0 ? (
                  <p className="text-sm text-slate-500">No AI content packages generated yet.</p>
                ) : (
                  <div className="space-y-3">
                    {data.aiContents.map((item: any) => {
                      const pkg = JSON.parse(item.payloadJson);
                      return (
                        <div
                          key={item.id}
                          className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="font-bold text-sm text-slate-900">
                                {pkg.topicTitle} ({item.difficulty})
                              </p>
                              <p className="text-xs text-slate-500">
                                {item.course?.title} • {item.module?.title} • 5 Quiz MCQs +{" "}
                                {pkg.moduleBankQuestions?.length || 0} Bank MCQs
                              </p>
                            </div>
                            <span
                              className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                                item.status === "APPROVED"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : item.status === "REJECTED"
                                  ? "bg-rose-100 text-rose-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>
                          <p className="text-xs text-slate-700 line-clamp-2">{pkg.introduction}</p>
                          {item.status === "PENDING" && (
                            <div className="flex gap-2 pt-1">
                              <button
                                onClick={() => handleReviewAI(item.id, "APPROVE")}
                                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
                              >
                                Approve &amp; Publish to Course
                              </button>
                              <button
                                onClick={() => handleReviewAI(item.id, "REJECT")}
                                className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PLATFORM SETTINGS TAB */}
          {tab === "settings" && (
            <div className="space-y-6">
              <form
                onSubmit={handleSaveUpiSettings}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-emerald-600" />
                      UPI Certificate Payment Configuration
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Students see a live QR code &amp; UPI ID for this account after passing their
                      100-question final exam.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Official Receiver UPI ID
                    </label>
                    <input
                      type="text"
                      value={upiIdInput}
                      onChange={(e) => setUpiIdInput(e.target.value)}
                      placeholder="vr271028-1@okhdfcbank"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Certificate Fee (INR) — 0 for custom/any amount in UPI app
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={upiFeeInput}
                      onChange={(e) => setUpiFeeInput(e.target.value)}
                      placeholder="0"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingUpi}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-extrabold cursor-pointer transition"
                  >
                    {savingUpi ? "Saving..." : "Save UPI Payment Settings"}
                  </button>
                </div>
              </form>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-red-600" />
                  Platform Assessment Standards
                </h2>
                <div className="divide-y divide-slate-100 text-sm">
                  {(data.settings || []).map((s: any) => (
                    <div key={s.id} className="py-3 flex items-center justify-between">
                      <span className="font-mono text-xs text-slate-600">{s.key}</span>
                      <span className="font-bold text-slate-900">{s.valueJson}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* STUDENT FULL DETAIL MODAL */}
      {selectedStudent && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="bg-white rounded-3xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 text-white font-black text-lg flex items-center justify-center shadow-md">
                  {(selectedStudent.name || "S").slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">{selectedStudent.name}</h3>
                  <p className="text-xs font-mono font-bold text-red-600">
                    {studentShortId(selectedStudent.id)} • User ID: {selectedStudent.id}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <p className="text-slate-400 font-bold uppercase text-[10px]">Email Address</p>
                <p className="font-bold text-slate-900 mt-0.5">{selectedStudent.email}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <p className="text-slate-400 font-bold uppercase text-[10px]">Mobile Number</p>
                <p className="font-bold text-slate-900 mt-0.5">
                  {selectedStudent.mobileNumber || "Not provided"}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <p className="text-slate-400 font-bold uppercase text-[10px]">Joined Date</p>
                <p className="font-bold text-slate-900 mt-0.5">
                  {new Date(selectedStudent.createdAt).toLocaleString("en-IN")}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <p className="text-slate-400 font-bold uppercase text-[10px]">Learning Activity</p>
                <p className="font-bold text-slate-900 mt-0.5">
                  {selectedStudent._count?.progress ?? 0} Chapters Completed •{" "}
                  {selectedStudent._count?.quizAttempts ?? 0} Quizzes •{" "}
                  {selectedStudent._count?.examAttempts ?? 0} Exams
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-red-600" />
                Enrolled Courses ({selectedStudent.enrollments?.length ?? 0})
              </h4>
              {(selectedStudent.enrollments || []).length === 0 ? (
                <p className="text-xs text-slate-500 p-3 rounded-xl bg-slate-50">
                  This student has not enrolled in any course yet.
                </p>
              ) : (
                <div className="space-y-2">
                  {selectedStudent.enrollments.map((enr: any) => (
                    <div
                      key={enr.id}
                      className="p-3.5 rounded-2xl border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <p className="font-extrabold text-slate-900">{enr.course?.title}</p>
                        <p className="font-mono text-[11px] text-slate-500">
                          Course ID: {enr.courseId} • Enrolled{" "}
                          {new Date(enr.enrolledAt).toLocaleDateString("en-IN")}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                            enr.status === "COMPLETED"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-indigo-50 text-indigo-700"
                          }`}
                        >
                          {enr.status}
                        </span>
                        <Link
                          to={`/courses/${enr.course?.slug}`}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                          title="Open Course"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {(selectedStudent.certificates || []).length > 0 && (
              <div className="space-y-2">
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-500" />
                  Certificates ({selectedStudent.certificates.length})
                </h4>
                {selectedStudent.certificates.map((c: any) => (
                  <div
                    key={c.id}
                    className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{c.courseName}</p>
                      <p className="font-mono text-[11px] text-slate-600">{c.certificateCode}</p>
                    </div>
                    <a
                      href={`/api/certificates/${c.certificateCode}/pdf`}
                      className="px-3 py-1 rounded-lg bg-amber-600 text-white font-bold"
                    >
                      PDF
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
