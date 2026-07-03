"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { hotelInfo } from "@/lib/data";

const links = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms & Suites" },
  { href: "/restaurant", label: "Restaurant" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const transparent = isHome && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        transparent
          ? "bg-transparent py-6"
          : "bg-white/90 py-3 shadow-sm backdrop-blur-lg dark:bg-primary/90"
      }`}
    >
      <nav className="container-xl flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span
            className={`font-display text-2xl font-semibold tracking-wide ${
              transparent ? "text-white" : "text-primary dark:text-white"
            }`}
          >
            Royal Stay
          </span>
          <span className="hidden text-[10px] uppercase tracking-widest2 text-accent sm:inline">
            Hotel
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-accent ${
                pathname === link.href
                  ? "text-accent"
                  : transparent
                  ? "text-white/90"
                  : "text-primary/80 dark:text-white/80"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${hotelInfo.phone}`}
            className={`flex items-center gap-2 text-sm ${
              transparent ? "text-white/90" : "text-primary/80 dark:text-white/80"
            }`}
          >
            <Phone size={15} className="text-accent" />
            {hotelInfo.phone}
          </a>
          <ThemeToggle dark={transparent} />
          <Link href="/booking" className="btn-primary py-2.5 px-6 text-xs">
            Book Now
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle dark={transparent} />
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
            className={transparent ? "text-white" : "text-primary dark:text-white"}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden bg-white dark:bg-primary lg:hidden"
          >
            <div className="container-xl flex flex-col gap-5 py-6">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-base font-medium ${
                    pathname === link.href ? "text-accent" : "text-primary dark:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/booking" className="btn-primary w-full">
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
