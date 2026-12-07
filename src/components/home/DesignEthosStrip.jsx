import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import { siteData } from "../../data/siteData";
import { useGsap } from "../../hooks/useGsap";
import { gsap } from "../../animations/gsapConfig";

const DesignEthosStrip = () => {
  const highlights = siteData.services.slice(0, 4);
  const bgImage = siteData.pageHeaders.gallery.image;

  const stripRef = useGsap((el) => {
    const bg = el.querySelector(".ethos-bg");
    if (bg) {
      gsap.fromTo(
        bg,
        { yPercent: -6, scale: 1.08 },
        {
          yPercent: 6,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        once: true,
      },
    });

    tl.fromTo(
      el.querySelector(".ethos-line"),
      { scaleX: 0, transformOrigin: "left center" },
      { scaleX: 1, duration: 0.9, ease: "power3.out" }
    ).fromTo(
      el.querySelectorAll(".ethos-item"),
      { y: 24, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
      },
      "-=0.6"
    );
  }, []);

  return (
    <section
      ref={stripRef}
      aria-label="Core Design Disciplines"
      className="relative bg-[#16261E] text-[#F7F4EF] border-y border-[#C5A059]/30 py-9 sm:py-12 overflow-hidden"
    >
      {/* Parallax Architectural Background Image */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src={bgImage}
          alt=""
          aria-hidden="true"
          className="ethos-bg w-full h-full object-cover opacity-25 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#16261E]/92 via-[#16261E]/82 to-[#16261E]/92" />

        {/* Subtle Animated Ambient Brass Glow */}
        <motion.div
          animate={{
            x: ["-15%", "115%"],
            opacity: [0.05, 0.14, 0.05],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-24 left-0 w-96 h-96 rounded-full bg-[#C5A059] blur-[110px]"
        />
      </div>

      <Container className="relative z-10">
        {/* Compact Top Architectural Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 relative">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#C5A059]" />
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A059]">
              Soulful Space Design Solutions
            </span>
          </div>
          <p className="text-[11px] sm:text-xs tracking-[0.06em] text-[#DFD8CC]/80">
            Nishikanan, Teghoria · Kolkata 700157
          </p>
          <span className="ethos-line absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-[#C5A059]/70 via-[#F7F4EF]/20 to-transparent" />
        </div>

        {/* Compact 4-Column Luxury Architectural Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {highlights.map((item) => (
            <Link
              key={item.slug}
              to={`/services/${item.slug}`}
              className="ethos-item group relative bg-[#1C2F25]/75 hover:bg-[#243B2F]/90 backdrop-blur-md border border-[#C5A059]/20 hover:border-[#C5A059]/70 p-4 sm:p-5 transition-all duration-400 flex flex-col justify-between gap-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
            >
              {/* Animated Top Brass Accent Line on Hover */}
              <span className="absolute top-0 left-0 h-[2px] w-0 bg-[#C5A059] group-hover:w-full transition-all duration-500" />

              <div className="flex items-center justify-between gap-3">
                <div className="w-9 h-9 overflow-hidden border border-[#C5A059]/35 shrink-0">
                  <img
                    src={item.image}
                    alt={item.shortTitle}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#DFD8CC]/70 group-hover:text-[#C5A059] transition-colors">
                  {item.category}
                </span>
              </div>

              <div className="flex items-end justify-between gap-2.5">
                <div>
                  <h2 className="font-serif text-xl font-medium text-[#FFFFFF] group-hover:text-[#C5A059] transition-colors leading-snug">
                    {item.shortTitle}
                  </h2>
                  <p className="text-xs text-[#DFD8CC]/75 line-clamp-1 mt-1">
                    {item.tagline}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#C5A059] shrink-0 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default DesignEthosStrip;
