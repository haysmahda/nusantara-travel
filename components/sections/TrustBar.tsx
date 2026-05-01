import { ShieldCheck, Zap, Heart } from "lucide-react"

const items = [
  {
    icon: Heart,
    title: "Locally Curated",
    desc: "Every experience is handpicked by our local team",
  },
  {
    icon: Zap,
    title: "Instant Booking",
    desc: "Confirmed in seconds — no waiting, no back-and-forth",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    desc: "Your payment and personal data are fully protected",
  },
]

export default function TrustBar() {
  return (
    <section id="trust-bar" className="bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-border">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start sm:items-center gap-3 sm:px-8 first:pl-0 last:pr-0">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                <Icon size={18} className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{title}</p>
                <p className="text-muted-foreground text-xs mt-0.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
