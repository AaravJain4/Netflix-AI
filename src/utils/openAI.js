import OpenAI from "openai";

const apiKey = process.env.REACT_APP_OPENAI_API_KEY;

// Keep the client null when no key is configured so the UI can show a helpful
// message instead of crashing the whole application at import time.
const openai = apiKey
  ? new OpenAI({
      apiKey,
      dangerouslyAllowBrowser: true,
    })
  : null;

export const OPENAI_MODEL =
  process.env.REACT_APP_OPENAI_MODEL || "gpt-4o-mini";

export default openai;
