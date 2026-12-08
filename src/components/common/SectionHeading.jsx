import React from "react";
import AnimatedText from "./AnimatedText";

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
}) => {
  const isDark = theme === "dark";
  const alignClasses =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col max-w-2xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-3 mb-3">
          <span
            className={`h-[1px] w-7 ${
              isDark ? "bg-[#C5A059]" : "bg-[#A65D3B]"
            }`}
          />
          <span
            className={`text-[11px] font-semibold uppercase tracking-[0.24em] ${
              isDark ? "text-[#C5A059]" : "text-[#A65D3B]"
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <AnimatedText
        as="h2"
        text={title}
        triggerOnView={true}
        className={`font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] ${
          isDark ? "text-[#F7F4EF]" : "text-[#16261E]"
        } ${align === "center" ? "justify-center" : ""}`}
      />

      {description && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            isDark ? "text-[#DFD8CC]/80" : "text-[#615D56]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
