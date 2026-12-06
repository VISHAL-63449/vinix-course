import { Link } from "react-router-dom";
import { Award, BookOpen, Code2, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { CoursesCatalog } from "@/components/CoursesCatalog";

export default function CoursesPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Clean Centered Light Editorial Header (No Dark/Split Box Template) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-rose-50/70 via-white to-slate-50 border-b border-slate-200/70">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[640px] h-[240px] rounded-full bg-gradient-to-r from-rose-100/60 via-red-50/40 to-amber-100/50 blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8 sm:pb-10 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-rose-200 text-red-700 text-[11px] font-extrabold uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-red-600" />
            <span>100% Free Technology Tracks • 14 Domains</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.1]">
            Explore Independent{" "}
            <span className="text-red-600">Tech Courses</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Master practical engineering across <strong>459 interactive chapters</strong> — complete
            with structured syntax guides, hands-on code labs, downloadable PDF notes, 5-question
            quizzes, 50-question module exams, and 100-question final certification exams.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href="#catalog"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-xs sm:text-sm font-extrabold shadow-md shadow-red-600/20 transition cursor-pointer"
            >
              Browse All 14 Courses
            </a>
            <Link
              to="/certificates/verify"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm font-bold shadow-2xs transition"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Verify Certificate
            </Link>
          </div>

          {/* Sleek Compact 4-Metric Trust Bar */}
          <div className="pt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 text-left">
            <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5 shadow-2xs flex items-center gap-3 hover:border-red-200 transition">
              <span className="w-10 h-10 rounded-xl bg-rose-50 text-red-600 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-black text-slate-900">459 Chapters</p>
                <p className="text-[11px] text-slate-500">18–60 per domain</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5 shadow-2xs flex items-center gap-3 hover:border-amber-200 transition">
              <span className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Code2 className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-black text-slate-900">Labs &amp; PDFs</p>
                <p className="text-[11px] text-slate-500">Copyable code &amp; notes</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5 shadow-2xs flex items-center gap-3 hover:border-indigo-200 transition">
              <span className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-black text-slate-900">3-Tier Exams</p>
                <p className="text-[11px] text-slate-500">5Q, 50Q &amp; 100Q tests</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5 shadow-2xs flex items-center gap-3 hover:border-emerald-200 transition">
              <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-black text-slate-900">QR Certified</p>
                <p className="text-[11px] text-slate-500">MSME verified record</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CoursesCatalog />
    </div>
  );
}
