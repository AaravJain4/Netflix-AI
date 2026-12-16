import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../utils/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { toggleGptSearchView } from "../utils/gptSlice";
import { changeLanguage } from "../utils/configSlice";
import { SUPPORTED_LANG } from "../utils/constants";
import MovyLogo from "./MovyLogo";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const showGptSearch = useSelector((store) => store.gpt.showGptSearch);
  const lang = useSelector((store) => store.config.lang);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      if (nextUser) {
        const { uid, email, displayName } = nextUser;
        dispatch(addUser({ uid, email, displayName }));
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });

    // The cleanup must be returned from the effect, not from inside the
    // onAuthStateChanged callback (the original bug caused listener leaks).
    return () => unsubscribe();
  }, [dispatch, navigate]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Failed to sign out:", error);
      dispatch(removeUser());
      navigate("/");
    }
  };

  const handleGptSearchClick = () => {
    dispatch(toggleGptSearchView());
  };

  const handleLanguageChange = (event) => {
    dispatch(changeLanguage(event.target.value));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || !user
          ? "bg-surface/90 shadow-lg shadow-black/30 backdrop-blur-md"
          : "bg-gradient-to-b from-black/90 via-black/50 to-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-3 px-4 py-3 md:px-8">
        <button
          type="button"
          onClick={() => navigate(user ? "/browse" : "/")}
          className="shrink-0 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          aria-label="Movy AI home"
        >
          <MovyLogo className="h-8 md:h-9" />
        </button>

        {user && (
          <div className="flex items-center gap-2 md:gap-3">
            {showGptSearch && (
              <select
                aria-label="Choose language"
                value={lang}
                onChange={handleLanguageChange}
                className="cursor-pointer rounded-lg border border-white/10 bg-white/5 px-2 py-2 text-xs text-white outline-none transition-colors hover:bg-white/10 focus:border-white/30 focus:ring-2 focus:ring-white/20 md:px-3 md:text-sm"
              >
                {SUPPORTED_LANG.map((language) => (
                  <option
                    key={language.identifier}
                    value={language.identifier}
                    className="bg-surface text-white"
                  >
                    {language.name}
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={handleGptSearchClick}
              className="flex items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-brand/20 transition-all duration-200 hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 md:px-4 md:text-sm"
            >
              {showGptSearch ? (
                <>
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5"
                    />
                  </svg>
                  Home
                </>
              ) : (
                <>
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3ZM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"
                    />
                  </svg>
                  AI Search
                </>
              )}
            </button>

            {/* <span
              aria-hidden="true"
              className="hidden h-9 w-9 select-none items-center justify-center rounded-md bg-brand text-sm font-bold uppercase text-white ring-1 ring-white/20 sm:flex"
            >
              {(user?.displayName || user?.email || "U").trim().charAt(0)}
            </span> */}

            <button
              type="button"
              onClick={handleSignOut}
              aria-label="Sign out"
              className="flex items-center gap-1.5 rounded-lg border border-white/15 px-2.5 py-2 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 md:px-3 md:text-sm"
            >
              <svg
                className="h-4 w-4 sm:hidden"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 16.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2.5M9 12h12m0 0-3-3m3 3-3 3"
                />
              </svg>
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
