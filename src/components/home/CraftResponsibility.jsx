import React from "react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { siteData } from "../../data/siteData";

const CraftResponsibility = () => {
  const principles = siteData.home.craftPrinciples;

  return (
    <section className="py-16 sm:py-20 bg-[#EFEAE1] border-y border-[#DFD8CC]">
      <Container>
        <div className="mb-8 sm:mb-10">
          <SectionHeading
            eyebrow="Values in Practice"
            title="Craft, Community & Responsibility"
            description="Our commitment to cultural heritage and environmentally conscious design."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {principles.map((item) => (
            <article
              key={item.number}
              className="group grid grid-cols-[92px_1fr] sm:grid-cols-[150px_1fr] bg-[#F7F4EF] border border-[#DFD8CC] hover:border-[#C5A059]/70 transition-colors duration-300 overflow-hidden"
            >
              <div className="overflow-hidden border-r border-[#DFD8CC] bg-[#EFEAE1]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="w-full h-full min-h-[220px] object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>

              <div className="p-5 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] font-semibold tracking-[0.24em] text-[#A65D3B]">
                      {item.number}
                    </span>
                    <span className="h-px w-8 bg-[#C5A059]" />
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl text-[#16261E] leading-tight">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-xs sm:text-sm text-[#615D56] leading-relaxed">
                    {item.text}
                  </p>
                </div>
                <p className="mt-5 border-l-2 border-[#A65D3B] pl-3 font-serif text-sm sm:text-base italic text-[#16261E]">
                  {item.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CraftResponsibility;
