import { useEffect, useState, useCallback } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Award,
  Save,
  Send,
  FastForward,
} from "lucide-react";
import { TEMP_VERIFY_BYPASS } from "@/lib/tempVerify";

interface ExamQuestion {
  id: string;
  prompt: string;
  difficulty: string;
  topicId?: string;
  options: string[];
}

export default function ExamRunnerPage() {
  const { attemptId = "" } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("VINIX Examination");
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const [remainingSec, setRemainingSec] = useState<number>(0);
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [skipping, setSkipping] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const loadResult = useCallback(async () => {
    const res = await fetch(`/api/exams/attempts/${attemptId}`);
    if (res.ok) {
      const data = await res.json();
      setResult(data);
    }
  }, [attemptId]);

  useEffect(() => {
    const cached = sessionStorage.getItem(`vinix_exam_${attemptId}`);
    if (cached) {
      const data = JSON.parse(cached);
      setTitle(data.title || "VINIX Examination");
      setQuestions(data.questions || []);
      setAnswers(data.savedAnswers || {});
      setExpiresAt(new Date(data.expiresAt).getTime());
    } else {
      loadResult();
    }
  }, [attemptId, loadResult]);

  const handleSubmit = useCallback(async () => {
    if (submitting || result) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/exams/attempts/${attemptId}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      if (res.ok) {
        sessionStorage.removeItem(`vinix_exam_${attemptId}`);
        await loadResult();
      } else {
        const d = await res.json();
        setError(d.error || "Failed to submit exam");
      }
    } finally {
      setSubmitting(false);
    }
  }, [attemptId, answers, loadResult, result, submitting]);

  useEffect(() => {
    if (!expiresAt || result) return;
    const tick = () => {
      const diff = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));
      setRemainingSec(diff);
      if (diff <= 0) handleSubmit();
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [expiresAt, result, handleSubmit]);

  async function saveProgress(nextAnswers: Record<string, number>) {
    setSaving(true);
    try {
      const res = await fetch(`/api/exams/attempts/${attemptId}/save`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: nextAnswers }),
      });
      const d = await res.json();
      if (d.autoSubmitted) await loadResult();
    } finally {
      setSaving(false);
    }
  }

  function selectOption(qId: string, optIdx: number) {
    const next = { ...answers, [qId]: optIdx };
    setAnswers(next);
    saveProgress(next);
  }

  // // TEMP_VERIFY_BYPASS_START: Skip exam page & go straight to next module or UPI claim
  async function handleSkipExam() {
    if (skipping || result) return;
    setSkipping(true);
    try {
      const res = await fetch(`/api/exams/attempts/${attemptId}/skip-verify`, {
        method: "POST",
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Unable to skip exam");
        return;
      }
      try {
        sessionStorage.removeItem(`vinix_exam_${attemptId}`);
        sessionStorage.removeItem("vinix_dashboard_cache_v3");
        if (json.courseSlug) sessionStorage.removeItem(`vinix_course_${json.courseSlug}`);
      } catch {
        // Ignore storage errors
      }
      if (json.examType === "FINAL") {
        navigate("/dashboard?tab=certificates");
        return;
      }
      if (json.nextTopicId) {
        navigate(`/learn/${json.courseSlug}/${json.nextTopicId}`);
        return;
      }
      navigate(`/courses/${json.courseSlug}`);
    } finally {
      setSkipping(false);
    }
  }
  // // TEMP_VERIFY_BYPASS_END

  const mins = Math.floor(remainingSec / 60);
  const secs = remainingSec % 60;

  if (result) {
    const att = result.attempt;
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div
          className={`rounded-3xl p-8 border ${
            att.passed
              ? "bg-emerald-50 border-emerald-200 text-emerald-950"
              : "bg-rose-50 border-rose-200 text-rose-950"
          }`}
        >
          <p className="text-xs font-bold uppercase tracking-wider opacity-75">
            {att.examType} EXAMINATION RESULT
          </p>
          <h1 className="text-3xl font-extrabold mt-1">{att.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-6">
            <div>
              <p className="text-xs opacity-75">Your Score</p>
              <p className="text-3xl font-extrabold">
                {att.score} / {att.total} ({Math.round((att.score / att.total) * 100)}%)
              </p>
            </div>
            <div>
              <p className="text-xs opacity-75">Status</p>
              <p className="text-xl font-bold">
                {att.passed ? "PASSED ✓" : `FAILED (Required: ${att.passingScore}/${att.total})`}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={`/courses/${att.course.slug}`}
              className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold"
            >
              Back to Course
            </Link>
            {result.certificate ? (
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to={`/certificates/${result.certificate.certificateCode}`}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-sm font-semibold inline-flex items-center gap-2"
                >
                  <Award className="w-4 h-4" />
                  View Official Certificate
                </Link>
                <a
                  href={`/api/certificates/${result.certificate.certificateCode}/pdf`}
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-semibold inline-flex items-center gap-2"
                >
                  Download PDF ({result.certificate.certificateCode})
                </a>
              </div>
            ) : (
              att.examType === "FINAL" &&
              att.passed && (
                <Link
                  to="/dashboard?tab=certificates"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-sm font-extrabold inline-flex items-center gap-2 shadow-md"
                >
                  <Award className="w-4 h-4" />
                  Pay via UPI &amp; Claim Official Certificate &rarr;
                </Link>
              )
            )}
          </div>
        </div>

        {result.topicBreakdown?.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Topic-Wise Performance</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {result.topicBreakdown.map((tb: any) => (
                <div
                  key={tb.topicId}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between"
                >
                  <span className="text-sm font-medium text-slate-800">{tb.topicTitle}</span>
                  <span className="text-sm font-bold text-red-600">
                    {tb.correct}/{tb.total}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Detailed Question Review</h2>
          {result.review?.map((item: any, idx: number) => (
            <div key={item.questionId} className="p-4 rounded-xl border border-slate-200 space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-sm text-slate-900">
                  {idx + 1}. {item.prompt}
                </p>
                {item.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
              </div>
              <p className="text-xs text-slate-600">
                Your answer: <strong>{item.options[item.selectedIndex] ?? "Unanswered"}</strong>
              </p>
              {!item.isCorrect && (
                <p className="text-xs text-emerald-700">
                  Correct answer: <strong>{item.options[item.correctIndex]}</strong>
                </p>
              )}
              <p className="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg">{item.explanation}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-700 font-semibold">{error || "Loading examination session..."}</p>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="bg-slate-950 text-white rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-lg sm:text-xl font-bold">{title}</h1>
          <p className="text-xs text-slate-400">
            Answered {answeredCount} of {questions.length} questions
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 font-mono text-sm font-bold text-amber-300">
            <Clock className="w-4 h-4" />
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </div>
          <button
            onClick={() => saveProgress(answers)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            {saving ? "Saving..." : "Saved"}
          </button>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            {submitting ? "Submitting..." : "Submit Exam"}
          </button>
          {TEMP_VERIFY_BYPASS && (
            <button
              type="button"
              onClick={handleSkipExam}
              disabled={skipping}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0f8a5f] hover:bg-[#0c744f] text-white text-xs font-extrabold cursor-pointer shadow-sm"
            >
              <FastForward className="w-3.5 h-3.5" />
              {skipping ? "Skipping..." : "Skip Exam & Next →"}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col justify-between min-h-[420px]">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-4">
              <span>
                Question {currentIndex + 1} of {questions.length}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-red-700">
                {currentQ.difficulty}
              </span>
            </div>

            <h2 className="text-lg font-bold text-slate-900 leading-relaxed">{currentQ.prompt}</h2>

            <div className="mt-6 space-y-3">
              {currentQ.options.map((opt, idx) => (
                <label
                  key={idx}
                  className={`flex items-start gap-3 p-4 rounded-xl border text-sm cursor-pointer transition ${
                    answers[currentQ.id] === idx
                      ? "bg-red-50 border-red-500 text-red-950 font-medium"
                      : "bg-white border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="radio"
                    name={currentQ.id}
                    checked={answers[currentQ.id] === idx}
                    onChange={() => selectOption(currentQ.id, idx)}
                    className="mt-0.5"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <button
              onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              disabled={currentIndex === questions.length - 1}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-40 text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm h-fit">
          <h3 className="text-sm font-bold text-slate-900 mb-3">Question Palette</h3>
          <div className="grid grid-cols-5 gap-2 max-h-[380px] overflow-y-auto pr-1">
            {questions.map((q, idx) => {
              const isAnswered = answers[q.id] !== undefined;
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-9 rounded-lg text-xs font-bold transition cursor-pointer ${
                    isCurrent
                      ? "ring-2 ring-red-600 bg-red-600 text-white"
                      : isAnswered
                      ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
