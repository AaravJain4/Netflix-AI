import { useDispatch, useSelector } from "react-redux";
import lang from "../utils/languageConstants";
import { useRef, useState } from "react";
import openai, { OPENAI_MODEL } from "../utils/openAI";
import { API_OPTIONS } from "../utils/constants";
import { addGptMovieResult } from "../utils/gptSlice";

const GptSearchBar = () => {
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const searchMovieTmdb = async (movie) => {
    const data = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        movie
      )}&page=1&language=en-US`,
      API_OPTIONS
    );
    if (!data.ok) return [];
    const json = await data.json();
    return json.results ?? [];
  };

  const handleGptSearchClick = async (event) => {
    event.preventDefault();
    const query = searchText.current?.value?.trim();

    if (!query) {
      setErrorMessage("Tell me what you'd like to watch first.");
      return;
    }

    if (!openai) {
      setErrorMessage(
        "AI search isn't configured. Add REACT_APP_OPENAI_API_KEY to your .env file and restart the app."
      );
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);

    try {
      const gptQuery =
        "Act as a movie recommendation system and suggest some movies for the query: " +
        query +
        ". Only give me the names of 5 movies, comma separated, with no numbering or extra text. " +
        "Example result: Gadar, Sholay, Don, Golmaal, Inception";

      const gptResults = await openai.chat.completions.create({
        messages: [{ role: "user", content: gptQuery }],
        model: OPENAI_MODEL,
        temperature: 0.7,
      });

      const content = gptResults.choices?.[0]?.message?.content ?? "";
      const gptMovies = content
        .split(",")
        .map((movie) => movie.replace(/^\s*\d+[.)]?\s*/, "").trim())
        .filter(Boolean)
        .slice(0, 5);

      if (!gptMovies.length) {
        throw new Error("The AI didn't return any recommendations.");
      }

      const tmdbResults = await Promise.all(
        gptMovies.map((movie) => searchMovieTmdb(movie))
      );

      dispatch(
        addGptMovieResult({ movieNames: gptMovies, movieResults: tmdbResults })
      );
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("GPT search failed:", error);
      setErrorMessage(
        error?.status === 401
          ? "Your OpenAI API key was rejected. Check REACT_APP_OPENAI_API_KEY in your .env file."
          : "Something went wrong while searching. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 md:px-6">
      <div className="mb-6 text-center animate-fade-up">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
          What do you want to watch?
        </h1>
        <p className="mt-2 text-sm text-white/50 md:text-base">
          Describe a mood, a genre, or a vibe. AI will pick five movies for you.
        </p>
      </div>

      <form
        onSubmit={handleGptSearchClick}
        className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/60 p-2 shadow-glow backdrop-blur-xl sm:flex-row"
      >
        <label htmlFor="gpt-search" className="sr-only">
          {lang[langKey]?.gptSearchPlaceholder ?? "Search"}
        </label>
        <input
          id="gpt-search"
          ref={searchText}
          type="text"
          disabled={isLoading}
          className="w-full flex-1 rounded-xl bg-white/5 px-4 py-3 text-[15px] text-white placeholder-white/40 outline-none transition-colors focus:bg-white/10 focus:ring-2 focus:ring-brand/50 disabled:opacity-60"
          placeholder={
            lang[langKey]?.gptSearchPlaceholder ??
            "What would you like to watch today?"
          }
        />
        <button
          type="submit"
          disabled={isLoading}
          className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition-all duration-200 hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading ? (
            <>
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                aria-hidden="true"
              />
              Searching…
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
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="m20 20-3.5-3.5" />
              </svg>
              {lang[langKey]?.search ?? "Search"}
            </>
          )}
        </button>
      </form>

      {errorMessage && (
        <div
          role="alert"
          className="mx-auto mt-4 max-w-xl rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-sm text-red-300"
        >
          {errorMessage}
        </div>
      )}
    </div>
  );
};

export default GptSearchBar;
