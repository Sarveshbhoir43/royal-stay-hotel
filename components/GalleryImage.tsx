"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { GalleryImage as GalleryImageType } from "@/types";

export default function GalleryImage({
  image,
  index = 0,
  onClick,
}: {
  image: GalleryImageType;
  index?: number;
  onClick: () => void;
}) {
  const tall = image.height > image.width;

  return (
    <motion.button
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
      onClick={onClick}
      className={`group relative block w-full overflow-hidden rounded-xl ${
        tall ? "row-span-2" : "row-span-1"
      }`}
      style={{ aspectRatio: tall ? "3 / 4" : "4 / 3" }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 768px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-primary/0 opacity-0 transition-all duration-300 group-hover:bg-primary/40 group-hover:opacity-100">
        <Expand className="text-white" size={22} />
      </div>
    </motion.button>
  );
}
