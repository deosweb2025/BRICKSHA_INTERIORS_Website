import React, { useRef } from "react";
import { useGsap } from "../../hooks/useGsap";
import { gsap } from "../../animations/gsapConfig";

const ImageReveal = ({
  src,
  alt,
  className = "",
  imgClassName = "",
  aspect = "aspect-[4/3]",
  priority = false,
}) => {
  const containerRef = useGsap((el) => {
    const img = el.querySelector("img");
    gsap.fromTo(
      el,
      { clipPath: "inset(8% 0% 8% 0%)", opacity: 0.7 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        duration: 1.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      }
    );

    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.1 },
        {
          scale: 1,
          duration: 1.2,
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

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#EFEAE1] ${aspect} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
};

export default ImageReveal;
