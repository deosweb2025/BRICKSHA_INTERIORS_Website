import React from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";

const SUN_MOTES = [
  { id: 1, left: "16%", top: "24%", size: 4, duration: 7, delay: 0 },
  { id: 2, left: "34%", top: "62%", size: 5, duration: 9, delay: 1.2 },
  { id: 3, left: "68%", top: "30%", size: 4, duration: 8, delay: 0.6 },
  { id: 4, left: "82%", top: "70%", size: 5, duration: 10, delay: 1.8 },
  { id: 5, left: "52%", top: "48%", size: 3.5, duration: 8.5, delay: 2.4 },
];

/**
 * Site-wide ambient sunlight shafts evoking afternoon light filtering
 * through teak wood louvers and garden pergolas, visible across both
 * light stone and dark cypress sections.
 */
const AmbientSunlight = () => {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    restDelta: 0.001,
  });

  const beamOneX = useTransform(smoothProgress, [0, 1], ["-6%", "22%"]);
  const beamTwoX = useTransform(smoothProgress, [0, 1], ["16%", "-14%"]);
  const beamRotate = useTransform(smoothProgress, [0, 1], [-22, -12]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden"
    >
      {/* Primary Warm Golden Louver Shaft */}
      <motion.div
        style={{ x: beamOneX, rotate: beamRotate }}
        animate={{ opacity: [0.22, 0.36, 0.22] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-1/3 left-[8%] w-[24vw] min-w-[140px] max-w-[320px] h-[175vh] bg-gradient-to-r from-transparent via-[#C5A059]/35 to-transparent blur-[24px] will-change-transform"
      />

      {/* Secondary Crisp Pergola Sunbeam */}
      <motion.div
        style={{ x: beamTwoX, rotate: beamRotate }}
        animate={{ opacity: [0.18, 0.3, 0.18] }}
        transition={{ duration: 9, delay: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-1/3 right-[12%] w-[18vw] min-w-[110px] max-w-[260px] h-[175vh] bg-gradient-to-r from-transparent via-[#A65D3B]/25 to-transparent blur-[22px] will-change-transform"
      />

      {/* Third Thin Architectural Sliver */}
      <motion.div
        style={{ x: beamOneX, rotate: beamRotate }}
        animate={{ opacity: [0.15, 0.28, 0.15] }}
        transition={{ duration: 8, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:block absolute -top-1/3 left-[46%] w-[10vw] max-w-[150px] h-[175vh] bg-gradient-to-r from-transparent via-[#E0BA6B]/30 to-transparent blur-[16px] will-change-transform"
      />

      {/* Subtle Floating Sunlit Motes */}
      {SUN_MOTES.map((mote) => (
        <motion.span
          key={mote.id}
          style={{
            left: mote.left,
            top: mote.top,
            width: mote.size,
            height: mote.size,
          }}
          animate={{
            y: [0, -34, 0],
            x: [0, 12, 0],
            opacity: [0.2, 0.65, 0.2],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full bg-[#C5A059] shadow-[0_0_10px_rgba(197,160,89,0.55)]"
        />
      ))}
    </div>
  );
};

export default AmbientSunlight;
