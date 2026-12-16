const MovyLogo = ({ className = "" }) => {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        className="h-full w-auto shrink-0"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="movy-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff3b46" />
            <stop offset="100%" stopColor="#b20710" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#movy-mark)" />
        <path
          d="M15.8 12.4c0-.8.87-1.3 1.55-.9l10.7 6.6c.66.4.66 1.36 0 1.77l-10.7 6.6c-.68.42-1.55-.08-1.55-.9V12.4Z"
          fill="#fff"
        />
      </svg>
      <span className="flex items-center gap-1.5">
        <span className="text-[1.35rem] font-extrabold leading-none tracking-tight text-white md:text-[1.65rem]">
          movy
        </span>
        <span className="rounded-md bg-brand px-1.5 py-0.5 text-[9px] font-bold uppercase leading-none tracking-[0.14em] text-white md:text-[10px]">
          AI
        </span>
      </span>
    </span>
  );
};

export default MovyLogo;
