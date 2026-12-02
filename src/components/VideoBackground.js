import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";
import { BACKDROP_CDN_URL } from "../utils/constants";

const VideoBackground = ({ movieId, backdropPath, posterPath, title }) => {
  const trailerVideo = useSelector((store) => store.movies.trailerVideo);
  useMovieTrailer(movieId);

  const trailerKey = trailerVideo?.key;
  const artwork = backdropPath || posterPath;

  const src =
    trailerKey &&
    `https://www.youtube.com/embed/${trailerKey}` +
      `?autoplay=1&mute=1&loop=1&playlist=${trailerKey}` +
      `&controls=0&modestbranding=1&rel=0&playsinline=1` +
      `&iv_load_policy=3&disablekb=1&fs=0`;

  return (
    <div className="absolute inset-0 overflow-hidden bg-surface">
      {/* Poster/backdrop art stays behind the trailer. It acts as the hero
          image when a title has no trailer (or while the trailer loads). */}
      {artwork ? (
        <img
          src={BACKDROP_CDN_URL + artwork}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-top opacity-90"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-surface-soft via-black to-black"
        />
      )}

      {trailerKey && (
        <iframe
          key={trailerKey}
          className="pointer-events-none absolute inset-0 h-full w-full"
          src={src}
          title={title ? `${title} trailer` : "Movie trailer"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          tabIndex={-1}
          aria-hidden="true"
        />
      )}

      {/* Vignette so titles stay readable on any background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-black/30 to-black/20"
      />
    </div>
  );
};

export default VideoBackground;
