import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChefHat, UtensilsCrossed, Wine, CalendarCheck } from "lucide-react";
import RestaurantCard from "@/components/RestaurantCard";
import { dishes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Restaurant",
  description:
    "Discover the culinary artistry of Royal Stay Hotel's signature restaurant, featuring seasonal menus crafted by award-winning chefs.",
};

const categories = ["Starters", "Mains", "Desserts", "Beverages"] as const;

export default function RestaurantPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[60vh] min-h-[440px] items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop"
          alt="Royal Stay Hotel restaurant"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/65" />
        <div className="relative z-10 text-center text-white">
          <p className="eyebrow">Fine Dining</p>
          <h1 className="heading-xl mt-3">The Saffron Room</h1>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Contemporary global cuisine rooted in Indian flavor traditions, served under crystal chandeliers.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding container-xl grid items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Our Story</p>
          <h2 className="heading-lg mt-3">Culinary Artistry, Served with Soul</h2>
          <p className="mt-6 text-primary/65 dark:text-white/65">
            The Saffron Room brings together classic technique and bold seasonal ingredients, sourced daily
            from local farms and coastal markets. Every dish tells a story of craftsmanship — from the first
            course to the last.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-6 border-t border-primary/10 pt-8 dark:border-white/10">
            <div className="text-center">
              <ChefHat className="mx-auto text-accent" size={26} />
              <p className="mt-2 text-xs text-primary/60 dark:text-white/60">Award-Winning Chefs</p>
            </div>
            <div className="text-center">
              <UtensilsCrossed className="mx-auto text-accent" size={26} />
              <p className="mt-2 text-xs text-primary/60 dark:text-white/60">Seasonal Tasting Menus</p>
            </div>
            <div className="text-center">
              <Wine className="mx-auto text-accent" size={26} />
              <p className="mt-2 text-xs text-primary/60 dark:text-white/60">Curated Wine Pairings</p>
            </div>
          </div>
        </div>
        <div className="relative h-[420px] overflow-hidden rounded-2xl shadow-luxury">
          <Image
            src="https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1000&auto=format&fit=crop"
            alt="Chef plating a signature dish"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* Menu by category */}
      <section className="section-padding bg-primary/[0.03] dark:bg-white/[0.02]">
        <div className="container-xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">The Menu</p>
            <h2 className="heading-lg mt-3">Featured Dishes</h2>
          </div>

          {categories.map((cat) => {
            const items = dishes.filter((d) => d.category === cat);
            if (items.length === 0) return null;
            return (
              <div key={cat} className="mt-16">
                <h3 className="font-display text-2xl font-medium">{cat}</h3>
                <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((dish, i) => (
                    <RestaurantCard key={dish.id} dish={dish} index={i} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Chef Section */}
      <section className="section-padding container-xl grid items-center gap-14 lg:grid-cols-2">
        <div className="relative h-[420px] overflow-hidden rounded-2xl shadow-luxury lg:order-2">
          <Image
            src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=1000&auto=format&fit=crop"
            alt="Executive Chef"
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="eyebrow">Meet the Chef</p>
          <h2 className="heading-lg mt-3">Executive Chef Arjun Mehra</h2>
          <p className="mt-6 text-primary/65 dark:text-white/65">
            With over two decades of experience across Michelin-starred kitchens in Paris, Tokyo, and Mumbai,
            Chef Arjun brings a philosophy of restraint and precision to The Saffron Room — letting the finest
            seasonal ingredients speak for themselves.
          </p>
          <blockquote className="mt-6 border-l-2 border-accent pl-4 italic text-primary/70 dark:text-white/70">
            &ldquo;Great food is memory made edible. I want every guest to leave with a story, not just a meal.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="section-padding bg-primary text-center text-white">
        <div className="container-xl">
          <p className="eyebrow">Reserve a Table</p>
          <h2 className="heading-lg mt-3 text-white">An Evening to Remember Awaits</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/60">
            Tables are limited each evening to ensure an intimate, attentive dining experience.
          </p>
          <Link href="/contact" className="btn-primary mt-8 inline-flex">
            <CalendarCheck size={16} /> Reserve a Table
          </Link>
        </div>
      </section>
    </>
  );
}
