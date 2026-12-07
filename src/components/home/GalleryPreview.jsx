import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import { siteData } from "../../data/siteData";
import { useGsap } from "../../hooks/useGsap";
import { gsap } from "../../animations/gsapConfig";

const GalleryPreview = () => {
  const items = siteData.home.galleryPreview;

  const sectionRef = useGsap((el) => {
    gsap.fromTo(
      el.querySelectorAll(".gallery-card"),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      }
    );

    const rule = el.querySelector(".gallery-rule");
    if (rule) {
      gsap.fromTo(
        rule,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        }
      );
    }
  }, []);

  const renderTile = (item, aspectClass, spanClass) => (
    <Link
      key={item.id}
      to="/gallery"
      className={`gallery-card group relative overflow-hidden bg-[#16261E] border border-[#DFD8CC] hover:border-[#C5A059] transition-colors duration-500 shadow-[0_16px_40px_rgba(22,38,30,0.08)] ${spanClass} ${aspectClass}`}
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Editorial Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#16261E]/85 via-[#16261E]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

      {/* Top Category Tag */}
      <div className="absolute top-4 left-4 bg-[#16261E]/85 backdrop-blur-sm text-[#C5A059] px-3 py-1 text-[10px] uppercase tracking-[0.22em] font-semibold border border-[#C5A059]/35">
        {item.category}
      </div>

      {/* Bottom Editorial Caption */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#FFFFFF] leading-snug group-hover:text-[#E0BA6B] transition-colors">
            {item.title}
          </h3>
        </div>
        <span className="w-9 h-9 rounded-full border border-[#F7F4EF]/35 bg-[#16261E]/60 text-[#F7F4EF] flex items-center justify-center shrink-0 group-hover:bg-[#C5A059] group-hover:border-[#C5A059] group-hover:text-[#16261E] transition-all duration-300">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 bg-[#F7F4EF]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 relative">
          <SectionHeading
            eyebrow="Gallery Glimpse"
            title="Atmosphere, Texture & Living Greenery"
            description="A curated preview of our interior architecture and botanical outdoor aesthetics."
          />
          <Button
            to="/gallery"
            variant="primary"
            icon
            className="self-start md:self-auto"
          >
            Explore Full Gallery
          </Button>
          <span className="gallery-rule absolute bottom-0 left-0 right-0 h-[1px] bg-[#DFD8CC]" />
        </div>

        {/* Symmetrical Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {renderTile(items[0], "aspect-[16/10] md:aspect-auto md:h-[380px]", "md:col-span-7")}
          {renderTile(items[1], "aspect-[16/10] md:aspect-auto md:h-[380px]", "md:col-span-5")}
          {renderTile(items[3], "aspect-[16/10] md:aspect-auto md:h-[380px]", "md:col-span-5")}
          {renderTile(items[2], "aspect-[16/10] md:aspect-auto md:h-[380px]", "md:col-span-7")}
        </div>
      </Container>
    </section>
  );
};

export default GalleryPreview;
