import React from "react";
import Container from "../common/Container";
import Button from "../common/Button";
import Tilt3DCard from "../common/Tilt3DCard";
import { siteData } from "../../data/siteData";

const CharuKalyanSection = () => {
  const { charuKalyan } = siteData.home;

  return (
    <section className="py-20 sm:py-28 bg-[#EFEAE1] border-y border-[#DFD8CC] relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Initiative Identity & Story */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-4 bg-[#F7F4EF] border border-[#C5A059]/45 px-4 py-3 shadow-[0_10px_28px_rgba(22,38,30,0.06)]">
              <img
                src={charuKalyan.logo}
                alt={charuKalyan.name}
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain mix-blend-multiply shrink-0"
              />
              <div>
                <p className="font-serif text-lg sm:text-xl font-semibold text-[#16261E] leading-tight">
                  {charuKalyan.name}
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#A65D3B] font-semibold mt-0.5">
                  {charuKalyan.eyebrow}
                </p>
              </div>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#16261E] leading-[1.12] tracking-[-0.02em]">
              {charuKalyan.heading}
            </h2>

            <p className="text-sm sm:text-base text-[#615D56] leading-relaxed">
              {charuKalyan.description}
            </p>

            <p className="border-l-2 border-[#A65D3B] pl-4 font-serif text-base sm:text-lg italic text-[#16261E]">
              {charuKalyan.quote}
            </p>

            <div className="pt-2">
              <Button to="/about" variant="primary" size="lg" icon>
                Explore Our Craft Philosophy
              </Button>
            </div>
          </div>

          {/* Right: 3-Image Editorial Bento */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-5">
            <Tilt3DCard maxTilt={4} className="col-span-2">
              <div className="relative aspect-[16/9] overflow-hidden bg-[#16261E] border border-[#DFD8CC] shadow-[0_18px_45px_rgba(22,38,30,0.12)]">
                <img
                  src={charuKalyan.images[0].src}
                  alt={charuKalyan.images[0].alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16261E]/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#F7F4EF] font-semibold">
                    {charuKalyan.images[0].caption}
                  </span>
                </div>
              </div>
            </Tilt3DCard>

            {charuKalyan.images.slice(1).map((img) => (
              <Tilt3DCard key={img.caption} maxTilt={4}>
                <div className="relative aspect-[4/5] overflow-hidden bg-[#16261E] border border-[#DFD8CC] shadow-[0_14px_35px_rgba(22,38,30,0.10)]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#16261E]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 right-3 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#F7F4EF] font-semibold">
                    {img.caption}
                  </span>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CharuKalyanSection;
