"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GalleryImage as GalleryImageType } from "@/types";
import GalleryImage from "./GalleryImage";

const categories = ["All", "Rooms", "Dining", "Spa", "Exterior", "Events"] as const;

export default function GalleryGrid({ images }: { images: GalleryImageType[] }) {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = active === "All" ? images : images.filter((img) => img.category === active);

  const openLightbox = (id: string) => {
    const idx = filtered.findIndex((img) => img.id === id);
    setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const showNext = () =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
  const showPrev = () =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-wide transition-all duration-300 ${
              active === cat
                ? "border-accent bg-accent text-primary"
                : "border-primary/15 text-primary/60 hover:border-accent hover:text-accent dark:border-white/15 dark:text-white/60"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4">
        <AnimatePresence>
          {filtered.map((img, i) => (
            <GalleryImage key={img.id} image={img} index={i} onClick={() => openLightbox(img.id)} />
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {lightboxIndex !== null && filtered[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              aria-label="Close preview"
              className="absolute right-6 top-6 text-white/80 hover:text-accent"
            >
              <X size={28} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-4 text-white/80 hover:text-accent md:left-8"
            >
              <ChevronLeft size={36} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative h-[75vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                fill
                sizes="90vw"
                className="rounded-lg object-contain"
              />
            </motion.div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-4 text-white/80 hover:text-accent md:right-8"
            >
              <ChevronRight size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
