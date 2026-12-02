import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { addTrailerVideo } from "../utils/moviesSlice";
import { useDispatch } from "react-redux";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!movieId) return;

    let ignore = false;

    const getMovieVideos = async () => {
      try {
        const data = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
          API_OPTIONS
        );
        if (!data.ok) throw new Error(`TMDB responded with ${data.status}`);
        const json = await data.json();
        const results = json.results ?? [];
        const trailer =
          results.find((video) => video.type === "Trailer" && video.site === "YouTube") ||
          results.find((video) => video.site === "YouTube") ||
          null;
        if (!ignore) dispatch(addTrailerVideo(trailer));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Failed to load movie trailer:", error);
        if (!ignore) dispatch(addTrailerVideo(null));
      }
    };

    getMovieVideos();

    return () => {
      ignore = true;
    };
  }, [movieId, dispatch]);
};

export default useMovieTrailer;
