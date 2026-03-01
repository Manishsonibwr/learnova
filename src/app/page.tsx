import Navbar from "@/components/layout/Navbar"
import Hero from "@/components/sections/Hero"
import HowItWorks from "@/components/sections/HowItWorks"
import WhyLearnova from "@/components/sections/WhyLearnova"
import Testimonials from "@/components/sections/Testimonials"
import Footer from "@/components/layout/Footer"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <WhyLearnova />
      <Testimonials />
      <Footer />
    </>
  )
}