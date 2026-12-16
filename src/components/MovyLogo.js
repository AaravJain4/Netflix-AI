
import { useId } from "react";

const MovyLogo = ({ className = "" }) => {
  const gradientId = useId();

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 44 44"
        className="h-10 w-10 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="5"
            y1="3"
            x2="39"
            y2="42"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FF5B62" />
            <stop offset="1" stopColor="#D00016" />
          </linearGradient>
        </defs>

        <circle cx="22" cy="22" r="21" fill={`url(#${gradientId})`} />

        <path
          d="M18 13.5C18 12.3 19.3 11.6 20.3 12.3L32 20.8C32.9 21.45 32.9 22.55 32 23.2L20.3 31.7C19.3 32.4 18 31.7 18 30.5V13.5Z"
          fill="white"
        />
      </svg>

      <span className="inline-flex items-center gap-1.5">
        <span className="text-[26px] font-extrabold leading-none tracking-[-1.3px] text-white">
          movy
        </span>

        <span className="rounded-md bg-gradient-to-br from-[#ff424d] to-[#c90018] px-1.5 py-1 text-[9px] font-extrabold uppercase leading-none tracking-wider text-white">
          AI
        </span>
      </span>
    </span>
  );
};

export default MovyLogo;
