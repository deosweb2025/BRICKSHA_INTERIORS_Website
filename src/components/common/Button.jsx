import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const Button = ({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  icon = false,
  className = "",
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center gap-2.5 font-sans font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A65D3B] cursor-pointer";

  const variants = {
    primary:
      "bg-[#16261E] text-[#F7F4EF] hover:bg-[#A65D3B] border border-[#16261E] hover:border-[#A65D3B]",
    secondary:
      "bg-transparent text-[#16261E] border border-[#16261E]/30 hover:border-[#16261E] hover:bg-[#16261E] hover:text-[#F7F4EF]",
    accent:
      "bg-[#A65D3B] text-[#F7F4EF] border border-[#A65D3B] hover:bg-[#16261E] hover:border-[#16261E]",
    light:
      "bg-[#F7F4EF] text-[#16261E] border border-[#F7F4EF] hover:bg-[#C5A059] hover:border-[#C5A059] hover:text-[#16261E]",
    "outline-light":
      "bg-[#16261E]/65 backdrop-blur-sm text-white border border-white/60 hover:border-white hover:bg-[#16261E]/90",
  };

  const sizes = {
    sm: "text-xs uppercase tracking-[0.14em] px-4 py-2.5",
    md: "text-xs uppercase tracking-[0.16em] px-6 py-3.5",
    lg: "text-sm uppercase tracking-[0.16em] px-8 py-4",
  };

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  const inlineStyle =
    variant === "outline-light" ? { color: "#FFFFFF" } : undefined;

  if (to) {
    return (
      <Link to={to} style={inlineStyle} className={`group ${classes}`} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} style={inlineStyle} className={`group ${classes}`} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button style={inlineStyle} className={`group ${classes}`} {...props}>
      {content}
    </button>
  );
};

export default Button;
