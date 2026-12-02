import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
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
        const data = await fetch(
          "https://api.themoviedb.org/3/movie/now_playing?page=1&language=en-US",
          API_OPTIONS
        );
        if (!data.ok) throw new Error(`TMDB responded with ${data.status}`);
        const json = await data.json();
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
