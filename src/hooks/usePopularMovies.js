import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addPopularMovies } from "../utils/moviesSlice";

const usePopularMovies = () => {
  const dispatch = useDispatch();
  const popularMovies = useSelector((store) => store.movies.popularMovies);

  useEffect(() => {
    if (popularMovies) return;

    let ignore = false;

    const getPopularMovies = async () => {
      try {
        const data = await fetch(
          "https://api.themoviedb.org/3/movie/popular?page=1&language=en-US",
          API_OPTIONS
        );
        if (!data.ok) throw new Error(`TMDB responded with ${data.status}`);
        const json = await data.json();
        if (!ignore) dispatch(addPopularMovies(json.results ?? []));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Failed to load popular movies:", error);
        if (!ignore) dispatch(addPopularMovies([]));
      }
    };

    getPopularMovies();

    return () => {
      ignore = true;
    };
  }, [popularMovies, dispatch]);
};

export default usePopularMovies;
