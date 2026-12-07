import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState("default"); // "default" | "pointer" | "view"
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const onMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) return;

      // Ignore native cursor areas like iframes (Google Maps)
      if (target.closest("iframe, input, textarea, select")) {
        setVisible(false);
        return;
      }

      if (target.closest(".gallery-card, .service-tile, .service-showcase-card")) {
        setCursorMode("view");
      } else if (target.closest("a, button, [role='button']")) {
        setCursorMode("pointer");
      } else {
        setCursorMode("default");
      }
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isView = cursorMode === "view";
  const isPointer = cursorMode === "pointer";

  return (
    <>
      {/* Trailing Architectural Brass Ring / View Badge */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isView ? 54 : isPointer ? 44 : 30,
          height: isView ? 54 : isPointer ? 44 : 30,
          scale: pressed ? 0.85 : 1,
          backgroundColor: isView
            ? "rgba(22, 38, 30, 0.9)"
            : isPointer
            ? "rgba(197, 160, 89, 0.14)"
            : "rgba(197, 160, 89, 0)",
          borderColor: isView
            ? "rgba(197, 160, 89, 0.9)"
            : isPointer
            ? "rgba(197, 160, 89, 0.95)"
            : "rgba(197, 160, 89, 0.65)",
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full border-[1.5px] flex items-center justify-center backdrop-blur-[1px]"
      >
        {isView && (
          <ArrowUpRight className="w-4 h-4 text-[#C5A059]" />
        )}
      </motion.div>

      {/* Instant-Response Architectural Pointer Arrow */}
      <motion.div
        aria-hidden="true"
        style={{
          x: mouseX,
          y: mouseY,
        }}
        animate={{
          opacity: visible && !isView ? 1 : 0,
          scale: pressed ? 0.85 : isPointer ? 1.1 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 z-[10000] pointer-events-none -translate-x-[2px] -translate-y-[2px]"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]"
        >
          <path
            d="M4 3L20 11L12.5 13.5L10 21L4 3Z"
            fill="#C5A059"
            stroke="#16261E"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </>
  );
};

export default CustomCursor;

