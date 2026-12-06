import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { AuthSplitCard } from "@/components/AuthSplitCard";
import { fetchJson, getApiBase, setApiBase, setAuthToken } from "@/lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [showForgotHint, setShowForgotHint] = useState(false);
  const [error, setError] = useState("");
  const [needsBackendUrl, setNeedsBackendUrl] = useState(false);
  const [backendUrlInput, setBackendUrlInput] = useState(() => getApiBase());
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setNeedsBackendUrl(false);
    setLoading(true);
    try {
      const res = await fetchJson<{ user?: any; token?: string; error?: string }>(
        "/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, rememberMe }),
        },
        2
      );
      if (!res.ok || !res.data) {
        if (res.status === 405 || res.status === 0) {
          setNeedsBackendUrl(true);
        }
        setError(res.error || "Login failed");
        return;
      }
      const data = res.data;
      if (data.token) {
        setAuthToken(data.token, rememberMe);
      }
      if (data.user) {
        sessionStorage.setItem("vinix_auth_user", JSON.stringify(data.user));
        sessionStorage.setItem("vinix_auth_checked_at", String(Date.now()));
      } else {
        sessionStorage.removeItem("vinix_auth_user");
      }
      sessionStorage.removeItem("vinix_dashboard_cache_v2");
      sessionStorage.removeItem("vinix_dashboard_cache_v3");
      sessionStorage.removeItem("vinix_courses_cache_v2");
      if (data.user?.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthSplitCard>
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Login to <span className="text-red-600">VINIX</span>
        </h1>
        <p className="text-sm text-slate-500">Continue your learning journey</p>
      </div>

      {error && (
        <div className="mt-4 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-medium space-y-2.5">
          <p>{error}</p>
          {needsBackendUrl && (
            <div className="pt-2 border-t border-rose-200/80 space-y-2">
              <p className="text-[11px] font-bold text-slate-700">
                Connect HTTPS VPS / Vercel Backend URL:
              </p>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={backendUrlInput}
                  onChange={(e) => setBackendUrlInput(e.target.value)}
                  placeholder="https://vinix-api.yourdomain.com"
                  className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-rose-200 text-xs text-slate-900 outline-none focus:border-red-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    setApiBase(backendUrlInput);
                    setError("");
                    setNeedsBackendUrl(false);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer shrink-0"
                >
                  Connect
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {showForgotHint && (
        <div className="mt-4 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed">
          Need a password reset? Email{" "}
          <strong className="font-bold">foundervinix@gmail.com</strong> from your registered email
          or create a fresh student account.
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="relative">
          <Mail className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/15 outline-none text-sm text-slate-900 transition"
          />
        </div>

        <div className="relative">
          <Lock className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type={showPassword ? "text" : "password"}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full pl-11 pr-11 py-3 rounded-2xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/15 outline-none text-sm text-slate-900 transition"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex items-center justify-between text-xs pt-0.5">
          <label className="inline-flex items-center gap-2 text-slate-700 font-medium cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded accent-red-600 cursor-pointer"
            />
            <span>Remember Me</span>
          </label>
          <button
            type="button"
            onClick={() => setShowForgotHint(!showForgotHint)}
            className="text-red-600 hover:text-red-700 font-semibold cursor-pointer"
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:opacity-60 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-red-600/25 transition cursor-pointer"
        >
          {loading ? "Logging in..." : "Login"}
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <div className="mt-6 flex items-center gap-3 text-xs text-slate-500">
        <span className="flex-1 h-px bg-slate-100" />
        <span>
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-red-600 font-bold hover:underline">
            Register
          </Link>
        </span>
        <span className="flex-1 h-px bg-slate-100" />
      </div>
    </AuthSplitCard>
  );
}
