import { useState } from "react";
import { Link } from "react-router-dom";
import { assetUrl } from "@/lib/api";
import {
  Code,
  Users,
  Award,
  Globe,
  Play,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Star,
  Layers,
  Terminal,
  ChevronDown,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const COURSE_REVIEWS_ROW_1 = [
  {
    name: "Rohit Verma",
    course: "Python & SQL Track",
    initial: "R",
    badge: "bg-indigo-100 text-indigo-700",
    quote:
      "The 18-topic Python breakdown with copyable syntax cards and real output traces helped me clear my technical SQL and coding screening effortlessly.",
  },
  {
    name: "Manikandan S.",
    course: "Full-Stack React & Node",
    initial: "M",
    badge: "bg-rose-100 text-rose-700",
    quote:
      "Instead of dragging through hours of slow video, I mastered React Hooks, Express middleware, and PostgreSQL joins straight from structured labs.",
  },
  {
    name: "Harish Nair",
    course: "Java & OOP Mastery",
    initial: "H",
    badge: "bg-emerald-100 text-emerald-700",
    quote:
      "Having Streams, Collections, and the Banking System mini project explained step by step with practical quizzes boosted my interview confidence 10x.",
  },
  {
    name: "Ananya Iyer",
    course: "UI/UX Design",
    initial: "A",
    badge: "bg-purple-100 text-purple-700",
    quote:
      "Completed all 18 UI/UX modules from Figma Auto Layout tokens to usability testing. My portfolio case studies look crisp and production-grade now.",
  },
];

const COURSE_REVIEWS_ROW_2 = [
  {
    name: "Karthik Raja",
    course: "Artificial Intelligence (AI)",
    initial: "K",
    badge: "bg-cyan-100 text-cyan-700",
    quote:
      "Covering A* search, scikit-learn pipelines, PyTorch neural networks, RAG vectors, and the chatbot capstone in one structured course is unbeatable.",
  },
  {
    name: "Sneha Kulkarni",
    course: "HTML, CSS & JavaScript",
    initial: "S",
    badge: "bg-amber-100 text-amber-800",
    quote:
      "Every topic gives multiple syntax patterns, common mistake fixes, and 5-question quizzes right after reading so concepts actually stick.",
  },
  {
    name: "Deepak Yadav",
    course: "C & C++ Programming",
    initial: "D",
    badge: "bg-blue-100 text-blue-700",
    quote:
      "Pointers, dynamic memory allocation, smart pointers, and STL containers finally made sense thanks to the worked memory examples.",
  },
  {
    name: "Divya Menon",
    course: "MongoDB & Express.js",
    initial: "D",
    badge: "bg-teal-100 text-teal-700",
    quote:
      "Passed the 50-question module exams and verified my credential online the very same day. Employers loved checking the public certificate verify link.",
  },
];

const HOME_FAQS = [
  {
    q: "What is the VINIX Online Learning Platform?",
    a: "VINIX is an independent self-paced tech learning platform offering 14+ standalone courses (HTML, CSS, JS, React, Python, Java, C, C++, SQL, MongoDB, Node.js, Express, UI/UX, and AI) with deep multi-section lessons, copyable syntax blocks, practical labs, and verified certification exams.",
  },
  {
    q: "How does Fast Enroll work and is there an enrollment fee?",
    a: "Enrollment is free and instant. Simply create an account or sign in, click 'Fast Enroll ->' on any course in the Catalog page, and Topic 1 opens immediately with zero waiting.",
  },
  {
    q: "How many chapters and modules does each course include?",
    a: "Each course is structured into 3 progressive modules ranging from 18 focused chapters up to 60 comprehensive chapters on flagship tracks like HTML, CSS, and Java — totaling 459+ structured chapters across the platform.",
  },
  {
    q: "What domains are available on VINIX?",
    a: "You can enroll independently in HTML, CSS, JavaScript, React.js, MongoDB, SQL, Python, Java, C Programming, C++ Programming, Node.js, Express.js, UI/UX Design, and Artificial Intelligence (AI).",
  },
  {
    q: "How do Quizzes, Module Exams, and Final Exams unlock?",
    a: "Complete each lesson and practical lab, then pass the 5-question Topic Quiz (score >= 4/5) to unlock the next topic. Clearing all topics in a module unlocks its 50-question Module Exam, and passing all modules unlocks the 100-question Final Certification Exam.",
  },
  {
    q: "Are VINIX course certificates publicly verifiable?",
    a: "Yes. Every earned certificate receives a unique VINIX verification ID backed by our MSME-registered platform and can be verified anytime by recruiters on the Verify Certificate page.",
  },
];

function DomainLogo({ slug }: { slug: string }) {
  switch (slug) {
    case "html":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <path fill="#E44D26" d="M5.9 27.6L3.6 2h24.8l-2.3 25.6L16 30.4z" />
          <path fill="#F16529" d="M16 28.2l8.1-2.2 1.9-21.9H16z" />
          <path
            fill="#EBEBEB"
            d="M16 13.7h-4l-.3-3.2H16V7.4H8.3l.1.8.8 8.6H16zm0 8.1l-.1.1-3.5-.9-.2-2.5H9.1l.4 4.9 6.5 1.8.1-.1z"
          />
          <path
            fill="#FFFFFF"
            d="M16 13.7v3.1h3.8l-.4 4-3.4.9v3.2l6.4-1.8.1-.5.7-8.1.1-.8zm0-6.3v3.1h7.4l.1-.7.1-1.6.1-.8z"
          />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <path fill="#1572B6" d="M5.9 27.6L3.6 2h24.8l-2.3 25.6L16 30.4z" />
          <path fill="#33A9DC" d="M16 28.2l8.1-2.2 1.9-21.9H16z" />
          <path
            fill="#FFFFFF"
            d="M16 13.5h6.7l.2-2.9H16V7.5h10.2l-.1.8-1 11.4H16zm0 8.3l3.6-1 .3-3h-3.9v-3h7.3l-.6 7.5-6.7 1.8z"
          />
          <path
            fill="#EBEBEB"
            d="M16 13.5v3h-3.8l-.1 1h-3l-.3-4zM9.2 19.3h3.1l.2 2.4 3.5.9v3.1l-6.4-1.8zM8.5 7.5H16v3.1H8.8z"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 rounded-md">
          <rect width="32" height="32" rx="4" fill="#F7DF1E" />
          <path
            fill="#111111"
            d="M20.3 24.4c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.9-.7-1.2-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.4-3.3 3.7-3.3 1.6 0 2.8.6 3.6 2l-2 1.3c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 4 0 2.3-1.8 3.5-4.2 3.5-2.3 0-3.9-1.1-4.6-2.6zm-8.9.3c.4.7.8 1.3 1.6 1.3.8 0 1.3-.3 1.3-1.6v-8.4h2.5v8.5c0 2.6-1.5 3.8-3.7 3.8-2 0-3.2-1-3.8-2.3z"
          />
        </svg>
      );
    case "reactjs":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <circle cx="16" cy="16" r="2.6" fill="#00D8FF" />
          <g fill="none" stroke="#00D8FF" strokeWidth="1.5">
            <ellipse cx="16" cy="16" rx="12" ry="4.8" />
            <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <path
            fill="#3776AB"
            d="M15.9 3c-5.4 0-5.1 2.3-5.1 2.3v2.4h5.2v.8H8.8S4 7.9 4 14.5s4.2 6.4 4.2 6.4h2.5v-3.1s-.1-3.8 3.7-3.8h5.1s3.1.1 3.1-3V5.9S23 3 15.9 3zm-2.8 1.7a1 1 0 110 2 1 1 0 010-2z"
          />
          <path
            fill="#FFD43B"
            d="M16.1 29c5.4 0 5.1-2.3 5.1-2.3v-2.4H16v-.8h7.2s4.8.6 4.8-6-4.2-6.4-4.2-6.4h-2.5v3.1s.1 3.8-3.7 3.8h-5.1s-3.1-.1-3.1 3v5.1S9 29 16.1 29zm2.8-1.7a1 1 0 110-2 1 1 0 010 2z"
          />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <path
            fill="#EA2D2E"
            d="M15.5 14c-1.5-2.1 2.9-3.9 1.8-6.4-.8 1.7-3.4 2.7-2.6 5 .4 1.1 1.1 1.4.8 1.4zm3.2-2.7c-.9-1.6 1.8-3.1 1.1-5.1-.5 1.3-2.5 2.1-1.9 4 .3.8.9 1.1.8 1.1z"
          />
          <path
            fill="#5382A1"
            d="M11.1 20.6s-1.2.7.9.9c2.5.3 3.8.2 6.6-.3 0 0 .7.5 1.7.9-6 2.6-13.5-.1-9.2-1.5zm-.7-3.2s-1.4 1 .7 1.2c2.7.3 4.9.3 8.6-.4 0 0 .5.5 1.3.8-7.2 2.1-15.2.2-10.6-1.6zm12.3 5.7s.9.7-1 1.3c-3.6 1.1-14.9 1.4-18 0-1.1-.5 1-1.2 1.7-1.3.7-.2 1.1-.1 1.1-.1-1.3-.9-8.3 1.8-3.6 2.5 12.9 2.1 23.5-.9 19.8-2.4z"
          />
          <path
            fill="#5382A1"
            d="M21.5 15.1c1.7 0 2.8.8 2.8 2.1 0 1.4-1.3 2.5-3.2 2.7l.4-.9c1.2-.2 1.9-.9 1.9-1.8 0-.7-.6-1.2-1.6-1.2h-.6z"
          />
        </svg>
      );
    case "c-programming":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <path fill="#00599C" d="M16 2L4 9v14l12 7 12-7V9z" />
          <path
            fill="#FFFFFF"
            d="M16 22.8c-3.8 0-6.8-3-6.8-6.8s3-6.8 6.8-6.8c2.6 0 4.9 1.4 6 3.6l-2.9 1.7c-.6-1.1-1.7-1.8-3.1-1.8-1.9 0-3.4 1.5-3.4 3.4s1.5 3.4 3.4 3.4c1.3 0 2.5-.7 3.1-1.8l2.9 1.7c-1.1 2.1-3.4 3.4-6 3.4z"
          />
        </svg>
      );
    case "cpp-programming":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <path fill="#004482" d="M16 2L4 9v14l12 7 12-7V9z" />
          <path
            fill="#FFFFFF"
            d="M14.3 22.5c-3.6 0-6.5-2.9-6.5-6.5s2.9-6.5 6.5-6.5c2.4 0 4.5 1.3 5.6 3.3l-2.7 1.6c-.5-1-1.6-1.6-2.9-1.6-1.8 0-3.2 1.4-3.2 3.2s1.4 3.2 3.2 3.2c1.3 0 2.4-.7 2.9-1.6l2.7 1.6c-1.1 2-3.2 3.3-5.6 3.3z"
          />
          <path
            fill="#FFFFFF"
            d="M21 15h1.2v1.2h1.2v1.1h-1.2v1.2H21v-1.2h-1.2v-1.1H21zm4.2 0h1.2v1.2h1.2v1.1h-1.2v1.2h-1.2v-1.2H24v-1.1h1.2z"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <path fill="#539E43" d="M16 2.2L4.2 9v13.6L16 29.4l11.8-6.8V9z" />
          <path fill="#FFFFFF" opacity="0.2" d="M16 2.2v27.2l11.8-6.8V9z" />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="900"
            fontFamily="Inter, sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case "expressjs":
      return (
        <span className="text-[19px] font-light tracking-tight text-slate-800 leading-none font-sans">
          ex
        </span>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <path
            fill="#13AA52"
            d="M16.2 3.2s-5.7 5.7-5.7 13.2c0 5.5 3.6 9.5 5.1 10.6l.6 2.2.6-2.2c1.5-1.1 5.1-5.1 5.1-10.6 0-7.5-5.7-13.2-5.7-13.2z"
          />
          <path fill="#B8C4C2" d="M16.2 6.8v20.2c1.4-1.2 4.6-4.9 4.6-10.1 0-5.6-3.3-9-4.6-10.1z" opacity="0.35" />
        </svg>
      );
    case "sql":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <ellipse cx="16" cy="7.5" rx="9" ry="3.5" fill="#0284C7" />
          <path
            fill="#0EA5E9"
            d="M7 7.5v5.2c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V7.5c0 1.9-4 3.5-9 3.5s-9-1.6-9-3.5z"
          />
          <path
            fill="#0284C7"
            d="M7 13.8V19c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5v-5.2c0 1.9-4 3.5-9 3.5s-9-1.6-9-3.5z"
          />
          <path
            fill="#0369A1"
            d="M7 20v4.8c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V20c0 1.9-4 3.5-9 3.5s-9-1.6-9-3.5z"
          />
        </svg>
      );
    case "ui-ux-design":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <path fill="#F24E1E" d="M11.5 4h4.5v8h-4.5a4 4 0 110-8z" />
          <path fill="#FF7262" d="M16 4h4.5a4 4 0 110 8H16z" />
          <path fill="#A259FF" d="M11.5 12H16v8h-4.5a4 4 0 110-8z" />
          <circle cx="20" cy="16" r="4" fill="#1ABCFE" />
          <path fill="#0ACF83" d="M11.5 20H16v4a4 4 0 11-4.5-4z" />
        </svg>
      );
    case "artificial-intelligence-ai":
    default:
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7">
          <defs>
            <linearGradient id="aiGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>
          <path
            fill="url(#aiGrad)"
            d="M16 3l2.9 7.8L27 13.7l-8.1 2.9L16 25l-2.9-8.4L5 13.7l8.1-2.9z"
          />
          <circle cx="25" cy="7" r="2.2" fill="#F59E0B" />
          <circle cx="7.5" cy="24.5" r="1.8" fill="#8B5CF6" />
        </svg>
      );
  }
}

