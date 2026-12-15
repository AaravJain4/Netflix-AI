import { auth } from "./firebase";

const REQUEST_TIMEOUT_MS = 25000;

// Calls the app's own backend endpoint. The Gemini API key and model stay on
// the server and are never exposed to the browser.
export async function generateAIContent(prompt) {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("Please sign in to use AI search.");
  }

  let idToken;
  try {
    idToken = await user.getIdToken();
  } catch {
    throw new Error("Please sign in again to use AI search.");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let response;

  try {
    response = await fetch("/api/ai-search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({ prompt }),
      signal: controller.signal,
    });
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error("AI search took too long. Please try again.");
    }
    throw new Error("AI search is temporarily unavailable.");
  } finally {
    clearTimeout(timeout);
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(
      data?.error || "AI search is temporarily unavailable."
    );
    error.status = response.status;
    throw error;
  }

  const content = typeof data?.content === "string" ? data.content.trim() : "";

  if (!content) {
    throw new Error("The AI returned an empty response.");
  }

  return content;
}
