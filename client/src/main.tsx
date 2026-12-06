import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { getApiBase, getAuthToken } from "./lib/api";
import "./index.css";

// Intercept relative /api/* and /uploads/* requests so cross-origin GitHub Pages -> VPS/Vercel works globally
if (typeof window !== "undefined") {
  const origFetch = window.fetch.bind(window);
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    if (typeof input === "string" && (input.startsWith("/api/") || input.startsWith("/uploads/"))) {
      const apiBase = getApiBase();
      const target = apiBase ? `${apiBase}${input}` : input;
      const token = getAuthToken();
      const headers = new Headers(init?.headers || undefined);
      if (token && !headers.has("Authorization") && input.startsWith("/api/")) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return origFetch(target, {
        ...init,
        headers,
        credentials: init?.credentials ?? "include",
      });
    }
    return origFetch(input, init);
  };
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename={(import.meta as any).env?.BASE_URL || "/"}>
      <App />
    </BrowserRouter>
  </StrictMode>
);
