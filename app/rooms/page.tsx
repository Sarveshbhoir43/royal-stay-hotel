import type { Metadata } from "next";
import Image from "next/image";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/lib/data";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Explore Royal Stay Hotel's collection of luxury rooms and suites, each designed with refined comfort and timeless elegance.",
};

export default function RoomsPage() {
  return (
    <>
      <section className="relative flex h-[50vh] min-h-[380px] items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1590073242678-70ee3fc28f8e?q=80&w=1600&auto=format&fit=crop"
          alt="Royal Stay Hotel rooms"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative z-10 text-center text-white">
          <p className="eyebrow">Accommodation</p>
          <h1 className="heading-xl mt-3">Rooms & Suites</h1>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Six distinct room categories, each thoughtfully designed for a different kind of stay.
          </p>
        </div>
      </section>

      <section className="section-padding container-xl">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
