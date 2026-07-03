"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { galleryImages } from "@/lib/data";

export default function GalleryPreview() {
  const preview = galleryImages.slice(0, 6);

  return (
    <section className="section-padding container-xl">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Visual Journey</p>
        <h2 className="heading-lg mt-3">Moments Worth Remembering</h2>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3">
        {preview.map((img, i) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className={`relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2 row-span-2" : ""}`}
            style={{ aspectRatio: i === 0 ? "4/3" : "4/3" }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 hover:scale-110"
            />
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link href="/gallery" className="btn-dark">
          View Full Gallery <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
