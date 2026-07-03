"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BedDouble, Maximize, Users, ArrowRight } from "lucide-react";
import { Room } from "@/types";
import { formatCurrency } from "@/lib/utils";

export default function RoomCard({ room, index = 0 }: { room: Room; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      className="luxury-card group overflow-hidden"
    >
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={room.images[0]}
          alt={room.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary shadow">
          {formatCurrency(room.price)}
          <span className="text-primary/50"> / night</span>
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-display text-xl font-medium">{room.name}</h3>
        <p className="mt-1 text-sm text-primary/60 dark:text-white/60">{room.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-4 text-xs text-primary/70 dark:text-white/70">
          <span className="flex items-center gap-1.5">
            <Maximize size={14} className="text-accent" /> {room.size} sq ft
          </span>
          <span className="flex items-center gap-1.5">
            <BedDouble size={14} className="text-accent" /> {room.bed}
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={14} className="text-accent" /> {room.occupancy} Guests
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {room.facilities.slice(0, 3).map((f) => (
            <span
              key={f}
              className="rounded-full bg-accent/10 px-3 py-1 text-[11px] font-medium text-accent-dark dark:text-accent"
            >
              {f}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-primary/10 pt-5 dark:border-white/10">
          <Link
            href={`/booking?room=${room.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-dark"
          >
            Book Now <ArrowRight size={15} />
          </Link>
          <Link href="/rooms" className="text-xs font-medium text-primary/50 hover:text-accent dark:text-white/50">
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
