import { useEffect } from "react";
import { fetchTmdb } from "../utils/tmdb";
import { useDispatch, useSelector } from "react-redux";
import { addUpcomingMovies } from "../utils/moviesSlice";

const useUpcomingMovies = () => {
  const dispatch = useDispatch();
  const upcomingMovies = useSelector((store) => store.movies.upcomingMovies);

  useEffect(() => {
    if (upcomingMovies) return;

    let ignore = false;

    const getUpcomingMovies = async () => {
      try {
        const json = await fetchTmdb("/movie/upcoming");
        if (!ignore) dispatch(addUpcomingMovies(json.results ?? []));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Failed to load upcoming movies:", error);
        if (!ignore) dispatch(addUpcomingMovies([]));
      }
    };

    getUpcomingMovies();

    return () => {
      ignore = true;
    };
  }, [upcomingMovies, dispatch]);
};

export default useUpcomingMovies;
