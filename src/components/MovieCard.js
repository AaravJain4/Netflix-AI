import { useRef, useState } from "react";
import { API_OPTIONS, IMG_CDN_URL } from "../utils/constants";

const MovieCard = ({ posterPath, id, title }) => {
  const [trailerId, setTrailerId] = useState(null);
  const [imageError, setImageError] = useState(false);
  const requestStarted = useRef(false);

  // Only fetch a trailer the first time the card is hovered/focused. The old
  // version fired a request for every card on mount (dozens of requests).
  const loadTrailer = async () => {
    if (requestStarted.current) return;
    requestStarted.current = true;

    try {
      const data = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
        API_OPTIONS
      );
      if (!data.ok) return;
      const json = await data.json();
      const results = json.results ?? [];
      const trailer =
        results.find(
          (video) => video.type === "Trailer" && video.site === "YouTube"
        ) || results.find((video) => video.site === "YouTube");

      if (trailer?.key) setTrailerId(trailer.key);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Failed to load trailer:", error);
    }
  };

  const href = trailerId
    ? `https://www.youtube.com/watch?v=${trailerId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(
        `${title || "movie"} official trailer`
      )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={loadTrailer}
      onFocus={loadTrailer}
      aria-label={`Watch the trailer for ${title || "this movie"}`}
      className="group/card relative block w-36 shrink-0 overflow-hidden rounded-lg bg-surface-card ring-1 ring-white/5 transition-all duration-300 hover:z-10 hover:scale-[1.04] hover:ring-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand md:w-52"
    >
      <div className="aspect-[2/3] w-full">
        {posterPath && !imageError ? (
          <img
            src={IMG_CDN_URL + posterPath}
            alt={title || "Movie poster"}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-card to-black p-3 text-center">
            <svg
              className="h-7 w-7 text-white/20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 10h18M8 5v5M16 5v5" />
            </svg>
            <span className="line-clamp-3 text-xs text-white/40">{title}</span>
          </div>
        )}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover/card:opacity-100"
      >
        <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition-all duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100">
        <p className="line-clamp-2 text-xs font-medium text-white">{title}</p>
        <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-brand-light">
          Play trailer
        </span>
      </div>
    </a>
  );
};

export default MovieCard;
