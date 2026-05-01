"use client"

import Image from "next/image"
import { Star, Users } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type { Experience } from "@/lib/data"

interface DestinationCardProps {
  experience: Experience
  index?: number
}

function formatPrice(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

const BADGE_STYLES: Record<string, string> = {
  "Best Seller": "bg-amber-500 text-white",
  "Agency Pick": "bg-primary text-white",
  "Top Rated": "bg-emerald-500 text-white",
}

export default function DestinationCard({ experience, index = 0 }: DestinationCardProps) {
  const discount = experience.originalPrice
    ? Math.round((1 - experience.priceFrom / experience.originalPrice) * 100)
    : null

  return (
    <motion.div
      initial={{ y: 32 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
      className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={experience.image}
          alt={experience.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Badge top-left */}
        {experience.badge && (
          <span
            className={cn(
              "absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full",
              BADGE_STYLES[experience.badge] ?? "bg-primary text-white"
            )}
          >
            {experience.badge}
          </span>
        )}

        {/* Discount badge top-right */}
        {discount && (
          <span className="absolute top-3 right-3 bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}

        {/* Sold count bottom */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white/90 text-xs">
          <Users size={12} />
          <span>{experience.soldCount}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
          {experience.location}
        </p>
        <h3 className="font-heading font-semibold text-foreground leading-snug line-clamp-2">
          {experience.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 text-sm">
          <Star size={14} className="fill-amber-400 text-amber-400" />
          <span className="font-semibold text-foreground">{experience.rating}</span>
          <span className="text-muted-foreground">({experience.reviewCount} reviews)</span>
        </div>

        {/* Price */}
        <div className="mt-auto pt-2 border-t border-border">
          <div className="flex items-end gap-2">
            <div>
              <p className="text-xs text-muted-foreground">From</p>
              <p className="text-lg font-bold text-primary">{formatPrice(experience.priceFrom)}</p>
            </div>
            {experience.originalPrice && (
              <p className="text-sm text-muted-foreground line-through pb-0.5">
                {formatPrice(experience.originalPrice)}
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
