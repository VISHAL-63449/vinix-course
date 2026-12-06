import { useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Award,
  CheckCircle2,
  Download,
  ExternalLink,
  FileCheck2,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { ScaledCertificatePreview } from "@/components/OfficialCertificate";

interface VerifiedCert {
  certificateCode: string;
  studentName: string;
  courseName: string;
  score: number;
  total: number;
  issuedAt: string;
  moduleCount?: number;
  topicCount?: number;
  durationLabel?: string;
}

export default function VerifyCertificatePage() {
  const [searchParams] = useSearchParams();
  const initialCode = searchParams.get("code") || "";

  const [code, setCode] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerifiedCert | null>(null);
  const [error, setError] = useState("");

  async function runVerification(targetCode: string) {
    const trimmed = targetCode.trim();
    if (!trimmed) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch(`/api/certificates/verify?code=${encodeURIComponent(trimmed)}`);
      const data = await res.json();
      if (!res.ok || !data.valid) {
        setError(data.error || "Certificate ID not found in VINIX records");
      } else {
        setResult(data.certificate);
      }
    } catch {
      setError("Failed to verify certificate. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (initialCode) {
      void runVerification(initialCode);
    }
  }, [initialCode]);

  function handleVerify(e: FormEvent) {
    e.preventDefault();
    void runVerification(code);
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:36px_36px] bg-white relative overflow-hidden">
      {/* Soft Ambient Aura */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[280px] rounded-full bg-gradient-to-r from-rose-100/50 via-red-50/40 to-amber-50/40 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        {/* Centered Header Matching Screenshot Layout */}
        <div className="text-center max-w-xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-red-700 text-[11px] font-bold shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
            Verifiable Digital Credentials
          </span>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
            Verify <span className="text-red-600">Certificates</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            Input a Certificate Number or Course Verification ID to check official VINIX
            verification records.
          </p>
        </div>

        {/* Elevated Centered Lookup Card */}
        <div className="max-w-2xl mx-auto rounded-3xl bg-white border border-slate-200/90 shadow-2xl shadow-slate-900/5 p-6 sm:p-9 space-y-6">
          <div className="flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-100 text-red-600 flex items-center justify-center shrink-0">
              <Search className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                Enter Certificate Number
              </h2>
              <div className="flex flex-wrap items-center gap-2 mt-0.5">
                <p className="text-xs font-mono text-slate-400">
                  Example format: VNX-CRS-2026-84920
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCode("VNX-CRS-2026-84920");
                    void runVerification("VNX-CRS-2026-84920");
                  }}
                  className="text-[11px] font-bold text-red-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 px-2.5 py-0.5 rounded-full cursor-pointer transition"
                >
                  Try Demo ID
                </button>
              </div>
            </div>
          </div>

          <form onSubmit={handleVerify} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. VINIX-CERT-..."
              className="flex-1 px-4 py-3.5 rounded-2xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/15 outline-none text-sm font-mono uppercase text-slate-900 placeholder:normal-case placeholder:text-slate-400 transition"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 disabled:opacity-60 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-red-600/20 cursor-pointer shrink-0 transition"
            >
              <Search className="w-4 h-4" />
              {loading ? "Checking..." : "Verify ID"}
            </button>
          </form>

          {/* Subtle Trust Micro-Badges */}
          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-center sm:justify-between gap-3 text-[11px] font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              MSME Recognized Platform
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileCheck2 className="w-3.5 h-3.5 text-indigo-600" />
              Instant Official Record Check
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              Direct PDF Credential Download
            </span>
          </div>

          {/* Error Feedback */}
          {error && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-center gap-3 text-rose-700 text-sm font-medium">
              <XCircle className="w-5 h-5 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Full-Width Verified Certificate Result & Unclipped Credential Preview */}
        {result && (
          <div className="max-w-6xl mx-auto p-5 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-50 via-white to-teal-50/40 border border-emerald-200 shadow-xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-emerald-200/70">
              <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-base sm:text-lg">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                Verified Authentic Certificate
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
                Valid Record
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-sm">
              <div className="rounded-xl bg-white/90 border border-emerald-100 p-3.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Student Name
                </p>
                <p className="font-extrabold text-slate-900 mt-0.5">{result.studentName}</p>
              </div>
              <div className="rounded-xl bg-white/90 border border-emerald-100 p-3.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Course Completed
                </p>
                <p className="font-extrabold text-slate-900 mt-0.5">{result.courseName}</p>
              </div>
              <div className="rounded-xl bg-white/90 border border-emerald-100 p-3.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Certificate ID
                </p>
                <p className="font-mono font-bold text-slate-800 mt-0.5">
                  {result.certificateCode}
                </p>
              </div>
              <div className="rounded-xl bg-white/90 border border-emerald-100 p-3.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Final Exam Score &amp; Issued Date
                </p>
                <p className="font-bold text-slate-800 mt-0.5">
                  {result.score}/{result.total} ({Math.round((result.score / result.total) * 100)}
                  %) • {new Date(result.issuedAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Official Credential Preview (Full View)
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/certificates/${result.certificateCode}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-xs font-extrabold shadow-sm transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Full Screen Certificate
                </Link>
                <a
                  href={`/api/certificates/${result.certificateCode}/pdf`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition"
                >
                  <Download className="w-4 h-4" />
                  Download Certificate PDF
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200/80 bg-[#0b0d14] p-3 sm:p-5 shadow-inner">
              <ScaledCertificatePreview
                certificateCode={result.certificateCode}
                studentName={result.studentName}
                courseName={result.courseName}
                issuedAt={result.issuedAt}
                score={result.score}
                total={result.total}
                moduleCount={result.moduleCount}
                topicCount={result.topicCount}
                durationLabel={result.durationLabel}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
