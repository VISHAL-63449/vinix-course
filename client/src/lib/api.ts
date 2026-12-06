export interface ApiResult<T = any> {
  ok: boolean;
  status: number;
  data: T | null;
  error: string;
}

const TOKEN_STORAGE_KEY = "vinix_auth_token";
const API_BASE_STORAGE_KEY = "vinix_api_base";

export function getApiBase(): string {
  const envBase = ((import.meta as any).env?.VITE_API_BASE || "").trim().replace(/\/+$/, "");
  if (envBase) return envBase;
  if (typeof window !== "undefined") {
    try {
      const saved = (localStorage.getItem(API_BASE_STORAGE_KEY) || "").trim().replace(/\/+$/, "");
      if (saved) return saved;
    } catch {
      // Ignore storage errors
    }
  }
  return "";
}

export function setApiBase(url: string) {
  const cleaned = url.trim().replace(/\/+$/, "");
  if (typeof window !== "undefined") {
    try {
      if (cleaned) localStorage.setItem(API_BASE_STORAGE_KEY, cleaned);
      else localStorage.removeItem(API_BASE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
}

export function getAuthToken(): string {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY) || sessionStorage.getItem(TOKEN_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

export function setAuthToken(token: string | null | undefined, remember = true) {
  if (typeof window === "undefined") return;
  try {
    if (!token) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      return;
    }
    if (remember) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    } else {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function apiUrl(url: string): string {
  const apiBase = getApiBase();
  if (!apiBase || !url.startsWith("/")) return url;
  return `${apiBase}${url}`;
}

export function assetUrl(src: string | null | undefined): string {
  if (!src) return "";
  if (/^https?:\/\//i.test(src) || src.startsWith("data:")) return src;
  const base = ((import.meta as any).env?.BASE_URL || "/").replace(/\/+$/, "");
  if (src.startsWith("/")) return base ? `${base}${src}` : src;
  return base ? `${base}/${src}` : `/${src}`;
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchJson<T = any>(
  url: string,
  init?: RequestInit,
  retries = 2
): Promise<ApiResult<T>> {
  let attempt = 0;

  while (true) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);

    try {
      const token = getAuthToken();
      const headers = new Headers(init?.headers || undefined);
      if (token && !headers.has("Authorization") && url.startsWith("/api/")) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      const res = await fetch(apiUrl(url), {
        ...init,
        headers,
        credentials: init?.credentials ?? "include",
        signal: init?.signal ?? controller.signal,
      });
      window.clearTimeout(timer);

      const raw = await res.text();
      let parsed: any = null;
      if (raw) {
        try {
          parsed = JSON.parse(raw);
        } catch {
          parsed = null;
        }
      }

      // Retry transient gateway/empty server hiccups before giving up
      if ((res.status === 502 || res.status === 503 || res.status === 504 || (!res.ok && !raw)) && attempt < retries) {
        attempt += 1;
        await wait(150 * attempt);
        continue;
      }

      if (!res.ok) {
        const isGithubPagesNoBackend =
          res.status === 405 &&
          typeof window !== "undefined" &&
          window.location.hostname.endsWith("github.io") &&
          !getApiBase();
        return {
          ok: false,
          status: res.status,
          data: parsed,
          error: isGithubPagesNoBackend
            ? "Backend VPS API URL is not connected yet on GitHub Pages (HTTP 405). Connect your HTTPS VPS/Vercel API URL below."
            : parsed?.error ||
              (res.status >= 500
                ? "Server is temporarily busy. Please try again."
                : `Request failed (${res.status})`),
        };
      }

      return {
        ok: true,
        status: res.status,
        data: parsed as T,
        error: "",
      };
    } catch {
      window.clearTimeout(timer);
      if (attempt < retries) {
        attempt += 1;
        await wait(150 * attempt);
        continue;
      }
      const targetHint = getApiBase() || "localhost:3000";
      return {
        ok: false,
        status: 0,
        data: null,
        error: `Unable to reach the VINIX backend server (${targetHint}). Verify the VPS API server is running and HTTPS is enabled.`,
      };
    }
  }
}
