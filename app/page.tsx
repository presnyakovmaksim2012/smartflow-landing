import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import PainSection from '@/components/PainSection'
import HowItWorks from '@/components/HowItWorks'
import InteractiveDemo from '@/components/InteractiveDemo'
import ComparisonTable from '@/components/ComparisonTable'
import WaitlistCTA from '@/components/WaitlistCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PainSection />
        <HowItWorks />
        <InteractiveDemo />
        <ComparisonTable />
        <WaitlistCTA />
      </main>
      <Footer />
    </>
  )
}
