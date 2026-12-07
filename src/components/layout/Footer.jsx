import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import BrickshaLogo from "../common/BrickshaLogo";
import { siteData } from "../../data/siteData";
import { useGsap } from "../../hooks/useGsap";
import { gsap } from "../../animations/gsapConfig";

const FOOTER_MOTES = [
  { id: 1, left: "10%", size: 5, duration: 9, delay: 0 },
  { id: 2, left: "24%", size: 4, duration: 11, delay: 1.5 },
  { id: 3, left: "41%", size: 6, duration: 10, delay: 0.8 },
  { id: 4, left: "58%", size: 4, duration: 12, delay: 2.2 },
  { id: 5, left: "73%", size: 5, duration: 9.5, delay: 0.4 },
  { id: 6, left: "88%", size: 4, duration: 11.5, delay: 1.8 },
];

const Footer = () => {
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const footerRef = useGsap((el) => {
    gsap.fromTo(
      el.querySelectorAll(".footer-col"),
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
      }
    );

    const divider = el.querySelector(".footer-divider");
    if (divider) {
      gsap.fromTo(
        divider,
        { scaleX: 0, transformOrigin: "center center" },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorPos({ x, y });
  };

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative bg-[#111D17] text-[#F7F4EF] pt-10 sm:pt-12 pb-6 border-t border-[#C5A059]/35 overflow-hidden"
    >
      {/* Visible Luxury Texture, Floating Brass Motes, Interactive Spotlight & Contour Waves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Interactive Cursor-Tracking Warm Brass Spotlight */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: isHovered ? 1 : 0.6,
            background: `radial-gradient(540px circle at ${cursorPos.x}% ${cursorPos.y}%, rgba(197, 160, 89, 0.2), transparent 70%)`,
          }}
        />

        {/* Flowing Landscape Topographic Contour Waves */}
        <motion.svg
          viewBox="0 0 1440 240"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          animate={{ x: [0, -60, 0], y: [0, -10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-16 -right-16 bottom-0 w-[calc(100%+128px)] h-44 sm:h-52 text-[#C5A059]/38"
        >
          <path
            d="M0 155 C 260 80, 520 215, 820 140 C 1060 82, 1260 175, 1440 120"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M0 185 C 300 112, 580 235, 860 165 C 1100 108, 1280 198, 1440 150"
            stroke="currentColor"
            strokeWidth="0.95"
            strokeDasharray="6 6"
          />
          <path
            d="M0 215 C 340 148, 640 250, 920 192 C 1140 142, 1300 218, 1440 182"
            stroke="currentColor"
            strokeWidth="0.8"
          />
        </motion.svg>

        {/* Slowly Rising Warm Brass Light Motes */}
        {FOOTER_MOTES.map((mote) => (
          <motion.span
            key={mote.id}
            style={{
              left: mote.left,
              width: mote.size,
              height: mote.size,
            }}
            animate={{
              y: [220, -40],
              opacity: [0, 0.75, 0],
            }}
            transition={{
              duration: mote.duration,
              delay: mote.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-0 rounded-full bg-[#E0BA6B] shadow-[0_0_12px_rgba(224,186,107,0.8)]"
          />
        ))}
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-8 relative">
          {/* Brand Column */}
          <div className="footer-col lg:col-span-4 space-y-3.5">
            <Link to="/" aria-label="Bricksha Home">
              <BrickshaLogo variant="light" showSubtitle={true} />
            </Link>
            <p className="text-xs sm:text-sm text-[#DFD8CC]/80 leading-relaxed max-w-xs">
              {siteData.company.description}
            </p>
            <div className="inline-flex items-center gap-2">
              <span className="h-[1px] w-5 bg-[#C5A059]" />
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold">
                {siteData.company.tagline}
              </p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="footer-col lg:col-span-2 space-y-3">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold">
              Explore
            </h3>
            <ul className="space-y-2">
              {siteData.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="group inline-flex items-center gap-2 text-xs sm:text-sm text-[#DFD8CC]/85 hover:text-[#FFFFFF] transition-colors duration-300"
                  >
                    <span className="h-[1px] w-0 bg-[#C5A059] group-hover:w-2.5 transition-all duration-300" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="footer-col lg:col-span-2 space-y-3">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold">
              Services
            </h3>
            <ul className="space-y-2">
              {siteData.services.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-2 text-xs sm:text-sm text-[#DFD8CC]/85 hover:text-[#FFFFFF] transition-colors duration-300"
                  >
                    <span className="h-[1px] w-0 bg-[#C5A059] group-hover:w-2.5 transition-all duration-300" />
                    <span>{service.shortTitle}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio & Contact Column */}
          <div className="footer-col lg:col-span-4 space-y-3">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold">
              Kolkata Studio
            </h3>
            <div className="space-y-2.5 text-xs sm:text-sm text-[#DFD8CC]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  {siteData.location.addressLine1}, {siteData.location.addressLine2},{" "}
                  {siteData.location.district}, {siteData.location.state} –{" "}
                  {siteData.location.pincode}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                  <a
                    href={siteData.contact.telHref}
                    className="hover:text-[#C5A059] transition-colors"
                  >
                    {siteData.contact.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                  <a
                    href={siteData.contact.emailHref}
                    className="hover:text-[#C5A059] transition-colors whitespace-nowrap"
                  >
                    {siteData.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                  <span>
                    {siteData.location.hours} ({siteData.location.closedDay})
                  </span>
                </div>
                <a
                  href={siteData.location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#C5A059] hover:text-[#FFFFFF] transition-colors font-semibold"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Animated Center-Out Divider */}
          <span className="footer-divider absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/45 to-transparent" />
        </div>

        {/* Centered Bottom Attribution Bar (No "All rights reserved" text) */}
        <div className="pt-5 flex flex-col items-center justify-center text-center gap-1 text-xs text-[#DFD8CC]/80">
          <p className="tracking-[0.05em] text-[#F7F4EF]/90 font-medium">
            {siteData.company.name} — Teghoria, Kolkata
          </p>
          <p>
            Crafted by
            <a
              href="https://www.teamdeoskolkata.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold hover:text-red-700 transition-colors duration-300 ml-1"
            >
              Digital Exposure Online Service
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
