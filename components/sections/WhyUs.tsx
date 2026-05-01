"use client"

import { motion } from "framer-motion"
import { MapPin, HeartHandshake, CreditCard, Clock, Award, Headphones } from "lucide-react"

const usps = [
  {
    icon: MapPin,
    title: "Locally Curated",
    desc: "Every experience is vetted by our team of local guides who live and breathe Indonesia. No tourist traps — only the real thing.",
  },
  {
    icon: Clock,
    title: "Instant Confirmation",
    desc: "Forget waiting days for a reply. Book and get your confirmation in seconds, with all details on WhatsApp immediately.",
  },
  {
    icon: CreditCard,
    title: "Flexible Payment",
    desc: "Pay your way — credit card, bank transfer, GoPay, OVO, or DANA. All transactions are encrypted and secure.",
  },
  {
    icon: HeartHandshake,
    title: "Supports Local Communities",
    desc: "We work directly with local guides and small businesses, ensuring your booking benefits Indonesian families.",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    desc: "All partners are vetted for safety, professionalism, and guest satisfaction. If you're not happy, we make it right.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Our team is always reachable on WhatsApp — before, during, and after your experience. We've got your back.",
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-white">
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
            Why Nusantara
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Travel Better, Travel Local
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            We&apos;re not just a booking platform. We&apos;re your local friend who knows all the best spots.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {usps.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ y: 32 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group p-6 rounded-2xl border border-border hover:border-primary/30 hover:shadow-md transition-all bg-background/50"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                <Icon size={22} className="text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-lg text-foreground mb-2">{title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
