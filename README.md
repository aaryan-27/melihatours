# Meliha Tour & Travels

Premium, cinematic, conversion-focused tourism website for **Meliha Tour & Travels** — a Kashmir-based travel company.

## Tech Stack
- React 18 + Vite
- Tailwind CSS (with a luxury design system)
- Framer Motion (animations & parallax)
- React Router DOM (SPA routing)
- React Helmet Async (SEO + JSON-LD)
- React CountUp + Intersection Observer (animated counters)
- Swiper.js (sliders/carousels)
- Lucide React (icons)
- GSAP (available, not required for core flows)

## Brand
- Phone / WhatsApp: **6005774054**
- Instagram: [@meliha_tour.n.travel](https://www.instagram.com/meliha_tour.n.travel/) • [@ox_mehraj_wani_](https://www.instagram.com/ox_mehraj_wani_/)

## Getting Started
```bash
npm install
npm run dev
```
Then open http://localhost:5173

```bash
npm run build   # production build
npm run preview # preview build
```

## Pages
- `/` Home (cinematic hero, counters, packages, destinations, houseboats, testimonials, instagram, CTA)
- `/about` Our Story (timeline + founder)
- `/packages` Filterable package grid
- `/packages/:slug` Dynamic package details (itinerary, inclusions, gallery, FAQ, inquiry)
- `/honeymoon` `/family` `/luxury` `/budget` Themed category pages
- `/houseboats` Dal Lake houseboat showcase
- `/car-rental` Fleet rental
- `/gallery` Filterable masonry gallery with lightbox
- `/blog` Blog listing with featured + sidebar
- `/contact` Contact form + map + WhatsApp + call CTAs

## WhatsApp Integration
All inquiry forms compose a structured message and open WhatsApp at `https://wa.me/916005774054`. Logic lives in `src/utils/whatsapp.js`.

## Logo
Place the brand logo at `/public/logo.png` and `/src/assets/logo.png` (already wired).