const HOME_DOMAINS = [
  { label: "HTML", slug: "html" },
  { label: "CSS", slug: "css" },
  { label: "JavaScript", slug: "javascript" },
  { label: "React.js", slug: "reactjs" },
  { label: "Python", slug: "python" },
  { label: "Java", slug: "java" },
  { label: "C", slug: "c-programming" },
  { label: "C++", slug: "cpp-programming" },
  { label: "Node.js", slug: "nodejs" },
  { label: "Express.js", slug: "expressjs" },
  { label: "MongoDB", slug: "mongodb" },
  { label: "SQL", slug: "sql" },
  { label: "UI/UX", slug: "ui-ux-design" },
  { label: "AI", slug: "artificial-intelligence-ai" },
];

const LATEST_NEWS_ITEMS = [
  {
    icon: "🎓",
    text: "14+ Free Tech Courses: HTML, CSS, JavaScript, React.js, Python, Java, C, C++, SQL, MongoDB, Node.js, Express, UI/UX & AI",
    to: "/courses",
  },
  {
    icon: "⚡",
    text: "Fast One-Click Enroll — Unlock Chapter 1 & 459+ Deep Syntax Guides Instantly",
    to: "/courses",
  },
  {
    icon: "🏆",
    text: "MSME-Recognized QR Certificates with Official Verification (Demo ID: VNX-CRS-2026-84920)",
    to: "/certificates/verify?code=VNX-CRS-2026-84920",
  },
  {
    icon: "🤖",
    text: "Artificial Intelligence (AI) & React.js Tracks Updated with Hands-On Labs & Capstone Projects",
    to: "/courses/artificial-intelligence-ai",
  },
  {
    icon: "📝",
    text: "5-MCQ Topic Quizzes, 50-MCQ Module Exams & 100-MCQ Final Certification Assessments",
    to: "/courses",
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-white min-h-[calc(100vh-65px)] flex flex-col justify-center py-3 sm:py-5 lg:py-7 gap-4 sm:gap-6">
        {/* Desktop Background Image (Crisp Aspect) */}
        <img
          src={assetUrl("/images/vinix-hero-bg.png")}
          alt=""
          aria-hidden="true"
          className="hidden lg:block pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center z-0"
        />

        {/* Mobile & Tablet High-DPI Vector Background (Zero Stretch / Infinite Clarity) */}
        <div
          aria-hidden="true"
          className="lg:hidden pointer-events-none select-none absolute inset-0 z-0 overflow-hidden bg-[radial-gradient(circle_at_12%_10%,rgba(254,205,211,0.38),transparent_48%),radial-gradient(circle_at_92%_18%,rgba(219,234,254,0.38),transparent_45%),radial-gradient(circle_at_85%_92%,rgba(254,205,211,0.42),transparent_48%),linear-gradient(180deg,#ffffff_0%,#fffafa_100%)]"
        >
          {/* Top-Left Crisp Crimson & Deep-Red Ribbon Waves */}
          <svg
            viewBox="0 0 400 220"
            preserveAspectRatio="none"
            className="absolute top-0 left-0 w-full h-44 sm:h-56"
          >
            <defs>
              <linearGradient id="mobWaveTop1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6b0f12" />
                <stop offset="55%" stopColor="#c81e1e" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>
              <linearGradient id="mobWaveTop2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fecdd3" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#fff1f2" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path
              d="M0,0 L245,0 C185,48 110,82 0,118 Z"
              fill="url(#mobWaveTop2)"
            />
            <path
              d="M0,0 L165,0 C115,32 62,56 0,74 Z"
              fill="url(#mobWaveTop1)"
            />
            <path
              d="M0,84 C78,60 135,34 192,0"
              fill="none"
              stroke="#dc2626"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
          </svg>

          {/* Subtle Crimson Dot Grid Accent (Top-Right & Bottom-Left) */}
          <svg
            viewBox="0 0 60 48"
            className="absolute top-16 right-4 w-14 h-11 opacity-35"
          >
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4].map((col) => (
                <circle
                  key={`tr-${row}-${col}`}
                  cx={6 + col * 12}
                  cy={6 + row * 12}
                  r="2.1"
                  fill="#dc2626"
                />
              ))
            )}
          </svg>
          <svg
            viewBox="0 0 60 48"
            className="absolute bottom-24 left-4 w-14 h-11 opacity-30"
          >
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4].map((col) => (
                <circle
                  key={`bl-${row}-${col}`}
                  cx={6 + col * 12}
                  cy={6 + row * 12}
                  r="2.1"
                  fill="#dc2626"
                />
              ))
            )}
          </svg>

          {/* Bottom-Right Crisp Crimson & Rose Waves */}
          <svg
            viewBox="0 0 400 200"
            preserveAspectRatio="none"
            className="absolute bottom-0 right-0 w-full h-40 sm:h-52"
          >
            <defs>
              <linearGradient id="mobWaveBot1" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="60%" stopColor="#b91c1c" />
                <stop offset="100%" stopColor="#7f1010" />
              </linearGradient>
            </defs>
            <path
              d="M70,200 C175,148 265,120 400,112 L400,200 Z"
              fill="#fecdd3"
              fillOpacity="0.45"
            />
            <path
              d="M155,200 C245,162 320,142 400,136 L400,200 Z"
              fill="#fda4af"
              fillOpacity="0.45"
            />
            <path
              d="M235,200 C302,175 352,162 400,158 L400,200 Z"
              fill="url(#mobWaveBot1)"
            />
          </svg>
        </div>

        {/* Top Rich-Red Interactive News Ticker */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
          <div className="rounded-full bg-white/95 backdrop-blur border border-red-200/80 shadow-lg shadow-red-900/10 flex items-center overflow-hidden p-1">
            <div className="shrink-0 px-3 sm:px-6 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white text-[10px] sm:text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5 sm:gap-2 shadow-sm whitespace-nowrap">
              <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-amber-300 animate-ping" />
              <span>Latest Updates</span>
            </div>

            <div className="relative flex-1 overflow-hidden vinix-ticker-wrap mx-1.5 sm:mx-2 min-w-0">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-4 sm:w-6 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-8 bg-gradient-to-l from-white to-transparent z-10" />

              <div className="vinix-news-ticker items-center">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8">
                    {LATEST_NEWS_ITEMS.map((item, idx) => (
                      <Link
                        key={`${dup}-${idx}`}
                        to={item.to}
                        className="inline-flex items-center gap-2 sm:gap-2.5 text-xs sm:text-sm font-bold text-slate-800 hover:text-red-600 whitespace-nowrap transition group"
                      >
                        <span>{item.icon}</span>
                        <span>{item.text}</span>
                        <span className="text-red-500 font-black group-hover:translate-x-0.5 transition">
                          &rsaquo;
                        </span>
                        <span className="text-rose-400 text-xs ml-1 sm:ml-2">✦</span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/courses"
              className="shrink-0 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 text-white text-[11px] sm:text-xs font-extrabold inline-flex items-center gap-1 sm:gap-1.5 shadow-md shadow-red-600/25 transition whitespace-nowrap"
            >
              <span>View All</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </Link>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-rose-50/90 border border-rose-100 text-red-700 text-[9.5px] sm:text-[11px] font-extrabold tracking-wide uppercase">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-red-500 shrink-0" />
                <span className="truncate">🎓 INDIA&apos;S MOST PRACTICAL ONLINE LEARNING PLATFORM</span>
              </div>

              <div>
                <h1 className="text-[2.2rem] sm:text-5xl lg:text-[3.35rem] font-black tracking-tight text-slate-900 leading-[1.08]">
                  Build Skills.
                  <br />
                  Gain Experience.
                  <br />
                  <span className="text-red-600">Get Certified.</span>
                  <span className="inline-block w-0.5 h-8 sm:h-11 bg-red-600 ml-1 translate-y-1 animate-pulse" />
                </h1>

                <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 max-w-lg leading-relaxed">
                  Vinix Learning Platform helps students and professionals master 14+ independent
                  technology courses, complete practical labs, and receive industry-recognized
                  certificates.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 max-w-lg">
                <div className="flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-3.5 py-2.5 rounded-xl bg-rose-50/80 border border-rose-100 text-[11px] sm:text-xs font-bold text-rose-700 shadow-2xs">
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white flex items-center justify-center border border-rose-100 shrink-0">
                    <Code className="w-3.5 h-3.5 text-rose-600" />
                  </span>
                  <span className="truncate">Real-world Projects</span>
                </div>

                <div className="flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-3.5 py-2.5 rounded-xl bg-purple-50/80 border border-purple-100 text-[11px] sm:text-xs font-bold text-purple-700 shadow-2xs">
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white flex items-center justify-center border border-purple-100 shrink-0">
                    <Users className="w-3.5 h-3.5 text-purple-600" />
                  </span>
                  <span className="truncate">Mentor Guidance</span>
                </div>

                <div className="flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-3.5 py-2.5 rounded-xl bg-emerald-50/80 border border-emerald-100 text-[11px] sm:text-xs font-bold text-emerald-700 shadow-2xs">
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white flex items-center justify-center border border-emerald-100 shrink-0">
                    <Award className="w-3.5 h-3.5 text-emerald-600" />
                  </span>
                  <span className="truncate">Certificate &amp; Exam</span>
                </div>

                <div className="flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-3.5 py-2.5 rounded-xl bg-amber-50/80 border border-amber-100 text-[11px] sm:text-xs font-bold text-amber-800 shadow-2xs">
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white flex items-center justify-center border border-amber-100 shrink-0">
                    <Globe className="w-3.5 h-3.5 text-amber-600" />
                  </span>
                  <span className="truncate">100% Online</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-2xl sm:rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-extrabold sm:font-bold text-sm shadow-lg shadow-red-500/25 transition"
                >
                  Explore Courses →
                </Link>

                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-2xl sm:rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-sm font-bold shadow-xs transition"
                >
                  <Play className="w-3.5 h-3.5 fill-slate-600 text-slate-600" />
                  How It Works
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="relative w-full max-w-xl">
                <div className="relative z-20 flex items-start justify-between gap-2 sm:gap-3 px-0.5 sm:px-1 -mb-6 sm:-mb-14">
                  <div className="bg-white/95 backdrop-blur rounded-2xl p-2.5 sm:p-3.5 shadow-lg border border-slate-100 w-[48%] sm:w-52">
                    <div className="flex items-center justify-between text-slate-400 text-[8px] sm:text-[9px] font-bold uppercase tracking-wider mb-1.5 sm:mb-2">
                      <span>YOUR PROGRESS</span>
                      <span>⋮⋮</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-[3px] border-red-500 flex flex-col items-center justify-center text-[9px] sm:text-[10px] font-black text-red-600 leading-none shrink-0">
                        75%
                        <span className="text-[6px] sm:text-[7px] text-slate-400 font-semibold">DONE</span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] sm:text-xs font-extrabold text-red-600 leading-tight truncate">Great job!</p>
                        <p className="text-[9px] sm:text-[10px] text-slate-500 truncate">Keep going strong.</p>
                      </div>
                    </div>
                    <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-red-600 rounded-full w-3/4" />
                    </div>
                    <p className="text-[8px] sm:text-[9px] text-slate-400 mt-1 truncate">3 of 4 modules done</p>
                  </div>

                  <div className="bg-neutral-950 text-white rounded-2xl p-2.5 sm:p-3.5 shadow-lg border border-neutral-800 w-[48%] sm:w-56">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-emerald-400 truncate">
                        CERTIFICATE
                      </span>
                      <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center text-[9px] sm:text-[10px] shrink-0">
                        🏅
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs font-extrabold text-white leading-tight truncate">Full Stack Dev</p>
                    <p className="text-[9px] sm:text-[10px] text-neutral-400 truncate">VINIX Online Course</p>
                    <div className="mt-2 pt-1.5 border-t border-neutral-800 flex items-center justify-between text-[8px] sm:text-[9px]">
                      <span className="text-neutral-400 truncate">Verified ID</span>
                      <Link to="/certificates/verify" className="text-rose-400 hover:underline font-bold shrink-0">
                        Verify →
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 px-2 sm:px-4">
                  <img
                    src={assetUrl("/images/vinix-hero-students.png")}
                    alt="VINIX Technology students learning together"
                    className="w-full h-auto object-contain drop-shadow-xl"
                  />
                </div>

                <div className="relative z-20 flex items-end justify-between gap-2 sm:gap-3 px-0.5 sm:px-1 -mt-5 sm:-mt-12">
                  <div className="bg-white/95 backdrop-blur rounded-2xl p-2.5 sm:p-3 shadow-lg border border-slate-100 w-[48%] sm:w-48">
                    <div className="flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-md bg-red-600 text-white flex items-center justify-center text-[9px] font-bold shrink-0">
                        &lt;/&gt;
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-bold text-slate-800 truncate">Practical Labs</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] sm:text-xs font-black text-slate-900 mt-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>12 Completed</span>
                    </div>
                    <p className="text-[8px] sm:text-[9px] text-slate-500 mt-0.5 truncate">
                      Real-world portfolio labs.
                    </p>
                  </div>

                  <div className="bg-white/95 backdrop-blur rounded-2xl p-2.5 sm:p-3 shadow-lg border border-slate-100 w-[48%] sm:w-52">
                    <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider mb-1.5">
                      SKILLS GAINED
                    </p>
                    <div className="flex flex-wrap gap-1">
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200">HTML</span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-50 text-rose-700 border border-rose-200">CSS</span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-yellow-50 text-yellow-700 border border-yellow-200">JS</span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-cyan-50 text-cyan-700 border border-cyan-200">React</span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-purple-50 text-purple-700 border border-purple-200">+10</span>
                    </div>
                    <p className="text-[9px] text-slate-400 mt-1.5 truncate">
                      HTML, CSS, JS, React, Node...
                    </p>
                  </div>
                </div>

                <div className="mt-4 bg-white/95 backdrop-blur rounded-2xl p-4 shadow-lg border border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="space-y-1">
                    <div className="w-7 h-7 mx-auto rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Users className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-base font-black text-slate-900 leading-tight">1,000+</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Students Enrolled</p>
                  </div>
                  <div className="space-y-1">
                    <div className="w-7 h-7 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <BookOpen className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-base font-black text-slate-900 leading-tight">14+</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Course Domains</p>
                  </div>
                  <div className="space-y-1">
                    <div className="w-7 h-7 mx-auto rounded-full bg-purple-50 text-purple-600 flex items-center justify-center">
                      <Code className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-base font-black text-slate-900 leading-tight">50+</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Labs Available</p>
                  </div>
                  <div className="space-y-1">
                    <div className="w-7 h-7 mx-auto rounded-full bg-amber-50 text-amber-500 flex items-center justify-center">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    </div>
                    <p className="text-base font-black text-slate-900 leading-tight">4.9 / 5</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Average Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Domains News-Ticker Strip */}
      <section className="bg-gradient-to-r from-amber-50/40 via-rose-50/20 to-amber-50/40 py-4 sm:py-6 border-t border-amber-100/60">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="rounded-3xl sm:rounded-[28px] bg-white border border-amber-100/90 shadow-lg shadow-amber-900/[0.04] px-3.5 sm:px-7 py-3 sm:py-4 flex items-center gap-3 sm:gap-6 overflow-hidden">
            <Link
              to="/courses"
              className="shrink-0 flex items-center gap-2 sm:gap-3 pr-3 sm:pr-5 border-r border-slate-100 group z-10 bg-white"
            >
              <span className="text-xs sm:text-sm font-black text-slate-900 leading-tight">
                Popular
                <br />
                Domains
              </span>
              <span className="w-8 h-8 rounded-full bg-orange-50 group-hover:bg-red-50 text-orange-500 group-hover:text-red-600 flex items-center justify-center transition">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <div className="relative flex-1 overflow-hidden vinix-ticker-wrap py-0.5">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent z-10" />

              <div className="vinix-domain-ticker items-center">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-7 sm:gap-9 pr-7 sm:pr-9">
                    {HOME_DOMAINS.map((dom) => (
                      <Link
                        key={`${dup}-${dom.slug}`}
                        to={`/courses/${dom.slug}`}
                        className="group flex flex-col items-center gap-1.5 shrink-0"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-slate-50/90 border border-slate-100 group-hover:border-red-200 group-hover:bg-white group-hover:shadow-md group-hover:-translate-y-0.5 flex items-center justify-center transition">
                          <DomainLogo slug={dom.slug} />
                        </div>
                        <span className="text-[11px] font-extrabold text-slate-800 group-hover:text-red-600 whitespace-nowrap transition">
                          {dom.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Strategic & Ecosystem Partners Strip */}
      <section className="border-y border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] text-slate-500 text-center md:text-left">
            OUR OFFICIAL STRATEGIC &amp; ECOSYSTEM PARTNERS
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <div className="h-14 px-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center hover:border-slate-300 transition">
              <img
                src={assetUrl("/images/partners/skyrovix.jpeg")}
                alt="Skyrovix Partner"
                className="h-10 w-auto object-contain"
              />
            </div>
            <div className="h-14 px-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center hover:border-slate-300 transition">
              <img
                src={assetUrl("/images/partners/vinix.png")}
                alt="Vinix Partner"
                className="h-9 w-auto object-contain"
              />
            </div>
            <div className="h-14 px-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center hover:border-slate-300 transition">
              <img
                src={assetUrl("/images/partners/vr-partner.jpeg")}
                alt="YR Novatech Partner"
                className="h-11 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Distinct Course Learning Highlights Bento Grid */}
      <section className="bg-slate-50/70 border-b border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="group rounded-2xl bg-white p-5 border border-slate-200/80 border-t-4 border-t-indigo-600 shadow-xs hover:-translate-y-1 hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <span className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-black text-indigo-400">01</span>
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">14 Independent Courses</h3>
              <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                Dedicated self-paced tracks for HTML, CSS, JS, React, Python, Java, C/C++, SQL, Node &amp; AI.
              </p>
            </div>

            <div className="group rounded-2xl bg-white p-5 border border-slate-200/80 border-t-4 border-t-red-600 shadow-xs hover:-translate-y-1 hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <span className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-black text-red-400">02</span>
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">18–60 Chapters / Course</h3>
              <div className="mt-1.5 space-y-0.5 text-xs">
                <p className="font-bold text-red-600">Module 1 — Core Foundations</p>
                <p className="text-slate-600 font-medium">Module 2 — Intermediate Skills</p>
                <p className="text-slate-600 font-medium">Module 3 — Capstone Project</p>
              </div>
            </div>

            <div className="group rounded-2xl bg-white p-5 border border-slate-200/80 border-t-4 border-t-cyan-600 shadow-xs hover:-translate-y-1 hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <span className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
                  <Terminal className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-black text-cyan-500">03</span>
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">Syntax &amp; Code Examples</h3>
              <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                Multi-block copyable code snippets, real-world outputs, and practical coding labs in every lesson.
              </p>
            </div>

            <div className="group rounded-2xl bg-white p-5 border border-slate-200/80 border-t-4 border-t-purple-600 shadow-xs hover:-translate-y-1 hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <span className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-black text-purple-400">04</span>
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">Quizzes &amp; Final Exams</h3>
              <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                5-question topic mastery quizzes, 50-question module exams, and a 100-question final exam.
              </p>
            </div>

            <div className="group rounded-2xl bg-white p-5 border border-slate-200/80 border-t-4 border-t-amber-500 shadow-xs hover:-translate-y-1 hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <span className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-black text-amber-500">05</span>
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">Verified Certificates</h3>
              <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                Earn MSME-recognized certificates with unique verification IDs to showcase your skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How VINIX Courses Work — Interactive Pastel-White Guided Timeline */}
      <section className="py-16 bg-gradient-to-b from-white via-rose-50/25 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-[10px] font-extrabold uppercase tracking-[0.18em]">
              <Sparkles className="w-3 h-3 text-red-600" />
              Guided Learning Path
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              How <span className="text-red-600">VINIX Courses</span> Work
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Go from zero to syntax mastery and a verified certificate in 4 interactive stages.
            </p>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                title: "Pick Course & Fast Enroll",
                desc: "Choose any of 14 independent tech tracks from the Courses page and launch Lesson 1 in one click.",
                cardTone: "bg-gradient-to-br from-rose-50/70 to-white border-rose-200/80 hover:border-red-300",
                pill: "from-red-600 to-rose-600 shadow-red-500/25",
                arrow: "text-rose-400 group-hover:text-red-600",
              },
              {
                step: "02",
                title: "Study Syntax & Examples",
                desc: "Read 18 to 60 structured textbook chapters per course with copyable syntax cards, pitfalls, and real outputs.",
                cardTone: "bg-gradient-to-br from-indigo-50/70 to-white border-indigo-200/80 hover:border-indigo-300",
                pill: "from-indigo-600 to-blue-600 shadow-indigo-500/25",
                arrow: "text-indigo-400 group-hover:text-indigo-600",
              },
              {
                step: "03",
                title: "Complete Labs & Exams",
                desc: "Solve hands-on labs, pass 5-question topic quizzes (4/5 min), and unlock 50-question module exams.",
                cardTone: "bg-gradient-to-br from-amber-50/70 to-white border-amber-200/80 hover:border-amber-300",
                pill: "from-amber-500 to-orange-500 shadow-amber-500/25",
                arrow: "text-amber-400 group-hover:text-amber-600",
              },
              {
                step: "04",
                title: "Earn Verified Certificate",
                desc: "Clear the 100-question final certification exam to earn your MSME-recognized credential with verification ID.",
                cardTone: "bg-gradient-to-br from-emerald-50/70 to-white border-emerald-200/80 hover:border-emerald-300",
                pill: "from-emerald-600 to-teal-600 shadow-emerald-500/25",
                arrow: "text-emerald-400 group-hover:text-emerald-600",
              },
            ].map((item) => (
              <div
                key={item.step}
                className={`group h-full flex flex-col rounded-2xl p-6 border shadow-xs hover:-translate-y-1.5 hover:shadow-lg transition duration-200 ${item.cardTone}`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${item.pill} text-white text-xs font-black tracking-wider shadow-md`}
                  >
                    {item.step}
                  </span>
                  <ArrowRight className={`w-4 h-4 group-hover:translate-x-1 transition ${item.arrow}`} />
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed flex-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About VINIX Platform Card — Light Harmonic Brand Bento */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-gradient-to-br from-white via-rose-50/35 to-indigo-50/30 border border-slate-200/90 shadow-lg p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-[10px] font-extrabold uppercase tracking-[0.16em]">
              <ShieldCheck className="w-3.5 h-3.5" />
              About VINIX Platform
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
              MSME-registered.{" "}
              <span className="text-red-600">Built for Mastery.</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              VINIX delivers structured, textbook-depth online technology courses across 14+ high-demand
              software, database, design, and AI domains. Every topic combines deep engineering
              concepts, multi-block syntax references, real coding labs, and rigorous multi-tier exams.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-xs font-bold shadow-md shadow-red-500/20 transition"
              >
                Browse 14 Courses
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/certificates/verify"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold shadow-2xs transition"
              >
                Verify Certificate
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-gradient-to-br from-rose-50 to-white border border-rose-200/80 p-6 text-center shadow-xs hover:-translate-y-0.5 hover:shadow-md transition">
              <p className="text-3xl font-black text-red-600">14+</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Tech Domains
              </p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-200/80 p-6 text-center shadow-xs hover:-translate-y-0.5 hover:shadow-md transition">
              <p className="text-3xl font-black text-emerald-600">459+</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Deep Chapters
              </p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-white border border-indigo-200/80 p-6 text-center shadow-xs hover:-translate-y-0.5 hover:shadow-md transition">
              <p className="text-3xl font-black text-indigo-600">100%</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Online &amp; Self-Paced
              </p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-white border border-amber-200/80 p-6 text-center shadow-xs hover:-translate-y-0.5 hover:shadow-md transition">
              <p className="text-3xl font-black text-amber-600">50Q / 100Q</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Verified Exams
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Luminous Light-Mode Auto-Scrolling News Ticker Student Course Reviews */}
      <section className="py-16 bg-gradient-to-b from-slate-50/90 via-rose-50/35 to-white border-y border-rose-100/70 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-[10px] font-extrabold uppercase tracking-[0.18em]">
            <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
            Verified Learner Reviews
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            Trusted by <span className="text-red-600">Learners Across India</span>
          </h2>
          <p className="mt-2 text-sm text-slate-500 max-w-xl mx-auto">
            Real feedback from students mastering syntax guides, practical labs, and verified exams
            across our 14 technology courses. Hover any card to pause.
          </p>
        </div>

        {/* Dual Opposite-Scrolling Ticker Rows */}
        <div className="relative vinix-ticker-wrap space-y-5">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-28 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

          {/* Ticker Row 1 -> Scrolls Left */}
          <div className="vinix-ticker-track-left gap-5 px-4">
            {[...COURSE_REVIEWS_ROW_1, ...COURSE_REVIEWS_ROW_1].map((r, idx) => (
              <article
                key={`r1-${idx}`}
                className="w-[320px] sm:w-[375px] shrink-0 rounded-2xl bg-white border border-slate-200/80 border-t-[3px] border-t-red-500 p-5 shadow-md shadow-rose-900/5 hover:-translate-y-1 hover:shadow-xl hover:border-red-300 transition duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                    ✓ Verified Learner
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-4">
                  &ldquo;{r.quote}&rdquo;
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-3">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${r.badge}`}
                  >
                    {r.initial}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{r.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{r.course}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Ticker Row 2 -> Scrolls Right */}
          <div className="vinix-ticker-track-right gap-5 px-4">
            {[...COURSE_REVIEWS_ROW_2, ...COURSE_REVIEWS_ROW_2].map((r, idx) => (
              <article
                key={`r2-${idx}`}
                className="w-[320px] sm:w-[375px] shrink-0 rounded-2xl bg-white border border-slate-200/80 border-t-[3px] border-t-indigo-500 p-5 shadow-md shadow-indigo-900/5 hover:-translate-y-1 hover:shadow-xl hover:border-indigo-300 transition duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-bold">
                    ✓ Exam Certified
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-4">
                  &ldquo;{r.quote}&rdquo;
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-3">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${r.badge}`}
                  >
                    {r.initial}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{r.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{r.course}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Frequently Asked Questions Accordion */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-red-700 text-[10px] font-extrabold uppercase tracking-[0.16em]">
              Quick Answers
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Everything you need to know about VINIX courses, labs, exams, and certificates.
            </p>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition duration-150 ${
                    isOpen
                      ? "bg-rose-50/40 border-red-300 shadow-sm"
                      : "bg-white border-slate-200 hover:border-rose-200 shadow-2xs"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm font-bold text-slate-900">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-red-600" : "text-slate-400"
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-rose-100/80">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="rounded-3xl bg-gradient-to-r from-red-600 via-rose-600 to-slate-900 text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-red-900/15">
          <div>
            <h2 className="text-2xl font-extrabold">Ready to Earn Your VINIX Certificate?</h2>
            <p className="text-sm text-rose-100 mt-1">
              Complete any course modules, 5-question quizzes, 50-question module exams, and
              100-question final exam.
            </p>
          </div>
          <Link
            to="/courses"
            className="px-6 py-3 rounded-full bg-white hover:bg-rose-50 text-red-700 text-sm font-extrabold inline-flex items-center gap-2 shrink-0 shadow-md transition"
          >
            View All 14 Courses
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
