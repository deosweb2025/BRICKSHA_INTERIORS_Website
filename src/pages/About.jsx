import React from "react";
import { Compass, Sprout, Ruler, Award, GraduationCap, Sparkles } from "lucide-react";
import Container from "../components/common/Container";
import Breadcrumbs from "../components/common/Breadcrumbs";
import SectionHeading from "../components/common/SectionHeading";
import AnimatedText from "../components/common/AnimatedText";
import ImageReveal from "../components/common/ImageReveal";
import Button from "../components/common/Button";
import SEO from "../components/common/SEO";
import { siteData } from "../data/siteData";
import { useGsap } from "../hooks/useGsap";
import { gsap } from "../animations/gsapConfig";

const About = () => {
  const header = siteData.pageHeaders.about;
  const { about } = siteData;

  const storyRef = useGsap((el) => {
    const leftImg = el.querySelector(".story-img-left");
    const rightImg = el.querySelector(".story-img-right");
    if (leftImg) {
      gsap.fromTo(
        leftImg,
        { y: 18 },
        {
          y: -14,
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
    if (rightImg) {
      gsap.fromTo(
        rightImg,
        { y: -14 },
        {
          y: 18,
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
  }, []);

  const pillarsRef = useGsap((el) => {
    gsap.fromTo(
      el.querySelectorAll(".pillar-card"),
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.14,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Bricksha Interiors and Landscapers in Teghoria, Kolkata — our holistic approach to interior architecture and living landscapes."
        canonicalPath="/about"
      />

      {/* PAGE HEADER 1: Compact Unique Editorial Split (Consistent Across Mobile & Desktop) */}
      <section className="relative pt-24 sm:pt-32 pb-12 sm:pb-16 bg-[#F7F4EF] border-b border-[#DFD8CC] overflow-hidden">
        {/* Consistent Bottom Architectural Cypress Band for Both Mobile & Desktop */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-20 sm:h-24 bg-[#16261E] pointer-events-none"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 lg:pb-14">
              <Breadcrumbs items={[{ label: "About" }]} />
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#A65D3B]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A65D3B]">
                  {header.eyebrow}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-semibold text-[#16261E] leading-[1.08] tracking-[-0.02em]">
                {header.title}
              </h1>
              <p className="text-sm sm:text-base text-[#615D56] leading-relaxed max-w-lg">
                {header.subtitle}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-5 border-t border-[#DFD8CC] max-w-lg">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#A65D3B] font-semibold">
                    Studio
                  </span>
                  <span className="text-xs sm:text-sm text-[#16261E] font-medium">
                    Teghoria, Kolkata
                  </span>
                </div>
                <span className="h-5 w-[1px] bg-[#DFD8CC]" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#A65D3B] font-semibold">
                    Focus
                  </span>
                  <span className="text-xs sm:text-sm text-[#16261E] font-medium">
                    Interiors &amp; Living Landscapes
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative p-2 sm:p-3 bg-[#16261E] border border-[#C5A059]/45 shadow-[0_24px_55px_rgba(22,38,30,0.22)]">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={header.image}
                    alt={header.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Studio Story Section */}
      <section ref={storyRef} className="py-20 sm:py-28 bg-[#EFEAE1] overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 items-start">
              <div className="story-img-left relative mt-8">
                <div className="hidden sm:block absolute -top-3 -left-3 w-full h-full border border-[#C5A059]/45 pointer-events-none" />
                <ImageReveal
                  src={about.images.primary}
                  alt="Minimalist living space with architectural lighting"
                  aspect="aspect-[3/4]"
                  className="border border-[#DFD8CC] shadow-[0_18px_45px_rgba(22,38,30,0.12)]"
                />
              </div>

              <div className="story-img-right relative">
                <div className="hidden sm:block absolute -bottom-3 -right-3 w-full h-full border border-[#16261E]/25 pointer-events-none" />
                <ImageReveal
                  src={about.images.secondary}
                  alt="Luxury Indian living space and sunlit tropical courtyard threshold"
                  aspect="aspect-[3/4]"
                  className="border border-[#C5A059]/40 shadow-[0_22px_50px_rgba(22,38,30,0.16)]"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#F7F4EF] border border-[#DFD8CC] p-7 sm:p-10 shadow-[0_20px_50px_rgba(22,38,30,0.06)] space-y-6 relative">
                <span className="block h-[2px] w-12 bg-[#A65D3B]" />
                <SectionHeading
                  eyebrow="Our Philosophy"
                  title={about.storyTitle}
                />
                <div className="space-y-4 text-sm sm:text-base text-[#615D56] leading-relaxed">
                  {about.storyParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="bg-[#16261E] text-[#F7F4EF] px-5 py-4 border-l-2 border-[#C5A059]">
                  <p className="font-serif italic text-base sm:text-lg text-[#E6DFD3]">
                    “Light, airflow, honest texture, and living greenery — composed as one.”
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-4">
                  <Button to="/services" variant="primary" icon>
                    Explore Disciplines
                  </Button>
                  <Button to="/contact" variant="secondary">
                    Visit Teghoria Studio
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Founder & Principal Designer Section */}
      <section className="py-20 sm:py-28 bg-[#EFEAE1] border-t border-[#DFD8CC] overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Framed Portrait */}
            <div className="lg:col-span-5 relative pb-5 sm:pb-0">
              <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-full h-full border border-[#C5A059]/55 pointer-events-none" />
              <ImageReveal
                src={about.founder.image}
                alt={about.founder.imageAlt}
                aspect="aspect-[3/4]"
                imgClassName="object-top"
                className="border border-[#DFD8CC] shadow-[0_24px_60px_rgba(22,38,30,0.16)]"
              />
              <div className="absolute -bottom-2 right-2 sm:-bottom-5 sm:-right-5 bg-[#16261E] text-[#F7F4EF] px-4 py-3 sm:px-6 sm:py-4 border border-[#C5A059]/40 shadow-[0_18px_40px_rgba(22,38,30,0.28)]">
                <span className="block text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold">
                  20-Year Journey
                </span>
                <p className="font-serif text-base sm:text-lg mt-0.5">
                  {about.founder.highlightBadge}
                </p>
              </div>
            </div>

            {/* Right Editorial Bio & Credentials */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-3">
                  <span className="h-[1px] w-7 bg-[#A65D3B]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A65D3B]">
                    {about.founder.eyebrow}
                  </span>
                </div>

                <AnimatedText
                  as="h2"
                  text={about.founder.name}
                  triggerOnView={true}
                  className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-semibold text-[#16261E] leading-[1.08] tracking-[-0.02em]"
                />

                <p className="text-xs sm:text-sm uppercase tracking-[0.14em] text-[#615D56] font-medium">
                  {about.founder.role}
                </p>
              </div>

              {/* 3 Credential Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {about.founder.credentials.map((cred, idx) => {
                  const CredIcon = idx === 0 ? GraduationCap : idx === 1 ? Award : Sparkles;
                  return (
                    <div
                      key={cred.label}
                      className="bg-[#F7F4EF] border border-[#DFD8CC] p-4 space-y-1.5"
                    >
                      <div className="flex items-center gap-2 text-[#A65D3B]">
                        <CredIcon className="w-4 h-4 shrink-0" />
                        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">
                          {cred.label}
                        </span>
                      </div>
                      <p className="text-xs text-[#16261E] font-medium leading-snug">
                        {cred.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#615D56] leading-relaxed">
                {about.founder.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Art & Artisan Craft Highlight */}
              <div className="bg-[#F7F4EF] border-l-2 border-[#A65D3B] border-y border-r border-y-[#DFD8CC] border-r-[#DFD8CC] p-5">
                <p className="text-xs sm:text-sm text-[#16261E] leading-relaxed font-medium">
                  {about.founder.communityHighlight}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Artisan & Sustainable Design Philosophy */}
      <section className="py-20 sm:py-28 bg-[#F7F4EF] border-y border-[#DFD8CC]">
        <Container>
          <div className="mb-10 sm:mb-14 max-w-2xl">
            <SectionHeading
              eyebrow="Beyond Aesthetics"
              title="Craft, Community & Responsible Living"
              description="Two guiding principles that shape every Bricksha interior and landscape."
            />
          </div>

          <div className="space-y-12 sm:space-y-16">
            {about.philosophies.map((item, idx) => (
              <article
                key={item.number}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-5 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <ImageReveal
                    src={item.image}
                    alt={item.imageAlt}
                    aspect="aspect-[4/5]"
                    className="border border-[#DFD8CC] shadow-[0_18px_45px_rgba(22,38,30,0.12)]"
                  />
                </div>

                <div
                  className={`lg:col-span-7 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="border-t border-[#C5A059]/60 pt-6 sm:pt-8">
                    <div className="flex items-center gap-4 mb-5">
                      <span className="text-[11px] font-semibold tracking-[0.25em] text-[#A65D3B]">
                        {item.number}
                      </span>
                      <span className="h-px w-10 bg-[#C5A059]" />
                    </div>
                    <h2 className="font-serif text-2xl sm:text-4xl text-[#16261E] font-semibold leading-tight mb-5">
                      {item.title}
                    </h2>
                    {item.initiative && (
                      <div className="mb-6 inline-flex items-center gap-4 bg-[#EFEAE1] border border-[#C5A059]/45 px-4 py-3 shadow-[0_8px_24px_rgba(22,38,30,0.06)]">
                        <img
                          src={item.initiative.logo}
                          alt={item.initiative.name}
                          className="w-12 h-12 sm:w-14 sm:h-14 object-contain mix-blend-multiply shrink-0"
                        />
                        <div>
                          <p className="font-serif text-lg sm:text-xl font-semibold text-[#16261E] leading-tight">
                            {item.initiative.name}
                          </p>
                          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#A65D3B] font-semibold mt-0.5">
                            {item.initiative.subtitle}
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="space-y-4 text-sm sm:text-base text-[#615D56] leading-relaxed">
                      {item.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    <p className="mt-6 border-l-2 border-[#A65D3B] pl-4 font-serif text-lg sm:text-xl italic text-[#16261E]">
                      {item.philosophy}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Design Pillars */}
      <section ref={pillarsRef} className="py-20 sm:py-28 bg-[#16261E] text-[#F7F4EF] border-t border-[#C5A059]/25">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <SectionHeading
              eyebrow="How We Work"
              title="Three Pillars of Soulful Space Design"
              theme="dark"
            />
            <p className="text-xs sm:text-sm text-[#DFD8CC]/75 max-w-sm leading-relaxed">
              Every residence and landscape follows a disciplined architectural workflow from first sketch to final handover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {about.pillars.map((pillar, idx) => {
              const Icon = idx === 0 ? Compass : idx === 1 ? Sprout : Ruler;
              return (
                <div
                  key={pillar.number}
                  className="pillar-card group relative bg-[#1D3026]/85 hover:bg-[#243B2F] border border-[#C5A059]/20 hover:border-[#C5A059]/70 p-7 sm:p-9 space-y-5 transition-all duration-400 shadow-[0_18px_45px_rgba(0,0,0,0.2)]"
                >
                  <span className="absolute top-0 left-0 h-[2px] w-0 bg-[#C5A059] group-hover:w-full transition-all duration-500" />

                  <div className="flex items-start justify-between">
                    <div className="w-11 h-11 flex items-center justify-center border border-[#C5A059]/45 bg-[#16261E]/70 text-[#C5A059]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#FFFFFF] group-hover:text-[#C5A059] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#DFD8CC]/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
};

export default About;
