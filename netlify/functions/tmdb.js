const { verifyFirebaseToken } = require("./ai-search");

const TMDB_API_BASE = "https://api.themoviedb.org/3";

const ALLOWED_PATHS = [
  /^\/movie\/(now_playing|popular|top_rated|upcoming)$/,
  /^\/movie\/\d+\/videos$/,
  /^\/search\/movie$/,
];

const json = (statusCode, payload) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  },
  body: JSON.stringify(payload),
});

exports.handler = async (event) => {
  if (event.httpMethod !== "GET") {
    return {
      ...json(405, { error: "Method not allowed." }),
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        Allow: "GET",
      },
    };
  }

  const auth = await verifyFirebaseToken(event);
  if (!auth.ok) {
    if (auth.status === 503) {
      return json(503, {
        error: "Movies are temporarily unavailable. Please try again later.",
      });
    }
    return json(401, { error: "Please sign in to browse movies." });
  }

  const token = (
    process.env.TMDB_READ_TOKEN ||
    process.env.REACT_APP_TMDB_API_READ_TOKEN ||
    ""
  ).trim();

  if (!token) {
    // eslint-disable-next-line no-console
    console.error("TMDB proxy is unavailable: TMDB_READ_TOKEN is not set.");
    return json(503, {
      error: "Movies are temporarily unavailable. Please try again later.",
    });
  }

  const params = event.queryStringParameters || {};
  const path = typeof params.path === "string" ? params.path : "";

  if (!ALLOWED_PATHS.some((pattern) => pattern.test(path))) {
    return json(400, { error: "Invalid request." });
  }

  const upstreamUrl = new URL(`${TMDB_API_BASE}${path}`);
  upstreamUrl.searchParams.set("language", "en-US");

  if (path === "/search/movie") {
    const query = typeof params.query === "string" ? params.query.trim() : "";
    if (!query || query.length > 100) {
      return json(400, { error: "Invalid search query." });
    }
    upstreamUrl.searchParams.set("query", query);
    upstreamUrl.searchParams.set("page", "1");
  } else if (!path.endsWith("/videos")) {
    upstreamUrl.searchParams.set("page", "1");
  }

  try {
    const response = await fetch(upstreamUrl, {
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      // eslint-disable-next-line no-console
      console.error(`TMDB request failed with status ${response.status}.`);
      return json(502, {
        error: "Movies are temporarily unavailable. Please try again later.",
      });
    }

    const data = await response.json();
    return json(200, data);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("TMDB request failed:", error?.message);
    return json(502, {
      error: "Movies are temporarily unavailable. Please try again later.",
    });
  }
};
