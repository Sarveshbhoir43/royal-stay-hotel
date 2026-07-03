# Royal Stay Hotel — Luxury Hotel Website

A premium, production-quality hotel website built with Next.js 15 (App Router), TypeScript,
Tailwind CSS, and Framer Motion.

## 1. Installation

```bash
# 1. Unzip the project and move into it
cd royal-stay-hotel

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Visit **http://localhost:3000** to view the site.

## 2. Folder Structure

```
royal-stay-hotel/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata, global chrome
│   ├── globals.css         # Tailwind layer + design tokens
│   ├── page.tsx             # Home page
│   ├── sitemap.ts           # Auto-generated sitemap
│   ├── robots.ts            # robots.txt config
│   ├── rooms/page.tsx
│   ├── restaurant/page.tsx
│   ├── gallery/page.tsx
│   ├── contact/page.tsx
│   └── booking/page.tsx
├── components/
│   ├── Navbar.tsx  Hero.tsx  Footer.tsx
│   ├── RoomCard.tsx  FeatureCard.tsx  AmenityCard.tsx
│   ├── RestaurantCard.tsx  TestimonialCard.tsx
│   ├── GalleryGrid.tsx  GalleryImage.tsx  GalleryPreview.tsx
│   ├── FAQ.tsx  Newsletter.tsx  StatsSection.tsx
│   ├── BookingForm.tsx  ContactForm.tsx
│   ├── ThemeToggle.tsx  ThemeProvider.tsx
│   ├── ScrollToTop.tsx  ScrollProgress.tsx  Loader.tsx
├── lib/
│   ├── data.ts              # Dummy content: rooms, dishes, testimonials, gallery, FAQs
│   └── utils.ts              # cn() + formatCurrency() helpers
├── types/
│   └── index.ts              # Shared TypeScript interfaces
├── public/
│   └── images/
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── package.json
```

## 3. npm Commands

| Command           | Description                        |
|--------------------|------------------------------------|
| `npm run dev`      | Start local dev server              |
| `npm run build`    | Create a production build           |
| `npm run start`    | Serve the production build          |
| `npm run lint`     | Run ESLint                          |

## 4. Deployment to Vercel

**Option A — Vercel CLI**
```bash
npm i -g vercel
vercel login
vercel        # deploy a preview
vercel --prod # deploy to production
```

**Option B — Git integration**
1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no configuration needed.
4. Click **Deploy**.

No environment variables are required for the current build since it uses static dummy data.
When you connect a real backend (see below), add secrets under
**Project Settings → Environment Variables** on Vercel.

## 5. Notes on Images

All imagery is pulled live from Unsplash via `next/image` remote patterns
(configured in `next.config.js`). For production, download and self-host the
final selects in `/public/images` and swap the URLs in `lib/data.ts` for
faster, more reliable loads.

## 6. Suggested Future Upgrades

- **Payment integration** — Stripe or Razorpay checkout on the Booking page for deposits/full payment.
- **Authentication** — NextAuth.js for guest accounts, saved bookings, and loyalty points.
- **Admin dashboard** — a protected `/admin` route to manage rooms, pricing, and availability.
- **Room management** — connect `lib/data.ts` to a real database (PostgreSQL/Supabase/Prisma) instead of static arrays.
- **Booking management** — a bookings table with status tracking (pending/confirmed/cancelled), plus email confirmations (Resend/SendGrid).
- **Real-time availability** — calendar-based date blocking per room type.
- **Reviews system** — allow verified guests to submit reviews, feeding the Testimonials section.
- **Multi-language support** — next-intl for international guests.
- **CMS integration** — Sanity or Contentful so hotel staff can edit content without code changes.
