import { Link } from "react-router-dom";
import { assetUrl } from "@/lib/api";
import {
  Rocket,
  Award,
  Code2,
  Database,
  Cpu,
  Palette,
  Terminal,
  Mail,
  MapPin,
  Clock,
  Users,
  Building2,
  GraduationCap,
  ArrowUp,
  ArrowRight,
  Globe,
} from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white text-slate-700 border-t border-slate-200 mt-10 sm:mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8 sm:pb-10">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-10">
          <div className="col-span-2 lg:col-span-4 space-y-4 sm:space-y-5">
            <Link to="/" className="inline-block">
              <img
                src={assetUrl("/images/vinix-logo.png")}
                alt="VINIX Technology"
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Build real-world skills through industry-focused online courses. Complete practical
              tasks, gain hands-on experience, and earn verified certificates trusted by employers.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-bold shadow-sm transition"
              >
                <Rocket className="w-3.5 h-3.5 text-red-500" />
                Start Learning
              </Link>
              <Link
                to="/certificates/verify"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold shadow-xs transition"
              >
                <Award className="w-3.5 h-3.5 text-amber-500" />
                Verify Certificate
              </Link>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: "in", title: "LinkedIn", to: "/contact" },
                { label: "git", title: "GitHub", to: "/contact" },
                { label: "ig", title: "Instagram", to: "/contact" },
                { label: "wa", title: "WhatsApp", to: "/contact" },
              ].map((s) => (
                <Link
                  key={s.label}
                  to={s.to}
                  title={s.title}
                  className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:border-red-300 hover:text-red-600 flex items-center justify-center text-[11px] font-semibold text-slate-500 transition"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2 space-y-3 sm:space-y-4">
            <h3 className="text-[11px] font-extrabold text-red-600 uppercase tracking-widest">
              COURSES
            </h3>
            <ul className="space-y-2.5 text-xs font-medium text-slate-600">
              <li>
                <Link to="/courses/html" className="inline-flex items-center gap-2 hover:text-red-600 transition">
                  <Code2 className="w-3.5 h-3.5 text-slate-400" />
                  HTML
                </Link>
              </li>
              <li>
                <Link to="/courses/css" className="inline-flex items-center gap-2 hover:text-red-600 transition">
                  <Palette className="w-3.5 h-3.5 text-slate-400" />
                  CSS
                </Link>
              </li>
              <li>
                <Link to="/courses/javascript" className="inline-flex items-center gap-2 hover:text-red-600 transition">
                  <Terminal className="w-3.5 h-3.5 text-slate-400" />
                  JavaScript
                </Link>
              </li>
              <li>
                <Link to="/courses/reactjs" className="inline-flex items-center gap-2 hover:text-red-600 transition">
                  <Globe className="w-3.5 h-3.5 text-slate-400" />
                  React.js
                </Link>
              </li>
              <li>
                <Link to="/courses/python" className="inline-flex items-center gap-2 hover:text-red-600 transition">
                  <Code2 className="w-3.5 h-3.5 text-slate-400" />
                  Python
                </Link>
              </li>
              <li>
                <Link to="/courses/java" className="inline-flex items-center gap-2 hover:text-red-600 transition">
                  <Code2 className="w-3.5 h-3.5 text-slate-400" />
                  Java
                </Link>
              </li>
              <li>
                <Link to="/courses/sql" className="inline-flex items-center gap-2 hover:text-red-600 transition">
                  <Database className="w-3.5 h-3.5 text-slate-400" />
                  SQL
                </Link>
              </li>
              <li>
                <Link to="/courses/artificial-intelligence" className="inline-flex items-center gap-2 hover:text-red-600 transition">
                  <Cpu className="w-3.5 h-3.5 text-slate-400" />
                  Artificial Intelligence (AI)
                </Link>
              </li>
            </ul>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700 pt-1"
            >
              View All Courses
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="col-span-1 lg:col-span-2 space-y-3 sm:space-y-4">
            <h3 className="text-[11px] font-extrabold text-red-600 uppercase tracking-widest">
              COMPANY
            </h3>
            <ul className="space-y-3 text-xs font-medium text-slate-600">
              <li><Link to="/about" className="hover:text-red-600 transition">About Vinix</Link></li>
              <li><Link to="/contact" className="hover:text-red-600 transition">Contact</Link></li>
              <li><Link to="/reviews" className="hover:text-red-600 transition">Student Reviews</Link></li>
              <li><Link to="/courses" className="hover:text-red-600 transition">Courses</Link></li>
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-2 space-y-3 sm:space-y-4">
            <h3 className="text-[11px] font-extrabold text-red-600 uppercase tracking-widest">
              RESOURCES
            </h3>
            <ul className="space-y-3 text-xs font-medium text-slate-600">
              <li><Link to="/certificates/verify" className="hover:text-red-600 transition">Verify Certificate</Link></li>
              <li><Link to="/dashboard" className="hover:text-red-600 transition">Student Dashboard</Link></li>
              <li><Link to="/about" className="hover:text-red-600 transition">Privacy Policy</Link></li>
              <li><Link to="/about" className="hover:text-red-600 transition">Terms of Service</Link></li>
              <li><Link to="/contact" className="hover:text-red-600 transition">Refund Policy</Link></li>
              <li><Link to="/contact" className="hover:text-red-600 transition">Help Center</Link></li>
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-2 space-y-3 sm:space-y-4">
            <h3 className="text-[11px] font-extrabold text-red-600 uppercase tracking-widest">
              CONTACT &amp; TRUST
            </h3>
            <div className="space-y-3 text-xs text-slate-600">
              <a
                href="mailto:foundervinix@gmail.com"
                className="flex items-center gap-2 hover:text-red-600 transition break-all"
              >
                <Mail className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <span>foundervinix@gmail.com</span>
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <span>India</span>
              </p>
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <p>Mon – Sat</p>
                  <p>9:00 AM – 7:00 PM IST</p>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-xs flex items-center gap-3">
              <img
                src={assetUrl("/images/msme-logo.png?v=2")}
                alt="MSME Registered"
                className="w-12 h-12 object-contain rounded bg-white p-0.5 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-black text-slate-900 leading-tight uppercase">MSME</p>
                <p className="text-[10px] font-bold text-slate-800 leading-tight uppercase">REGISTERED</p>
                <p className="text-[9px] text-slate-500 mt-0.5">Govt. of India</p>
                <p className="text-[8px] font-mono font-bold text-red-600 truncate">
                  UDYAM-TN-21-0066185
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 rounded-2xl bg-slate-50/70 border border-slate-100 shadow-xs px-4 sm:px-6 py-5 sm:py-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 text-center">
          <div className="space-y-1.5">
            <div className="w-9 h-9 mx-auto rounded-full bg-red-50 text-red-500 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <p className="text-xs font-extrabold text-slate-900">Growing Every Day</p>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">STUDENTS ENROLLED</p>
          </div>
          <div className="space-y-1.5">
            <div className="w-9 h-9 mx-auto rounded-full bg-red-50 text-red-500 flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
            <p className="text-xs font-extrabold text-slate-900">More Colleges Across India</p>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">COLLEGES</p>
          </div>
          <div className="space-y-1.5">
            <div className="w-9 h-9 mx-auto rounded-full bg-red-50 text-red-500 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
            <p className="text-xs font-extrabold text-slate-900">14+</p>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">COURSES</p>
          </div>
          <div className="space-y-1.5">
            <div className="w-9 h-9 mx-auto rounded-full bg-red-50 text-red-500 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-xs font-extrabold text-slate-900">95%</p>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">COMPLETION</p>
          </div>
          <div className="col-span-2 sm:col-span-1 flex sm:block items-center justify-center gap-3 rounded-xl sm:rounded-none bg-white sm:bg-transparent border border-slate-100 sm:border-0 py-3 sm:py-0 sm:space-y-1.5">
            <div className="w-9 h-9 sm:mx-auto rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-left sm:text-center">
              <p className="text-xs font-extrabold text-slate-900">Verified</p>
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">CERTIFICATES</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Vinix. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Made with <span className="text-red-500">❤</span> in India
          </p>
          <div className="flex items-center gap-5 font-medium text-slate-600">
            <Link to="/about" className="hover:text-slate-900 transition">Privacy Policy</Link>
            <Link to="/about" className="hover:text-slate-900 transition">Terms</Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 font-bold text-slate-800 hover:text-red-600 transition cursor-pointer"
            >
              Back to Top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
