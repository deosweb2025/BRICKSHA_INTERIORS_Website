import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Expand, Play } from "lucide-react";
import Container from "../components/common/Container";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Tilt3DCard from "../components/common/Tilt3DCard";
import SEO from "../components/common/SEO";
import { siteData } from "../data/siteData";

const Gallery = () => {
  const header = siteData.pageHeaders.gallery;
  const [selectedMediaType, setSelectedMediaType] = useState("Images");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(18);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const mediaTypes = ["Images", "Videos"];
  const categories = ["All", "Interiors", "Landscaping", "Modular Kitchens", "Terrace Gardens"];

  const filtered =
    selectedCategory === "All"
      ? siteData.gallery
      : siteData.gallery.filter((item) => item.category === selectedCategory);

  const visibleImages = filtered.slice(0, visibleCount);
  const hasMoreImages = visibleCount < filtered.length;

  return (
    <>
      <SEO
        title="Gallery"
        description="Browse interior architecture, botanical landscapes, and project videos by Bricksha Interiors and Landscapers."
        canonicalPath="/gallery"
      />

      {/* PAGE HEADER 4: Luxury Travertine & Brass-Framed Terrace Header (Consistent Across Mobile & Laptop) */}
      <section className="relative pt-26 sm:pt-34 pb-10 sm:pb-14 bg-[#EFEAE1] border-b border-[#DFD8CC] overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <Breadcrumbs items={[{ label: "Gallery" }]} />
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#A65D3B]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A65D3B]">
                  {header.eyebrow}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-semibold text-[#16261E] leading-[1.08] tracking-[-0.02em]">
                {header.title}
              </h1>
              <p className="text-sm sm:text-base text-[#615D56] max-w-lg leading-relaxed">
                {header.subtitle}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative p-2 sm:p-2.5 bg-[#16261E] border border-[#C5A059]/45 shadow-[0_22px_50px_rgba(22,38,30,0.18)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={header.image}
                    alt={header.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 bg-[#16261E]/88 backdrop-blur-sm border border-[#C5A059]/40 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold">
                    Interiors &amp; Living Landscapes
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Media Type and Image Category Filters */}
          <div className="mt-8 sm:mt-10 pt-5 border-t border-[#DFD8CC] flex flex-wrap items-center gap-2">
            {mediaTypes.map((type) => {
              const active = selectedMediaType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setSelectedMediaType(type);
                    if (type === "Images") setSelectedCategory("All");
                  }}
                  className={`relative px-4 py-2 text-[11px] sm:text-xs uppercase tracking-[0.16em] font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "text-[#F7F4EF] border-[#16261E]"
                      : "bg-[#F7F4EF] text-[#16261E] border-[#DFD8CC] hover:border-[#A65D3B]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-media-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#16261E]"
                    />
                  )}
                  <span className="relative z-10">{type}</span>
                </button>
              );
            })}

            {selectedMediaType === "Images" && (
              <div className="flex flex-wrap gap-2 sm:ml-3">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setVisibleCount(18);
                      }}
                      className={`relative px-4 py-2 text-[11px] sm:text-xs uppercase tracking-[0.16em] font-semibold border transition-colors cursor-pointer ${
                        active
                          ? "text-[#F7F4EF] border-[#16261E]"
                          : "bg-[#F7F4EF] text-[#16261E] border-[#DFD8CC] hover:border-[#A65D3B]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="gallery-category-filter-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 bg-[#16261E]"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 sm:py-24 bg-[#F7F4EF]">
        <Container>
          {selectedMediaType === "Images" ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleImages.map((item) => (
                  <Tilt3DCard key={item.id} maxTilt={4}>
                    <motion.div
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      onClick={() => setLightboxItem(item)}
                      className="group relative flex flex-col overflow-hidden bg-[#EFEAE1] border border-[#DFD8CC] cursor-pointer h-full"
                    >
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#EFEAE1]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-[#16261E]/0 group-hover:bg-[#16261E]/35 transition-colors duration-300 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-11 h-11 rounded-full bg-[#F7F4EF] text-[#16261E] flex items-center justify-center shadow-lg">
                          <Expand className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                    <div className="p-4 min-h-[92px] flex items-center justify-between gap-3">
                      <div>
                        <h2 className="font-serif text-xl text-[#16261E]">
                          {item.title}
                        </h2>
                        <p className="text-xs text-[#615D56] mt-0.5">{item.location}</p>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#A65D3B] font-semibold shrink-0">
                        {item.category}
                      </span>
                    </div>
                    </motion.div>
                  </Tilt3DCard>
                ))}
              </div>

              {hasMoreImages && (
                <div className="mt-12 flex flex-col items-center gap-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#615D56]">
                    Showing {visibleImages.length} of {filtered.length} Photographs
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 18)}
                      className="bg-[#16261E] hover:bg-[#A65D3B] text-[#F7F4EF] px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                    >
                      Load More Photos
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisibleCount(filtered.length)}
                      className="border border-[#16261E]/30 hover:border-[#16261E] text-[#16261E] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                    >
                      View All ({filtered.length})
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {siteData.galleryVideos.map((video) => (
                <motion.button
                  layout
                  key={video.id}
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setSelectedVideo(video)}
                  aria-label={`Play ${video.title}`}
                  className="group relative flex flex-col overflow-hidden bg-[#EFEAE1] border border-[#DFD8CC] text-left cursor-pointer"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#16261E]">
                    <video
                      src={video.src}
                      muted
                      playsInline
                      preload="metadata"
                      aria-hidden="true"
                      tabIndex={-1}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-[#16261E]/20 group-hover:bg-[#16261E]/40 transition-colors duration-300 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-[#16261E]/80 border border-[#C5A059]/60 text-[#C5A059] flex items-center justify-center shadow-lg group-hover:bg-[#C5A059] group-hover:text-[#16261E] transition-colors">
                        <Play className="w-5 h-5 fill-current" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4 min-h-[92px] flex items-center justify-between gap-3">
                    <h2 className="font-serif text-xl text-[#16261E]">
                      {video.title}
                    </h2>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#A65D3B] font-semibold shrink-0">
                      Video
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#16261E]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#F7F4EF] p-3 sm:p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute -top-4 -right-4 w-10 h-10 bg-[#A65D3B] text-[#F7F4EF] flex items-center justify-center shadow-lg hover:bg-[#16261E] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="max-h-[75vh] overflow-hidden bg-[#16261E]">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="w-full h-full max-h-[75vh] object-contain mx-auto"
                />
              </div>
              <div className="pt-3 px-1 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl text-[#16261E]">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-xs text-[#615D56]">{lightboxItem.location}</p>
                </div>
                <span className="text-xs uppercase tracking-[0.18em] text-[#A65D3B] font-semibold">
                  {lightboxItem.category}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Player Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-50 bg-[#16261E]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selectedVideo.title}
              className="relative max-w-5xl w-full bg-[#F7F4EF] p-3 sm:p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                aria-label="Close video player"
                className="absolute -top-4 -right-4 z-10 w-10 h-10 bg-[#A65D3B] text-[#F7F4EF] flex items-center justify-center shadow-lg hover:bg-[#16261E] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="max-h-[75vh] overflow-hidden bg-[#16261E]">
                <video
                  key={selectedVideo.id}
                  src={selectedVideo.src}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full max-h-[75vh] object-contain mx-auto"
                />
              </div>
              <h2 className="pt-3 px-1 font-serif text-2xl text-[#16261E]">
                {selectedVideo.title}
              </h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;
