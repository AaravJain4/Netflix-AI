// Local development API server. It runs the same Netlify Function handler that
// production uses, so there is no API key or model configuration in the browser.
const fs = require("fs");
const http = require("http");
const path = require("path");

// Load the root .env for local development without overriding variables that
// are already provided by the shell or hosting platform.
const envPath = path.join(__dirname, "..", ".env");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex === -1) continue;
    const key = trimmed.slice(0, separatorIndex).trim();
    let value = trimmed.slice(separatorIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

const handlers = {
  "/api/ai-search": require("../netlify/functions/ai-search").handler,
  "/api/tmdb": require("../netlify/functions/tmdb").handler,
};

const PORT = Number(process.env.API_PORT || 5001);

const readBody = (req) =>
  new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;

    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > 16 * 1024) {
        reject(new Error("Request body too large."));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  const handler = handlers[url.pathname];
  if (!handler) {
    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: "Not found." }));
    return;
  }

  try {
    const body = req.method === "POST" ? await readBody(req) : "";
    const result = await handler({
      httpMethod: req.method,
      headers: req.headers,
      body,
      isBase64Encoded: false,
      queryStringParameters: Object.fromEntries(url.searchParams.entries()),
    });

    res.writeHead(result.statusCode, result.headers);
    res.end(result.body);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Local AI API error:", error);
    res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: "Something went wrong." }));
  }
});

// Bind to loopback only so the local dev API is not reachable from the LAN.
server.listen(PORT, "127.0.0.1", () => {
  // eslint-disable-next-line no-console
  console.log(`Local AI API listening on http://127.0.0.1:${PORT}`);
});
