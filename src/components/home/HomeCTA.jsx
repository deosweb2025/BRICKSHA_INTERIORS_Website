import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle, ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import ImageReveal from "../common/ImageReveal";
import { siteData } from "../../data/siteData";
import { useGsap } from "../../hooks/useGsap";
import { gsap } from "../../animations/gsapConfig";

const HomeCTA = () => {
  const { contactPreview } = siteData.home;
  const bgBackdrop = siteData.home.heroSlides[1].image;

  const sectionRef = useGsap((el) => {
    const bg = el.querySelector(".cta-bg-photo");
    if (bg) {
      gsap.fromTo(
        bg,
        { yPercent: -6, scale: 1.1 },
        {
          yPercent: 6,
          scale: 1.03,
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

    const motif = el.querySelector(".cta-bg-motif");
    if (motif) {
      gsap.fromTo(
        motif,
        { rotation: -15, scale: 0.94 },
        {
          rotation: 20,
          scale: 1.06,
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

    gsap.fromTo(
      el.querySelectorAll(".cta-card"),
      { y: 22, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.1,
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
      className="py-20 sm:py-28 bg-[#16261E] text-[#F7F4EF] relative overflow-hidden"
    >
      {/* Visible Luxury Animated Background Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Scroll-Parallaxed Architectural Garden Backdrop */}
        <img
          src={bgBackdrop}
          alt=""
          aria-hidden="true"
          className="cta-bg-photo w-full h-full object-cover opacity-[0.16] will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#16261E] via-[#16261E]/88 to-[#16261E]/80" />

        {/* Animated Diagonal Brass Light Sweep */}
        <motion.div
          animate={{
            x: ["-35%", "120%"],
            opacity: [0, 0.22, 0],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-y-0 w-[420px] bg-gradient-to-r from-transparent via-[#C5A059]/30 to-transparent -skew-x-12"
        />

        {/* Ambient Warm Brass Aura */}
        <motion.div
          animate={{
            scale: [1, 1.18, 1],
            opacity: [0.16, 0.28, 0.16],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-28 -left-20 w-[420px] h-[420px] rounded-full bg-[#C5A059]/25 blur-[100px]"
        />

        {/* Rotating Architectural Brass Compass Motif */}
        <svg
          viewBox="0 0 400 400"
          fill="none"
          aria-hidden="true"
          className="cta-bg-motif absolute -top-20 -left-20 w-[420px] h-[420px] text-[#C5A059]/22 will-change-transform"
        >
          <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="200" cy="200" r="132" stroke="currentColor" strokeWidth="0.9" />
          <path d="M130 165L200 95L270 165" stroke="currentColor" strokeWidth="1.2" />
          <path d="M150 215L200 165L250 215" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-7">
            <SectionHeading
              eyebrow={contactPreview.eyebrow}
              title={contactPreview.heading}
              description={contactPreview.description}
              theme="dark"
            />

            {/* Luxury Glass Coordinate Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="cta-card bg-[#243B2F]/65 backdrop-blur-md border border-[#C5A059]/25 hover:border-[#C5A059]/60 transition-colors p-5 flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                <div className="text-sm text-[#DFD8CC]/90 leading-relaxed">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold mb-1">
                    Studio Location
                  </p>
                  <p>{siteData.location.addressLine1}</p>
                  <p>{siteData.location.addressLine2}</p>
                  <p>
                    {siteData.location.district}, {siteData.location.state} –{" "}
                    {siteData.location.pincode}
                  </p>
                </div>
              </div>

              <div className="cta-card space-y-4">
                <div className="bg-[#243B2F]/65 backdrop-blur-md border border-[#C5A059]/25 hover:border-[#C5A059]/60 transition-colors p-4 flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                  <div className="text-sm text-[#DFD8CC]/90">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold mb-0.5">
                      Studio Hours
                    </p>
                    <p>
                      {siteData.location.hours} ({siteData.location.closedDay})
                    </p>
                  </div>
                </div>

                <div className="bg-[#243B2F]/65 backdrop-blur-md border border-[#C5A059]/25 hover:border-[#C5A059]/60 transition-colors p-4 flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                  <div className="text-sm text-[#DFD8CC]/90">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold mb-0.5">
                      Direct Line
                    </p>
                    <a
                      href={siteData.contact.telHref}
                      className="hover:text-[#C5A059] transition-colors font-medium"
                    >
                      {siteData.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button to="/contact" variant="light" size="lg" icon>
                Contact Studio
              </Button>
              <a
                href={siteData.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] font-semibold px-7 py-4 border border-[#C5A059]/50 bg-[#243B2F]/60 backdrop-blur-sm text-[#F7F4EF] hover:bg-[#1E6B4B] hover:border-[#1E6B4B] transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="hidden sm:block absolute -top-3 -right-3 w-full h-full border border-[#C5A059]/40 pointer-events-none" />
            <div className="relative">
              <ImageReveal
                src={contactPreview.image}
                alt="Bricksha luxury architectural interior suite"
                aspect="aspect-[4/4.3]"
                className="border border-[#C5A059]/35 shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
              />
              <a
                href={siteData.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-[#16261E]/90 backdrop-blur-md border border-[#C5A059]/45 text-[#F7F4EF] hover:text-[#C5A059] px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors shadow-lg"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059]" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HomeCTA;
