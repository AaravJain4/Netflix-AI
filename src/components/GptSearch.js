import { BG_URL } from "../utils/constants";
import GptMovieSuggestions from "./GptMovieSuggestions";
import GptSearchBar from "./GptSearchBar";

const GptSearch = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-surface">
      <img
        src={BG_URL}
        alt=""
        aria-hidden="true"
        className="fixed inset-0 h-full w-full object-cover opacity-40"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gradient-to-b from-surface/80 via-surface/70 to-surface"
      />

      <div className="relative z-10 pb-16 pt-24 md:pt-32">
        <GptSearchBar />
        <GptMovieSuggestions />
      </div>
    </div>
  );
};

export default GptSearch;
