import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";
import Loader from "@/components/Loader";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const siteUrl = "https://royalstayhotel.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Royal Stay Hotel | Luxury Redefined",
    template: "%s | Royal Stay Hotel",
  },
  description:
    "Royal Stay Hotel offers a sanctuary of timeless elegance, impeccable service, and refined comfort. Book your luxury stay today.",
  keywords: ["luxury hotel", "Royal Stay Hotel", "5 star hotel", "luxury suites", "fine dining hotel"],
  openGraph: {
    title: "Royal Stay Hotel | Luxury Redefined",
    description:
      "A sanctuary of timeless elegance, impeccable service, and refined comfort.",
    url: siteUrl,
    siteName: "Royal Stay Hotel",
    images: [
      {
        url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Royal Stay Hotel | Luxury Redefined",
    description:
      "A sanctuary of timeless elegance, impeccable service, and refined comfort.",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${manrope.variable} font-body`}>
        <ThemeProvider>
          <Loader />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
