import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Check, ArrowLeft, Phone, MessageCircle } from "lucide-react";
import Container from "../components/common/Container";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Button from "../components/common/Button";
import SEO from "../components/common/SEO";
import { siteData } from "../data/siteData";

const ServiceDetails = () => {
  const { slug } = useParams();
  const service = siteData.services.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const related = siteData.services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <SEO
        title={service.title}
        description={service.summary}
        canonicalPath={`/services/${service.slug}`}
      />

      {/* PAGE HEADER 3: Architectural Dossier Split Header */}
      <section className="pt-28 sm:pt-36 pb-14 sm:pb-20 bg-[#16261E] text-[#F7F4EF]">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Services", to: "/services" },
              { label: service.shortTitle },
            ]}
            theme="dark"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mt-4">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C5A059]" />
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#C5A059] font-semibold">
                  {service.category}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] tracking-[-0.02em]">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-[#DFD8CC]/85 leading-relaxed">
                {service.tagline}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={siteData.contact.telHref}
                  className="inline-flex items-center gap-2 bg-[#C5A059] text-[#16261E] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#F7F4EF] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {siteData.contact.phone}</span>
                </a>
                <a
                  href={siteData.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#F7F4EF]/35 text-[#F7F4EF] px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1E6B4B] hover:border-[#1E6B4B] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/11] overflow-hidden border border-[#F7F4EF]/20 shadow-2xl">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Details & Process */}
      <section className="py-16 sm:py-24 bg-[#F7F4EF]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl text-[#16261E]">
                Scope &amp; Craftsmanship
              </h2>
              <p className="text-base text-[#615D56] leading-relaxed">
                {service.description}
              </p>

              <div className="pt-4">
                <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#A65D3B] mb-4">
                  Key Deliverables
                </h3>
                <ul className="space-y-3">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 p-4 bg-[#EFEAE1] border border-[#DFD8CC]"
                    >
                      <Check className="w-4 h-4 text-[#A65D3B] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#1A1917]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#EFEAE1] border border-[#DFD8CC] p-7 sm:p-9 space-y-6 sticky top-28">
                <h3 className="font-serif text-2xl text-[#16261E]">
                  Execution Workflow
                </h3>
                <ol className="space-y-4">
                  {service.process.map((step) => (
                    <li
                      key={step}
                      className="flex items-center gap-3.5 pb-4 border-b border-[#DFD8CC] last:border-b-0 last:pb-0"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#A65D3B] shrink-0" />
                      <span className="text-sm text-[#1A1917] font-medium">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="pt-2">
                  <Button to="/contact" variant="primary" className="w-full" icon>
                    Schedule Site Visit
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-[#EFEAE1] border-t border-[#DFD8CC]">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-3xl text-[#16261E]">
              Other Disciplines
            </h2>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#A65D3B] hover:text-[#16261E]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Services</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="group bg-[#F7F4EF] border border-[#DFD8CC] overflow-hidden"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#A65D3B]">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-xl text-[#16261E] mt-1 group-hover:text-[#A65D3B] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default ServiceDetails;
