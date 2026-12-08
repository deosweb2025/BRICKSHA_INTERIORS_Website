import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { siteData } from "../../data/siteData";

const ProjectFilms = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const videos = siteData.galleryVideos.slice(0, 3);

  return (
    <>
      <section className="py-20 sm:py-24 bg-[#16261E] text-[#F7F4EF] border-y border-[#C5A059]/25">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <SectionHeading
              eyebrow="Project Films"
              title="A Closer Look at Our Work"
              description="Explore Bricksha's spaces and craftsmanship in motion."
              theme="dark"
            />
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold">
              Studio Video Collection
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {videos.map((video, index) => (
              <motion.button
                key={video.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setSelectedVideo(video)}
                aria-label={`Open ${video.title}`}
                className="group relative overflow-hidden border border-[#C5A059]/30 bg-[#1C2F25] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#111D17]">
                  <video
                    src={video.src}
                    muted
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111D17]/75 via-[#16261E]/10 to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full border border-[#C5A059]/70 bg-[#16261E]/80 text-[#C5A059] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:bg-[#C5A059] group-hover:text-[#16261E] group-hover:scale-105">
                      <Play className="w-5 h-5 fill-current" />
                    </span>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
                  <h3 className="font-serif text-xl sm:text-2xl text-[#F7F4EF] group-hover:text-[#E0BA6B] transition-colors">
                    {video.title}
                  </h3>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold shrink-0">
                    Watch Film
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </Container>
      </section>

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
              <div className="max-h-[75vh] overflow-hidden bg-[#111D17]">
                <video
                  key={selectedVideo.id}
                  src={selectedVideo.src}
                  controls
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

export default ProjectFilms;
