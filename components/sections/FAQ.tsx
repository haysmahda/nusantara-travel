"use client"

import { motion } from "framer-motion"
import { faqs } from "@/lib/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ y: 24 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
            Got Questions?
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Frequently Asked
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">
            Everything you need to know before you book.
          </p>
        </motion.div>

        {/* Accordion */}
        <div>
          <Accordion className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-border rounded-xl px-5 data-[state=open]:border-primary/40 data-[state=open]:bg-secondary/30 transition-colors"
              >
                <AccordionTrigger className="font-semibold text-foreground text-left py-4 hover:no-underline hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Still have questions */}
        <div className="mt-10 text-center bg-secondary/50 rounded-2xl p-6">
          <p className="text-foreground font-semibold mb-1">Still have questions?</p>
          <p className="text-muted-foreground text-sm mb-4">
            Our team is ready to help — typically responds within 15 minutes.
          </p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
