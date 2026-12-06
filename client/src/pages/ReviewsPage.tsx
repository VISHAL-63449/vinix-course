import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Award, CheckCircle2, MessageSquareQuote, Star } from "lucide-react";

interface CourseReview {
  name: string;
  initial: string;
  category: string;
  domainBadge: string;
  courseDetail: string;
  quote: string;
  accentBar: string;
  pillTone: string;
  avatarTone: string;
}

const FILTER_CATEGORIES = [
  { id: "All", activeClass: "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md shadow-red-500/25 border-transparent" },
  { id: "Web Frontend", activeClass: "bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md shadow-sky-500/25 border-transparent" },
  { id: "Python & AI", activeClass: "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/25 border-transparent" },
  { id: "Java & Systems", activeClass: "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25 border-transparent" },
  { id: "Databases", activeClass: "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25 border-transparent" },
  { id: "Backend APIs", activeClass: "bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-md shadow-cyan-500/25 border-transparent" },
  { id: "UI/UX Design", activeClass: "bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-md shadow-purple-500/25 border-transparent" },
];

const VERIFIED_REVIEWS: CourseReview[] = [
  {
    name: "Aarav Sharma",
    initial: "A",
    category: "Web Frontend",
    domainBadge: "REACT.JS & JS",
    courseDetail: "React.js — 24 Chapters • Certified",
    quote:
      "The 24-chapter React track with Hooks, Context API, custom debounced hooks, and copyable #0b1220 syntax blocks completely eliminated my confusion around state immutability.",
    accentBar: "border-t-sky-500 hover:border-sky-300",
    pillTone: "bg-sky-50 text-sky-700 border-sky-200",
    avatarTone: "bg-sky-100 text-sky-700",
  },
  {
    name: "Karthik Raja",
    initial: "K",
    category: "Python & AI",
    domainBadge: "AI & MACHINE LEARNING",
    courseDetail: "Artificial Intelligence (AI) — Certified",
    quote:
      "Covering A* search, scikit-learn leakage-free pipelines, PyTorch neural networks, RAG vector search, and an AI Chatbot capstone in structured reading guides is unbeatable.",
    accentBar: "border-t-emerald-500 hover:border-emerald-300",
    pillTone: "bg-emerald-50 text-emerald-700 border-emerald-200",
    avatarTone: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Harish Nair",
    initial: "H",
    category: "Java & Systems",
    domainBadge: "JAVA & OOP",
    courseDetail: "Java Programming — Certified",
    quote:
      "Java Streams, Generics, Records, Collections, and the Banking Management System mini project are explained line by line with real edge cases. Passing the 100-question final exam felt rewarding.",
    accentBar: "border-t-indigo-500 hover:border-indigo-300",
    pillTone: "bg-indigo-50 text-indigo-700 border-indigo-200",
    avatarTone: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "Ananya Iyer",
    initial: "A",
    category: "UI/UX Design",
    domainBadge: "UI/UX DESIGN",
    courseDetail: "UI/UX Design — 18 Chapters • Certified",
    quote:
      "From Figma Auto Layout Hug/Fill constraints and WCAG contrast math to W3C design tokens and mobile e-commerce case studies, every lesson gave practical design standards I use daily.",
    accentBar: "border-t-purple-500 hover:border-purple-300",
    pillTone: "bg-purple-50 text-purple-700 border-purple-200",
    avatarTone: "bg-purple-100 text-purple-700",
  },
  {
    name: "Priya Nair",
    initial: "P",
    category: "Python & AI",
    domainBadge: "PYTHON 3",
    courseDetail: "Python Programming — Certified",
    quote:
      "Having deep textbook lessons, exact console outputs, decorators, generators, and downloadable PDF notes made interview revision fast without skipping fundamentals.",
    accentBar: "border-t-teal-500 hover:border-teal-300",
    pillTone: "bg-teal-50 text-teal-700 border-teal-200",
    avatarTone: "bg-teal-100 text-teal-700",
  },
  {
    name: "Vikram Reddy",
    initial: "V",
    category: "Databases",
    domainBadge: "SQL & POSTGRESQL",
    courseDetail: "SQL — 18 Chapters • Certified",
    quote:
      "Learning SQL Joins, CTEs, Window Functions (DENSE_RANK/OVER), constraints, and query EXPLAIN ANALYZE in one dedicated SQL track helped me ace two backend interviews.",
    accentBar: "border-t-amber-500 hover:border-amber-300",
    pillTone: "bg-amber-50 text-amber-800 border-amber-200",
    avatarTone: "bg-amber-100 text-amber-800",
  },
  {
    name: "Manikandan S.",
    initial: "M",
    category: "Backend APIs",
    domainBadge: "NODE & EXPRESS",
    courseDetail: "Express.js & Node.js — Certified",
    quote:
      "Event Loop deep dives, Worker Threads, Zod validation middleware, JWT HttpOnly cookie auth, and 4-arg error handling made my portfolio API production-ready.",
    accentBar: "border-t-cyan-500 hover:border-cyan-300",
    pillTone: "bg-cyan-50 text-cyan-700 border-cyan-200",
    avatarTone: "bg-cyan-100 text-cyan-700",
  },
  {
    name: "Deepak Yadav",
    initial: "D",
    category: "Java & Systems",
    domainBadge: "C & C++ SYSTEMS",
    courseDetail: "C++ Programming — Certified",
    quote:
      "Pointer decay, malloc/free discipline, RAII smart pointers, virtual destructors, and STL algorithms finally clicked after reading the worked memory examples.",
    accentBar: "border-t-violet-500 hover:border-violet-300",
    pillTone: "bg-violet-50 text-violet-700 border-violet-200",
    avatarTone: "bg-violet-100 text-violet-700",
  },
  {
    name: "Divya Menon",
    initial: "D",
    category: "Databases",
    domainBadge: "MONGODB NOSQL",
    courseDetail: "MongoDB — 18 Chapters • Certified",
    quote:
      "Separating MongoDB and SQL into independent domains stopped all confusion. Aggregation pipelines, $lookup, compound indexes, and ACID transactions are crystal clear now.",
    accentBar: "border-t-orange-500 hover:border-orange-300",
    pillTone: "bg-orange-50 text-orange-700 border-orange-200",
    avatarTone: "bg-orange-100 text-orange-700",
  },
  {
    name: "Sneha Kulkarni",
    initial: "S",
    category: "Web Frontend",
    domainBadge: "HTML5 & CSS3",
    courseDetail: "HTML & CSS Tracks — Certified",
    quote:
      "Clean Flexbox, CSS Grid auto-fit, ARIA accessibility, and SEO semantic landmarks — Fast Enroll opened Lesson 1 immediately and the 5-question quizzes reinforced every concept.",
    accentBar: "border-t-rose-500 hover:border-rose-300",
    pillTone: "bg-rose-50 text-rose-700 border-rose-200",
    avatarTone: "bg-rose-100 text-rose-700",
  },
  {
    name: "Rohit Verma",
    initial: "R",
    category: "Backend APIs",
    domainBadge: "REST API ARCHITECTURE",
    courseDetail: "Node.js — 24 Chapters • Certified",
    quote:
      "Building a pure Node.js REST API cleanly alongside Express Helmet rate-limiting and PM2/Docker deployment notes gave me complete backend confidence.",
    accentBar: "border-t-red-500 hover:border-red-300",
    pillTone: "bg-red-50 text-red-700 border-red-200",
    avatarTone: "bg-red-100 text-red-700",
  },
  {
    name: "Neha Gupta",
    initial: "N",
    category: "UI/UX Design",
    domainBadge: "DESIGN SYSTEMS",
    courseDetail: "UI/UX Design — Certified",
    quote:
      "Learning how Figma semantic variables map directly to CSS custom properties and 8pt spacing grids transformed how I collaborate with frontend engineers.",
    accentBar: "border-t-pink-500 hover:border-pink-300",
    pillTone: "bg-pink-50 text-pink-700 border-pink-200",
    avatarTone: "bg-pink-100 text-pink-700",
  },
];

