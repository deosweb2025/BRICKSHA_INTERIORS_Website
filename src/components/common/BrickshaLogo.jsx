import React from "react";
import logoDark from "../../assets/bricksha-logo.png";
import logoLight from "../../assets/bricksha-logo-light.png";

/**
 * Renders the full official Bricksha logo (tree emblem with "bricksha" below it)
 * paired with the company name alongside it in the navbar and footer.
 */
const BrickshaLogo = ({
  variant = "dark",
  showSubtitle = false,
  className = "",
}) => {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src={isLight ? logoLight : logoDark}
        alt="Bricksha logo"
        className="h-12 sm:h-14 w-auto object-contain shrink-0"
      />
      <div
        className={`flex flex-col leading-none border-l pl-3 ${
          isLight ? "border-white/30" : "border-[#16261E]/20"
        }`}
      >
        <span
          style={{ color: isLight ? "#FFFFFF" : "#16261E" }}
          className="font-serif text-lg sm:text-[22px] font-semibold tracking-[0.05em] uppercase"
        >
          Bricksha
        </span>
        {showSubtitle && (
          <span
            style={{ color: isLight ? "#E6DFD3" : "#615D56" }}
            className="text-[8.5px] sm:text-[10px] uppercase tracking-[0.18em] font-semibold mt-0.5"
          >
            Interiors &amp; Landscapers
          </span>
        )}
      </div>
    </div>
  );
};

export default BrickshaLogo;
