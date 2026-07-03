import Link from "next/link";
import { Instagram, Facebook, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";
import { hotelInfo } from "@/lib/data";

const exploreLinks = [
  { href: "/rooms", label: "Rooms & Suites" },
  { href: "/restaurant", label: "Restaurant" },
  { href: "/gallery", label: "Gallery" },
  { href: "/booking", label: "Book a Stay" },
];

const guestLinks = [
  { href: "/contact", label: "Contact Us" },
  { href: "/#faq", label: "FAQs" },
  { href: "/#testimonials", label: "Guest Reviews" },
  { href: "/#amenities", label: "Amenities" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white/80">
      <div className="container-xl grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-display text-2xl text-white">Royal Stay Hotel</h3>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            {hotelInfo.description}
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { icon: Instagram, href: hotelInfo.socials.instagram },
              { icon: Facebook, href: hotelInfo.socials.facebook },
              { icon: Twitter, href: hotelInfo.socials.twitter },
              { icon: Youtube, href: hotelInfo.socials.youtube },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-accent hover:text-accent"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest2 text-accent">Explore</h4>
          <ul className="space-y-3 text-sm">
            {exploreLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest2 text-accent">Guest Services</h4>
          <ul className="space-y-3 text-sm">
            {guestLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest2 text-accent">Get in Touch</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
              <span>{hotelInfo.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="shrink-0 text-accent" />
              <a href={`tel:${hotelInfo.phone}`}>{hotelInfo.phone}</a>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="shrink-0 text-accent" />
              <a href={`mailto:${hotelInfo.email}`}>{hotelInfo.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-xl flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} Royal Stay Hotel. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-accent">Privacy Policy</Link>
            <Link href="#" className="hover:text-accent">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
