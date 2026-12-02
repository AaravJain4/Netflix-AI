const VideoTitle = ({ title, overview, movieId }) => {
  const trailerUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${title} official trailer`
  )}`;
  const detailsUrl = movieId
    ? `https://www.themoviedb.org/movie/${movieId}`
    : "https://www.themoviedb.org/";

  return (
    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-surface via-black/50 to-transparent px-4 pb-10 md:justify-center md:bg-gradient-to-r md:from-black/90 md:via-black/40 md:to-transparent md:px-12 md:pb-0">
      <div className="max-w-2xl animate-fade-up">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-brand md:text-xs">
          Now streaming
        </p>
        <h1 className="text-shadow-hero line-clamp-2 text-2xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-white/70 md:mt-5 md:line-clamp-3 md:text-base">
          {overview}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-8">
          <a
            href={trailerUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all duration-200 hover:bg-white/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 md:text-base"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
            Play
          </a>
          <a
            href={detailsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 md:text-base"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path strokeLinecap="round" d="M12 11v5M12 8h.01" />
            </svg>
            More Info
          </a>
        </div>
      </div>
    </div>
  );
};

export default VideoTitle;