export default function ReviewsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredReviews = useMemo(() => {
    if (selectedCategory === "All") return VERIFIED_REVIEWS;
    return VERIFIED_REVIEWS.filter((r) => r.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:36px_36px] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-10">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-50 via-white to-indigo-50 border border-rose-200 text-red-700 text-[11px] font-extrabold uppercase tracking-[0.16em] shadow-2xs">
            <MessageSquareQuote className="w-3.5 h-3.5 text-red-600" />
            Learner Feedback Panel
          </span>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.08]">
            Loved by Learners{" "}
            <span className="bg-gradient-to-r from-red-600 via-rose-600 to-indigo-600 bg-clip-text text-transparent">
              Across India
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Read verified reviews, syntax mastery highlights, and project completion experiences
            from students who completed independent courses and certification exams at VINIX.
          </p>
        </div>

        {/* Interactive Multi-Color Domain Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-4xl mx-auto">
          {FILTER_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition duration-150 cursor-pointer ${
                  isActive
                    ? cat.activeClass
                    : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-2xs"
                }`}
              >
                {cat.id}
              </button>
            );
          })}
        </div>

        {/* Metrics Strip */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-white/95 backdrop-blur border border-slate-200/90 shadow-lg shadow-slate-900/5 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          <div className="p-6 text-center">
            <p className="text-3xl font-black text-red-600 inline-flex items-center gap-1">
              4.9 <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
            </p>
            <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
              Average Course Rating
            </p>
          </div>
          <div className="p-6 text-center">
            <p className="text-3xl font-black text-emerald-600">100%</p>
            <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
              Verified Completion Reviews
            </p>
          </div>
          <div className="p-6 text-center">
            <p className="text-3xl font-black text-indigo-600">1,000+</p>
            <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
              Certified Course Learners
            </p>
          </div>
        </div>

        {/* Multi-Color Verified Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((r) => (
            <article
              key={`${r.name}-${r.domainBadge}`}
              className={`group rounded-2xl bg-white border border-slate-200/90 border-t-[3px] p-6 shadow-sm hover:-translate-y-1 hover:shadow-xl transition duration-200 flex flex-col justify-between gap-4 ${r.accentBar}`}
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold uppercase tracking-wider ${r.pillTone}`}
                  >
                    {r.domainBadge}
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">&ldquo;{r.quote}&rdquo;</p>
              </div>

              <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${r.avatarTone}`}
                  >
                    {r.initial}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-slate-900 truncate">{r.name}</p>
                    <p className="text-[11px] font-medium text-slate-500 truncate">
                      {r.courseDetail}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="rounded-3xl bg-gradient-to-r from-red-600 via-rose-600 to-indigo-700 text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-red-900/10">
          <div>
            <h2 className="text-2xl font-black">Ready to Build Your Next Tech Skill?</h2>
            <p className="text-sm text-rose-100 mt-1">
              Enroll in any of our 14 independent courses and earn your verifiable VINIX certificate.
            </p>
          </div>
          <Link
            to="/courses"
            className="px-6 py-3 rounded-full bg-white hover:bg-rose-50 text-red-700 text-sm font-extrabold inline-flex items-center gap-2 shrink-0 shadow-md transition"
          >
            <Award className="w-4 h-4" />
            Explore 14 Courses
          </Link>
        </div>
      </div>
    </div>
  );
}
