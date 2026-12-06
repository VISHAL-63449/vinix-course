import { useState } from "react";
import { Link } from "react-router-dom";
import { assetUrl } from "@/lib/api";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  GraduationCap,
  Layers,
  Quote,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";

const FOUNDER_SKILLS: Array<{ name: string; focus: string; tone: string }> = [
  { name: "React.js", focus: "Component architectures, interactive SPAs & smooth UX", tone: "bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100" },
  { name: "TypeScript", focus: "Type-safe full-stack engineering & API contracts", tone: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" },
  { name: "Node.js", focus: "High-concurrency backend services & REST APIs", tone: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100" },
  { name: "UI/UX Design", focus: "Design systems, accessibility & high-conversion interfaces", tone: "bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100" },
  { name: "Firebase", focus: "Real-time cloud backends, auth & rapid product launches", tone: "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100" },
  { name: "PostgreSQL", focus: "Structured relational data modeling & scalable LMS storage", tone: "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100" },
];

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Pick Course & Fast Enroll",
    summary: "Choose any of 14+ independent tech tracks and unlock Lesson 1 in one click — completely free.",
    detail:
      "Browse our focused domains — from HTML, CSS, JavaScript, React, and Python to Java, C/C++, SQL, MongoDB, Node.js, Express, UI/UX, and AI. Click Fast Enroll to jump straight into Topic 1 with zero wait.",
    ctaLabel: "Browse 14 Courses",
    ctaTo: "/courses",
    icon: BookOpen,
    cardTone: "from-rose-50 to-white border-rose-200",
    badge: "bg-gradient-to-br from-red-600 to-rose-600 text-white",
  },
  {
    step: "02",
    title: "Master Syntax & Examples",
    summary: "Study 18 structured lessons per domain packed with code blocks, comparisons, and pitfalls.",
    detail:
      "Every lesson is crafted as an in-depth interactive textbook chapter featuring clean explanations, key rules, copyable #0b1220 syntax blocks, real outputs, and practical lab walkthroughs.",
    ctaLabel: "Start Learning",
    ctaTo: "/courses",
    icon: Code2,
    cardTone: "from-indigo-50 to-white border-indigo-200",
    badge: "bg-gradient-to-br from-indigo-600 to-blue-600 text-white",
  },
  {
    step: "03",
    title: "Build Labs & Pass Quizzes",
    summary: "Submit hands-on practical labs and clear 5-question topic quizzes (80% pass) + 50-question module exams.",
    detail:
      "Progress unlocks sequentially as you prove mastery on each topic. Completing every module unlocks its timed 50-question Module Exam with detailed topic-wise accuracy analytics.",
    ctaLabel: "Check Dashboard",
    ctaTo: "/dashboard",
    icon: Layers,
    cardTone: "from-amber-50 to-white border-amber-200",
    badge: "bg-gradient-to-br from-amber-500 to-orange-500 text-white",
  },
  {
    step: "04",
    title: "Earn Verified Certificate",
    summary: "Clear the 100-question final certification exam to receive your publicly verifiable credential.",
    detail:
      "Every graduate receives an MSME-recognized VINIX certificate backed by a unique verification ID that recruiters and teams can authenticate anytime on our verification portal.",
    ctaLabel: "Verify a Certificate",
    ctaTo: "/certificates/verify",
    icon: Award,
    cardTone: "from-emerald-50 to-white border-emerald-200",
    badge: "bg-gradient-to-br from-emerald-600 to-teal-600 text-white",
  },
];

