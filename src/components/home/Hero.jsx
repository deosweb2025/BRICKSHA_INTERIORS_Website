import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Container from "../common/Container";
import Button from "../common/Button";
import AnimatedText from "../common/AnimatedText";
import { siteData } from "../../data/siteData";
import { useGsap } from "../../hooks/useGsap";
import { gsap } from "../../animations/gsapConfig";

const SLIDE_DURATION_MS = 5500;

const Hero = () => {
  const slides = siteData.home.heroSlides;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [slides.length]);

  const heroContentRef = useGsap((el) => {
    gsap.fromTo(
      el.querySelectorAll(".hero-stagger"),
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
      }
    );
  }, []);

  const currentSlide = slides[activeIndex];

  return (
    <section className="relative min-h-[90svh] lg:min-h-screen w-full overflow-hidden bg-[#16261E] flex items-end pb-14 sm:pb-20 pt-28">
      {/* 3-Image Cinematic Crossfading Slideshow Background */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.35, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 6.5, ease: "easeOut" },
            }}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.alt}
              className="w-full h-full object-cover brightness-[1.08] contrast-[1.02]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Soft Airy Cinematic Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#16261E]/70 via-[#16261E]/18 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#16261E]/55 via-[#16261E]/14 to-transparent" />
      </div>

      {/* Minimal, High-Contrast Foreground Content */}
      <Container className="relative z-10">
        <div ref={heroContentRef} className="max-w-xl space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3.5"
            >
              <div className="hero-stagger inline-flex items-center gap-2.5 bg-[#16261E]/75 backdrop-blur-sm border border-[#E0BA6B]/40 px-3.5 py-1.5">
                <span className="h-[1.5px] w-5 bg-[#E0BA6B]" />
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F3D78B]">
                  {currentSlide.eyebrow}
                </span>
              </div>

              <AnimatedText
                key={currentSlide.id}
                as="h1"
                text={currentSlide.heading}
                triggerOnView={false}
                delay={0.08}
                className="hero-stagger font-serif text-4xl sm:text-5xl lg:text-[60px] font-semibold text-[#FFFFFF] leading-[1.08] tracking-[-0.02em] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]"
              />

              <p className="hero-stagger text-sm sm:text-base text-[#F7F4EF] leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.55)]">
                {currentSlide.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
            <Button to="/services" variant="light" size="md" icon>
              Explore Services
            </Button>
            <Button to="/contact" variant="outline-light" size="md">
              Book Consultation
            </Button>
          </div>

          {/* Animated Slide Progress Indicators */}
          <div className="hero-stagger flex items-center gap-2.5 pt-3">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View hero slide ${idx + 1}`}
                  className={`relative h-[3px] overflow-hidden transition-all duration-500 cursor-pointer ${
                    isActive ? "w-12 bg-[#FFFFFF]/25" : "w-5 bg-[#FFFFFF]/35 hover:bg-[#FFFFFF]/65"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      key={currentSlide.id}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: SLIDE_DURATION_MS / 1000, ease: "linear" }}
                      style={{ transformOrigin: "left center" }}
                      className="absolute inset-0 bg-[#E0BA6B]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;

