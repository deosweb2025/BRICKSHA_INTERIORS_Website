import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import Tilt3DCard from "../common/Tilt3DCard";
import { siteData } from "../../data/siteData";
import { useGsap } from "../../hooks/useGsap";
import { gsap } from "../../animations/gsapConfig";

const FeaturedServices = () => {
  const featured = siteData.services.slice(0, 4);

  const sectionRef = useGsap((el) => {
    gsap.fromTo(
      el.querySelectorAll(".service-tile"),
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#EFEAE1] border-y border-[#DFD8CC] overflow-hidden"
    >
      {/* Clean Deep Cypress Architectural Upper Backdrop (no texture, no distraction) */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[340px] sm:h-[380px] bg-[#16261E] pointer-events-none"
      />

      <Container className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <SectionHeading
            eyebrow="Our Services"
            title="Interiors & Landscapes Crafted in Harmony"
            description="Every commission blends thoughtful spatial planning, enduring materials, and lush botanical life."
            theme="dark"
          />
          <Button to="/services" variant="light" icon className="self-start md:self-auto">
            All Services
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featured.map((service) => (
            <Tilt3DCard key={service.slug} maxTilt={4}>
              <Link
                to={`/services/${service.slug}`}
                className="service-tile group relative h-full bg-[#FFFFFF] border border-[#DFD8CC] hover:border-[#C5A059] transition-all duration-500 overflow-hidden flex flex-col shadow-[0_18px_45px_rgba(22,38,30,0.08)] hover:shadow-[0_24px_60px_rgba(22,38,30,0.14)]"
              >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#DFD8CC]">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-[#16261E]/90 backdrop-blur-sm text-[#F7F4EF] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] font-medium border border-[#C5A059]/30">
                  {service.category}
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-4 relative">
                {/* Subtle Animated Bottom Accent Bar on Hover */}
                <span className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-[#A65D3B] group-hover:w-full transition-all duration-500" />

                <div>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="font-serif text-2xl sm:text-[27px] font-medium text-[#16261E] group-hover:text-[#A65D3B] transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#615D56] group-hover:text-[#A65D3B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0 mt-1.5" />
                  </div>
                  <p className="mt-2.5 text-sm text-[#615D56] leading-relaxed">
                    {service.summary}
                  </p>
                </div>

                <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#16261E] group-hover:text-[#A65D3B] pt-3.5 border-t border-[#DFD8CC]/80 transition-colors">
                  View Service Details
                </span>
              </div>
              </Link>
            </Tilt3DCard>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FeaturedServices;
