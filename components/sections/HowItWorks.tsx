"use client"

import { motion } from "framer-motion"
import { Search, CalendarCheck, Plane } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Choose Your Experience",
    desc: "Browse our curated collection of authentic Indonesian adventures. Filter by destination, type, or budget.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Book Instantly",
    desc: "Pick your date and number of guests, confirm your booking — and receive an instant confirmation on WhatsApp and email.",
  },
  {
    number: "03",
    icon: Plane,
    title: "Travel & Enjoy",
    desc: "Show up and let our local team take care of everything. Transport, guides, equipment — all sorted.",
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ y: 24 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
            Simple Process
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">
            From browsing to boarding — your whole experience sorted in under 5 minutes.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20" />

          {steps.map(({ number, icon: Icon, title, desc }, i) => (
            <motion.div
              key={number}
              initial={{ y: 32 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative flex flex-col items-center text-center"
            >
              {/* Icon circle */}
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-2xl bg-white shadow-md flex items-center justify-center border border-border">
                  <Icon size={28} className="text-primary" />
                </div>
                <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>

              <h3 className="font-heading font-bold text-xl text-foreground mb-3">{title}</h3>
              <p className="text-muted-foreground leading-relaxed max-w-xs mx-auto">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#experiences"
            className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
          >
            Start Exploring
          </a>
        </div>
      </div>
    </section>
  )
}
