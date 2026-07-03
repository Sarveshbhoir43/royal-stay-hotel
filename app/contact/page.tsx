import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Youtube } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import ContactForm from "@/components/ContactForm";
import { hotelInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Royal Stay Hotel for reservations, events, and general inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative flex h-[40vh] min-h-[300px] items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1600&auto=format&fit=crop"
          alt="Royal Stay Hotel entrance"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative z-10 text-center text-white">
          <p className="eyebrow">Get in Touch</p>
          <h1 className="heading-xl mt-3">Contact Us</h1>
        </div>
      </section>

      <section className="section-padding container-xl grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="heading-md">We&apos;d Love to Hear From You</h2>
          <p className="mt-4 text-primary/60 dark:text-white/60">
            Whether you have a question about a reservation, an upcoming event, or simply want to say hello —
            our concierge team responds within 24 hours.
          </p>

          <ul className="mt-8 space-y-5">
            <li className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <MapPin size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Address</p>
                <p className="text-sm text-primary/60 dark:text-white/60">{hotelInfo.address}</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Phone size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Phone</p>
                <a href={`tel:${hotelInfo.phone}`} className="text-sm text-primary/60 dark:text-white/60">
                  {hotelInfo.phone}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Mail size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Email</p>
                <a href={`mailto:${hotelInfo.email}`} className="text-sm text-primary/60 dark:text-white/60">
                  {hotelInfo.email}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Clock size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold">Front Desk</p>
                <p className="text-sm text-primary/60 dark:text-white/60">Available 24 hours</p>
              </div>
            </li>
          </ul>

          <div className="mt-8 flex gap-3">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 text-primary/70 transition-colors hover:border-accent hover:text-accent dark:border-white/15 dark:text-white/70"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          <a
            href={`https://wa.me/${hotelInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            <FaWhatsapp size={18} /> Chat on WhatsApp
          </a>
        </div>

        <ContactForm />
      </section>

      <section className="container-xl pb-24">
        <div className="h-96 w-full overflow-hidden rounded-2xl shadow-luxury">
          <iframe
            src={hotelInfo.mapEmbed}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Royal Stay Hotel location"
          />
        </div>
      </section>
    </>
  );
}
