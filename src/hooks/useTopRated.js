import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addTopRated } from "../utils/moviesSlice";

const useTopRated = () => {
  const dispatch = useDispatch();
  const topRated = useSelector((store) => store.movies.topRated);

  useEffect(() => {
    if (topRated) return;

    let ignore = false;

    const getTopRated = async () => {
      try {
        const data = await fetch(
          "https://api.themoviedb.org/3/movie/top_rated?page=1&language=en-US",
          API_OPTIONS
        );
        if (!data.ok) throw new Error(`TMDB responded with ${data.status}`);
        const json = await data.json();
        if (!ignore) dispatch(addTopRated(json.results ?? []));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Failed to load top rated movies:", error);
        if (!ignore) dispatch(addTopRated([]));
      }
    };

    getTopRated();

    return () => {
      ignore = true;
    };
  }, [topRated, dispatch]);
};

export default useTopRated;
