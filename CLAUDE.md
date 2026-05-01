# Tourism Agency — CLAUDE.md

This file provides context and conventions for Claude Code when working on this project.

---

## Project Overview

A **tourism agency landing page** built to showcase destinations and services to clients. The current phase is a static landing page (client demo). Future phases will include an online reservation system and payment processing.

**Live demo goal:** Show the client a polished, responsive website before full development begins.

---

## Design Reference — SatuSatu

Use **https://satusatu.com/en-US** as the primary visual and UX reference for this project. It is a real Indonesian tourism/experience booking platform. Study it closely before building any section.

### What to reference from SatuSatu

**Hero section**
- Large, bold headline with a clear value proposition ("Experience Indonesia, The Local Way!")
- Subheadline that explains what makes them different (locally curated, instant booking)
- Horizontal scrollable banner of featured experiences with real images — replicate this carousel/banner layout

**Experience / Destination Cards**
- Card layout: full-bleed image on top, location label, experience name, rating + review count, sold count, price (with original price crossed out + discount % badge)
- "Locally Curated" badge on cards — replicate this trust signal with our own agency label
- Pricing shown as `From IDR X,XXX,XXX` with strikethrough original price
- Discount percentage badge (e.g. `-53%`) in a contrasting color on the card image

**Trust signals bar**
- Horizontal strip below the hero: "Curated by locals", "Dedicated support", "Welcoming gift" — replicate this with our own 3 trust points, using small icons + short labels

**Why Us / USP section**
- 3-column layout: Instant booking, Locally curated, Easy payments
- Each USP has an illustration/icon, a short title, and a one-sentence description
- Keep it light and airy — white background, generous spacing

**FAQ section**
- Simple accordion layout
- Questions SatuSatu covers (adapt for our agency):
  - What is [Agency Name]?
  - How do I book an experience?
  - Is my payment secure?
  - Can I change my booking date?
  - How do I contact support?

**Footer / Contact**
- WhatsApp as a support channel (very common in Indonesian market)
- Email support contact
- Clean, minimal footer

### Tone & Copy Style
- Friendly, warm, and confident — not corporate
- Short, punchy headlines ("Discover authentic Bali experiences")
- Reassure the user: instant confirmation, local expertise, secure payment
- Use "From IDR X" pricing format for all experience cards
- Indonesian destinations as primary focus: Bali, Komodo, Raja Ampat, Nusa Penida, Lombok, Labuan Bajo

### What NOT to copy
- Do not copy SatuSatu's logo, brand name, or exact copy
- Do not reproduce their images — use Unsplash/Cloudinary placeholders
- The layout is a reference, not a template — make it distinct with our own design tokens and typography from Google Stitch

---

## Tech Stack

| Layer | Tool | Notes |
|---|---|---|
| Framework | Next.js 14 (App Router) | TypeScript, file-based routing |
| Styling | Tailwind CSS | Design tokens from Google Stitch |
| UI Components | shadcn/ui + 21st.dev | Use 21st.dev MCP to find/install components |
| Animations | Framer Motion | Scroll-triggered, entrance animations |
| Icons | Lucide React | Consistent icon set |
| Deployment | Vercel | Free tier, auto-deploy from main branch |
| Images | Cloudinary | Optimized destination photos |

**Future (Phase 2):**
- Supabase — database, auth, API for bookings
- Stripe — payment processing (supports IDR)

---

## Design System

Design tokens are generated from **Google Stitch** and applied via Tailwind config. Always use CSS variables / Tailwind tokens — never hardcode hex colors or font sizes.

```
Primary color:   --color-primary    (warm coral/sunset tone)
Accent color:    --color-accent     (ocean teal)
Background:      --color-bg         (off-white / warm neutral)
Text primary:    --color-text       (dark charcoal)
Heading font:    font-heading       (display / serif-ish)
Body font:       font-body          (clean sans-serif)
```

All spacing uses Tailwind's scale. Sections use `py-16 md:py-24` vertical rhythm.

---

## Project Structure

```
tourism-agency/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Main landing page — assembles all sections
│   └── globals.css         # Tailwind base + CSS variables from Stitch
├── components/
│   ├── sections/           # Full-page sections (Hero, Destinations, etc.)
│   │   ├── Hero.tsx
│   │   ├── FeaturedDestinations.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Newsletter.tsx
│   │   └── Footer.tsx
│   ├── ui/                 # shadcn/ui + 21st.dev installed components
│   └── shared/             # Reusable small components (DestinationCard, etc.)
├── lib/
│   ├── data.ts             # Static mock data (destinations, testimonials)
│   └── utils.ts            # cn() helper, shared utilities
├── public/
│   └── images/             # Local fallback images
├── tailwind.config.ts      # Design tokens from Google Stitch here
└── CLAUDE.md               # This file
```

---

## Sections — Landing Page

Build these sections in order. Each lives in `components/sections/`.

### 1. Hero
- Full-bleed background image (Cloudinary URL or local)
- Headline + subheadline + "Explore Now" CTA button
- Animated entrance: fade up with Framer Motion
- Overlay gradient for text legibility

