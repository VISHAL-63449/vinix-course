import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { assetUrl } from "@/lib/api";

export interface OfficialCertificateProps {
  certificateCode: string;
  studentName: string;
  courseName: string;
  issuedAt: string | Date;
  score: number;
  total: number;
  moduleCount?: number;
  topicCount?: number;
  durationLabel?: string;
}

export function OfficialCertificate({
  certificateCode,
  studentName,
  courseName,
  issuedAt,
  score,
  total,
  moduleCount = 3,
  topicCount = 18,
  durationLabel,
}: OfficialCertificateProps) {
  const estHours = Math.max(1.5, Math.round(topicCount * 0.12 * 10) / 10);
  const resolvedDurationLabel =
    durationLabel || `${Number.isInteger(estHours) ? estHours : estHours.toFixed(1)} Hours`;
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  const origin =
    typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
  const verifyUrl = `${origin}/certificates/verify?code=${encodeURIComponent(certificateCode)}`;
  const verifyShortText = `${
    typeof window !== "undefined" ? window.location.host : "vinix"
  }/certificates/verify`;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(verifyUrl, {
      width: 120,
      margin: 0,
      color: { dark: "#111111", light: "#ffffff" },
      errorCorrectionLevel: "M",
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [verifyUrl]);

  const pct = Math.round((score / Math.max(1, total)) * 100);
  const gradeLabel = pct >= 90 ? "Distinction" : pct >= 80 ? "Honors" : "Certified";
  const formattedDate = new Date(issuedAt).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <style>{`
        .vinix-cert-wrapper {
          width: 1123px;
          height: 794px;
          box-shadow: 0 35px 95px rgba(0, 0, 0, 0.35), 0 0 50px rgba(212, 175, 55, 0.22);
          flex-shrink: 0;
          position: relative;
        }
        .vinix-cert-container {
          width: 1123px;
          height: 794px;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 46px 64px 36px 64px;
          font-family: 'Inter', sans-serif;
          --cert-bg: radial-gradient(circle at 50% 45%, #ffffff 0%, #fcfaf4 72%, #f7f2e6 100%);
          --cert-red: #b71c1c;
          --cert-red-deep: #7f1010;
          --cert-gold: #d4af37;
          --cert-gold-bright: #f2d56e;
          --cert-gold-dark: #9c6f18;
          --cert-ink: #111111;
          --cert-sub: #475569;
          --cert-card-bg: rgba(255, 255, 255, 0.85);
          background: var(--cert-bg);
          color: var(--cert-ink);
        }
        .vinix-cert-watermark-layer {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          z-index: 1;
        }
        .vinix-cert-watermark-svg {
          width: 590px;
          height: 590px;
          opacity: 0.055;
        }
        .vinix-cert-border-1 {
          position: absolute;
          inset: 14px;
          border: 6px solid var(--cert-red-deep);
          pointer-events: none;
          z-index: 10;
          box-shadow: inset 0 0 0 1px rgba(212, 175, 55, 0.35);
        }
        .vinix-cert-border-2 {
          position: absolute;
          inset: 24px;
          border: 2px solid var(--cert-gold);
          pointer-events: none;
          z-index: 10;
        }
        .vinix-cert-border-3 {
          position: absolute;
          inset: 30px;
          border: 1px solid var(--cert-red);
          opacity: 0.8;
          pointer-events: none;
          z-index: 10;
        }
        .vinix-cert-border-4 {
          position: absolute;
          inset: 35px;
          border: 0.8px solid var(--cert-gold-dark);
          opacity: 0.65;
          pointer-events: none;
          z-index: 10;
        }
        .vinix-cert-corner {
          position: absolute;
          width: 86px;
          height: 86px;
          pointer-events: none;
          z-index: 12;
        }
        .vinix-corner-tl { top: 14px; left: 14px; }
        .vinix-corner-tr { top: 14px; right: 14px; transform: scaleX(-1); }
        .vinix-corner-bl { bottom: 14px; left: 14px; transform: scaleY(-1); }
        .vinix-corner-br { bottom: 14px; right: 14px; transform: scale(-1); }

        .vinix-cert-top-row {
          position: relative;
          width: 100%;
          min-height: 84px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          z-index: 5;
          padding: 0 8px;
        }
        .vinix-cert-logo-left {
          width: 240px;
          min-height: 80px;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 4px 10px 4px 4px;
          z-index: 4;
        }
        .vinix-cert-logo-left img {
          max-width: 100%;
          height: 68px;
          object-fit: contain;
          object-position: left center;
        }
        .vinix-cert-brand-center {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: max-content;
          z-index: 3;
        }
        .vinix-brand-stars {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin-bottom: 4px;
        }
        .vinix-brand-stars svg {
          width: 14px;
          height: 14px;
          fill: var(--cert-gold);
          stroke: var(--cert-gold-dark);
          stroke-width: 0.6;
        }
        .vinix-cert-heading {
          font-family: 'Montserrat', sans-serif;
          font-weight: 800;
          font-size: 0.94rem;
          color: var(--cert-ink);
          letter-spacing: 4.5px;
          text-transform: uppercase;
          line-height: 1.2;
        }
        .vinix-cert-tagline {
          font-family: 'Inter', sans-serif;
          font-size: 0.7rem;
          font-weight: 800;
          color: var(--cert-red);
          letter-spacing: 2.6px;
          margin-top: 3px;
          text-transform: uppercase;
        }
        .vinix-cert-logo-right {
          width: 240px;
          min-height: 80px;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding: 4px 4px 4px 10px;
          z-index: 4;
        }
        .vinix-cert-logo-right img {
          max-width: 100%;
          height: 78px;
          object-fit: contain;
          filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.08));
        }

        .vinix-cert-title-section {
          text-align: center;
          margin-top: 4px;
          z-index: 5;
          position: relative;
        }
        .vinix-cert-ribbon-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #7f1010 0%, #b71c1c 50%, #8f1116 100%);
          color: #ffffff;
          border: 1.5px solid var(--cert-gold);
          border-radius: 30px;
          padding: 4px 20px;
          margin-bottom: 6px;
          box-shadow: 0 3px 10px rgba(183, 28, 28, 0.25);
        }
        .vinix-cert-ribbon-tag span {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.62rem;
          font-weight: 800;
          letter-spacing: 3px;
          color: var(--cert-gold-bright);
          text-transform: uppercase;
        }
        .vinix-cert-title-main {
          font-family: 'Cinzel', serif;
          font-size: 2.95rem;
          font-weight: 900;
          color: var(--cert-ink);
          letter-spacing: 9px;
          line-height: 1.05;
          text-transform: uppercase;
        }
        .vinix-cert-sub-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 3px;
        }
        .vinix-wing-line {
          width: 78px;
          height: 1.8px;
          background: linear-gradient(90deg, transparent, var(--cert-gold), var(--cert-ink));
        }
        .vinix-wing-line.right {
          background: linear-gradient(90deg, var(--cert-ink), var(--cert-gold), transparent);
        }
        .vinix-cert-title-sub {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.86rem;
          font-weight: 800;
          color: var(--cert-red);
          letter-spacing: 5.5px;
          text-transform: uppercase;
        }

        .vinix-cert-body {
          text-align: center;
          z-index: 5;
          position: relative;
          margin-top: 4px;
        }
        .vinix-cert-presented {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: 1.24rem;
          font-weight: 600;
          color: var(--cert-sub);
          margin-bottom: 2px;
        }
        .vinix-cert-name {
          font-family: 'Cinzel', serif;
          font-size: 2.55rem;
          font-weight: 900;
          color: var(--cert-red);
          letter-spacing: 3px;
          text-transform: uppercase;
          line-height: 1.12;
          margin: 2px 0 6px 0;
          text-shadow: 0 2px 10px rgba(183, 28, 28, 0.14);
        }
        .vinix-ornate-rule {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 8px;
        }
        .vinix-ornate-line {
          width: 190px;
          height: 1.5px;
          background: linear-gradient(90deg, transparent, var(--cert-gold), transparent);
        }
        .vinix-ornate-gem {
          width: 9px;
          height: 9px;
          background: var(--cert-red-deep);
          border: 1.5px solid var(--cert-gold);
          transform: rotate(45deg);
        }
        .vinix-cert-course-title {
          font-family: 'Montserrat', sans-serif;
          font-size: 1.48rem;
          font-weight: 900;
          color: var(--cert-ink);
          letter-spacing: 0.8px;
          margin: 4px 0 8px 0;
        }
        .vinix-cert-desc {
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          line-height: 1.65;
          color: var(--cert-sub);
          max-width: 810px;
          margin: 0 auto;
        }
        .vinix-cert-desc strong {
          color: var(--cert-ink);
          font-weight: 700;
        }
        .vinix-cert-desc strong.course-red {
          color: var(--cert-red);
          font-weight: 800;
        }
        .vinix-cert-stats {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          margin-top: 12px;
        }
        .vinix-stat-box {
          min-width: 175px;
          background: var(--cert-card-bg);
          border: 1.2px solid var(--cert-gold);
          border-top: 2.5px solid var(--cert-red);
          border-radius: 7px;
          padding: 6px 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.04);
        }
        .vinix-stat-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.56rem;
          font-weight: 800;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: var(--cert-sub);
        }
        .vinix-stat-val {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.78rem;
          font-weight: 800;
          color: var(--cert-ink);
        }
        .vinix-stat-val.accent {
          color: var(--cert-red);
        }

        .vinix-cert-footer {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          width: 100%;
          z-index: 5;
          position: relative;
          padding-top: 6px;
        }
        .vinix-cert-wing {
          display: flex;
          flex-direction: column;
          width: 245px;
        }
        .vinix-cert-wing.left {
          align-items: flex-start;
          text-align: left;
        }
        .vinix-cert-wing.right {
          align-items: flex-end;
          text-align: right;
        }
        .vinix-date-val {
          font-family: 'Inter', sans-serif;
          font-weight: 800;
          font-size: 0.98rem;
          color: var(--cert-ink);
          margin-bottom: 4px;
        }
        .vinix-sig-img {
          height: 50px;
          width: auto;
          object-fit: contain;
          margin-bottom: 2px;
        }
        .vinix-sig-rule {
          width: 195px;
          height: 2px;
          background: linear-gradient(90deg, var(--cert-red-deep), var(--cert-gold));
          margin-bottom: 5px;
        }
        .vinix-signer-name {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.88rem;
          font-weight: 800;
          color: var(--cert-ink);
        }
        .vinix-signer-title {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.64rem;
          font-weight: 800;
          color: var(--cert-red);
          text-transform: uppercase;
          letter-spacing: 1.4px;
          margin-top: 2px;
        }
        .vinix-cert-center-seal {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          gap: 4px;
        }
        .vinix-seal-qr-row {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .vinix-gold-medal {
          width: 96px;
          height: 108px;
          filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.18));
        }
        .vinix-stamp-img {
          width: 82px;
          height: 82px;
          object-fit: contain;
          border-radius: 50%;
        }
        .vinix-qr-pill {
          display: flex;
          align-items: center;
          gap: 9px;
          background: var(--cert-card-bg);
          border: 1.2px solid var(--cert-gold);
          border-radius: 8px;
          padding: 6px 10px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
        }
        .vinix-qr-box {
          background: #ffffff;
          padding: 3px;
          border-radius: 4px;
          border: 1px solid rgba(212, 175, 55, 0.5);
          display: flex;
          width: 58px;
          height: 58px;
          align-items: center;
          justify-content: center;
        }
        .vinix-verify-details {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
          text-align: left;
        }
        .vinix-verify-label {
          font-size: 0.56rem;
          font-weight: 800;
          letter-spacing: 1px;
          color: var(--cert-ink);
          text-transform: uppercase;
        }
        .vinix-verify-id {
          font-family: monospace;
          font-size: 0.66rem;
          font-weight: 700;
          color: var(--cert-red);
        }
        .vinix-verify-url {
          font-size: 0.54rem;
          color: var(--cert-sub);
          max-width: 150px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .vinix-bottom-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          font-size: 0.6rem;
          color: var(--cert-sub);
          font-weight: 600;
          z-index: 5;
          padding-top: 2px;
        }
        .vinix-id-badge {
          background: #111111;
          color: #f6e27a;
          font-family: monospace;
          font-weight: 700;
          padding: 2px 9px;
          border-radius: 4px;
          border: 0.6px solid var(--cert-gold);
        }

        @media print {
          body {
            background: #ffffff !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .vinix-cert-wrapper {
            box-shadow: none !important;
            margin: 0 !important;
            width: 1123px !important;
            height: 794px !important;
          }
          @page {
            size: landscape A4;
            margin: 0;
          }
        }
      `}</style>

      <div className="vinix-cert-wrapper">
        <div className="vinix-cert-container">
          {/* Security Rosette Watermark */}
          <div className="vinix-cert-watermark-layer">
            <svg className="vinix-cert-watermark-svg" viewBox="0 0 400 400">
              <circle cx="200" cy="200" r="188" fill="none" stroke="#d4af37" strokeWidth="1" />
              <circle
                cx="200"
                cy="200"
                r="172"
                fill="none"
                stroke="#b71c1c"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
              <circle cx="200" cy="200" r="150" fill="none" stroke="#d4af37" strokeWidth="0.8" />
              <polygon
                points="200 22, 245 148, 378 148, 270 226, 312 352, 200 274, 88 352, 130 226, 22 148, 155 148"
                fill="none"
                stroke="#b71c1c"
                strokeWidth="0.9"
              />
              <polygon
                points="200 45, 334 122, 334 278, 200 355, 66 278, 66 122"
                fill="none"
                stroke="#d4af37"
                strokeWidth="0.8"
              />
              <circle
                cx="200"
                cy="200"
                r="88"
                fill="none"
                stroke="#b71c1c"
                strokeWidth="1.2"
                strokeDasharray="2,5"
              />
            </svg>
          </div>

          {/* 4-Tier Symmetric Borders */}
          <div className="vinix-cert-border-1" />
          <div className="vinix-cert-border-2" />
          <div className="vinix-cert-border-3" />
          <div className="vinix-cert-border-4" />

          {/* 4 Ornate Corner Filigrees */}
          {["tl", "tr", "bl", "br"].map((pos) => (
            <svg key={pos} className={`vinix-cert-corner vinix-corner-${pos}`} viewBox="0 0 90 90">
              <path d="M 8 82 L 8 8 L 82 8" fill="none" stroke="#d4af37" strokeWidth="3" />
              <path d="M 16 68 L 16 16 L 68 16" fill="none" stroke="#7f1010" strokeWidth="2" />
              <path
                d="M 16 16 C 32 16, 40 24, 42 42 C 24 40, 16 32, 16 16 Z"
                fill="#d4af37"
                opacity="0.85"
              />
              <circle cx="16" cy="16" r="4.5" fill="#7f1010" stroke="#f6e27a" strokeWidth="1.2" />
              <circle cx="8" cy="8" r="3" fill="#d4af37" />
            </svg>
          ))}

          {/* Top Row: VINIX Logo + Center Crest + MSME Logo */}
          <div className="vinix-cert-top-row">
            <div className="vinix-cert-logo-left">
              <img src={assetUrl("/images/certificate/company-logo.png")} alt="VINIX Logo" />
            </div>

            <div className="vinix-cert-brand-center">
              <div className="vinix-brand-stars">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <svg
                    key={idx}
                    viewBox="0 0 24 24"
                    style={idx === 2 ? { transform: "scale(1.25)", fill: "#b71c1c" } : undefined}
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <span className="vinix-cert-heading">VINIX COURSE LEARNING PLATFORM</span>
              <span className="vinix-cert-tagline">
                EMPOWERING FUTURE INNOVATORS &bull; GOVT. RECOGNIZED
              </span>
            </div>

            <div className="vinix-cert-logo-right">
              <img src={assetUrl("/images/certificate/msme.png?v=2")} alt="MSME Logo" />
            </div>
          </div>

          {/* Grand Title */}
          <div className="vinix-cert-title-section">
            <div className="vinix-cert-ribbon-tag">
              <span>OFFICIAL VERIFIED COURSE CREDENTIAL</span>
            </div>
            <h1 className="vinix-cert-title-main">CERTIFICATE</h1>
            <div className="vinix-cert-sub-wrap">
              <div className="vinix-wing-line" />
              <h3 className="vinix-cert-title-sub">OF COURSE COMPLETION</h3>
              <div className="vinix-wing-line right" />
            </div>
          </div>

          {/* Recipient & Course Body */}
          <div className="vinix-cert-body">
            <p className="vinix-cert-presented">This prestigious credential is proudly presented to</p>
            <h2 className="vinix-cert-name">{studentName}</h2>
            <div className="vinix-ornate-rule">
              <div className="vinix-ornate-line" />
              <div className="vinix-ornate-gem" />
              <div className="vinix-ornate-line" />
            </div>
            <h3 className="vinix-cert-course-title">{courseName}</h3>
            <p className="vinix-cert-desc">
              for successfully completing the comprehensive <strong>{resolvedDurationLabel}</strong> online
              course in <strong className="course-red">{courseName}</strong> on the{" "}
              <strong>VINIX Course Learning Platform</strong>, demonstrating exceptional dedication,
              knowledge mastery, and excellence throughout the course.
            </p>

            {/* Clean Boxed Course Summary Cards */}
            <div className="vinix-cert-stats">
              <div className="vinix-stat-box">
                <span className="vinix-stat-label">Duration</span>
                <span className="vinix-stat-val">{resolvedDurationLabel}</span>
              </div>
              <div className="vinix-stat-box">
                <span className="vinix-stat-label">Curriculum</span>
                <span className="vinix-stat-val">
                  {moduleCount} Modules &bull; {topicCount} Lessons
                </span>
              </div>
              <div className="vinix-stat-box">
                <span className="vinix-stat-label">Performance</span>
                <span className="vinix-stat-val accent">
                  {pct}% &bull; {gradeLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Footer Tri-Balance */}
          <div className="vinix-cert-footer">
            {/* Left: Date of Issuance */}
            <div className="vinix-cert-wing left">
              <div className="vinix-date-val">{formattedDate}</div>
              <div className="vinix-sig-rule" />
              <span className="vinix-signer-title">DATE OF ISSUANCE</span>
            </div>

            {/* Center: 24K Gold Foil Medallion + Stamp + Live QR */}
            <div className="vinix-cert-center-seal">
              <div className="vinix-seal-qr-row">
                <svg
                  className="vinix-gold-medal"
                  viewBox="0 0 140 160"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="vinixMedalGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fff5ba" />
                      <stop offset="30%" stopColor="#e5be53" />
                      <stop offset="60%" stopColor="#ad7c1c" />
                      <stop offset="100%" stopColor="#f6e27a" />
                    </linearGradient>
                    <linearGradient id="vinixMedalCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#dc2626" />
                      <stop offset="50%" stopColor="#7f1010" />
                      <stop offset="100%" stopColor="#450606" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="44,98 30,154 50,140 62,154 66,98"
                    fill="#7f1010"
                    stroke="#d4af37"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="96,98 110,154 90,140 78,154 74,98"
                    fill="#991b1b"
                    stroke="#d4af37"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="70"
                    cy="64"
                    r="54"
                    fill="url(#vinixMedalGold)"
                    stroke="#7a530d"
                    strokeWidth="1.4"
                  />
                  <circle
                    cx="70"
                    cy="64"
                    r="48"
                    fill="none"
                    stroke="#fff8d6"
                    strokeWidth="1"
                    strokeDasharray="3,2.5"
                  />
                  <circle
                    cx="70"
                    cy="64"
                    r="42"
                    fill="#111111"
                    stroke="#f6e27a"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="70"
                    cy="64"
                    r="34"
                    fill="url(#vinixMedalCrimson)"
                    stroke="#d4af37"
                    strokeWidth="1"
                  />
                  <text
                    x="70"
                    y="47"
                    textAnchor="middle"
                    fill="#f6e27a"
                    fontFamily="Montserrat, sans-serif"
                    fontWeight="800"
                    fontSize="7"
                    letterSpacing="2"
                  >
                    VERIFIED
                  </text>
                  <text
                    x="70"
                    y="67"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontFamily="Cinzel, serif"
                    fontWeight="900"
                    fontSize="16"
                    letterSpacing="1.5"
                  >
                    VINIX
                  </text>
                  <text
                    x="70"
                    y="81"
                    textAnchor="middle"
                    fill="#f6e27a"
                    fontFamily="Montserrat, sans-serif"
                    fontWeight="800"
                    fontSize="6.5"
                    letterSpacing="1.6"
                  >
                    CERTIFIED
                  </text>
                </svg>

                <img
                  src={assetUrl("/images/certificate/certificate-stamp.jpeg")}
                  alt="Company Stamp"
                  className="vinix-stamp-img"
                />

                <div className="vinix-qr-pill">
                  <div className="vinix-qr-box">
                    {qrDataUrl ? (
                      <img
                        src={qrDataUrl}
                        alt={`Verify ${certificateCode}`}
                        className="w-[52px] h-[52px] block"
                      />
                    ) : (
                      <div className="w-[52px] h-[52px] bg-slate-100" />
                    )}
                  </div>
                  <div className="vinix-verify-details">
                    <span className="vinix-verify-label">SCAN TO VERIFY</span>
                    <span className="vinix-verify-id">{certificateCode}</span>
                    <span className="vinix-verify-url">{verifyShortText}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Founder & CEO */}
            <div className="vinix-cert-wing right">
              <img
                src={assetUrl("/images/certificate/founder-sign.png")}
                alt="CEO Signature"
                className="vinix-sig-img"
              />
              <div className="vinix-sig-rule" />
              <div className="vinix-signer-name">Vishal R</div>
              <span className="vinix-signer-title">FOUNDER &amp; CEO</span>
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="vinix-bottom-bar">
            <span>Official Academy Record &bull; UDYAM-TN-17-0076606</span>
            <div>
              Credential ID: <span className="vinix-id-badge">{certificateCode}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function ScaledCertificatePreview(props: OfficialCertificateProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const update = () => {
      const available = el.clientWidth;
      if (available > 0) {
        setScale(Math.min(1, available / 1123));
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const scaledW = Math.round(1123 * scale);
  const scaledH = Math.round(794 * scale);

  return (
    <div ref={hostRef} className="w-full flex justify-center">
      <div
        className="relative overflow-hidden print:overflow-visible print:!w-[1123px] print:!h-[794px]"
        style={{ width: `${scaledW}px`, height: `${scaledH}px` }}
      >
        <div
          className="origin-top-left print:!transform-none"
          style={{
            width: "1123px",
            height: "794px",
            transform: `scale(${scale})`,
          }}
        >
          <OfficialCertificate {...props} />
        </div>
      </div>
    </div>
  );
}
