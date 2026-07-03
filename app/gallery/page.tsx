import type { Metadata } from "next";
import Image from "next/image";
import GalleryGrid from "@/components/GalleryGrid";
import { galleryImages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse photos of Royal Stay Hotel's rooms, dining, spa, exterior, and events.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="relative flex h-[45vh] min-h-[340px] items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1600&auto=format&fit=crop"
          alt="Royal Stay Hotel gallery"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative z-10 text-center text-white">
          <p className="eyebrow">Visual Journey</p>
          <h1 className="heading-xl mt-3">Gallery</h1>
        </div>
      </section>

      <section className="section-padding container-xl">
        <GalleryGrid images={galleryImages} />
      </section>
    </>
  );
}
