import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2, ArrowUpRight } from "lucide-react";
import Container from "../components/common/Container";
import Breadcrumbs from "../components/common/Breadcrumbs";
import SEO from "../components/common/SEO";
import { siteData } from "../data/siteData";
import { useGsap } from "../hooks/useGsap";
import { gsap } from "../animations/gsapConfig";

const Contact = () => {
  const header = siteData.pageHeaders.contact;
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    service: "Residential & Commercial Interiors",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const bodyRef = useGsap((el) => {
    gsap.fromTo(
      el.querySelectorAll(".contact-reveal"),
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 84%",
          once: true,
        },
      }
    );
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappText = encodeURIComponent(
      `Hello Bricksha Interiors & Landscapers,\nName: ${formState.name}\nPhone: ${formState.phone}\nService: ${formState.service}\nMessage: ${formState.message}`
    );
    window.open(
      `https://wa.me/${siteData.contact.whatsappNumber}?text=${whatsappText}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact Bricksha Interiors and Landscapers at A/1 Bharati Apartment, Nishikanan, Teghoria, Kolkata 700157. Call 9903585471 or email brickshainteriors@gmail.com."
        canonicalPath="/contact"
      />

      {/* PAGE HEADER 5: Luxury Deep Cypress & Brass-Framed Studio Header (Consistent Across Mobile & Laptop) */}
      <section className="relative pt-26 sm:pt-34 pb-12 sm:pb-16 bg-[#16261E] text-[#F7F4EF] border-b border-[#C5A059]/30 overflow-hidden">
        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <Breadcrumbs items={[{ label: "Contact" }]} theme="dark" />
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C5A059]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C5A059]">
                  {header.eyebrow}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-semibold leading-[1.08] tracking-[-0.02em]">
                {header.title}
              </h1>
              <p className="text-sm sm:text-base text-[#DFD8CC]/85 leading-relaxed max-w-lg">
                {header.subtitle}
              </p>

              {/* Quick Studio Bar */}
              <div className="pt-3 flex flex-wrap items-center gap-5 border-t border-[#F7F4EF]/15 max-w-lg">
                <a
                  href={siteData.contact.telHref}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F7F4EF] hover:text-[#C5A059] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{siteData.contact.phoneDisplay}</span>
                </a>
                <span className="h-4 w-[1px] bg-[#F7F4EF]/20" />
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#DFD8CC]/80">
                  <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{siteData.location.hours} · {siteData.location.closedDay}</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative p-2 sm:p-2.5 bg-[#243B2F]/60 border border-[#C5A059]/45 shadow-[0_24px_55px_rgba(0,0,0,0.35)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={header.image}
                    alt={header.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 bg-[#16261E]/88 backdrop-blur-sm border border-[#C5A059]/40 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold">
                    Teghoria Studio, Kolkata
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact Details + Inquiry Form */}
      <section ref={bodyRef} className="py-16 sm:py-24 bg-[#F7F4EF]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Luxury Deep Cypress Studio Dossier */}
            <div className="contact-reveal lg:col-span-5">
              <div className="h-full bg-[#16261E] text-[#F7F4EF] border border-[#C5A059]/35 p-7 sm:p-9 shadow-[0_24px_55px_rgba(22,38,30,0.18)] flex flex-col justify-between gap-8 relative overflow-hidden">
                <span className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#C5A059] via-[#A65D3B] to-transparent" />

                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#C5A059] font-semibold block mb-2">
                      Kolkata Studio
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#FFFFFF]">
                      Studio Coordinates
                    </h2>
                  </div>

                  <div className="space-y-5 text-sm">
                    <div className="flex items-start gap-4 pb-4 border-b border-[#F7F4EF]/12">
                      <div className="w-10 h-10 bg-[#243B2F] border border-[#C5A059]/35 text-[#C5A059] flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A059] font-semibold">
                          Address
                        </p>
                        <p className="text-[#DFD8CC]/90 leading-relaxed mt-1">
                          {siteData.location.fullAddress}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 pb-4 border-b border-[#F7F4EF]/12">
                      <div className="w-10 h-10 bg-[#243B2F] border border-[#C5A059]/35 text-[#C5A059] flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A059] font-semibold">
                          Mobile / Phone
                        </p>
                        <a
                          href={siteData.contact.telHref}
                          className="text-[#F7F4EF] hover:text-[#C5A059] transition-colors font-medium mt-1 inline-block"
                        >
                          {siteData.contact.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 pb-4 border-b border-[#F7F4EF]/12">
                      <div className="w-10 h-10 bg-[#243B2F] border border-[#C5A059]/35 text-[#C5A059] flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A059] font-semibold">
                          Email
                        </p>
                        <a
                          href={siteData.contact.emailHref}
                          className="text-[#F7F4EF] hover:text-[#C5A059] transition-colors break-all mt-1 inline-block"
                        >
                          {siteData.contact.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#243B2F] border border-[#C5A059]/35 text-[#C5A059] flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A059] font-semibold">
                          Studio Hours
                        </p>
                        <p className="text-[#DFD8CC]/90 mt-1">
                          {siteData.location.hours} ({siteData.location.closedDay})
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F7F4EF]/15 flex flex-wrap gap-3">
                  <a
                    href={siteData.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#1E6B4B] hover:bg-[#C5A059] text-[#F7F4EF] hover:text-[#16261E] px-5 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Chat</span>
                  </a>
                  <a
                    href={siteData.location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#C5A059]/45 text-[#F7F4EF] hover:bg-[#F7F4EF] hover:text-[#16261E] px-5 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                  >
                    <span>Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Consultation Form */}
            <div className="contact-reveal lg:col-span-7">
              <div className="h-full bg-[#FFFFFF] border border-[#DFD8CC] p-7 sm:p-10 shadow-[0_24px_55px_rgba(22,38,30,0.07)] relative">
                <span className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#A65D3B] via-[#C5A059] to-[#16261E]" />

                <span className="text-[10px] uppercase tracking-[0.24em] text-[#A65D3B] font-semibold block mb-2">
                  Project Inquiry
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#16261E] mb-2">
                  Request a Design Consultation
                </h2>
                <p className="text-sm text-[#615D56] mb-8">
                  Share your project details below to connect directly with our team via WhatsApp.
                </p>

                {submitted ? (
                  <div className="p-6 bg-[#EFEAE1] border border-[#C5A059]/50 flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-[#1E6B4B] shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl text-[#16261E]">
                        Thank You for Reaching Out
                      </h3>
                      <p className="text-sm text-[#615D56]">
                        Your inquiry details have been prepared for WhatsApp. You can also call us directly at{" "}
                        <a
                          href={siteData.contact.telHref}
                          className="font-semibold text-[#A65D3B]"
                        >
                          {siteData.contact.phone}
                        </a>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="text-xs uppercase tracking-[0.16em] font-semibold text-[#16261E] underline pt-1 cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#16261E] mb-2"
                        >
                          Your Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          placeholder="Enter your full name"
                          className="w-full px-4 py-3.5 bg-[#F7F4EF] border border-[#DFD8CC] text-sm text-[#1A1917] focus:outline-none focus:border-[#A65D3B] focus:bg-white transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#16261E] mb-2"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({ ...formState, phone: e.target.value })
                          }
                          placeholder="e.g. 9903585471"
                          className="w-full px-4 py-3.5 bg-[#F7F4EF] border border-[#DFD8CC] text-sm text-[#1A1917] focus:outline-none focus:border-[#A65D3B] focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#16261E] mb-2"
                      >
                        Service Interest
                      </label>
                      <select
                        id="service"
                        value={formState.service}
                        onChange={(e) =>
                          setFormState({ ...formState, service: e.target.value })
                        }
                        className="w-full px-4 py-3.5 bg-[#F7F4EF] border border-[#DFD8CC] text-sm text-[#1A1917] focus:outline-none focus:border-[#A65D3B] focus:bg-white transition-colors"
                      >
                        {siteData.services.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#16261E] mb-2"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({ ...formState, message: e.target.value })
                        }
                        placeholder="Tell us about your property location, space type, or landscape requirements..."
                        className="w-full px-4 py-3.5 bg-[#F7F4EF] border border-[#DFD8CC] text-sm text-[#1A1917] focus:outline-none focus:border-[#A65D3B] focus:bg-white transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 bg-[#16261E] hover:bg-[#A65D3B] text-[#F7F4EF] px-8 py-4 text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Framed Google Map Showcase */}
          <div className="contact-reveal mt-14 bg-[#EFEAE1] border border-[#DFD8CC] p-3 sm:p-4 shadow-[0_18px_45px_rgba(22,38,30,0.07)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-2 pb-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#A65D3B] font-semibold block">
                  Directions
                </span>
                <p className="font-serif text-xl text-[#16261E]">
                  A/1 Bharati Apartment, Nishikanan, Teghoria (Landmark – Lokenath Mandir)
                </p>
              </div>
              <a
                href={siteData.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#16261E] hover:text-[#A65D3B] transition-colors shrink-0"
              >
                <span>Open in Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="border border-[#DFD8CC] overflow-hidden">
              <iframe
                title="Bricksha Interiors and Landscapers Location Map"
                src={siteData.location.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[360px] sm:h-[420px] border-0"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Contact;
