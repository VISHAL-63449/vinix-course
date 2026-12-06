export interface ApiResult<T = any> {
  ok: boolean;
  status: number;
  data: T | null;
  error: string;
}

const API_BASE = ((import.meta as any).env?.VITE_API_BASE || "").replace(/\/+$/, "");

export function apiUrl(url: string): string {
  if (!API_BASE || !url.startsWith("/")) return url;
  return `${API_BASE}${url}`;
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
      const res = await fetch(apiUrl(url), {
        ...init,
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
        return {
          ok: false,
          status: res.status,
          data: parsed,
          error:
            parsed?.error ||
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
      return {
        ok: false,
        status: 0,
        data: null,
        error: "Unable to reach the VINIX server. Check that localhost:3000 is running and retry.",
      };
    }
  }
}
