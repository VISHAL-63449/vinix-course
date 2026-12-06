// Vercel Serverless Function entrypoint (CommonJS wrapper around esbuild-bundled Express app)
let cachedApp = null;
let loadError = null;

function getApp() {
  if (cachedApp) return cachedApp;
  if (loadError) throw loadError;
  try {
    const mod = require("./_app.cjs");
    cachedApp = mod.app || mod.default;
    if (!cachedApp) {
      throw new Error("Express app export not found in _app.cjs");
    }
    return cachedApp;
  } catch (err) {
    loadError = err;
    throw err;
  }
}

module.exports = function handler(req, res) {
  try {
    const app = getApp();
    return app(req, res);
  } catch (err) {
    console.error("VINIX Vercel API boot error:", err);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    res.end(
      JSON.stringify({
        error: "Server initialization failed: " + (err && err.message ? err.message : String(err)),
      })
    );
  }
};
