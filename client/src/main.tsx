import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

// Optional remote API base (e.g. when static frontend on GitHub Pages connects to Vercel backend)
const apiBase = ((import.meta as any).env?.VITE_API_BASE || "").replace(/\/+$/, "");
if (apiBase && typeof window !== "undefined") {
  const origFetch = window.fetch.bind(window);
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    if (typeof input === "string" && (input.startsWith("/api/") || input.startsWith("/uploads/"))) {
      return origFetch(`${apiBase}${input}`, { credentials: "include", ...init });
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
