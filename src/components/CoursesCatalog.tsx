"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BookOpen,
  Layers,
  CheckCircle2,
  ArrowRight,
  Lock,
} from "lucide-react";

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

export function CoursesCatalog({ limit }: { limit?: number }) {
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");

  useEffect(() => {
    fetch("/api/courses")
      .then((r) => r.json())
      .then((d) => setCourses(d.courses || []))
      .finally(() => setLoading(false));
  }, []);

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
    return limit ? list.slice(0, limit) : list;
  }, [courses, search, category, limit]);

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Independent Technology Courses ({filtered.length})
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Each course has its own syllabus, modules, video lessons, 5-question quizzes, and
            examinations.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="pl-9 pr-4 py-2 rounded-full border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500 w-full sm:w-64"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2 rounded-full border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "ALL" ? "All Categories" : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-64 rounded-2xl bg-slate-200 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <Lock className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="font-semibold text-slate-700">No matching courses found</p>
          <p className="text-sm text-slate-500 mt-1">Try clearing your search or category filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course, idx) => {
            const badgeClass =
              CATEGORY_COLORS[course.category] || "bg-slate-100 text-slate-700 border-slate-200";
            return (
              <div
                key={course.id}
                className="group bg-white rounded-2xl border border-slate-200 hover:border-red-300 hover:shadow-lg transition flex flex-col overflow-hidden"
              >
                {course.thumbnail && (
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span
                      className={`absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full border shadow-xs ${badgeClass}`}
                    >
                      {course.category}
                    </span>
                    <span className="absolute top-3 right-3 text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-neutral-950/80 text-white">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col">
                  {!course.thumbnail && (
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${badgeClass}`}
                      >
                        {course.category}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                  )}

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-red-600 transition">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-3 flex-1">
                    {course.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-neutral-700" />
                      {course.moduleCount} Modules
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-neutral-700" />
                      {course.topicCount} Topics
                    </span>
                    {course.enrollmentStatus && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {course.enrollmentStatus === "COMPLETED" ? "Completed" : "Enrolled"}
                      </span>
                    )}
                  </div>
                </div>

                <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">{course.level}</span>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-red-600 hover:text-red-700"
                  >
                    Open Course
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
