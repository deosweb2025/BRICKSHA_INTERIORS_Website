import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../animations/gsapConfig";

/**
 * Safe GSAP context hook scoped to a container ref with automatic cleanup.
 */
export function useGsap(callback, deps = []) {
  const scopeRef = useRef(null);

  useEffect(() => {
    if (!scopeRef.current) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      callback(scopeRef.current);
    }, scopeRef);

    return () => ctx.revert();
  }, deps);

  return scopeRef;
}
