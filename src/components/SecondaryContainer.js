import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);

  return (
    <section className="relative z-20 -mt-8 space-y-1 bg-gradient-to-t from-surface via-surface to-transparent pb-20 md:-mt-40">
      <MovieList title="Now Playing" movies={movies.nowPlayingMovies} />
      <MovieList title="Top Rated" movies={movies.topRated} />
      <MovieList title="Popular" movies={movies.popularMovies} />
      <MovieList title="Upcoming Movies" movies={movies.upcomingMovies} />
    </section>
  );
};

export default SecondaryContainer;