export default function AboutPage() {
  const [founderTab, setFounderTab] = useState<"vision" | "initiatives">("vision");
  const [activeSkill, setActiveSkill] = useState(FOUNDER_SKILLS[0]);
  const [activeStep, setActiveStep] = useState(0);

  const selectedStep = JOURNEY_STEPS[activeStep];
  const StepIcon = selectedStep.icon;

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Intro Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-rose-50/50 via-white to-white border-b border-slate-100 py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-rose-200 text-red-700 text-[11px] font-extrabold uppercase tracking-[0.16em] shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-red-600" />
            About VINIX Technology
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
            Bridging learning &amp; <span className="text-red-600">industry</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We run a practical, curriculum-first online technology learning platform that helps
            students build genuine, portfolio-grade engineering skills — not just a certificate.
          </p>
        </div>
      </section>

      {/* Mission & Platform Metrics + MSME */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-red-700 text-[10px] font-extrabold uppercase tracking-[0.16em]">
              Our Mission
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
              MSME-registered.{" "}
              <span className="text-red-600">Student-built.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              The gap between classroom theory and production engineering is huge. We close that gap
              with structured, deep-dive independent courses across 14+ in-demand technology domains
              — complete with syntax references, real coding labs, and multi-tier certification exams.
            </p>

            {/* MSME Recognition Pill */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50/80 to-white border border-amber-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
              <div className="flex items-center gap-3">
                <img
                  src={assetUrl("/images/msme-logo.png?v=2")}
                  alt="MSME Registered Organization"
                  className="w-12 h-12 object-contain rounded-xl bg-white p-1 border border-amber-200 shrink-0"
                />
                <div>
                  <p className="text-sm font-extrabold text-slate-900">MSME Registered Platform</p>
                  <p className="text-xs text-slate-600">
                    Ministry of Micro, Small &amp; Medium Enterprises • Govt. of India
                  </p>
                </div>
              </div>
              <Link
                to="/certificates/verify"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shrink-0 transition"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                Verify Certificate
              </Link>
            </div>
          </div>

          {/* Interactive Pastel Bento Stats */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              { value: "14+", label: "Independent Domains", tone: "from-rose-50 to-white border-rose-200 text-red-600" },
              { value: "459+", label: "Deep Course Chapters", tone: "from-emerald-50 to-white border-emerald-200 text-emerald-600" },
              { value: "100%", label: "Online & Self-Paced", tone: "from-indigo-50 to-white border-indigo-200 text-indigo-600" },
              { value: "₹0", label: "Enrollment Fee", tone: "from-amber-50 to-white border-amber-200 text-amber-600" },
            ].map((stat) => (
              <div
                key={stat.label}
                className={`rounded-2xl bg-gradient-to-br ${stat.tone} border p-6 sm:p-7 text-center shadow-xs hover:-translate-y-1 hover:shadow-md transition duration-200`}
              >
                <p className="text-3xl sm:text-4xl font-black">{stat.value}</p>
                <p className="mt-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Founder — Interactive Showcase (Zero Education Section as Requested) */}
      <section className="py-14 sm:py-16 bg-gradient-to-b from-slate-50/90 via-rose-50/30 to-white border-y border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-[10px] font-extrabold uppercase tracking-[0.18em]">
              <UserCheck className="w-3.5 h-3.5" />
              Leadership &amp; Vision
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900">
              Meet the <span className="text-red-600">Founder</span>
            </h2>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-rose-900/5 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Identity Panel */}
            <div className="lg:col-span-4 bg-gradient-to-br from-red-600 via-rose-600 to-slate-900 text-white p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur border border-white/25 flex items-center justify-center text-2xl font-black tracking-tight shadow-inner">
                  VR
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tight">Vishal R</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-rose-100 mt-1">
                    Founder &amp; CEO • VINIX
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl bg-white/10 backdrop-blur border border-white/15 p-3.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-rose-200">
                    Role
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-rose-200" />
                    Founder &amp; CEO at VINIX
                  </p>
                </div>
                <div className="rounded-xl bg-white/10 backdrop-blur border border-white/15 p-3.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-rose-200">
                    Core Focus
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-rose-200" />
                    Web Dev, EdTech &amp; Digital Solutions
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Bio, Quote & Skills */}
            <div className="lg:col-span-8 p-7 sm:p-9 space-y-6">
              {/* Interactive Tab Switcher */}
              <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/80">
                <button
                  type="button"
                  onClick={() => setFounderTab("vision")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    founderTab === "vision"
                      ? "bg-white text-red-600 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Founder Profile
                </button>
                <button
                  type="button"
                  onClick={() => setFounderTab("initiatives")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    founderTab === "initiatives"
                      ? "bg-white text-red-600 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Key Initiatives
                </button>
              </div>

              {founderTab === "vision" ? (
                <div className="space-y-4">
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    A passionate entrepreneur, full-stack web developer, and technology enthusiast.
                    As the Founder &amp; CEO of VINIX, he leads initiatives focused on website
                    development, scalable digital solutions, e-commerce services, practical online
                    technology courses, and career-oriented skill programs for learners.
                  </p>

                  <div className="rounded-2xl bg-gradient-to-r from-rose-50/80 via-slate-50 to-white border border-rose-200/70 p-4 sm:p-5 flex items-start gap-3">
                    <Quote className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                    <p className="text-sm italic font-medium text-slate-700 leading-relaxed">
                      &ldquo;Bridging high-speed code with cinematic design — building practical,
                      real-world technology learning experiences that turn learners into confident
                      builders.&rdquo;
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Website Development & High-Speed React Web Apps",
                    "Custom Digital Solutions & E-Commerce Services",
                    "14+ Structured Self-Paced Online Tech Courses",
                    "MSME-Verified Skills Assessment & Certification",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Interactive Technical Skills Badges */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
                    Technical Skills (Click to inspect focus)
                  </p>
                  <span className="text-xs font-semibold text-red-600">
                    {activeSkill.name}: {activeSkill.focus}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {FOUNDER_SKILLS.map((skill) => {
                    const isSelected = activeSkill.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setActiveSkill(skill)}
                        className={`px-3.5 py-1.5 rounded-full border text-xs font-bold transition cursor-pointer ${
                          skill.tone
                        } ${isSelected ? "ring-2 ring-red-500/30 scale-[1.03]" : ""}`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4-Step Course Journey Selector */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-[10px] font-extrabold uppercase tracking-[0.18em]">
              <GraduationCap className="w-3.5 h-3.5" />
              How Learning Works
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Your <span className="text-red-600">course journey</span>
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Click any milestone below to explore the four steps from enrollment to certificate.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {JOURNEY_STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left h-full flex flex-col rounded-2xl p-5 border bg-gradient-to-br transition duration-200 cursor-pointer ${
                    item.cardTone
                  } ${
                    isActive
                      ? "ring-2 ring-red-500/30 shadow-lg -translate-y-1"
                      : "shadow-2xs opacity-90 hover:opacity-100 hover:-translate-y-0.5"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center shadow-2xs">
                      <Icon className="w-5 h-5 text-slate-800" />
                    </span>
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-black ${item.badge}`}>
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed flex-1">
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive Selected Step Spotlight */}
          <div className="mt-5 rounded-2xl bg-slate-50 border border-slate-200/90 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${selectedStep.badge}`}>
                <StepIcon className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-red-600">
                  Step {selectedStep.step} Highlight • {selectedStep.title}
                </p>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">{selectedStep.detail}</p>
              </div>
            </div>
            <Link
              to={selectedStep.ctaTo}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-rose-50 border border-slate-200 hover:border-red-200 text-xs font-extrabold text-slate-900 hover:text-red-700 shrink-0 shadow-2xs transition"
            >
              {selectedStep.ctaLabel}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Interactive CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="rounded-3xl bg-gradient-to-r from-red-600 via-rose-600 to-slate-900 text-white p-8 sm:p-11 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl shadow-red-900/15">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Be part of the VINIX journey
            </h2>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-100 mt-2">
              Start learning 18 deep lessons per domain in seconds. Zero enrollment fee.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/courses"
              className="px-6 py-3 rounded-xl bg-white hover:bg-rose-50 text-red-700 text-sm font-extrabold inline-flex items-center gap-2 shadow-md transition"
            >
              Browse Courses
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-bold transition"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
