import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";

const HeroSkeleton = () => (
  <section className="relative h-[70vh] min-h-[460px] w-full overflow-hidden bg-surface md:h-[88vh]">
    <div className="absolute inset-0 skeleton" />
    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-surface via-black/40 to-transparent px-4 pb-12 md:justify-center md:bg-gradient-to-r md:from-black/80 md:to-transparent md:px-12">
      <div className="w-full max-w-2xl space-y-4">
        <div className="h-3 w-28 rounded bg-white/10" />
        <div className="h-9 w-3/4 rounded bg-white/10 md:h-14 md:w-2/3" />
        <div className="h-4 w-full rounded bg-white/10 md:w-1/2" />
        <div className="flex gap-3 pt-2">
          <div className="h-10 w-28 rounded-lg bg-white/10" />
          <div className="h-10 w-32 rounded-lg bg-white/10" />
        </div>
      </div>
    </div>
  </section>
);

const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);

  if (!movies) return <HeroSkeleton />;

  if (!movies.length) {
    return (
      <section className="flex min-h-[55vh] w-full flex-col items-center justify-center bg-surface px-6 pt-24 text-center">
        <h2 className="text-2xl font-bold text-white">Couldn't load movies</h2>
        <p className="mt-3 max-w-md text-sm text-white/50">
          Something went wrong while loading movies. Please try again in a
          moment.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          Try again
        </button>
      </section>
    );
  }

  const mainMovie = movies[0];
  const { original_title, overview, id, backdrop_path, poster_path } =
    mainMovie;

  return (
    <section className="relative h-[70vh] min-h-[460px] w-full overflow-hidden bg-black md:h-[88vh]">
      <VideoBackground
        movieId={id}
        backdropPath={backdrop_path}
        posterPath={poster_path}
        title={original_title}
      />
      <VideoTitle title={original_title} overview={overview} movieId={id} />
    </section>
  );
};

export default MainContainer;
