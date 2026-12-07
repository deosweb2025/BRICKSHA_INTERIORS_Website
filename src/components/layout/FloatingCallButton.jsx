import React from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { siteData } from "../../data/siteData";

const FloatingCallButton = () => {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex flex-col items-center gap-3">
      {/* Floating WhatsApp Icon Button */}
      <motion.a
        href={siteData.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center bg-[#25D366] hover:bg-[#1E6B4B] text-white w-12 h-12 sm:w-13 sm:h-13 rounded-full shadow-[0_10px_28px_rgba(22,38,30,0.3)] border border-white/25 transition-colors duration-300"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.82 14.11c-.25.7-1.44 1.34-1.99 1.42-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.08.15.13.32.02.52-.1.2-.15.32-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.61.18.3.79 1.31 1.7 2.12 1.17 1.04 2.16 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.12.08.72-.17 1.42Z" />
        </svg>
      </motion.a>

      {/* Floating Call Icon Button */}
      <motion.a
        href={siteData.contact.telHref}
        aria-label="Call us"
        title="Call us"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center bg-[#16261E] hover:bg-[#243B2F] text-[#F7F4EF] w-12 h-12 sm:w-13 sm:h-13 rounded-full shadow-[0_10px_28px_rgba(22,38,30,0.35)] border border-[#C5A059]/60 transition-colors duration-300"
      >
        <Phone className="w-5 h-5 text-[#C5A059]" />
      </motion.a>
    </div>
  );
};

export default FloatingCallButton;
