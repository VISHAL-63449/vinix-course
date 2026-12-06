import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { execFile } from "child_process";
import { promisify } from "util";
import fs from "fs";
import os from "os";
import path from "path";
import QRCode from "qrcode";

const execFileAsync = promisify(execFile);

function escapeHtml(raw: string): string {
  return String(raw || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function findHeadlessBrowser(): string | null {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean) as string[];

  for (const bin of candidates) {
    try {
      if (fs.existsSync(bin)) return bin;
    } catch {
      // Ignore permission errors checking candidate binary
    }
  }
  return null;
}

function loadAssetDataUri(fileName: string, mime: string): string {
  try {
    const filePath = path.join(process.cwd(), "public", "images", "certificate", fileName);
    if (!fs.existsSync(filePath)) return "";
    const b64 = fs.readFileSync(filePath).toString("base64");
    return `data:${mime};base64,${b64}`;
  } catch {
    return "";
  }
}

function wrapText(text: string, maxCharsPerLine: number): string[] {
  const clean = text.replace(/\r\n/g, "\n").replace(/\t/g, "  ");
  const paragraphs = clean.split("\n");
  const lines: string[] = [];

  for (const para of paragraphs) {
    if (!para.trim()) {
      lines.push("");
      continue;
    }
    const words = para.split(" ");
    let current = "";
    for (const word of words) {
      if ((current + " " + word).trim().length <= maxCharsPerLine) {
        current = (current + " " + word).trim();
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

export async function generateTopicNotesPdf(params: {
  courseTitle: string;
  moduleTitle: string;
  topicTitle: string;
  introduction: string;
  objectives: string[];
  explanation: string;
  importantConcepts: string[];
  examples: string;
  codeExamples: string;
  realWorldUseCases: string;
  summary: string;
}): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let page = pdfDoc.addPage([595.28, 841.89]); // A4
  let y = 795;

  const ensureSpace = (needed: number) => {
    if (y - needed < 50) {
      page = pdfDoc.addPage([595.28, 841.89]);
      y = 795;
    }
  };

  const drawHeading = (text: string, size = 13) => {
    ensureSpace(26);
    y -= 8;
    page.drawText(text, {
      x: 45,
      y,
      size,
      font: fontBold,
      color: rgb(0.06, 0.24, 0.56),
    });
    y -= 18;
  };

  const drawBody = (text: string, size = 10) => {
    const lines = wrapText(text, 84);
    for (const line of lines) {
      ensureSpace(15);
      if (line) {
        page.drawText(line.slice(0, 100), {
          x: 45,
          y,
          size,
          font: fontRegular,
          color: rgb(0.15, 0.18, 0.24),
        });
      }
      y -= 14;
    }
  };

  // Header Banner
  page.drawRectangle({
    x: 0,
    y: 775,
    width: 595.28,
    height: 67,
    color: rgb(0.04, 0.15, 0.38),
  });
  page.drawText("VINIX TECHNOLOGY — OFFICIAL STUDY NOTES", {
    x: 45,
    y: 814,
    size: 10,
    font: fontBold,
    color: rgb(0.45, 0.78, 1),
  });
  page.drawText(`${params.courseTitle} | ${params.moduleTitle}`, {
    x: 45,
    y: 794,
    size: 14,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  y = 750;
  page.drawText(params.topicTitle, {
    x: 45,
    y,
    size: 17,
    font: fontBold,
    color: rgb(0.08, 0.1, 0.16),
  });
  y -= 24;

  drawHeading("1. Introduction");
  drawBody(params.introduction);

  drawHeading("2. Learning Objectives");
  drawBody(params.objectives.map((o, i) => `${i + 1}. ${o}`).join("\n"));

  drawHeading("3. Detailed Explanation");
  drawBody(params.explanation);

  drawHeading("4. Important Concepts");
  drawBody(params.importantConcepts.map((c) => `- ${c}`).join("\n"));

  drawHeading("5. Examples & Practical Demonstration");
  drawBody(params.examples);

  if (params.codeExamples.trim()) {
    drawHeading("6. Code Examples");
    drawBody(params.codeExamples);
  }

  drawHeading("7. Real-World Use Cases");
  drawBody(params.realWorldUseCases);

  drawHeading("8. Summary");
  drawBody(params.summary);

  return pdfDoc.save();
}

export async function generateCertificatePdf(params: {
  certificateCode: string;
  studentName: string;
  courseName: string;
  issuedAt: Date;
  score: number;
  total: number;
  moduleCount?: number;
  topicCount?: number;
  durationLabel?: string;
  origin?: string;
  hostLabel?: string;
}): Promise<Uint8Array> {
  const browserBin = findHeadlessBrowser();
  if (browserBin) {
    try {
      const origin = params.origin || "http://localhost:3000";
      const hostLabel = params.hostLabel || "vinix";
      const verifyUrl = `${origin}/certificates/verify?code=${encodeURIComponent(params.certificateCode)}`;
      const verifyShortText = `${hostLabel}/certificates/verify`;
      const qrDataUrl = await QRCode.toDataURL(verifyUrl, {
        width: 180,
        margin: 0,
        color: { dark: "#111111", light: "#ffffff" },
        errorCorrectionLevel: "M",
      });

      const logoUri = loadAssetDataUri("company-logo.png", "image/png");
      const msmeUri = loadAssetDataUri("msme.png", "image/png");
      const stampUri = loadAssetDataUri("certificate-stamp.jpeg", "image/jpeg");
      const signUri = loadAssetDataUri("founder-sign.png", "image/png");

      const pct = Math.round((params.score / Math.max(1, params.total)) * 100);
      const gradeLabel = pct >= 90 ? "Distinction" : pct >= 80 ? "Honors" : "Certified";
      const modCount = params.moduleCount ?? 3;
      const topCount = params.topicCount ?? 18;
      const estHours = Math.max(1.5, Math.round(topCount * 0.12 * 10) / 10);
      const durationLabel =
        params.durationLabel || `${Number.isInteger(estHours) ? estHours : estHours.toFixed(1)} Hours`;
      const formattedDate = params.issuedAt.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });

      const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(params.certificateCode)} - VINIX Official Certificate</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800;900&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600;700;800&family=Montserrat:wght@600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: 1123px 794px;
      margin: 0;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1123px;
      height: 794px;
      overflow: hidden;
      background: #ffffff;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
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
      position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; z-index: 1;
    }
    .vinix-cert-watermark-svg { width: 590px; height: 590px; opacity: 0.055; }
    .vinix-cert-border-1 { position: absolute; inset: 14px; border: 6px solid var(--cert-red-deep); pointer-events: none; z-index: 10; box-shadow: inset 0 0 0 1px rgba(212, 175, 55, 0.35); }
    .vinix-cert-border-2 { position: absolute; inset: 24px; border: 2px solid var(--cert-gold); pointer-events: none; z-index: 10; }
    .vinix-cert-border-3 { position: absolute; inset: 30px; border: 1px solid var(--cert-red); opacity: 0.8; pointer-events: none; z-index: 10; }
    .vinix-cert-border-4 { position: absolute; inset: 35px; border: 0.8px solid var(--cert-gold-dark); opacity: 0.65; pointer-events: none; z-index: 10; }
    .vinix-cert-corner { position: absolute; width: 86px; height: 86px; pointer-events: none; z-index: 12; }
    .vinix-corner-tl { top: 14px; left: 14px; }
    .vinix-corner-tr { top: 14px; right: 14px; transform: scaleX(-1); }
    .vinix-corner-bl { bottom: 14px; left: 14px; transform: scaleY(-1); }
    .vinix-corner-br { bottom: 14px; right: 14px; transform: scale(-1); }

    .vinix-cert-top-row {
      position: relative; width: 100%; min-height: 84px; display: flex; align-items: center; justify-content: space-between; z-index: 5; padding: 0 8px;
    }
    .vinix-cert-logo-left {
      width: 240px; min-height: 80px; display: flex; align-items: center; justify-content: flex-start; padding: 4px 10px 4px 4px; z-index: 4;
    }
    .vinix-cert-logo-left img { max-width: 100%; height: 68px; object-fit: contain; object-position: left center; }
    .vinix-cert-brand-center {
      position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); text-align: center;
      display: flex; flex-direction: column; align-items: center; justify-content: center; width: max-content; z-index: 3;
    }
    .vinix-brand-stars { display: flex; align-items: center; justify-content: center; gap: 6px; margin-bottom: 4px; }
    .vinix-brand-stars svg { width: 14px; height: 14px; fill: var(--cert-gold); stroke: var(--cert-gold-dark); stroke-width: 0.6; }
    .vinix-cert-heading { font-family: 'Montserrat', 'Segoe UI', sans-serif; font-weight: 800; font-size: 0.94rem; color: var(--cert-ink); letter-spacing: 4.5px; text-transform: uppercase; line-height: 1.2; }
    .vinix-cert-tagline { font-family: 'Inter', sans-serif; font-size: 0.7rem; font-weight: 800; color: var(--cert-red); letter-spacing: 2.6px; margin-top: 3px; text-transform: uppercase; }
    .vinix-cert-logo-right { width: 240px; min-height: 80px; display: flex; align-items: center; justify-content: flex-end; padding: 4px 4px 4px 10px; z-index: 4; }
    .vinix-cert-logo-right img { max-width: 100%; height: 78px; object-fit: contain; }

    .vinix-cert-title-section { text-align: center; margin-top: 4px; z-index: 5; position: relative; }
    .vinix-cert-ribbon-tag {
      display: inline-flex; align-items: center; gap: 8px;
      background: linear-gradient(135deg, #7f1010 0%, #b71c1c 50%, #8f1116 100%);
      color: #ffffff; border: 1.5px solid var(--cert-gold); border-radius: 30px; padding: 4px 20px; margin-bottom: 6px;
    }
    .vinix-cert-ribbon-tag span { font-family: 'Montserrat', sans-serif; font-size: 0.62rem; font-weight: 800; letter-spacing: 3px; color: var(--cert-gold-bright); text-transform: uppercase; }
    .vinix-cert-title-main { font-family: 'Cinzel', Georgia, serif; font-size: 2.95rem; font-weight: 900; color: var(--cert-ink); letter-spacing: 9px; line-height: 1.05; text-transform: uppercase; }
    .vinix-cert-sub-wrap { display: flex; align-items: center; justify-content: center; gap: 16px; margin-top: 3px; }
    .vinix-wing-line { width: 78px; height: 1.8px; background: linear-gradient(90deg, transparent, var(--cert-gold), var(--cert-ink)); }
    .vinix-wing-line.right { background: linear-gradient(90deg, var(--cert-ink), var(--cert-gold), transparent); }
    .vinix-cert-title-sub { font-family: 'Montserrat', sans-serif; font-size: 0.86rem; font-weight: 800; color: var(--cert-red); letter-spacing: 5.5px; text-transform: uppercase; }

    .vinix-cert-body { text-align: center; z-index: 5; position: relative; margin-top: 4px; }
    .vinix-cert-presented { font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-size: 1.24rem; font-weight: 600; color: var(--cert-sub); margin-bottom: 2px; }
    .vinix-cert-name { font-family: 'Cinzel', Georgia, serif; font-size: 2.55rem; font-weight: 900; color: var(--cert-red); letter-spacing: 3px; text-transform: uppercase; line-height: 1.12; margin: 2px 0 6px 0; }
    .vinix-ornate-rule { display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 8px; }
    .vinix-ornate-line { width: 190px; height: 1.5px; background: linear-gradient(90deg, transparent, var(--cert-gold), transparent); }
    .vinix-ornate-gem { width: 9px; height: 9px; background: var(--cert-red-deep); border: 1.5px solid var(--cert-gold); transform: rotate(45deg); }
    .vinix-cert-course-title { font-family: 'Montserrat', sans-serif; font-size: 1.48rem; font-weight: 900; color: var(--cert-ink); letter-spacing: 0.8px; margin: 4px 0 8px 0; }
    .vinix-cert-desc { font-family: 'Inter', sans-serif; font-size: 0.9rem; line-height: 1.65; color: var(--cert-sub); max-width: 810px; margin: 0 auto; }
    .vinix-cert-desc strong { color: var(--cert-ink); font-weight: 700; }
    .vinix-cert-desc strong.course-red { color: var(--cert-red); font-weight: 800; }
    .vinix-cert-stats { display: flex; align-items: center; justify-content: center; gap: 14px; margin-top: 12px; }
    .vinix-stat-box {
      min-width: 175px; background: var(--cert-card-bg); border: 1.2px solid var(--cert-gold); border-top: 2.5px solid var(--cert-red);
      border-radius: 7px; padding: 6px 16px; display: flex; flex-direction: column; align-items: center; gap: 2px;
    }
    .vinix-stat-label { font-family: 'Montserrat', sans-serif; font-size: 0.56rem; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: var(--cert-sub); }
    .vinix-stat-val { font-family: 'Montserrat', sans-serif; font-size: 0.78rem; font-weight: 800; color: var(--cert-ink); }
    .vinix-stat-val.accent { color: var(--cert-red); }

    .vinix-cert-footer { display: flex; align-items: flex-end; justify-content: space-between; width: 100%; z-index: 5; position: relative; padding-top: 6px; }
    .vinix-cert-wing { display: flex; flex-direction: column; width: 245px; }
    .vinix-cert-wing.left { align-items: flex-start; text-align: left; }
    .vinix-cert-wing.right { align-items: flex-end; text-align: right; }
    .vinix-date-val { font-family: 'Inter', sans-serif; font-weight: 800; font-size: 0.98rem; color: var(--cert-ink); margin-bottom: 4px; }
    .vinix-sig-img { height: 50px; width: auto; object-fit: contain; margin-bottom: 2px; }
    .vinix-sig-rule { width: 195px; height: 2px; background: linear-gradient(90deg, var(--cert-red-deep), var(--cert-gold)); margin-bottom: 5px; }
    .vinix-signer-name { font-family: 'Montserrat', sans-serif; font-size: 0.88rem; font-weight: 800; color: var(--cert-ink); }
    .vinix-signer-title { font-family: 'Montserrat', sans-serif; font-size: 0.64rem; font-weight: 800; color: var(--cert-red); text-transform: uppercase; letter-spacing: 1.4px; margin-top: 2px; }

    .vinix-cert-center-seal { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px; }
    .vinix-seal-qr-row { display: flex; align-items: center; gap: 14px; }
    .vinix-gold-medal { width: 96px; height: 108px; }
    .vinix-stamp-img { width: 82px; height: 82px; object-fit: contain; border-radius: 50%; }
    .vinix-qr-pill {
      display: flex; align-items: center; gap: 9px; background: var(--cert-card-bg); border: 1.2px solid var(--cert-gold);
      border-radius: 8px; padding: 6px 10px;
    }
    .vinix-qr-box {
      background: #ffffff; padding: 3px; border-radius: 4px; border: 1px solid rgba(212, 175, 55, 0.5);
      display: flex; width: 58px; height: 58px; align-items: center; justify-content: center;
    }
    .vinix-qr-box img { width: 52px; height: 52px; display: block; }
    .vinix-verify-details { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; text-align: left; }
    .vinix-verify-label { font-size: 0.56rem; font-weight: 800; letter-spacing: 1px; color: var(--cert-ink); text-transform: uppercase; }
    .vinix-verify-id { font-family: monospace; font-size: 0.66rem; font-weight: 700; color: var(--cert-red); }
    .vinix-verify-url { font-size: 0.54rem; color: var(--cert-sub); max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

    .vinix-bottom-bar { display: flex; justify-content: space-between; align-items: center; width: 100%; font-size: 0.6rem; color: var(--cert-sub); font-weight: 600; z-index: 5; padding-top: 2px; }
    .vinix-id-badge { background: #111111; color: #f6e27a; font-family: monospace; font-weight: 700; padding: 2px 9px; border-radius: 4px; border: 0.6px solid var(--cert-gold); }
  </style>
</head>
<body>
  <div class="vinix-cert-container">
    <div class="vinix-cert-watermark-layer">
      <svg class="vinix-cert-watermark-svg" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="188" fill="none" stroke="#d4af37" stroke-width="1" />
        <circle cx="200" cy="200" r="172" fill="none" stroke="#b71c1c" stroke-width="1" stroke-dasharray="4,4" />
        <circle cx="200" cy="200" r="150" fill="none" stroke="#d4af37" stroke-width="0.8" />
        <polygon points="200 22, 245 148, 378 148, 270 226, 312 352, 200 274, 88 352, 130 226, 22 148, 155 148" fill="none" stroke="#b71c1c" stroke-width="0.9" />
        <polygon points="200 45, 334 122, 334 278, 200 355, 66 278, 66 122" fill="none" stroke="#d4af37" stroke-width="0.8" />
        <circle cx="200" cy="200" r="88" fill="none" stroke="#b71c1c" stroke-width="1.2" stroke-dasharray="2,5" />
      </svg>
    </div>

    <div class="vinix-cert-border-1"></div>
    <div class="vinix-cert-border-2"></div>
    <div class="vinix-cert-border-3"></div>
    <div class="vinix-cert-border-4"></div>

    ${["tl", "tr", "bl", "br"]
      .map(
        (pos) => `
    <svg class="vinix-cert-corner vinix-corner-${pos}" viewBox="0 0 90 90">
      <path d="M 8 82 L 8 8 L 82 8" fill="none" stroke="#d4af37" stroke-width="3" />
      <path d="M 16 68 L 16 16 L 68 16" fill="none" stroke="#7f1010" stroke-width="2" />
      <path d="M 16 16 C 32 16, 40 24, 42 42 C 24 40, 16 32, 16 16 Z" fill="#d4af37" opacity="0.85" />
      <circle cx="16" cy="16" r="4.5" fill="#7f1010" stroke="#f6e27a" stroke-width="1.2" />
      <circle cx="8" cy="8" r="3" fill="#d4af37" />
    </svg>`
      )
      .join("")}

    <div class="vinix-cert-top-row">
      <div class="vinix-cert-logo-left">
        ${logoUri ? `<img src="${logoUri}" alt="VINIX Logo" />` : ""}
      </div>
      <div class="vinix-cert-brand-center">
        <div class="vinix-brand-stars">
          ${[0, 1, 2, 3, 4]
            .map(
              (idx) =>
                `<svg viewBox="0 0 24 24" ${
                  idx === 2 ? 'style="transform: scale(1.25); fill: #b71c1c;"' : ""
                }><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>`
            )
            .join("")}
        </div>
        <span class="vinix-cert-heading">VINIX COURSE LEARNING PLATFORM</span>
        <span class="vinix-cert-tagline">EMPOWERING FUTURE INNOVATORS &bull; GOVT. RECOGNIZED</span>
      </div>
      <div class="vinix-cert-logo-right">
        ${msmeUri ? `<img src="${msmeUri}" alt="MSME Logo" />` : ""}
      </div>
    </div>

    <div class="vinix-cert-title-section">
      <div class="vinix-cert-ribbon-tag">
        <span>OFFICIAL VERIFIED COURSE CREDENTIAL</span>
      </div>
      <h1 class="vinix-cert-title-main">CERTIFICATE</h1>
      <div class="vinix-cert-sub-wrap">
        <div class="vinix-wing-line"></div>
        <h3 class="vinix-cert-title-sub">OF COURSE COMPLETION</h3>
        <div class="vinix-wing-line right"></div>
      </div>
    </div>

    <div class="vinix-cert-body">
      <p class="vinix-cert-presented">This prestigious credential is proudly presented to</p>
      <h2 class="vinix-cert-name">${escapeHtml(params.studentName)}</h2>
      <div class="vinix-ornate-rule">
        <div class="vinix-ornate-line"></div>
        <div class="vinix-ornate-gem"></div>
        <div class="vinix-ornate-line"></div>
      </div>
      <h3 class="vinix-cert-course-title">${escapeHtml(params.courseName)}</h3>
      <p class="vinix-cert-desc">
        for successfully completing the comprehensive <strong>${escapeHtml(durationLabel)}</strong> online
        course in <strong class="course-red">${escapeHtml(params.courseName)}</strong> on the
        <strong>VINIX Course Learning Platform</strong>, demonstrating exceptional dedication,
        knowledge mastery, and excellence throughout the course.
      </p>

      <div class="vinix-cert-stats">
        <div class="vinix-stat-box">
          <span class="vinix-stat-label">Duration</span>
          <span class="vinix-stat-val">${escapeHtml(durationLabel)}</span>
        </div>
        <div class="vinix-stat-box">
          <span class="vinix-stat-label">Curriculum</span>
          <span class="vinix-stat-val">${modCount} Modules &bull; ${topCount} Lessons</span>
        </div>
        <div class="vinix-stat-box">
          <span class="vinix-stat-label">Performance</span>
          <span class="vinix-stat-val accent">${pct}% &bull; ${gradeLabel}</span>
        </div>
      </div>
    </div>

    <div class="vinix-cert-footer">
      <div class="vinix-cert-wing left">
        <div class="vinix-date-val">${escapeHtml(formattedDate)}</div>
        <div class="vinix-sig-rule"></div>
        <span class="vinix-signer-title">DATE OF ISSUANCE</span>
      </div>

      <div class="vinix-cert-center-seal">
        <div class="vinix-seal-qr-row">
          <svg class="vinix-gold-medal" viewBox="0 0 140 160" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="vinixMedalGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fff5ba" />
                <stop offset="30%" stop-color="#e5be53" />
                <stop offset="60%" stop-color="#ad7c1c" />
                <stop offset="100%" stop-color="#f6e27a" />
              </linearGradient>
              <linearGradient id="vinixMedalCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#dc2626" />
                <stop offset="50%" stop-color="#7f1010" />
                <stop offset="100%" stop-color="#450606" />
              </linearGradient>
            </defs>
            <polygon points="44,98 30,154 50,140 62,154 66,98" fill="#7f1010" stroke="#d4af37" stroke-width="1.2" />
            <polygon points="96,98 110,154 90,140 78,154 74,98" fill="#991b1b" stroke="#d4af37" stroke-width="1.2" />
            <circle cx="70" cy="64" r="54" fill="url(#vinixMedalGold)" stroke="#7a530d" stroke-width="1.4" />
            <circle cx="70" cy="64" r="48" fill="none" stroke="#fff8d6" stroke-width="1" stroke-dasharray="3,2.5" />
            <circle cx="70" cy="64" r="42" fill="#111111" stroke="#f6e27a" stroke-width="1.5" />
            <circle cx="70" cy="64" r="34" fill="url(#vinixMedalCrimson)" stroke="#d4af37" stroke-width="1" />
            <text x="70" y="47" text-anchor="middle" fill="#f6e27a" font-family="Montserrat, sans-serif" font-weight="800" font-size="7" letter-spacing="2">VERIFIED</text>
            <text x="70" y="67" text-anchor="middle" fill="#ffffff" font-family="Cinzel, Georgia, serif" font-weight="900" font-size="16" letter-spacing="1.5">VINIX</text>
            <text x="70" y="81" text-anchor="middle" fill="#f6e27a" font-family="Montserrat, sans-serif" font-weight="800" font-size="6.5" letter-spacing="1.6">CERTIFIED</text>
          </svg>

          ${stampUri ? `<img src="${stampUri}" alt="Company Stamp" class="vinix-stamp-img" />` : ""}

          <div class="vinix-qr-pill">
            <div class="vinix-qr-box">
              <img src="${qrDataUrl}" alt="Verify ${escapeHtml(params.certificateCode)}" />
            </div>
            <div class="vinix-verify-details">
              <span class="vinix-verify-label">SCAN TO VERIFY</span>
              <span class="vinix-verify-id">${escapeHtml(params.certificateCode)}</span>
              <span class="vinix-verify-url">${escapeHtml(verifyShortText)}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="vinix-cert-wing right">
        ${signUri ? `<img src="${signUri}" alt="CEO Signature" class="vinix-sig-img" />` : ""}
        <div class="vinix-sig-rule"></div>
        <div class="vinix-signer-name">Vishal R</div>
        <span class="vinix-signer-title">FOUNDER &amp; CEO</span>
      </div>
    </div>

    <div class="vinix-bottom-bar">
      <span>Official Academy Record &bull; UDYAM-TN-17-0076606</span>
      <div>Credential ID: <span class="vinix-id-badge">${escapeHtml(params.certificateCode)}</span></div>
    </div>
  </div>
</body>
</html>`;

      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "vinix-cert-"));
      const htmlFile = path.join(tmpDir, "certificate.html");
      const pdfFile = path.join(tmpDir, "certificate.pdf");
      try {
        fs.writeFileSync(htmlFile, html, "utf8");
        const fileUrl = `file:///${htmlFile.replace(/\\/g, "/")}`;
        await execFileAsync(
          browserBin,
          [
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            "--disable-dev-shm-usage",
            "--no-pdf-header-footer",
            "--virtual-time-budget=2500",
            `--print-to-pdf=${pdfFile}`,
            fileUrl,
          ],
          { timeout: 20000 }
        );
        if (fs.existsSync(pdfFile)) {
          return new Uint8Array(fs.readFileSync(pdfFile));
        }
      } finally {
        try {
          fs.rmSync(tmpDir, { recursive: true, force: true });
        } catch {
          // Ignore temp cleanup failures
        }
      }
    } catch (err) {
      console.error("Headless browser PDF generation failed, using fallback:", err);
    }
  }

  return generateCertificatePdfFallback(params);
}

async function generateCertificatePdfFallback(params: {
  certificateCode: string;
  studentName: string;
  courseName: string;
  issuedAt: Date;
  score: number;
  total: number;
  moduleCount?: number;
  topicCount?: number;
  durationLabel?: string;
}): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([841.89, 595.28]); // A4 Landscape (pt)
  const W = 841.89;
  const H = 595.28;

  const fontSans = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontSansBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontSerifBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const fontSerifItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);

  const cCream = rgb(0.988, 0.976, 0.945);
  const cWhite = rgb(1, 1, 1);
  const cRedDeep = rgb(0.498, 0.063, 0.063); // #7f1010
  const cRed = rgb(0.718, 0.11, 0.11); // #b71c1c
  const cGold = rgb(0.831, 0.686, 0.216); // #d4af37
  const cGoldBright = rgb(0.949, 0.835, 0.431); // #f2d56e
  const cGoldDark = rgb(0.612, 0.435, 0.094); // #9c6f18
  const cInk = rgb(0.067, 0.067, 0.067); // #111111
  const cSub = rgb(0.278, 0.333, 0.412); // #475569

  // Background
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: cCream });

  // 4-Tier Symmetric Crimson & Gold Borders
  page.drawRectangle({
    x: 11,
    y: 11,
    width: W - 22,
    height: H - 22,
    borderColor: cRedDeep,
    borderWidth: 4.5,
  });
  page.drawRectangle({
    x: 19,
    y: 19,
    width: W - 38,
    height: H - 38,
    borderColor: cGold,
    borderWidth: 1.5,
  });
  page.drawRectangle({
    x: 24,
    y: 24,
    width: W - 48,
    height: H - 48,
    borderColor: cRed,
    borderWidth: 0.9,
  });
  page.drawRectangle({
    x: 28,
    y: 28,
    width: W - 56,
    height: H - 56,
    borderColor: cGoldDark,
    borderWidth: 0.7,
  });

  // 4 Ornate Corner Squares/Brackets
  for (const [cx, cy] of [
    [15, H - 15],
    [W - 15, H - 15],
    [15, 15],
    [W - 15, 15],
  ]) {
    page.drawCircle({ x: cx, y: cy, size: 5.5, color: cGold, borderColor: cRedDeep, borderWidth: 1 });
  }

  // Embed Branding Assets Safely
  const certAssetDir = path.join(process.cwd(), "public", "images", "certificate");
  const loadImg = async (fileName: string, kind: "png" | "jpg") => {
    try {
      const p = path.join(certAssetDir, fileName);
      if (!fs.existsSync(p)) return null;
      const bytes = fs.readFileSync(p);
      return kind === "png" ? await pdfDoc.embedPng(bytes) : await pdfDoc.embedJpg(bytes);
    } catch {
      return null;
    }
  };

  const [logoImg, msmeImg, stampImg, signImg] = await Promise.all([
    loadImg("company-logo.png", "png"),
    loadImg("msme.png", "png"),
    loadImg("certificate-stamp.jpeg", "jpg"),
    loadImg("founder-sign.png", "png"),
  ]);

  if (logoImg) {
    const dims = logoImg.scaleToFit(145, 50);
    page.drawImage(logoImg, { x: 46, y: H - 88, width: dims.width, height: dims.height });
  }
  if (msmeImg) {
    const dims = msmeImg.scaleToFit(145, 54);
    page.drawImage(msmeImg, {
      x: W - 46 - dims.width,
      y: H - 90,
      width: dims.width,
      height: dims.height,
    });
  }

  const drawCentered = (
    text: string,
    y: number,
    size: number,
    font: typeof fontSansBold,
    color: typeof cInk
  ) => {
    const w = font.widthOfTextAtSize(text, size);
    page.drawText(text, { x: Math.max(40, (W - w) / 2), y, size, font, color });
  };

  // Top Center Brand Heading
  drawCentered("VINIX COURSE LEARNING PLATFORM", H - 62, 11, fontSansBold, cInk);
  drawCentered(
    "EMPOWERING FUTURE INNOVATORS  |  GOVT. RECOGNIZED",
    H - 76,
    7.8,
    fontSansBold,
    cRed
  );

  // Ribbon Badge
  const ribbonW = 240;
  page.drawRectangle({
    x: (W - ribbonW) / 2,
    y: H - 108,
    width: ribbonW,
    height: 17,
    color: cRedDeep,
    borderColor: cGold,
    borderWidth: 1,
  });
  drawCentered("OFFICIAL VERIFIED COURSE CREDENTIAL", H - 102.5, 7.2, fontSansBold, cGoldBright);

  // Grand Title
  drawCentered("C E R T I F I C A T E", H - 148, 34, fontSerifBold, cInk);
  drawCentered("OF COURSE COMPLETION", H - 168, 10.5, fontSansBold, cRed);
  page.drawLine({ start: { x: 235, y: H - 164 }, end: { x: 315, y: H - 164 }, thickness: 1, color: cGold });
  page.drawLine({ start: { x: W - 315, y: H - 164 }, end: { x: W - 235, y: H - 164 }, thickness: 1, color: cGold });

  // Recipient & Course Body
  drawCentered(
    "This prestigious credential is proudly presented to",
    H - 202,
    14.5,
    fontSerifItalic,
    cSub
  );
  drawCentered(params.studentName.toUpperCase(), H - 238, 29, fontSerifBold, cRed);
  page.drawLine({ start: { x: 260, y: H - 249 }, end: { x: W - 260, y: H - 249 }, thickness: 1, color: cGold });

  const modCount = params.moduleCount ?? 3;
  const topCount = params.topicCount ?? 18;
  const estHours = Math.max(1.5, Math.round(topCount * 0.12 * 10) / 10);
  const durationLabel =
    params.durationLabel || `${Number.isInteger(estHours) ? estHours : estHours.toFixed(1)} Hours`;

  drawCentered(params.courseName, H - 278, 17.5, fontSansBold, cInk);
  drawCentered(
    `for successfully completing the comprehensive ${durationLabel} online course in ${params.courseName}`,
    H - 302,
    10.2,
    fontSans,
    cSub
  );
  drawCentered(
    "on the VINIX Course Learning Platform, demonstrating exceptional knowledge mastery and excellence.",
    H - 316,
    10.2,
    fontSans,
    cSub
  );

  // 3 Summary Stat Boxes
  const pct = Math.round((params.score / Math.max(1, params.total)) * 100);
  const gradeLabel = pct >= 90 ? "Distinction" : pct >= 80 ? "Honors" : "Certified";
  const stats = [
    { label: "DURATION", value: durationLabel, accent: false },
    { label: "CURRICULUM", value: `${modCount} Modules | ${topCount} Lessons`, accent: false },
    { label: "PERFORMANCE", value: `${pct}% | ${gradeLabel}`, accent: true },
  ];
  const boxW = 152;
  const boxGap = 14;
  const totalBoxesW = boxW * 3 + boxGap * 2;
  const startBoxX = (W - totalBoxesW) / 2;
  stats.forEach((st, idx) => {
    const bx = startBoxX + idx * (boxW + boxGap);
    const by = H - 372;
    page.drawRectangle({
      x: bx,
      y: by,
      width: boxW,
      height: 36,
      color: cWhite,
      borderColor: cGold,
      borderWidth: 1,
    });
    page.drawLine({
      start: { x: bx, y: by + 35.5 },
      end: { x: bx + boxW, y: by + 35.5 },
      thickness: 2,
      color: cRed,
    });
    const lw = fontSansBold.widthOfTextAtSize(st.label, 6.8);
    page.drawText(st.label, {
      x: bx + (boxW - lw) / 2,
      y: by + 23,
      size: 6.8,
      font: fontSansBold,
      color: cSub,
    });
    const vw = fontSansBold.widthOfTextAtSize(st.value, 9);
    page.drawText(st.value, {
      x: bx + (boxW - vw) / 2,
      y: by + 9,
      size: 9,
      font: fontSansBold,
      color: st.accent ? cRed : cInk,
    });
  });

  // Footer Left: Date of Issuance
  const formattedDate = params.issuedAt.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  page.drawText(formattedDate, { x: 52, y: 92, size: 11, font: fontSansBold, color: cInk });
  page.drawLine({ start: { x: 52, y: 84 }, end: { x: 205, y: 84 }, thickness: 1.5, color: cRedDeep });
  page.drawText("DATE OF ISSUANCE", { x: 52, y: 70, size: 7.8, font: fontSansBold, color: cRed });

  // Footer Center: Medallion + Stamp + Live QR Pill
  page.drawCircle({ x: 300, y: 102, size: 32, color: cGold, borderColor: cGoldDark, borderWidth: 1.5 });
  page.drawCircle({ x: 300, y: 102, size: 25, color: cInk, borderColor: cGoldBright, borderWidth: 1 });
  page.drawCircle({ x: 300, y: 102, size: 20, color: cRedDeep, borderColor: cGold, borderWidth: 0.8 });
  const vW = fontSerifBold.widthOfTextAtSize("VINIX", 9.5);
  page.drawText("VINIX", { x: 300 - vW / 2, y: 98.5, size: 9.5, font: fontSerifBold, color: cWhite });

  if (stampImg) {
    const sDims = stampImg.scaleToFit(62, 62);
    page.drawImage(stampImg, { x: 344, y: 71, width: sDims.width, height: sDims.height });
  }

  // Real QR Code Pill
  try {
    const verifyUrl = `http://localhost:3000/certificates/verify?code=${encodeURIComponent(params.certificateCode)}`;
    const qrBuf = await QRCode.toBuffer(verifyUrl, {
      width: 140,
      margin: 1,
      color: { dark: "#111111", light: "#ffffff" },
    });
    const qrImg = await pdfDoc.embedPng(qrBuf);
    page.drawRectangle({
      x: 416,
      y: 72,
      width: 162,
      height: 54,
      color: cWhite,
      borderColor: cGold,
      borderWidth: 1,
    });
    page.drawImage(qrImg, { x: 422, y: 76, width: 46, height: 46 });
    page.drawText("SCAN TO VERIFY", { x: 474, y: 112, size: 6.5, font: fontSansBold, color: cInk });
    page.drawText(params.certificateCode, { x: 474, y: 98, size: 7, font: fontSansBold, color: cRed });
    page.drawText("vinix/certificates/verify", {
      x: 474,
      y: 84,
      size: 6.5,
      font: fontSans,
      color: cSub,
    });
  } catch {
    // Fallback without QR image if buffer embed fails
  }

  // Footer Right: Signature + Founder & CEO
  if (signImg) {
    const sigDims = signImg.scaleToFit(120, 40);
    page.drawImage(signImg, { x: W - 52 - sigDims.width, y: 88, width: sigDims.width, height: sigDims.height });
  }
  page.drawLine({
    start: { x: W - 205, y: 84 },
    end: { x: W - 52, y: 84 },
    thickness: 1.5,
    color: cRedDeep,
  });
  const sNameW = fontSansBold.widthOfTextAtSize("Vishal R", 10.5);
  page.drawText("Vishal R", { x: W - 52 - sNameW, y: 70, size: 10.5, font: fontSansBold, color: cInk });
  const sRoleW = fontSansBold.widthOfTextAtSize("FOUNDER & CEO", 7.5);
  page.drawText("FOUNDER & CEO", { x: W - 52 - sRoleW, y: 58, size: 7.5, font: fontSansBold, color: cRed });

  // Bottom Record Strip
  page.drawText("Official Academy Record  |  UDYAM-TN-17-0076606", {
    x: 48,
    y: 42,
    size: 7.5,
    font: fontSansBold,
    color: cSub,
  });
  const credLabel = `Credential ID: ${params.certificateCode}`;
  const credW = fontSansBold.widthOfTextAtSize(credLabel, 7.8);
  page.drawText(credLabel, {
    x: W - 48 - credW,
    y: 42,
    size: 7.8,
    font: fontSansBold,
    color: cInk,
  });

  return pdfDoc.save();
}
