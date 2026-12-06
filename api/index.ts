import type { IncomingMessage, ServerResponse } from "http";
import { app } from "../server/index";

export default function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    return (app as any)(req, res);
  } catch (err: any) {
    console.error("Vercel API invocation error:", err);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: err?.message || "Serverless API error" }));
  }
}
