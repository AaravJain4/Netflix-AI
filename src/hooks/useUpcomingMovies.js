import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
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
        const data = await fetch(
          "https://api.themoviedb.org/3/movie/upcoming?page=1&language=en-US",
          API_OPTIONS
        );
        if (!data.ok) throw new Error(`TMDB responded with ${data.status}`);
        const json = await data.json();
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
