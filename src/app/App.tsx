import { AcademicSection } from './components/AcademicSection'
import { ContactFab } from './components/ContactFab'
import { ContactSection } from './components/ContactSection'
import { FaqSection } from './components/FaqSection'
import { MobileStickyBar } from './components/MobileStickyBar'
import { PartnersStrip } from './components/PartnersStrip'
import { ScrollToTop } from './components/ScrollToTop'
import { TeamSection } from './components/TeamSection'
import { TrustBar } from './components/TrustBar'
import { FinalCtaSection } from './components/FinalCtaSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { ImpactSection } from './components/ImpactSection'
import { Navigation } from './components/Navigation'
import { ProcessSection } from './components/ProcessSection'
import { ProductsSection } from './components/ProductsSection'

function App() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text-primary)]">
      <Navigation />
      <main id="main-content">
        <HeroSection />
        <TrustBar />
        <ProcessSection />
        <ProductsSection />
        <ImpactSection />
        <PartnersStrip />
        <AcademicSection />
        <TeamSection />
        <FaqSection />
        <ContactSection />
      </main>
      <FinalCtaSection />
      <Footer />
      <ContactFab />
      <ScrollToTop />
      <MobileStickyBar />
    </div>
  )
}

export default App
