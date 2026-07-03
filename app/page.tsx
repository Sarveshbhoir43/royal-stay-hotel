import Image from "next/image";
import Link from "next/link";
import { Waves, Sparkles, UtensilsCrossed, ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import RoomCard from "@/components/RoomCard";
import AmenityCard from "@/components/AmenityCard";
import RestaurantCard from "@/components/RestaurantCard";
import TestimonialCard from "@/components/TestimonialCard";
import FAQ from "@/components/FAQ";
import Newsletter from "@/components/Newsletter";
import StatsSection from "@/components/StatsSection";
import GalleryPreview from "@/components/GalleryPreview";
import { rooms, amenities, dishes, testimonials, faqs, hotelInfo } from "@/lib/data";

export default function HomePage() {
  const featuredRooms = rooms.slice(0, 3);
  const featuredDishes = dishes.filter((d) => d.chefSpecial).slice(0, 3);

  return (
    <>
      <Hero />

      {/* Introduction */}
      <section className="section-padding container-xl grid items-center gap-14 lg:grid-cols-2">
        <div className="relative grid grid-cols-2 gap-4">
          <div className="relative mt-10 h-64 overflow-hidden rounded-2xl shadow-luxury">
            <Image
              src="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop"
              alt="Royal Stay Hotel lobby"
              fill
              className="object-cover"
              sizes="25vw"
            />
          </div>
          <div className="relative h-64 overflow-hidden rounded-2xl shadow-luxury">
            <Image
              src="https://images.unsplash.com/photo-1519449556851-5720b33024e7?q=80&w=800&auto=format&fit=crop"
              alt="Royal Stay Hotel spa"
              fill
              className="object-cover"
              sizes="25vw"
            />
          </div>
        </div>
        <div>
          <p className="eyebrow">Welcome to Royal Stay</p>
          <h2 className="heading-lg mt-3">A Legacy of Timeless Hospitality</h2>
          <p className="mt-6 text-primary/65 dark:text-white/65">{hotelInfo.description}</p>
          <div className="mt-8 grid grid-cols-3 gap-6 border-t border-primary/10 pt-8 dark:border-white/10">
            <div>
              <p className="font-display text-3xl font-semibold text-accent">47</p>
              <p className="mt-1 text-xs text-primary/50 dark:text-white/50">Years of Legacy</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-accent">182</p>
              <p className="mt-1 text-xs text-primary/50 dark:text-white/50">Rooms & Suites</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-accent">32</p>
              <p className="mt-1 text-xs text-primary/50 dark:text-white/50">Awards Won</p>
            </div>
          </div>
          <Link href="/contact" className="btn-dark mt-8 inline-flex">
            Discover Our Story <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="section-padding bg-primary/[0.03] dark:bg-white/[0.02]">
        <div className="container-xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Accommodation</p>
            <h2 className="heading-lg mt-3">Featured Rooms & Suites</h2>
            <p className="mt-4 text-primary/60 dark:text-white/60">
              Each room is a study in balance — where classic design meets modern indulgence.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredRooms.map((room, i) => (
              <RoomCard key={room.id} room={room} index={i} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/rooms" className="btn-dark">
              View All Rooms <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className="section-padding container-xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Hotel Amenities</p>
          <h2 className="heading-lg mt-3">Everything You Need, Effortlessly</h2>
          <p className="mt-4 text-primary/60 dark:text-white/60">
            World-class facilities designed around your comfort, from sunrise to midnight.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((amenity, i) => (
            <AmenityCard key={amenity.id} amenity={amenity} index={i} />
          ))}
        </div>
      </section>

      {/* Restaurant Preview */}
      <section className="section-padding bg-primary text-white">
        <div className="container-xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Fine Dining</p>
            <h2 className="heading-lg mt-3 text-white">A Taste of Culinary Artistry</h2>
            <p className="mt-4 text-white/60">
              Four distinct restaurants, one philosophy — ingredients sourced with care, plated with precision.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {featuredDishes.map((dish, i) => (
              <RestaurantCard key={dish.id} dish={dish} index={i} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/restaurant" className="btn-primary">
              <UtensilsCrossed size={16} /> Explore Restaurant
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Gallery Preview */}
      <GalleryPreview />

      {/* Testimonials */}
      <section id="testimonials" className="section-padding container-xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Guest Stories</p>
          <h2 className="heading-lg mt-3">What Our Guests Say</h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-padding bg-primary/[0.03] dark:bg-white/[0.02]">
        <div className="container-xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Good to Know</p>
            <h2 className="heading-lg mt-3">Frequently Asked Questions</h2>
          </div>
          <div className="mt-14">
            <FAQ items={faqs} />
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
