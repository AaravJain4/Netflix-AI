import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">
        Lost your way?
      </p>
      <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-white/50">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
      >
        Back to home
      </Link>
    </div>
  );
};

export default NotFound;
