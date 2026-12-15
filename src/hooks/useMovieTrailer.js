import { useEffect } from "react";
import { fetchTmdb } from "../utils/tmdb";
import { addTrailerVideo } from "../utils/moviesSlice";
import { useDispatch } from "react-redux";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!movieId) return;

    let ignore = false;

    const getMovieVideos = async () => {
      try {
        const json = await fetchTmdb(`/movie/${movieId}/videos`);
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
