import { useEffect } from "react";
import { fetchTmdb } from "../utils/tmdb";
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
        const json = await fetchTmdb("/movie/top_rated");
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
