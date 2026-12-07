import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

export const isMobileViewport = () => {
  if (typeof window === "undefined") return false;
  return window.innerWidth < 768;
};

export { gsap, ScrollTrigger };
