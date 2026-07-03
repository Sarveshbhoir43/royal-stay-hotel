export interface Room {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  size: number; // sq ft
  bed: string;
  occupancy: number;
  facilities: string[];
  images: string[];
}

export interface Amenity {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
  avatar: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  category: "Rooms" | "Dining" | "Spa" | "Exterior" | "Events";
  alt: string;
  width: number;
  height: number;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Starters" | "Mains" | "Desserts" | "Beverages";
  image: string;
  chefSpecial?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
}
