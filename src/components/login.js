import { useRef, useState } from "react";
import Header from "./Header";
import { checkValidData, checkValidName } from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { BG_URL } from "../utils/constants";
import { getAuthErrorMessage } from "../utils/authErrors";

const inputClass =
  "w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-[15px] text-white placeholder-white/40 outline-none transition-colors duration-200 focus:border-white/30 focus:bg-white/10 focus:ring-2 focus:ring-brand/50";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);

  const toggleSignInForm = () => {
    setIsSignInForm((value) => !value);
    setErrorMessage(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nameValue = name.current?.value?.trim() ?? "";
    const emailValue = email.current?.value?.trim() ?? "";
    const passwordValue = password.current?.value ?? "";

    const validationMessage =
      (!isSignInForm && checkValidName(nameValue)) ||
      checkValidData(emailValue, passwordValue);

    if (validationMessage) {
      setErrorMessage(validationMessage);
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);

    try {
      if (!isSignInForm) {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          emailValue,
          passwordValue
        );

        if (nameValue) {
          await updateProfile(userCredential.user, { displayName: nameValue });
        }

        const { uid, email: userEmail, displayName } = userCredential.user;
        dispatch(
          addUser({ uid, email: userEmail, displayName: displayName || nameValue })
        );
      } else {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          emailValue,
          passwordValue
        );

        const { uid, email: userEmail, displayName } = userCredential.user;
        dispatch(addUser({ uid, email: userEmail, displayName }));
      }
      // Navigation is handled by the auth listener in <Header />.
    } catch (error) {
      setErrorMessage(getAuthErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-surface">
      <img
        src={BG_URL}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/60 md:bg-gradient-to-r md:from-black/90 md:via-black/60 md:to-black/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-surface to-transparent"
      />

      <Header />

      <main className="relative z-10 flex min-h-screen items-center justify-center px-4 py-28">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="w-full max-w-md animate-fade-up rounded-2xl border border-white/10 bg-black/75 p-6 shadow-glow backdrop-blur-xl sm:p-9"
        >
          <h1 className="text-3xl font-bold tracking-tight text-white">
            {isSignInForm ? "Sign In" : "Create account"}
          </h1>
          <p className="mt-2 text-sm text-white/50">
            {isSignInForm
              ? "Welcome back. Pick up where you left off."
              : "Join Netflix-AI and start exploring movies."}
          </p>

          <div className="mt-7 space-y-3.5">
            {!isSignInForm && (
              <div>
                <label htmlFor="name" className="sr-only">
                  Full Name
                </label>
                <input
                  id="name"
                  ref={name}
                  type="text"
                  autoComplete="name"
                  maxLength={60}
                  placeholder="Full Name"
                  className={inputClass}
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="sr-only">
                Email Address
              </label>
              <input
                id="email"
                ref={email}
                type="email"
                autoComplete="email"
                inputMode="email"
                maxLength={254}
                placeholder="Email Address"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                ref={password}
                type="password"
                autoComplete={isSignInForm ? "current-password" : "new-password"}
                maxLength={128}
                placeholder="Password"
                className={inputClass}
              />
            </div>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-300"
            >
              <svg
                className="mt-0.5 h-4 w-4 shrink-0"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10A8 8 0 1 1 2 10a8 8 0 0 1 16 0Zm-8-4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 6Zm0 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 py-3 text-[15px] font-semibold text-white shadow-lg shadow-brand/20 transition-all duration-200 hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading && (
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                aria-hidden="true"
              />
            )}
            {isLoading
              ? isSignInForm
                ? "Signing in…"
                : "Creating account…"
              : isSignInForm
              ? "Sign In"
              : "Sign Up"}
          </button>

          <p className="mt-7 text-sm text-white/50">
            {isSignInForm ? "New to Netflix-AI?" : "Already registered?"}{" "}
            <button
              type="button"
              onClick={toggleSignInForm}
              className="font-medium text-white underline-offset-4 hover:text-brand-light hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {isSignInForm ? "Sign up now" : "Sign in now"}
            </button>
          </p>

          <p className="mt-6 text-xs leading-relaxed text-white/30">
            This is a demo project. Authentication is powered by Firebase and
            search is powered by AI.
          </p>
        </form>
      </main>
    </div>
  );
};

export default Login;
