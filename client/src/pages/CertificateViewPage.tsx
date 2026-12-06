import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Download, Printer, ShieldCheck, XCircle } from "lucide-react";
import { ScaledCertificatePreview } from "@/components/OfficialCertificate";
import { fetchJson } from "@/lib/api";

interface CertificateData {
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

export default function CertificateViewPage() {
  const { code } = useParams<{ code: string }>();
  const [cert, setCert] = useState<CertificateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!code) {
      setError("Certificate ID is missing");
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchJson<{ valid: boolean; certificate?: CertificateData; error?: string }>(
      `/api/certificates/verify?code=${encodeURIComponent(code)}`,
      undefined,
      1
    ).then((res) => {
      if (!res.ok || !res.data?.valid || !res.data.certificate) {
        setError(res.error || res.data?.error || "Certificate not found");
      } else {
        setCert(res.data.certificate);
      }
      setLoading(false);
    });
  }, [code]);

  return (
    <div className="min-h-screen bg-[#07080d] py-8 px-4 print:bg-white print:p-0 flex flex-col items-center">
      {/* Top Action Bar (hidden on print) */}
      <div className="w-full max-w-[1123px] mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Dashboard
          </Link>
          <Link
            to={`/certificates/verify?code=${encodeURIComponent(code || "")}`}
            className="px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-300 text-xs font-bold inline-flex items-center gap-1.5 transition"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Verify Portal
          </Link>
        </div>

        {cert && (
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 shadow-lg shadow-amber-500/20 cursor-pointer transition"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <a
              href={`/api/certificates/${cert.certificateCode}/pdf`}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-lg shadow-red-600/25 transition"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </a>
          </div>
        )}
      </div>

      {loading ? (
        <div className="w-full max-w-[1123px] h-[520px] rounded-3xl bg-white/5 border border-white/10 animate-pulse" />
      ) : error || !cert ? (
        <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center space-y-4 mt-10">
          <XCircle className="w-12 h-12 text-red-600 mx-auto" />
          <h1 className="text-xl font-black text-slate-900">Certificate Not Found</h1>
          <p className="text-sm text-slate-500">{error || "Invalid credential code."}</p>
          <Link
            to="/certificates/verify"
            className="inline-flex px-5 py-2.5 rounded-full bg-red-600 text-white text-xs font-bold"
          >
            Verify Another ID
          </Link>
        </div>
      ) : (
        <div className="w-full max-w-[1123px] pb-4 print:pb-0 flex justify-center">
          <ScaledCertificatePreview
            certificateCode={cert.certificateCode}
            studentName={cert.studentName}
            courseName={cert.courseName}
            issuedAt={cert.issuedAt}
            score={cert.score}
            total={cert.total}
            moduleCount={cert.moduleCount}
            topicCount={cert.topicCount}
            durationLabel={cert.durationLabel}
          />
        </div>
      )}
    </div>
  );
}
