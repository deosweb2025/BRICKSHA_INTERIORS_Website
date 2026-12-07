import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const Breadcrumbs = ({ items = [], theme = "light" }) => {
  const isDark = theme === "dark";

  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em]">
        <li>
          <Link
            to="/"
            className={`transition-colors ${
              isDark
                ? "text-[#DFD8CC]/75 hover:text-[#C5A059]"
                : "text-[#615D56] hover:text-[#A65D3B]"
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={item.label}>
              <li aria-hidden="true">
                <ChevronRight
                  className={`w-3 h-3 ${
                    isDark ? "text-[#DFD8CC]/50" : "text-[#615D56]/60"
                  }`}
                />
              </li>
              <li>
                {isLast || !item.to ? (
                  <span
                    className={
                      isDark ? "text-[#C5A059] font-semibold" : "text-[#A65D3B] font-semibold"
                    }
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.to}
                    className={`transition-colors ${
                      isDark
                        ? "text-[#DFD8CC]/75 hover:text-[#C5A059]"
                        : "text-[#615D56] hover:text-[#A65D3B]"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
