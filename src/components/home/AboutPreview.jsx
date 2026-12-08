import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import ImageReveal from "../common/ImageReveal";
import { siteData } from "../../data/siteData";
import { useGsap } from "../../hooks/useGsap";
import { gsap } from "../../animations/gsapConfig";

const AboutPreview = () => {
  const { aboutPreview } = siteData.home;
  const founder = siteData.about.founder;

  const sectionRef = useGsap((el) => {
    const slab = el.querySelector(".about-bg-slab");
    if (slab) {
      gsap.fromTo(
        slab,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        }
      );
    }

    const motif = el.querySelector(".about-bg-motif");
    if (motif) {
      gsap.fromTo(
        motif,
        { rotation: -12, y: 30, opacity: 0.35 },
        {
          rotation: 18,
          y: -30,
          opacity: 0.7,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }

    const badge = el.querySelector(".about-float-badge");
    if (badge) {
      gsap.fromTo(
        badge,
        { y: 18 },
        {
          y: -14,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    }

    gsap.fromTo(
      el.querySelectorAll(".about-card"),
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#F7F4EF] overflow-hidden"
    >
      {/* Bespoke Architectural Background: Scroll-Revealed Travertine Slab + Rotating Line-Art Motif */}
      <div className="about-bg-slab hidden lg:block absolute inset-y-0 left-0 w-[34%] bg-[#EFEAE1] border-r border-[#DFD8CC]/80 pointer-events-none" />

      <svg
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
        className="about-bg-motif pointer-events-none absolute -top-24 -right-24 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] text-[#C5A059]/25 will-change-transform"
      >
        <circle cx="200" cy="200" r="175" stroke="currentColor" strokeWidth="0.9" strokeDasharray="6 6" />
        <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="0.8" />
        <path d="M200 25V375M25 200H375" stroke="currentColor" strokeWidth="0.6" />
        {/* Subtle Bricksha-inspired chevron ribs */}
        <path d="M135 160L200 95L265 160" stroke="currentColor" strokeWidth="1.2" />
        <path d="M150 205L200 155L250 205" stroke="currentColor" strokeWidth="1.2" />
        <path d="M165 250L200 215L235 250" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Layered Architectural Image Composition */}
          <div className="lg:col-span-5 relative pb-5 sm:pb-0">
            {/* Offset Architectural Frame */}
            <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-full h-full border border-[#C5A059]/50 pointer-events-none" />

            <ImageReveal
              src={aboutPreview.image}
              alt={aboutPreview.imageAlt}
              aspect="aspect-[3/4]"
              className="shadow-[0_24px_60px_rgba(22,38,30,0.14)]"
            />

            {/* Floating Parallax Studio Badge (Visible on Mobile & Desktop) */}
            <div className="about-float-badge absolute -bottom-2 right-2 sm:-bottom-6 sm:-right-6 bg-[#16261E] text-[#F7F4EF] px-4 py-3.5 sm:px-6 sm:py-5 max-w-[205px] sm:max-w-[240px] shadow-[0_20px_45px_rgba(22,38,30,0.28)] border border-[#C5A059]/30">
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.24em] text-[#C5A059] mb-1 font-semibold">
                Kolkata Studio
              </p>
              <p className="font-serif text-base sm:text-lg leading-snug">
                Nishikanan, Teghoria
              </p>
              <p className="text-[10px] sm:text-[11px] text-[#DFD8CC]/75 mt-1">
                12 Noon – 8 PM · Mon Closed
              </p>
            </div>
          </div>

          {/* Right Editorial Content */}
          <div className="lg:col-span-7 space-y-8">
            <SectionHeading
              eyebrow={aboutPreview.eyebrow}
              title={aboutPreview.heading}
              description={aboutPreview.summary}
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 pt-2">
              {aboutPreview.principles.map((item) => (
                <div
                  key={item.title}
                  className="about-card group relative bg-[#EFEAE1]/90 hover:bg-[#EFEAE1] border border-[#DFD8CC] hover:border-[#A65D3B]/50 p-5 space-y-2.5 transition-all duration-300"
                >
                  <span className="block h-[2px] w-6 bg-[#A65D3B] group-hover:w-full transition-all duration-500" />
                  <h3 className="font-serif text-xl font-medium text-[#16261E] pt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#615D56] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="group flex items-center gap-3 sm:gap-4 w-full max-w-lg border border-[#DFD8CC] bg-[#EFEAE1]/70 p-3 sm:p-4 transition-colors hover:border-[#C5A059] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65D3B]"
            >
              <img
                src={founder.image}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="w-12 h-14 sm:w-14 sm:h-16 object-cover border border-[#C5A059]/50 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#A65D3B] font-semibold">
                  Meet the Founder
                </p>
                <p className="font-serif text-lg sm:text-xl text-[#16261E] leading-tight mt-0.5">
                  {founder.name}
                </p>
                <p className="text-[10px] sm:text-xs text-[#615D56] mt-1">
                  {founder.eyebrow}
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#A65D3B] shrink-0 ml-auto transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <div className="pt-2">
              <Button to="/about" variant="primary" icon>
                Discover Our Story
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutPreview;
