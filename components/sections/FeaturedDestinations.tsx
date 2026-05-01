"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { experiences } from "@/lib/data"
import DestinationCard from "@/components/shared/DestinationCard"
import { cn } from "@/lib/utils"

const TAGS = ["All", "Adventure", "Culture", "Nature", "Wellness"] as const
type TagFilter = (typeof TAGS)[number]

export default function FeaturedDestinations() {
  const [active, setActive] = useState<TagFilter>("All")

  const filtered =
    active === "All"
      ? experiences
      : experiences.filter((e) => e.tag === active.toLowerCase())

  return (
    <section id="experiences" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ y: 24 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
            Featured Experiences
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Where Do You Want to Go?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Handpicked adventures across Indonesia&apos;s most stunning islands — all bookable in minutes.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex items-center gap-2 justify-center flex-wrap mb-10">
          {TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActive(tag)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-all",
                active === tag
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white text-muted-foreground hover:text-foreground border border-border hover:border-primary/30"
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((exp, i) => (
            <DestinationCard key={exp.id} experience={exp} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold px-8 py-3 rounded-xl transition-all"
          >
            View All Experiences
          </a>
        </div>
      </div>
    </section>
  )
}
