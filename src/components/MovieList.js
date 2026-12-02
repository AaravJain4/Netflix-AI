import MovieCard from "./MovieCard";

const CardSkeleton = () => (
  <div className="w-36 shrink-0 md:w-52">
    <div className="skeleton aspect-[2/3] w-full rounded-lg" />
  </div>
);

const MovieList = ({ title, movies }) => {
  const isLoading = movies === null || movies === undefined;
  const isEmpty = Array.isArray(movies) && movies.length === 0;

  return (
    <section className="py-3 md:py-4">
      <div className="flex items-end justify-between px-4 md:px-12">
        <h2 className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-white md:text-xl">
          <span className="h-4 w-1 rounded-full bg-brand md:h-5" aria-hidden="true" />
          {title}
        </h2>
        {!isLoading && !isEmpty && (
          <span className="text-[11px] text-white/25 md:text-xs">
            {movies.length} titles
          </span>
        )}
      </div>

      <div className="row-mask mt-3">
        <div className="no-scrollbar flex gap-2.5 overflow-x-auto scroll-smooth px-4 pb-3 pt-1 md:gap-3 md:px-12">
          {isLoading
            ? Array.from({ length: 8 }).map((_, index) => (
                <CardSkeleton key={index} />
              ))
            : movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  id={movie.id}
                  posterPath={movie.poster_path}
                  title={movie.title || movie.original_title}
                />
              ))}
        </div>
      </div>

      {isEmpty && (
        <p className="px-4 text-sm text-white/30 md:px-12">
          Nothing here yet. Try refreshing in a moment.
        </p>
      )}
    </section>
  );
};

export default MovieList;
