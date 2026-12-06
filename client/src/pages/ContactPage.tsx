import { useState, type FormEvent } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Sparkles,
} from "lucide-react";

const QUICK_SUBJECTS = [
  "Course Access & Enrollment",
  "Coding Labs & Assignments",
  "Quiz & Final Exam Query",
  "Certificate Verification",
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  function handleCopyEmail() {
    navigator.clipboard.writeText("foundervinix@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  function handleReset() {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setSent(false);
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:36px_36px] bg-white relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[320px] rounded-full bg-gradient-to-r from-rose-100/50 via-amber-50/40 to-indigo-100/40 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-red-700 text-[11px] font-extrabold uppercase tracking-[0.16em] shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-red-600" />
            Connect Now
          </span>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
            Get in{" "}
            <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
              Touch
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Have queries about courses, coding labs, exams, certificates, or credentials? Reaching
            out is simple and rapid.
          </p>
        </div>

        {/* Main 2-Column Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: 3 Multi-Accented Interactive Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Inquiry Card */}
            <div className="group rounded-2xl bg-white border border-slate-200/90 border-l-4 border-l-red-600 p-5 sm:p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 min-w-0">
                <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-600 to-rose-600 text-white flex items-center justify-center shadow-md shadow-red-500/20 shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
                    Email Inquiry
                  </p>
                  <a
                    href="mailto:foundervinix@gmail.com"
                    className="block text-base font-extrabold text-slate-900 hover:text-red-600 truncate transition mt-0.5"
                  >
                    foundervinix@gmail.com
                  </a>
                  <p className="text-xs text-slate-500 mt-1">
                    Response within 12–24 business hours.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email address"
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-red-200 text-[11px] font-bold text-slate-700 hover:text-red-700 inline-flex items-center gap-1 shrink-0 cursor-pointer transition"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Office Address Card */}
            <div className="rounded-2xl bg-white border border-slate-200/90 border-l-4 border-l-emerald-500 p-5 sm:p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition flex items-start gap-4">
              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-md shadow-emerald-500/20 shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
                  Office Address
                </p>
                <p className="text-base font-extrabold text-slate-900 mt-0.5">
                  Chennai, Tamil Nadu, India
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Registered Tech and MSME Platform.
                </p>
              </div>
            </div>

            {/* Operation Hours Card */}
            <div className="rounded-2xl bg-white border border-slate-200/90 border-l-4 border-l-amber-500 p-5 sm:p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition flex items-start gap-4">
              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-md shadow-amber-500/20 shrink-0">
                <Clock className="w-5 h-5" />
              </span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
                  Operation Hours
                </p>
                <p className="text-base font-extrabold text-slate-900 mt-0.5">
                  Mon - Sat | 9:00 AM - 7:00 PM IST
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Support tickets closed on national holidays.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Message Form Card */}
          <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-white via-white to-rose-50/40 border border-slate-200/90 shadow-xl shadow-slate-900/5 p-6 sm:p-9">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <span className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </span>
                <h2 className="text-2xl font-black text-slate-900">Message Sent Successfully!</h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you{name ? `, ${name}` : ""}. Our VINIX support team will review your
                  inquiry regarding <strong className="text-slate-900">{subject || "your course"}</strong>{" "}
                  and respond to <strong className="text-slate-900">{email}</strong> within 12–24
                  business hours.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer transition"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200 text-red-600 flex items-center justify-center">
                      <MessageSquare className="w-4 h-4" />
                    </span>
                    <h2 className="text-sm font-black uppercase tracking-wider text-slate-900">
                      Leave a Message
                    </h2>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Fast Reply
                  </span>
                </div>

                {/* Quick Topic Selector Chips */}
                <div className="space-y-1.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Quick Topic (Click to Auto-Fill Subject)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_SUBJECTS.map((topic) => {
                      const active = subject === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setSubject(topic)}
                          className={`px-3 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                            active
                              ? "bg-red-600 text-white border-red-600 shadow-xs"
                              : "bg-slate-50 text-slate-600 border-slate-200 hover:border-rose-300 hover:text-red-700"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                      Full Name
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Harish"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/15 outline-none text-sm text-slate-900 transition"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. foundervinix@gmail.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/15 outline-none text-sm text-slate-900 transition"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                    Subject
                  </label>
                  <input
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Inquiry regarding Course Assignments"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/15 outline-none text-sm text-slate-900 transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write details of queries or support needed..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/15 outline-none text-sm text-slate-900 transition resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-sm font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-lg shadow-red-600/25 cursor-pointer transition"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
