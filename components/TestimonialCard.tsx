"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Testimonial } from "@/types";

export default function TestimonialCard({ testimonial, index = 0 }: { testimonial: Testimonial; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="luxury-card relative flex h-full flex-col p-8"
    >
      <Quote className="mb-4 text-accent/30" size={32} />
      <div className="mb-3 flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < testimonial.rating ? "fill-accent text-accent" : "text-primary/20 dark:text-white/20"}
          />
        ))}
      </div>
      <p className="flex-1 text-sm leading-relaxed text-primary/75 dark:text-white/75">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3 border-t border-primary/10 pt-5 dark:border-white/10">
        <div className="relative h-11 w-11 overflow-hidden rounded-full">
          <Image src={testimonial.avatar} alt={testimonial.name} fill className="object-cover" sizes="44px" />
        </div>
        <div>
          <p className="text-sm font-semibold">{testimonial.name}</p>
          <p className="text-xs text-primary/50 dark:text-white/50">{testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  );
}
