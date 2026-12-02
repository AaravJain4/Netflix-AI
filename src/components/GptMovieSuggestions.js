import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const GptMovieSuggestions = () => {
  const { movieResults, movieNames } = useSelector((store) => store.gpt);

  if (!movieNames?.length) return null;

  return (
    <div className="mx-auto mt-10 w-full max-w-[1600px]">
      <div className="px-4 md:px-12">
        <h2 className="text-lg font-semibold text-white md:text-2xl">
          Recommended for you
        </h2>
        <p className="mt-1 text-sm text-white/40">
          Five picks based on your search — hover a poster to play its trailer.
        </p>
      </div>

      <div className="mt-4">
        {movieNames.map((movieName, index) => (
          <MovieList
            key={`${movieName}-${index}`}
            title={movieName}
            movies={movieResults?.[index] ?? []}
          />
        ))}
      </div>
    </div>
  );
};

export default GptMovieSuggestions;
