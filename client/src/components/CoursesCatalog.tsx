import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  BookOpen,
  Layers,
  CheckCircle2,
  Lock,
  Zap,
  Clock,
  Play,
  X,
  SlidersHorizontal,
  Sparkles,
  FileText,
  Award,
} from "lucide-react";
import { assetUrl, fetchJson } from "@/lib/api";

interface CourseItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  thumbnail: string | null;
  category: string;
  level: string;
  moduleCount: number;
  topicCount: number;
  enrolledCount: number;
  enrollmentStatus: string | null;
  firstTopicId?: string | null;
}

const CATEGORY_COLORS: Record<string, string> = {
  "Web Frontend": "bg-red-50 text-red-700 border-red-200",
  "Programming & Web": "bg-amber-50 text-amber-800 border-amber-200",
  Databases: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Programming & AI": "bg-indigo-50 text-indigo-700 border-indigo-200",
  Programming: "bg-orange-50 text-orange-700 border-orange-200",
  "Systems Programming": "bg-slate-100 text-slate-700 border-slate-300",
  "Backend Runtime": "bg-lime-50 text-lime-700 border-lime-200",
  "Backend Framework": "bg-teal-50 text-teal-700 border-teal-200",
  Design: "bg-pink-50 text-pink-700 border-pink-200",
  "AI & Machine Learning": "bg-purple-50 text-purple-700 border-purple-200",
};

const COURSES_CACHE_KEY = "vinix_courses_cache_v2";

