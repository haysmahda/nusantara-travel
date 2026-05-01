import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import TrustBar from "@/components/sections/TrustBar"
import FeaturedDestinations from "@/components/sections/FeaturedDestinations"
import HowItWorks from "@/components/sections/HowItWorks"
import WhyUs from "@/components/sections/WhyUs"
import Testimonials from "@/components/sections/Testimonials"
import FAQ from "@/components/sections/FAQ"
import Newsletter from "@/components/sections/Newsletter"
import Footer from "@/components/sections/Footer"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustBar />
      <FeaturedDestinations />
      <HowItWorks />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <Newsletter />
      <Footer />
    </main>
  )
}
