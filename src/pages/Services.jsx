import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, Phone, MessageCircle } from "lucide-react";
import Container from "../components/common/Container";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Button from "../components/common/Button";
import Tilt3DCard from "../components/common/Tilt3DCard";
import SEO from "../components/common/SEO";
import { siteData } from "../data/siteData";
import { useGsap } from "../hooks/useGsap";
import { gsap } from "../animations/gsapConfig";

const Services = () => {
  const header = siteData.pageHeaders.services;
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Interiors", "Landscaping"];

  const filteredServices =
    filter === "All"
      ? siteData.services
      : siteData.services.filter((s) => s.category === filter);

  const listRef = useGsap((el) => {
    gsap.fromTo(
      el.querySelectorAll(".service-showcase-card"),
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <>
      <SEO
        title="Services"
        description="Explore interior design, architectural landscaping, modular kitchens, terrace gardens, and turnkey space solutions by Bricksha in Kolkata."
        canonicalPath="/services"
      />

      {/* PAGE HEADER 2: Full-Bleed Panoramic Dark Suite with Centered Serif Display */}
      <section className="relative pt-32 sm:pt-40 pb-14 sm:pb-20 bg-[#16261E] text-[#F7F4EF] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={header.image}
            alt={header.imageAlt}
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16261E] via-[#16261E]/65 to-[#16261E]/55" />
        </div>

        <Container className="relative z-10 text-center flex flex-col items-center">
          <Breadcrumbs items={[{ label: "Services" }]} theme="dark" />
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-7 bg-[#C5A059]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A059]">
              {header.eyebrow}
            </span>
            <span className="h-[1px] w-7 bg-[#C5A059]" />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-semibold leading-[1.08] tracking-[-0.02em] max-w-3xl">
            {header.title}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#DFD8CC]/90 max-w-2xl leading-relaxed">
            {header.subtitle}
          </p>

          {/* Animated Category Filter Bar */}
          <div className="mt-8 inline-flex flex-wrap justify-center gap-1.5 p-1.5 bg-[#16261E]/75 backdrop-blur-md border border-[#C5A059]/35 shadow-lg">
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative px-5 py-2.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer ${
                    active ? "text-[#16261E]" : "text-[#F7F4EF]/85 hover:text-[#FFFFFF]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="services-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#C5A059]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Luxury Services Showcase */}
      <section ref={listRef} className="py-16 sm:py-24 bg-[#F7F4EF]">
        <Container>
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="space-y-10 sm:space-y-12"
            >
              {filteredServices.map((service, idx) => {
                const isReversed = idx % 2 === 1;
                return (
                  <Tilt3DCard key={service.slug} maxTilt={3}>
                    <article
                      className="service-showcase-card group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#FFFFFF] border border-[#DFD8CC] hover:border-[#C5A059] p-5 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(22,38,30,0.06)] hover:shadow-[0_24px_60px_rgba(22,38,30,0.12)] transition-all duration-500"
                    >
                    {/* Animated Brass Top Accent Line */}
                    <span className="absolute top-0 left-0 h-[2.5px] w-0 bg-[#C5A059] group-hover:w-full transition-all duration-500" />

                    <div
                      className={`lg:col-span-6 relative overflow-hidden aspect-[16/10] bg-[#EFEAE1] border border-[#DFD8CC] ${
                        isReversed ? "lg:order-2" : ""
                      }`}
                    >
                      <Link
                        to={`/services/${service.slug}`}
                        className="block w-full h-full"
                      >
                        <img
                          src={service.image}
                          alt={service.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute top-4 left-4 bg-[#16261E]/90 backdrop-blur-sm text-[#C5A059] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] font-semibold border border-[#C5A059]/35">
                          {service.category}
                        </div>
                      </Link>
                    </div>

                    <div
                      className={`lg:col-span-6 space-y-5 ${
                        isReversed ? "lg:order-1" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-[#DFD8CC] pb-3">
                        <span className="text-[11px] uppercase tracking-[0.22em] text-[#A65D3B] font-semibold">
                          {service.category}
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#615D56]">
                          {service.shortTitle}
                        </span>
                      </div>

                      <h2 className="font-serif text-3xl sm:text-[38px] font-medium text-[#16261E] leading-[1.12] group-hover:text-[#A65D3B] transition-colors">
                        {service.title}
                      </h2>

                      <p className="text-sm sm:text-base text-[#615D56] leading-relaxed">
                        {service.description}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 bg-[#F7F4EF] border border-[#DFD8CC]/80 px-3.5 py-2.5 text-xs sm:text-[13px] text-[#1A1917]"
                          >
                            <Check className="w-4 h-4 text-[#A65D3B] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-3 flex flex-wrap items-center gap-5">
                        <Button to={`/services/${service.slug}`} variant="primary" icon>
                          Service Details
                        </Button>
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#16261E] hover:text-[#A65D3B] transition-colors"
                        >
                          <span>Request Quote</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                  </Tilt3DCard>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>

      {/* Bottom Studio Consultation Strip */}
      <section className="py-14 bg-[#EFEAE1] border-t border-[#DFD8CC]">
        <Container>
          <div className="bg-[#16261E] text-[#F7F4EF] p-7 sm:p-10 border border-[#C5A059]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#C5A059] font-semibold block">
                Tailored Consultation
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium">
                Planning an Interior or Landscape Project in Kolkata?
              </h2>
              <p className="text-xs sm:text-sm text-[#DFD8CC]/80">
                Speak directly with our Teghoria studio team for site visits and custom proposals.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={siteData.contact.telHref}
                className="inline-flex items-center gap-2 bg-[#C5A059] text-[#16261E] hover:bg-[#F7F4EF] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {siteData.contact.phone}</span>
              </a>
              <a
                href={siteData.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#F7F4EF]/35 text-[#F7F4EF] hover:bg-[#1E6B4B] hover:border-[#1E6B4B] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Services;