// Static fallback catalog when deployed on static-only hosts (e.g., GitHub Pages without API backend)
const STATIC_COURSES_FALLBACK: CourseItem[] = [
  { id: "html", slug: "html", title: "HTML5 Complete Mastery", description: "Semantic web structure, forms, accessibility, SEO tags, media APIs, and responsive architecture.", thumbnail: "/images/courses/html.png", category: "Web Frontend", level: "Beginner to Advanced", moduleCount: 3, topicCount: 60, enrolledCount: 0, enrollmentStatus: null },
  { id: "css", slug: "css", title: "CSS3 & Modern Layout Engineering", description: "Flexbox, CSS Grid, responsive breakpoints, animations, custom properties, and UI polish.", thumbnail: "/images/courses/css.png", category: "Web Frontend", level: "Beginner to Advanced", moduleCount: 3, topicCount: 60, enrolledCount: 0, enrollmentStatus: null },
  { id: "javascript", slug: "javascript", title: "JavaScript ES6+ Deep Track", description: "DOM manipulation, async/await, promises, closures, prototypes, modules, and clean engineering.", thumbnail: "/images/courses/javascript.png", category: "Programming & Web", level: "Beginner to Advanced", moduleCount: 3, topicCount: 33, enrolledCount: 0, enrollmentStatus: null },
  { id: "react", slug: "react", title: "React.js Frontend Architecture", description: "Hooks, component state, routing, performance patterns, forms, and production SPAs.", thumbnail: "/images/courses/react.png", category: "Web Frontend", level: "Beginner to Advanced", moduleCount: 3, topicCount: 33, enrolledCount: 0, enrollmentStatus: null },
  { id: "python", slug: "python", title: "Python Programming & Automation", description: "Core syntax, data structures, OOP, file workflows, scripting, and backend foundations.", thumbnail: "/images/courses/python.png", category: "Programming & AI", level: "Beginner to Advanced", moduleCount: 3, topicCount: 33, enrolledCount: 0, enrollmentStatus: null },
  { id: "java", slug: "java", title: "Java Core & Object-Oriented Engineering", description: "JVM fundamentals, OOP mastery, Collections, exceptions, streams, and scalable architecture.", thumbnail: "/images/courses/java.png", category: "Programming", level: "Beginner to Advanced", moduleCount: 3, topicCount: 60, enrolledCount: 0, enrollmentStatus: null },
  { id: "c", slug: "c", title: "C Programming & Systems Foundations", description: "Pointers, memory management, structs, file I/O, algorithms, and low-level problem solving.", thumbnail: "/images/courses/c.png", category: "Systems Programming", level: "Beginner to Advanced", moduleCount: 3, topicCount: 33, enrolledCount: 0, enrollmentStatus: null },
  { id: "cpp", slug: "cpp", title: "C++ STL & Modern Systems Track", description: "OOP in C++, templates, Standard Template Library, smart pointers, and competitive DSA.", thumbnail: "/images/courses/cpp.png", category: "Systems Programming", level: "Beginner to Advanced", moduleCount: 3, topicCount: 33, enrolledCount: 0, enrollmentStatus: null },
  { id: "nodejs", slug: "nodejs", title: "Node.js Backend Runtime Mastery", description: "Event loop, streams, file system, HTTP servers, authentication, and scalable backend services.", thumbnail: "/images/courses/node.png", category: "Backend Runtime", level: "Beginner to Advanced", moduleCount: 3, topicCount: 33, enrolledCount: 0, enrollmentStatus: null },
  { id: "expressjs", slug: "expressjs", title: "Express.js REST API Engineering", description: "Routing, middleware pipelines, validation, JWT cookies, error handling, and API security.", thumbnail: "/images/courses/express.png", category: "Backend Framework", level: "Beginner to Advanced", moduleCount: 3, topicCount: 18, enrolledCount: 0, enrollmentStatus: null },
  { id: "mongodb", slug: "mongodb", title: "MongoDB NoSQL Database Design", description: "Document modeling, CRUD, indexing, aggregation pipelines, schemas, and query tuning.", thumbnail: "/images/courses/mongodb.png", category: "Databases", level: "Beginner to Advanced", moduleCount: 3, topicCount: 18, enrolledCount: 0, enrollmentStatus: null },
  { id: "sql", slug: "sql", title: "SQL & Relational PostgreSQL Mastery", description: "Relational schema design, joins, subqueries, window functions, transactions, and indexes.", thumbnail: "/images/courses/sql.png", category: "Databases", level: "Beginner to Advanced", moduleCount: 3, topicCount: 18, enrolledCount: 0, enrollmentStatus: null },
  { id: "ui-ux", slug: "ui-ux", title: "UI/UX Product Design Systems", description: "Visual hierarchy, typography, wireframing, Figma workflows, usability, and design tokens.", thumbnail: "/images/courses/ui.png", category: "Design", level: "Beginner to Advanced", moduleCount: 3, topicCount: 18, enrolledCount: 0, enrollmentStatus: null },
  { id: "ai", slug: "ai", title: "AI & Prompt Engineering Foundations", description: "LLMs, prompt engineering, RAG workflows, AI API integration, and real-world automation.", thumbnail: "/images/courses/ai.png", category: "AI & Machine Learning", level: "Beginner to Advanced", moduleCount: 3, topicCount: 33, enrolledCount: 0, enrollmentStatus: null },
];

