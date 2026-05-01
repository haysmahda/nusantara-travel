"use client"

import { useState } from "react"
import { Send, CheckCircle2 } from "lucide-react"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section className="py-16 md:py-24 bg-accent relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white/5 pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3 bg-white/15 inline-block px-3 py-1 rounded-full">
          Newsletter
        </p>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4 mt-3">
          Get Exclusive Deals First
        </h2>
        <p className="text-white/75 text-lg mb-8 leading-relaxed">
          Subscribe and be the first to know about flash deals, new destinations, and seasonal offers.
          No spam — just the good stuff.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-2 text-white bg-white/15 border border-white/20 rounded-xl px-6 py-4">
            <CheckCircle2 size={20} className="text-emerald-400" />
            <span className="font-medium">You&apos;re in! Watch your inbox for deals.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 bg-white/15 border border-white/25 text-white placeholder-white/50 rounded-xl px-4 py-3 outline-none focus:border-white/60 focus:bg-white/20 transition-all"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-xl transition-all hover:shadow-lg whitespace-nowrap"
            >
              <Send size={16} />
              Get Deals
            </button>
          </form>
        )}

        <p className="text-white/50 text-xs mt-4">
          Join 5,000+ travelers already getting the best Indonesia travel deals.
        </p>
      </div>
    </section>
  )
}
