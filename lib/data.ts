import { Room, Amenity, Testimonial, GalleryImage, Dish, FAQItem, Stat } from "@/types";

export const hotelInfo = {
  name: "Royal Stay Hotel",
  tagline: "Where Grandeur Meets Grace",
  description:
    "Nestled in the heart of the city, Royal Stay Hotel is a sanctuary of timeless elegance, impeccable service, and refined comfort. For three generations, we have welcomed travelers seeking an experience that transcends the ordinary.",
  address: "12 Marine Parade, Colaba, Mumbai, Maharashtra 400001",
  phone: "+91 22 6789 1234",
  whatsapp: "912267891234",
  email: "reservations@royalstayhotel.com",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120972.0!2d72.8!3d18.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDU2JzAwLjAiTiA3MsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1710000000000",
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    youtube: "https://youtube.com",
  },
};

export const rooms: Room[] = [
  {
    id: "1",
    slug: "heritage-deluxe",
    name: "Heritage Deluxe Room",
    tagline: "Classic elegance with modern comfort",
    description:
      "Our Heritage Deluxe rooms blend colonial-era architecture with contemporary amenities, featuring hand-carved furniture, marble bathrooms, and views of our manicured gardens.",
    price: 12500,
    size: 420,
    bed: "King Bed",
    occupancy: 2,
    facilities: ["Free Wi-Fi", "Marble Bathroom", "Rain Shower", "Mini Bar", "Garden View", "24/7 Room Service"],
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "2",
    slug: "royal-suite",
    name: "Royal Suite",
    tagline: "A residence within a hotel",
    description:
      "The Royal Suite offers a separate living room, private dining area, and panoramic sea-facing balcony — designed for guests who expect nothing less than perfection.",
    price: 28900,
    size: 850,
    bed: "King Bed + Sofa Bed",
    occupancy: 3,
    facilities: ["Private Balcony", "Butler Service", "Jacuzzi", "Living Room", "Sea View", "Complimentary Breakfast"],
    images: [
      "https://images.unsplash.com/photo-1590073242678-70ee3fc28f8e?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "3",
    slug: "executive-club",
    name: "Executive Club Room",
    tagline: "Refined space for the modern traveler",
    description:
      "Designed for business and leisure alike, the Executive Club Room includes access to our exclusive Club Lounge with complimentary breakfast, evening cocktails, and a dedicated concierge.",
    price: 16800,
    size: 480,
    bed: "Queen Bed",
    occupancy: 2,
    facilities: ["Club Lounge Access", "Work Desk", "Free Wi-Fi", "City View", "Evening Cocktails", "Express Checkout"],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "4",
    slug: "presidential-penthouse",
    name: "Presidential Penthouse",
    tagline: "The pinnacle of Royal Stay hospitality",
    description:
      "Occupying the entire top floor, the Presidential Penthouse features a private pool, home theatre, personal chef service, and 360-degree views of the city skyline.",
    price: 65000,
    size: 2100,
    bed: "2 King Beds",
    occupancy: 6,
    facilities: ["Private Pool", "Personal Chef", "Home Theatre", "Panoramic View", "Private Elevator", "Helipad Access"],
    images: [
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "5",
    slug: "garden-view-twin",
    name: "Garden View Twin Room",
    tagline: "Serenity surrounded by greenery",
    description:
      "Perfect for friends or family, our Garden View Twin rooms open onto a private courtyard filled with frangipani trees and the gentle sound of a stone fountain.",
    price: 10200,
    size: 380,
    bed: "2 Twin Beds",
    occupancy: 2,
    facilities: ["Garden View", "Free Wi-Fi", "Tea/Coffee Maker", "Daily Housekeeping", "Reading Nook"],
    images: [
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "6",
    slug: "ocean-terrace-suite",
    name: "Ocean Terrace Suite",
    tagline: "Wake up to the sound of the sea",
    description:
      "A wraparound terrace, plunge pool, and uninterrupted ocean views make this suite the most requested address in the hotel.",
    price: 34500,
    size: 950,
    bed: "King Bed",
    occupancy: 3,
    facilities: ["Plunge Pool", "Ocean View", "Private Terrace", "Butler Service", "Minibar", "Bluetooth Sound System"],
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=1200&auto=format&fit=crop",
    ],
  },
];

export const amenities: Amenity[] = [
  { id: "1", title: "Infinity Pool", description: "A sky-high infinity pool overlooking the skyline, open year-round.", icon: "Waves" },
  { id: "2", title: "Serenity Spa", description: "Full-service spa with signature Ayurvedic and Balinese treatments.", icon: "Sparkles" },
  { id: "3", title: "Fitness Studio", description: "24-hour state-of-the-art fitness studio with personal trainers on call.", icon: "Dumbbell" },
  { id: "4", title: "Fine Dining", description: "Four in-house restaurants helmed by award-winning chefs.", icon: "UtensilsCrossed" },
  { id: "5", title: "Valet Parking", description: "Complimentary valet parking with dedicated concierge service.", icon: "Car" },
  { id: "6", title: "Business Centre", description: "Fully-equipped meeting rooms and a private business lounge.", icon: "Briefcase" },
  { id: "7", title: "Airport Transfer", description: "Luxury chauffeur-driven airport pickup and drop-off.", icon: "Plane" },
  { id: "8", title: "Kids' Club", description: "Supervised activities and play areas designed for younger guests.", icon: "Baby" },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ananya Rao",
    location: "Bengaluru, India",
    rating: 5,
    quote:
      "From the moment we arrived, every detail felt considered. The Royal Suite was breathtaking and the staff anticipated our every need without ever being intrusive.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "2",
    name: "James Whitfield",
    location: "London, UK",
    rating: 5,
    quote:
      "Easily the finest hotel I've stayed at in the last decade. The restaurant alone is worth the trip, and the spa is a genuine sanctuary.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "3",
    name: "Priya Nair",
    location: "Dubai, UAE",
    rating: 5,
    quote:
      "We celebrated our anniversary at Royal Stay and it exceeded every expectation. The Ocean Terrace Suite views are simply unforgettable.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "4",
    name: "Marco Bellini",
    location: "Milan, Italy",
    rating: 4,
    quote:
      "Impeccable service, a genuinely thoughtful concierge team, and a level of quiet luxury that's rare to find today.",
    avatar: "https://images.unsplash.com/photo-1607346256330-dee7af15f7c5?q=80&w=200&auto=format&fit=crop",
  },
];

export const galleryImages: GalleryImage[] = [
  { id: "1", src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1200&auto=format&fit=crop", category: "Rooms", alt: "Heritage Deluxe Room interior", width: 1200, height: 900 },
  { id: "2", src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop", category: "Exterior", alt: "Hotel exterior at dusk", width: 1200, height: 1500 },
  { id: "3", src: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1200&auto=format&fit=crop", category: "Dining", alt: "Fine dining table setting", width: 1200, height: 900 },
  { id: "4", src: "https://images.unsplash.com/photo-1519449556851-5720b33024e7?q=80&w=1200&auto=format&fit=crop", category: "Spa", alt: "Spa treatment room", width: 1200, height: 1400 },
  { id: "5", src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200&auto=format&fit=crop", category: "Rooms", alt: "Ocean Terrace Suite", width: 1200, height: 900 },
  { id: "6", src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop", category: "Exterior", alt: "Infinity pool at sunset", width: 1200, height: 900 },
  { id: "7", src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop", category: "Events", alt: "Ballroom set up for an event", width: 1200, height: 1300 },
  { id: "8", src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1200&auto=format&fit=crop", category: "Dining", alt: "Chef plating a dish", width: 1200, height: 900 },
  { id: "9", src: "https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1200&auto=format&fit=crop", category: "Rooms", alt: "Royal Suite living area", width: 1200, height: 1500 },
  { id: "10", src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1200&auto=format&fit=crop", category: "Spa", alt: "Spa relaxation lounge", width: 1200, height: 900 },
  { id: "11", src: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1200&auto=format&fit=crop", category: "Rooms", alt: "Garden View Twin Room", width: 1200, height: 900 },
  { id: "12", src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop", category: "Events", alt: "Poolside evening event", width: 1200, height: 1400 },
];

export const dishes: Dish[] = [
  { id: "1", name: "Saffron Prawn Tartare", description: "Tiger prawns, saffron emulsion, citrus pearls, micro greens.", price: 950, category: "Starters", image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?q=80&w=800&auto=format&fit=crop" },
  { id: "2", name: "Charred Burrata", description: "Heirloom tomatoes, basil oil, aged balsamic, toasted focaccia.", price: 780, category: "Starters", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=800&auto=format&fit=crop" },
  { id: "3", name: "Butter-Poached Lobster", description: "Maine lobster, brown butter, sea asparagus, lobster jus.", price: 2450, category: "Mains", image: "https://images.unsplash.com/photo-1533630019255-3f9f2f4c9f7a?q=80&w=800&auto=format&fit=crop", chefSpecial: true },
  { id: "4", name: "Slow-Roasted Duck Breast", description: "Five-spice glaze, sweet potato purée, cherry jus.", price: 1980, category: "Mains", image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=800&auto=format&fit=crop" },
  { id: "5", name: "Truffle Wild Mushroom Risotto", description: "Arborio rice, black truffle, aged parmesan, porcini foam.", price: 1650, category: "Mains", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop", chefSpecial: true },
  { id: "6", name: "Valrhona Chocolate Fondant", description: "Molten dark chocolate, salted caramel, vanilla bean ice cream.", price: 690, category: "Desserts", image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800&auto=format&fit=crop" },
  { id: "7", name: "Saffron Pistachio Kulfi", description: "Traditional Indian ice cream, candied rose petals, pistachio crumble.", price: 590, category: "Desserts", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=800&auto=format&fit=crop" },
  { id: "8", name: "Royal Signature Martini", description: "Infused gin, elderflower, saffron bitters, gold leaf.", price: 850, category: "Beverages", image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=800&auto=format&fit=crop" },
  { id: "9", name: "Estate Darjeeling Tea Service", description: "First-flush Darjeeling, silver tray presentation, house pastries.", price: 650, category: "Beverages", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800&auto=format&fit=crop" },
];

export const faqs: FAQItem[] = [
  { id: "1", question: "What time is check-in and check-out?", answer: "Check-in begins at 2:00 PM and check-out is at 12:00 PM. Early check-in and late check-out can be arranged based on availability." },
  { id: "2", question: "Is breakfast included in the room rate?", answer: "Complimentary breakfast is included with our Executive Club, Royal Suite, and Presidential Penthouse bookings. Other room categories may add breakfast at booking." },
  { id: "3", question: "Do you offer airport transfers?", answer: "Yes, we offer complimentary chauffeur-driven airport transfers for guests staying in our Suite and Penthouse categories, and paid transfers for all other guests." },
  { id: "4", question: "Is parking available on-site?", answer: "Yes, we provide complimentary valet parking for all in-house guests, along with secure long-term parking on request." },
  { id: "5", question: "What is your cancellation policy?", answer: "Reservations can be cancelled free of charge up to 48 hours before check-in. Cancellations within 48 hours are subject to a one-night charge." },
  { id: "6", question: "Are pets allowed at the hotel?", answer: "We welcome well-behaved pets under 15kg in select Garden View and Deluxe rooms, subject to prior notice and an additional cleaning fee." },
];

export const stats: Stat[] = [
  { id: "1", label: "Years of Legacy", value: 47 },
  { id: "2", label: "Luxury Rooms & Suites", value: 182 },
  { id: "3", label: "Guest Satisfaction", value: 98, suffix: "%" },
  { id: "4", label: "Awards Won", value: 32 },
];

export const roomTypeOptions = rooms.map((r) => ({ value: r.slug, label: r.name }));
