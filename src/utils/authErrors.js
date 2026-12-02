/**
 * Turn raw Firebase auth errors into short, human friendly messages.
 */
const AUTH_ERROR_MESSAGES = {
  "auth/invalid-email": "That email address doesn't look right.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/user-not-found": "No account found with that email address.",
  "auth/wrong-password": "Incorrect email or password.",
  "auth/invalid-credential": "Incorrect email or password.",
  "auth/invalid-login-credentials": "Incorrect email or password.",
  "auth/email-already-in-use": "An account already exists with that email.",
  "auth/weak-password": "Please choose a stronger password.",
  "auth/too-many-requests":
    "Too many attempts. Please wait a moment and try again.",
  "auth/network-request-failed":
    "Network error. Check your connection and try again.",
  "auth/popup-closed-by-user": "Sign-in was cancelled.",
  "auth/operation-not-allowed":
    "Email/password sign-in is not enabled for this project.",
  "auth/invalid-api-key":
    "Firebase API key is missing or invalid. Check your .env file.",
};

export const getAuthErrorMessage = (error) => {
  if (!error) return "Something went wrong. Please try again.";
  if (AUTH_ERROR_MESSAGES[error.code]) return AUTH_ERROR_MESSAGES[error.code];

  // Fall back to Firebase's message without the noisy prefix.
  const message = (error.message || "")
    .replace(/^Firebase:\s*/i, "")
    .replace(/\(auth\/[^)]+\)\.?/i, "")
    .trim();

  return message || "Something went wrong. Please try again.";
};
