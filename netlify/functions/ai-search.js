const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models";
const MAX_PROMPT_LENGTH = 500;
const MAX_BODY_BYTES = 8 * 1024;
const REQUEST_TIMEOUT_MS = 20000;

const json = (statusCode, payload) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  },
  body: JSON.stringify(payload),
});

exports.verifyFirebaseToken = async (event) => {
  const authHeader =
    event.headers?.authorization || event.headers?.Authorization || "";
  const tokenMatch = /^Bearer\s+(.+)$/i.exec(authHeader.trim());

  if (!tokenMatch) {
    return { ok: false, status: 401 };
  }

  const firebaseApiKey = (
    process.env.FIREBASE_API_KEY ||
    process.env.REACT_APP_FIREBASE_API_KEY ||
    ""
  ).trim();

  if (!firebaseApiKey) {
    // eslint-disable-next-line no-console
    console.error("AI search auth is unavailable: Firebase API key is not set.");
    return { ok: false, status: 503 };
  }

  try {
    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(
        firebaseApiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: tokenMatch[1] }),
        signal: AbortSignal.timeout(5000),
      }
    );

    if (!response.ok) {
      return { ok: false, status: 401 };
    }

    const data = await response.json();
    if (!Array.isArray(data?.users) || data.users.length === 0) {
      return { ok: false, status: 401 };
    }

    return { ok: true };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("AI search auth check failed:", error?.message);
    return { ok: false, status: 503 };
  }
};

const getPrompt = (event) => {
  let rawBody = event.body ?? "";

  if (event.isBase64Encoded) {
    rawBody = Buffer.from(rawBody, "base64").toString("utf8");
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return { error: "Request is too large." };
  }

  let body;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return { error: "Invalid request body." };
  }

  const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";

  if (!prompt) {
    return { error: "Please tell me what you'd like to watch." };
  }

  if (prompt.length > MAX_PROMPT_LENGTH) {
    return { error: "That request is too long. Try a shorter description." };
  }

  return { prompt };
};

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      ...json(405, { error: "Method not allowed." }),
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        Allow: "POST",
      },
    };
  }

  const auth = await exports.verifyFirebaseToken(event);
  if (!auth.ok) {
    if (auth.status === 503) {
      return json(503, {
        error: "AI search is temporarily unavailable. Please try again later.",
      });
    }
    return json(401, {
      error: "Please sign in to use AI search.",
    });
  }

  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  const model = (process.env.GEMINI_MODEL || "gemini-3.1-flash-lite").trim();

  if (!apiKey) {
    // eslint-disable-next-line no-console
    console.error("AI search is unavailable: GEMINI_API_KEY is not set.");
    return json(503, {
      error: "AI search is temporarily unavailable. Please try again later.",
    });
  }

  const { prompt, error: validationError } = getPrompt(event);
  if (validationError) {
    return json(400, { error: validationError });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const url = `${GEMINI_ENDPOINT}/${encodeURIComponent(model)}:generateContent`;
    // Disable "thinking" so simple movie recommendations stay fast. Some
    // models reject this option, so fall back to the default config once.
    const generationConfigs = [
      { temperature: 0.7, thinkingConfig: { thinkingBudget: 0 } },
      { temperature: 0.7 },
    ];

    let geminiResponse = null;
    let data = null;

    for (let attempt = 0; attempt < generationConfigs.length; attempt += 1) {
      geminiResponse = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: generationConfigs[attempt],
        }),
        signal: controller.signal,
      });

      data = await geminiResponse.json().catch(() => null);

      if (geminiResponse.ok) break;
      if (geminiResponse.status !== 400 || attempt === generationConfigs.length - 1) {
        break;
      }
    }

    if (!geminiResponse?.ok) {
      // eslint-disable-next-line no-console
      console.error(
        `AI provider request failed with status ${geminiResponse?.status}.`
      );
      return json(502, {
        error: "AI search is temporarily unavailable. Please try again in a moment.",
      });
    }

    const content = (data?.candidates?.[0]?.content?.parts ?? [])
      .map((part) => part?.text ?? "")
      .join("")
      .trim();

    if (!content) {
      return json(502, {
        error: "AI search is temporarily unavailable. Please try again in a moment.",
      });
    }

    return json(200, { content });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(
      "AI search request failed:",
      error?.name === "AbortError" ? "request timed out" : error?.message
    );
    return json(502, {
      error: "AI search is temporarily unavailable. Please try again in a moment.",
    });
  } finally {
    clearTimeout(timeout);
  }
};
