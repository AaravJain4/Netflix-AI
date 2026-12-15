import { useEffect } from "react";
import { fetchTmdb } from "../utils/tmdb";
import { useDispatch, useSelector } from "react-redux";
import { addNowPlayingMovies } from "../utils/moviesSlice";

const useNowplayingMovies = () => {
  const dispatch = useDispatch();
  const nowPlayingMovies = useSelector(
    (store) => store.movies.nowPlayingMovies
  );

  useEffect(() => {
    if (nowPlayingMovies) return;

    let ignore = false;

    const getNowPlayingMovies = async () => {
      try {
        const json = await fetchTmdb("/movie/now_playing");
        if (!ignore) dispatch(addNowPlayingMovies(json.results ?? []));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Failed to load now playing movies:", error);
        if (!ignore) dispatch(addNowPlayingMovies([]));
      }
    };

    getNowPlayingMovies();

    return () => {
      ignore = true;
    };
  }, [nowPlayingMovies, dispatch]);
};

export default useNowplayingMovies;
