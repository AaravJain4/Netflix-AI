import { useEffect } from "react";
import { fetchTmdb } from "../utils/tmdb";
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
        const json = await fetchTmdb("/movie/popular");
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
