import { useEffect, useState, type FormEvent } from "react";
import QRCode from "qrcode";
import {
  Award,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  Send,
  ShieldCheck,
  XCircle,
} from "lucide-react";

export interface CertificatePaymentRecord {
  id: string;
  courseId: string;
  upiId: string;
  amountInr: number;
  utrNumber: string;
  payerName: string | null;
  status: string; // PENDING | APPROVED | REJECTED
  adminNote: string | null;
  submittedAt: string;
  verifiedAt?: string | null;
}

interface UpiCertificateClaimCardProps {
  courseId: string;
  courseTitle: string;
  studentName?: string;
  upiId?: string;
  amountInr?: number;
  payment?: CertificatePaymentRecord | null;
  onSuccess?: () => void;
}

export function UpiCertificateClaimCard({
  courseId,
  courseTitle,
  studentName = "",
  upiId = "vr271028-1@okhdfcbank",
  amountInr = 0,
  payment,
  onSuccess,
}: UpiCertificateClaimCardProps) {
  const [qrUrl, setQrUrl] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [utrNumber, setUtrNumber] = useState(payment?.utrNumber || "");
  const [payerName, setPayerName] = useState(payment?.payerName || studentName);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedMsg, setSubmittedMsg] = useState("");

  const activeUpi = upiId || "vr271028-1@okhdfcbank";
  const amountQuery = amountInr > 0 ? `&am=${amountInr}` : "";
  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(activeUpi)}&pn=${encodeURIComponent(
    "VINIX Technology"
  )}&tn=${encodeURIComponent(`${courseTitle} Certificate Verification`)}${amountQuery}&cu=INR`;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(upiDeepLink, {
      width: 240,
      margin: 2,
      color: { dark: "#0f172a", light: "#ffffff" },
      errorCorrectionLevel: "M",
    })
      .then((url) => {
        if (active) setQrUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [upiDeepLink]);

  function copyUpiId() {
    navigator.clipboard?.writeText(activeUpi);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 1800);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSubmittedMsg("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/certificates/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId,
          utrNumber: utrNumber.trim(),
          payerName: payerName.trim() || studentName,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit payment verification");
        return;
      }
      setSubmittedMsg(
        "Payment reference submitted! Admin will verify your UPI transaction and issue your certificate."
      );
      try {
        sessionStorage.removeItem("vinix_dashboard_cache_v3");
      } catch {
        // Ignore storage errors
      }
      onSuccess?.();
    } catch {
      setError("Network error submitting payment number. Please retry.");
    } finally {
      setSubmitting(false);
    }
  }

  const isPending = payment?.status === "PENDING";
  const isRejected = payment?.status === "REJECTED";

  return (
    <div className="rounded-3xl bg-white border border-amber-200/90 shadow-sm overflow-hidden">
      <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-amber-50 via-rose-50/50 to-white border-b border-amber-200/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-sm sm:text-base font-black text-slate-900">
              {courseTitle} — Complete Payment to Unlock Certificate
            </h3>
            <p className="text-xs text-slate-600">
              Final exam passed! Scan the UPI QR or pay to{" "}
              <strong className="font-mono text-red-700">{activeUpi}</strong> and enter your payment
              number below.
            </p>
          </div>
        </div>
        {isPending ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-xs font-extrabold">
            <Clock className="w-3.5 h-3.5" />
            Pending Admin Verification
          </span>
        ) : isRejected ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 border border-rose-300 text-xs font-extrabold">
            <XCircle className="w-3.5 h-3.5" />
            Verification Rejected — Resubmit
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-extrabold">
            <CreditCard className="w-3.5 h-3.5" />
            UPI Verification Required
          </span>
        )}
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Live UPI QR Code & UPI ID */}
        <div className="lg:col-span-5 flex flex-col items-center text-center bg-slate-50/80 border border-slate-200/80 rounded-2xl p-5 space-y-3">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
            Scan with GPay / PhonePe / Paytm
          </p>
          <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
            {qrUrl ? (
              <img
                src={qrUrl}
                alt={`UPI QR for ${activeUpi}`}
                className="w-44 h-44 object-contain"
              />
            ) : (
              <div className="w-44 h-44 bg-slate-100 animate-pulse rounded-xl" />
            )}
          </div>

          {amountInr > 0 && (
            <p className="text-sm font-black text-slate-900">
              Certificate Fee: <span className="text-red-600">&#8377;{amountInr}</span>
            </p>
          )}

          <div className="w-full flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs">
            <span className="font-mono font-bold text-slate-900 truncate">{activeUpi}</span>
            <button
              type="button"
              onClick={copyUpiId}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
            >
              {copiedUpi ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              {copiedUpi ? "Copied" : "Copy"}
            </button>
          </div>

          <a
            href={upiDeepLink}
            className="sm:hidden w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Open UPI App to Pay
          </a>
        </div>

        {/* Right: Student Payment UTR Number Submission / Status */}
        <div className="lg:col-span-7 space-y-4">
          {isPending ? (
            <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-5 space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-black text-amber-950">
                    Payment Submitted — Waiting for Admin Verification
                  </p>
                  <p className="text-xs text-amber-800 leading-relaxed">
                    Your UPI transaction number has been received. Once VINIX Admin confirms the
                    payment, your official QR-verified PDF certificate will appear right here and
                    under Earned Certificates.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                <div className="bg-white rounded-xl border border-amber-200/80 p-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400">
                    Submitted Payment / UTR No.
                  </p>
                  <p className="font-mono font-extrabold text-slate-900 mt-0.5">
                    {payment.utrNumber}
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-amber-200/80 p-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Submitted On</p>
                  <p className="font-bold text-slate-800 mt-0.5">
                    {new Date(payment.submittedAt).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {isRejected && (
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-extrabold">Previous Payment Verification Rejected</p>
                    <p className="mt-0.5">{payment.adminNote}</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {error}
                </div>
              )}
              {submittedMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{submittedMsg}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-extrabold text-slate-800">
                  Enter UPI Payment / UTR / Transaction Number *
                </label>
                <input
                  type="text"
                  required
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  placeholder="e.g. 412895632145 (12-digit UTR / UPI Ref ID)"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/60 focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-500/15 outline-none text-sm font-mono uppercase text-slate-900 placeholder:normal-case placeholder:text-slate-400"
                />
                <p className="text-[11px] text-slate-500">
                  Find the 12-digit UTR / UPI Reference ID in your GPay, PhonePe, or Paytm receipt
                  after paying to <strong>{activeUpi}</strong>.
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Payer Name on UPI Account (Optional)
                </label>
                <input
                  type="text"
                  value={payerName}
                  onChange={(e) => setPayerName(e.target.value)}
                  placeholder="Account holder name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-red-500 outline-none text-sm text-slate-800"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg shadow-red-600/20 cursor-pointer transition"
              >
                <Send className="w-4 h-4" />
                {submitting ? "Submitting..." : "Submit Payment Number for Verification"}
              </button>

              <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                Admin verifies your payment and immediately issues your verifiable certificate.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