### 2. Featured Destinations
- 6 destination cards in a responsive grid (1 → 2 → 3 cols)
- Each card: full-bleed image, location label, experience name, star rating + review count, sold count badge, price (`From IDR X,XXX,XXX`), strikethrough original price + discount % badge
- "Agency Pick" or "Locally Curated" trust badge overlaid on the card image (top-left)
- Hover: subtle scale + shadow
- Reference: SatuSatu's catalog cards at https://satusatu.com/en-US
- Data from `lib/data.ts`

### 3. How It Works
- 3 steps: Choose → Book → Travel
- Icon + number + title + short description per step
- Horizontal layout on desktop, stacked on mobile

### 4. Testimonials
- 3 customer reviews
- Avatar (initials fallback), name, location, star rating, quote
- Soft card style

### 5. Newsletter Signup
- Email input + "Get Deals" button
- Simple, centered layout
- No backend needed now — just UI (wire up in Phase 2)

### 6. Footer
- Logo + tagline
- Nav links: Destinations, About, Contact
- Social icons (Instagram, Facebook, WhatsApp)
- Copyright line

---

## Component Conventions

- **All components are React functional components** with TypeScript props interfaces
- **Use `cn()` from `lib/utils`** for conditional class merging (from shadcn/ui setup)
- **Animations:** Wrap with `motion.div` from Framer Motion. Use `whileInView` + `viewport={{ once: true }}` for scroll-triggered reveals
- **Images:** Use Next.js `<Image>` component — never a bare `<img>` tag
- **No inline styles** — all styling through Tailwind classes

```tsx
// Animation pattern to use consistently
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
}

<motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
  ...
</motion.div>
```

---

## Mock Data (lib/data.ts)

Use realistic Indonesian tourism experiences modelled after SatuSatu's catalog. Each item should feel real and specific.

```ts
// Experiences to include (Phase 1 mock data):
// Bali ATV Adventure, Kecak Fire Dance Uluwatu, Nusa Penida Day Tour,
// Raja Ampat Snorkeling, Komodo Island Trip, Yogyakarta Heritage Tour

interface Experience {
  id: string
  title: string               // e.g. "Dadi Bali Jungle ATV Adventure"
  location: string            // e.g. "Payangan, Gianyar, Bali"
  image: string               // Cloudinary or Unsplash URL
  priceFrom: number           // in IDR, e.g. 450000
  originalPrice?: number      // if discounted, show strikethrough
  rating: number              // e.g. 4.9
  reviewCount: string         // e.g. "100+" or "1k+"
  soldCount: string           // e.g. "500+ sold"
  tag: "adventure" | "culture" | "nature" | "wellness" | "transfer"
  badge?: string              // e.g. "Agency Pick", "Best Seller"
}
```

Format prices with `Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' })` — displays as `Rp 450.000`.

---

## Naming Conventions

| Type | Convention | Example |
|---|---|---|
| Components | PascalCase | `DestinationCard.tsx` |
| Hooks | camelCase + `use` prefix | `useScrollAnimation.ts` |
| Utilities | camelCase | `formatPrice.ts` |
| CSS classes | Tailwind only | `className="text-lg font-heading"` |
| Constants | SCREAMING_SNAKE | `MAX_FEATURED_DESTINATIONS` |

---

## Commands

```bash
# Development
npm run dev          # Start dev server at localhost:3000

# Build & check
npm run build        # Production build
npm run lint         # ESLint check
npm run type-check   # TypeScript check (tsc --noEmit)

# Deploy
vercel               # Deploy to Vercel (first time)
vercel --prod        # Deploy to production
```

---

## 21st.dev MCP Usage

When searching for components via the 21st.dev MCP, prefer:
- Hero sections with background image support
- Card components with image + metadata layout
- Minimal, clean aesthetic (avoid heavy glassmorphism)
- Components that work with Tailwind CSS

Always adapt installed components to use the project's design tokens (color variables, fonts) rather than their default styles.

---

## Responsive Breakpoints (Tailwind defaults)

| Breakpoint | Width | Usage |
|---|---|---|
| (mobile default) | < 640px | Single column, stacked layout |
| `sm` | 640px | Minor tweaks |
| `md` | 768px | 2-column grids, horizontal nav |
| `lg` | 1024px | 3-column destination grid |
| `xl` | 1280px | Max content width: `max-w-7xl mx-auto` |

---

## Phase 2 Notes (Future)

When adding reservations and payments, the plan is:
- **Supabase** for `bookings` and `users` tables, row-level security
- **Stripe Checkout** for payment, redirect flow (not embedded)
- **Booking form** per destination: dates, number of guests, contact info
- **IDR currency** — Stripe supports `idr` natively
- **Email confirmations** via Supabase Edge Functions + Resend

Do not build any of this in Phase 1. Keep the "Book Now" CTAs as anchor links or placeholder buttons.

---

## Do's and Don'ts

**Do:**
- Keep all sections in `components/sections/` — one file per section
- Use Framer Motion for all entrance animations
- Use Next.js `<Image>` with `priority` on the hero image
- Keep `app/page.tsx` clean — just imports and section composition

**Don't:**
- Don't add a backend or API routes in Phase 1
- Don't hardcode colors — always use Tailwind tokens
- Don't install heavy libraries without checking if shadcn/ui or 21st.dev already covers it
- Don't use `any` TypeScript type — define proper interfaces in the component file

---

*Last updated: Phase 1 — Landing page demo*