function readCachedCourses(): CourseItem[] {
  try {
    const raw = sessionStorage.getItem(COURSES_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CoursesCatalog({ limit }: { limit?: number }) {
  const navigate = useNavigate();
  const initialCourses = useMemo(() => readCachedCourses(), []);
  const [courses, setCourses] = useState<CourseItem[]>(initialCourses);
  const [loading, setLoading] = useState(initialCourses.length === 0);
  const [error, setError] = useState("");
  const [enrollingId, setEnrollingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [sortBy, setSortBy] = useState<"default" | "chapters" | "alpha">("default");

  async function handleQuickEnroll(course: CourseItem) {
    if (course.enrollmentStatus && course.firstTopicId) {
      navigate(`/learn/${course.slug}/${course.firstTopicId}`);
      return;
    }
    setEnrollingId(course.id);
    try {
      const res = await fetch(`/api/courses/${course.id}/enroll`, { method: "POST" });
      if (res.status === 401) {
        navigate("/login");
        return;
      }
      const data = await res.json();
      if (res.ok && data.firstTopicId) {
        try {
          sessionStorage.removeItem("vinix_dashboard_cache_v3");
          sessionStorage.removeItem(`vinix_course_${course.slug}`);
        } catch {
          // Ignore storage errors
        }
        navigate(`/learn/${course.slug}/${data.firstTopicId}`);
      } else {
        navigate(`/courses/${course.slug}`);
      }
    } catch {
      navigate(`/courses/${course.slug}`);
    } finally {
      setEnrollingId(null);
    }
  }

  function prefetchCourseDetail(slug: string) {
    const key = `vinix_course_${slug}`;
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {
      return;
    }
    void fetch(`/api/courses/${slug}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.course) {
          try {
            sessionStorage.setItem(key, JSON.stringify(d));
          } catch {
            // Ignore storage quota
          }
        }
      })
      .catch(() => {});
  }

  async function loadCourses(silent = false) {
    if (!silent) setLoading(true);
    setError("");
    const res = await fetchJson<{ courses?: CourseItem[]; error?: string }>("/api/courses", undefined, 2);
    if (!res.ok || !res.data) {
      if (typeof window !== "undefined" && !/^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname)) {
        setCourses(STATIC_COURSES_FALLBACK);
        setError("");
      } else if (!silent) {
        setError(res.error || "Unable to load courses");
      }
    } else {
      const list = res.data.courses || [];
      setCourses(list);
      try {
        sessionStorage.setItem(COURSES_CACHE_KEY, JSON.stringify(list));
      } catch {
        // Ignore storage quota errors
      }
    }
    setLoading(false);
  }

  useEffect(() => {
    loadCourses(initialCourses.length > 0);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of courses) {
      counts.set(c.category, (counts.get(c.category) || 0) + 1);
    }
    return counts;
  }, [courses]);

  const categories = useMemo(() => {
    const set = new Set(courses.map((c) => c.category));
    return ["ALL", ...Array.from(set)];
  }, [courses]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = courses.filter((c) => {
      const catOk = category === "ALL" || c.category === category;
      const qOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    const sorted = [...list];
    if (sortBy === "chapters") {
      sorted.sort((a, b) => b.topicCount - a.topicCount);
    } else if (sortBy === "alpha") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    return limit ? sorted.slice(0, limit) : sorted;
  }, [courses, search, category, sortBy, limit]);

  const totalChaptersShown = useMemo(
    () => filtered.reduce((acc, c) => acc + c.topicCount, 0),
    [filtered]
  );

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      {/* Top Header + Search & Sort Toolbar */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-5 sm:p-6 mb-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Technology Course Catalog
              </h2>
              <span className="px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-extrabold">
                {filtered.length} Domains • {totalChaptersShown} Chapters
              </span>
            </div>
            <p className="text-sm text-slate-600 mt-1.5">
              Each course includes structured chapters, syntax code guides, hands-on practical labs,
              5-question quizzes, and verified certification exams.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search HTML, Python, AI..."
                className="pl-10 pr-9 py-2.5 rounded-full border border-slate-200 bg-slate-50 focus:bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500 w-full transition"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  title="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="relative">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "default" | "chapters" | "alpha")}
                className="pl-9 pr-4 py-2.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-white text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer"
              >
                <option value="default">Recommended Order</option>
                <option value="chapters">Most Chapters First</option>
                <option value="alpha">Alphabetical (A–Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Interactive Category Pill Bar */}
        {!limit && categories.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 border-t border-slate-100 no-scrollbar">
            {categories.map((cat) => {
              const active = category === cat;
              const count = cat === "ALL" ? courses.length : categoryCounts.get(cat) || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer border ${
                    active
                      ? "bg-red-600 text-white border-red-600 shadow-sm shadow-red-600/25"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200"
                  }`}
                >
                  <span>{cat === "ALL" ? "All Tracks" : cat}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      active ? "bg-white/20 text-white" : "bg-white text-slate-500 border border-slate-200"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-80 rounded-3xl bg-slate-200 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-rose-200 space-y-3">
          <p className="font-semibold text-rose-700">{error}</p>
          <button
            onClick={() => loadCourses()}
            className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-bold cursor-pointer"
          >
            Retry Loading Courses
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 space-y-3">
          <Lock className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="font-bold text-slate-800">No matching courses found</p>
          <p className="text-sm text-slate-500">
            Try clearing your search keyword or switching back to All Tracks.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("ALL");
            }}
            className="px-5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course, idx) => {
            const badgeClass =
              CATEGORY_COLORS[course.category] || "bg-slate-100 text-slate-700 border-slate-200";
            const estHours = Math.max(1.5, Math.round(course.topicCount * 0.12 * 10) / 10).toFixed(1);
            return (
              <div
                key={course.id}
                onMouseEnter={() => prefetchCourseDetail(course.slug)}
                className="group relative bg-white rounded-3xl border border-slate-200/90 hover:border-red-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(185,28,28,0.11)] transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Animated Top Accent Line */}
                <div className="h-1 w-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {course.thumbnail && (
                  <Link
                    to={`/courses/${course.slug}`}
                    className="relative h-44 w-full bg-slate-900 overflow-hidden block border-b border-slate-100"
                  >
                    <img
                      src={assetUrl(course.thumbnail)}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    {/* Bottom-only subtle gradient scrim so top thumbnail artwork stays unobstructed */}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />
                    <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white border border-white/15">
                        {course.level}
                      </span>
                      {course.enrollmentStatus ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-600 text-white shadow-sm">
                          <CheckCircle2 className="w-3 h-3" />
                          {course.enrollmentStatus === "COMPLETED" ? "Completed" : "Enrolled"}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-red-600/90 backdrop-blur-md text-white shadow-sm">
                          <Sparkles className="w-3 h-3" />
                          Free Track
                        </span>
                      )}
                    </div>
                  </Link>
                )}

                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badgeClass}`}
                      >
                        {course.category}
                      </span>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        100% FREE
                      </span>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-slate-400">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <Link to={`/courses/${course.slug}`} className="block">
                    <h3 className="text-xl font-black text-slate-900 group-hover:text-red-600 transition tracking-tight">
                      {course.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed flex-1">
                    {course.description}
                  </p>

                  {/* Feature Chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-600">
                      <FileText className="w-3 h-3 text-slate-400" />
                      PDF Notes
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-600">
                      <BookOpen className="w-3 h-3 text-slate-400" />
                      Labs &amp; Syntax
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-600">
                      <Award className="w-3 h-3 text-amber-500" />
                      QR Certificate
                    </span>
                  </div>

                  {/* Key Metrics Bar */}
                  <div className="mt-4 pt-3.5 border-t border-slate-100 grid grid-cols-3 gap-2 text-xs text-slate-600 font-medium">
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-900">
                      <Play className="w-3 h-3 fill-red-600 text-red-600 shrink-0" />
                      {course.topicCount} Ch.
                    </span>
                    <span className="inline-flex items-center justify-center gap-1 text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      ~{estHours} hrs
                    </span>
                    <span className="inline-flex items-center justify-end gap-1 text-slate-500">
                      <Layers className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {course.moduleCount} Mod.
                    </span>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-5 sm:px-6 py-3.5 bg-slate-50/90 border-t border-slate-100 flex items-center justify-between gap-2">
                  <Link
                    to={`/courses/${course.slug}`}
                    className="text-xs font-bold text-slate-600 hover:text-slate-950 inline-flex items-center gap-1.5 transition"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    View Syllabus
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleQuickEnroll(course)}
                    disabled={enrollingId === course.id}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 disabled:opacity-60 text-white text-xs font-extrabold shadow-sm shadow-red-600/20 transition cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    {enrollingId === course.id
                      ? "Opening..."
                      : course.enrollmentStatus
                      ? "Continue →"
                      : "Start Free →"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
