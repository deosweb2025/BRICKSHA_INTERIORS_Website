import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Architectural masked word-by-word curtain reveal for display headings.
 */
const AnimatedText = ({
  text,
  as: Component = "h2",
  className = "",
  triggerOnView = true,
  delay = 0,
}) => {
  const prefersReduced = useReducedMotion();
  const words = String(text || "").split(" ");

  if (prefersReduced) {
    return <Component className={className}>{text}</Component>;
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.055,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: "110%",
      opacity: 0,
    },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.72,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const motionProps = triggerOnView
    ? {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.35 },
      }
    : {
        initial: "hidden",
        animate: "visible",
      };

  return (
    <Component className={className}>
      <motion.span
        variants={containerVariants}
        {...motionProps}
        style={{ columnGap: "0.28em" }}
        className="inline-flex flex-wrap"
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden pb-[0.24em] -mb-[0.18em]"
          >
            <motion.span variants={wordVariants} className="inline-block will-change-transform">
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Component>
  );
};

export default AnimatedText;
