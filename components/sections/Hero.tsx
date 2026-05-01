"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import type { Transition } from "framer-motion"
import { ArrowDown, Star } from "lucide-react"

const HERO_IMAGE = "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1920&q=85"

const fadeUp = (delay = 0) => ({
  initial: { y: 20 },
  animate: { y: 0 },
  transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] } as Transition,
})

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src={HERO_IMAGE}
        alt="Bali rice terraces"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/60 via-accent/40 to-accent/70" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          {...fadeUp(0.1)}
          className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 text-white text-sm font-medium px-4 py-2 rounded-full mb-6"
        >
          <Star size={14} className="fill-amber-400 text-amber-400" />
          <span>Trusted by 10,000+ travelers across Indonesia</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.2)}
          className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-6"
        >
          Discover the{" "}
          <span className="relative">
            <span className="relative z-10">Real Indonesia</span>
            <span className="absolute bottom-1 left-0 right-0 h-3 bg-primary/50 -z-0 rounded" />
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          {...fadeUp(0.35)}
          className="text-white/85 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          From hidden Bali rice terraces to untouched Raja Ampat coral reefs —
          locally curated experiences with instant booking and dedicated support.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.5)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#experiences"
            className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white font-semibold text-base px-8 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5"
          >
            Explore Experiences
          </a>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto border-2 border-white/50 hover:border-white text-white font-semibold text-base px-8 py-3.5 rounded-xl transition-all hover:bg-white/10 backdrop-blur-sm"
          >
            How It Works
          </a>
        </motion.div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { value: "50+", label: "Destinations" },
            { value: "10k+", label: "Happy travelers" },
            { value: "4.9★", label: "Average rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold text-white font-heading">{stat.value}</p>
              <p className="text-xs text-white/70 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#trust-bar"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/60 hover:text-white/90 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </a>
    </section>
  )
}
