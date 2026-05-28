import { Header } from "@/components/sections/Header"
import { HeroSection } from "@/components/sections/HeroSection"
import { TrustBar } from "@/components/sections/TrustBar"
import { Services } from "@/components/sections/Services"
import { About } from "@/components/sections/About"
import { WhyChooseUs } from "@/components/sections/WhyChooseUs"
import { Testimonials } from "@/components/sections/Testimonials"
import { BrandsTrusted } from "@/components/sections/BrandsTrusted"
import { Contact } from "@/components/sections/Contact"
import { Footer } from "@/components/sections/Footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <TrustBar />
        <Services />
        <About />
        <WhyChooseUs />
        <Testimonials />
        <BrandsTrusted />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
