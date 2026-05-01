export interface Experience {
  id: string
  title: string
  location: string
  image: string
  priceFrom: number
  originalPrice?: number
  rating: number
  reviewCount: string
  soldCount: string
  tag: "adventure" | "culture" | "nature" | "wellness"
  badge?: string
}

export interface Testimonial {
  id: string
  name: string
  location: string
  avatar: string
  rating: number
  quote: string
  experience: string
}

export const experiences: Experience[] = [
  {
    id: "bali-atv",
    title: "Jungle ATV Adventure Ubud",
    location: "Payangan, Gianyar, Bali",
    image: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=800&q=80",
    priceFrom: 450000,
    originalPrice: 850000,
    rating: 4.9,
    reviewCount: "1.2k+",
    soldCount: "800+ sold",
    tag: "adventure",
    badge: "Best Seller",
  },
  {
    id: "kecak-dance",
    title: "Kecak Fire Dance at Uluwatu",
    location: "Uluwatu Temple, Bali",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    priceFrom: 350000,
    originalPrice: 600000,
    rating: 4.8,
    reviewCount: "900+",
    soldCount: "600+ sold",
    tag: "culture",
    badge: "Agency Pick",
  },
  {
    id: "nusa-penida",
    title: "Nusa Penida Full Day Tour",
    location: "Nusa Penida, Klungkung, Bali",
    image: "https://images.unsplash.com/photo-1537944434965-cf4679d1a598?w=800&q=80",
    priceFrom: 550000,
    originalPrice: 950000,
    rating: 4.9,
    reviewCount: "2k+",
    soldCount: "1.5k+ sold",
    tag: "nature",
    badge: "Top Rated",
  },
  {
    id: "raja-ampat",
    title: "Raja Ampat Snorkeling Paradise",
    location: "Waigeo, Raja Ampat, Papua Barat",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    priceFrom: 1200000,
    originalPrice: 2000000,
    rating: 5.0,
    reviewCount: "400+",
    soldCount: "300+ sold",
    tag: "nature",
    badge: "Agency Pick",
  },
  {
    id: "komodo-island",
    title: "Komodo Island Dragon Trek",
    location: "Labuan Bajo, Flores, NTT",
    image: "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=800&q=80",
    priceFrom: 850000,
    originalPrice: 1500000,
    rating: 4.8,
    reviewCount: "750+",
    soldCount: "500+ sold",
    tag: "adventure",
  },
  {
    id: "yogyakarta-heritage",
    title: "Yogyakarta Heritage Day Tour",
    location: "Yogyakarta, Java",
    image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=800&q=80",
    priceFrom: 400000,
    originalPrice: 750000,
    rating: 4.7,
    reviewCount: "1k+",
    soldCount: "700+ sold",
    tag: "culture",
  },
]

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Ahmad Rizki",
    location: "Jakarta",
    avatar: "AR",
    rating: 5,
    quote:
      "The Nusa Penida tour was absolutely breathtaking. Everything was perfectly organized — pickup was on time, guide was knowledgeable, and Kelingking Beach blew my mind. Will definitely book again!",
    experience: "Nusa Penida Full Day Tour",
  },
  {
    id: "t2",
    name: "Sari Dewi",
    location: "Surabaya",
    avatar: "SD",
    rating: 5,
    quote:
      "I was nervous about booking online but Nusantara made it so easy. The Kecak dance at sunset was magical — one of those experiences I'll remember forever. Highly recommend!",
    experience: "Kecak Fire Dance at Uluwatu",
  },
  {
    id: "t3",
    name: "Budi Santoso",
    location: "Bandung",
    avatar: "BS",
    rating: 5,
    quote:
      "Raja Ampat snorkeling with Nusantara was a dream come true. The team handled everything — ferry, equipment, guide. The coral reefs are out of this world. Worth every rupiah.",
    experience: "Raja Ampat Snorkeling Paradise",
  },
]

export const faqs = [
  {
    question: "What is Nusantara?",
    answer:
      "Nusantara is an Indonesian travel agency specializing in locally curated experiences. We work directly with local guides and partners across Bali, Komodo, Raja Ampat, and more — so you get authentic adventures at fair prices.",
  },
  {
    question: "How do I book an experience?",
    answer:
      "Click 'Book Now' on any experience card, pick your date and number of guests, and confirm. You'll receive an instant confirmation via email and WhatsApp. No waiting, no back-and-forth.",
  },
  {
    question: "Is my payment secure?",
    answer:
      "Yes. All payments are processed through encrypted, bank-grade infrastructure. We support major credit cards, bank transfers, and popular Indonesian e-wallets (GoPay, OVO, DANA).",
  },
  {
    question: "Can I change or cancel my booking?",
    answer:
      "We offer free rescheduling up to 48 hours before your experience starts. Cancellations made more than 72 hours in advance receive a full refund. Please contact us via WhatsApp for any changes.",
  },
  {
    question: "What's included in the experience price?",
    answer:
      "Each experience listing clearly shows what's included. Most include transport from your hotel, local guide, equipment, and entrance fees. Meals and personal expenses are usually not included unless stated.",
  },
  {
    question: "How do I contact support?",
    answer:
      "The fastest way is WhatsApp — our team typically responds within 15 minutes during operating hours (8 AM – 9 PM WIB). You can also email us at hello@nusantara.id.",
  },
]
