import { auth } from "./firebase";

// Calls the app's TMDB proxy so the read token stays on the server.
export async function fetchTmdb(path, { query } = {}) {
  if (!auth.currentUser) {
    try {
      await auth.authStateReady();
    } catch {
      // Fall through to the sign-in check below.
    }
  }

  const user = auth.currentUser;
  if (!user) {
    throw new Error("Please sign in to browse movies.");
  }

  const idToken = await user.getIdToken();
  const params = new URLSearchParams({ path });
  if (query !== undefined) params.set("query", query);

  const response = await fetch(`/api/tmdb?${params.toString()}`, {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!response.ok) {
    throw new Error("Movies are temporarily unavailable.");
  }

  return response.json();
}
