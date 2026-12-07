import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, MapPin } from "lucide-react";
import BrickshaLogo from "../common/BrickshaLogo";
import Container from "../common/Container";
import { siteData } from "../../data/siteData";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === "/";
  const useLightText = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || !isHome || mobileOpen
          ? "bg-[#F7F4EF]/95 backdrop-blur-xl py-2.5 shadow-[0_8px_30px_rgba(22,38,30,0.08)]"
          : "bg-gradient-to-b from-[#16261E]/80 via-[#16261E]/35 to-transparent py-3.5 sm:py-4.5"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            aria-label="Bricksha Interiors and Landscapers Home"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65D3B]"
          >
            <BrickshaLogo
              variant={useLightText ? "light" : "dark"}
              showSubtitle={true}
            />
          </Link>

          {/* Desktop Navigation — 5 Pages Only */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {siteData.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `group relative rounded-sm px-3.5 py-2.5 text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors duration-300 ${
                    useLightText
                      ? isActive
                        ? "text-[#C5A059]"
                        : "text-[#F7F4EF]/90 hover:text-[#C5A059]"
                      : isActive
                      ? "text-[#A65D3B]"
                      : "text-[#16261E]/85 hover:text-[#A65D3B]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className={`absolute left-3.5 right-3.5 bottom-1 h-px ${
                          useLightText ? "bg-[#C5A059]" : "bg-[#A65D3B]"
                        }`}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {!isActive && (
                      <span
                        className={`absolute left-3.5 right-3.5 bottom-1 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                          useLightText ? "bg-[#C5A059]/80" : "bg-[#A65D3B]/70"
                        }`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Action */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={siteData.contact.telHref}
              className={`group inline-flex items-center gap-2.5 rounded-sm px-5 py-3 text-[11px] uppercase tracking-[0.16em] font-semibold shadow-sm transition-all duration-300 ${
                useLightText
                  ? "border border-[#C5A059]/70 bg-[#16261E]/35 text-[#F7F4EF] hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#16261E]"
                  : "border border-[#16261E] bg-[#16261E] text-[#F7F4EF] hover:border-[#A65D3B] hover:bg-[#A65D3B]"
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059] transition-colors group-hover:text-current" />
              <span>{siteData.contact.phone}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2.5 border transition-colors ${
              useLightText
                ? "border-[#C5A059]/50 text-[#F7F4EF] hover:bg-[#C5A059]/15"
                : "border-[#DFD8CC] text-[#16261E] hover:border-[#C5A059] hover:bg-[#EFEAE1]"
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 70px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-[#F7F4EF] border-t border-[#DFD8CC] overflow-y-auto"
          >
            <Container className="py-8 flex flex-col justify-between min-h-full gap-8">
              <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#DFD8CC]">
                {siteData.navigation.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `py-4 flex items-center justify-between font-serif text-3xl transition-colors ${
                        isActive ? "text-[#A65D3B]" : "text-[#16261E]"
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="pt-6 border-t border-[#DFD8CC] space-y-4">
                <div className="flex items-start gap-3 text-sm text-[#615D56]">
                  <MapPin className="w-4 h-4 text-[#A65D3B] shrink-0 mt-0.5" />
                  <p>{siteData.location.fullAddress}</p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href={siteData.contact.telHref}
                    className="flex items-center justify-center gap-2 bg-[#16261E] text-[#F7F4EF] py-3.5 text-xs uppercase tracking-[0.16em] font-semibold"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={siteData.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#1E6B4B] text-[#F7F4EF] py-3.5 text-xs uppercase tracking-[0.16em] font-semibold"
                  >
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
