import { useEffect, useState } from 'react'
import { AcademicSection } from './components/AcademicSection'
import { ContactFab } from './components/ContactFab'
import { ContactSection } from './components/ContactSection'
import { FaqSection } from './components/FaqSection'
import { FullConsultationPage } from './components/FullConsultationPage'
import { HumusCalculator } from './components/HumusCalculator'
import { MobileStickyBar } from './components/MobileStickyBar'
import { PartnersStrip } from './components/PartnersStrip'
import { ScrollProgress } from './components/ScrollProgress'
import { ScrollToTop } from './components/ScrollToTop'
import { StorePage } from './components/StorePage'
import { TeamSection } from './components/TeamSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { ToastContainer } from './components/ToastContainer'
import { TrustBar } from './components/TrustBar'
import { FinalCtaSection } from './components/FinalCtaSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { ImpactSection } from './components/ImpactSection'
import { Navigation } from './components/Navigation'
import { ProcessSection } from './components/ProcessSection'
import { ProductsSection } from './components/ProductsSection'

const FULL_CONSULTATION_HASH = '#consulta-completa'
const STORE_HASH = '#tienda'

function App() {
  const [isFullConsultationPage, setIsFullConsultationPage] = useState(
    window.location.hash === FULL_CONSULTATION_HASH,
  )
  const [isStorePage, setIsStorePage] = useState(
    window.location.hash === STORE_HASH,
  )

  useEffect(() => {
    const onHashChange = () => {
      setIsFullConsultationPage(window.location.hash === FULL_CONSULTATION_HASH)
      setIsStorePage(window.location.hash === STORE_HASH)
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const goToFullConsultation = () => {
    window.location.hash = FULL_CONSULTATION_HASH
    setIsFullConsultationPage(true)
    setIsStorePage(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goToStore = () => {
    window.location.hash = STORE_HASH
    setIsStorePage(true)
    setIsFullConsultationPage(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goToHome = () => {
    window.history.pushState({}, '', window.location.pathname)
    setIsFullConsultationPage(false)
    setIsStorePage(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (isStorePage) {
    return (
      <div className="bg-[var(--color-background)] text-[var(--color-text-primary)]">
        <StorePage onBack={goToHome} />
        <ScrollToTop />
        <ToastContainer />
      </div>
    )
  }

  if (isFullConsultationPage) {
    return (
      <div className="bg-[var(--color-background)] text-[var(--color-text-primary)]">
        <Navigation compact primaryLabel="Volver al inicio" onPrimaryAction={goToHome} />
        <main id="main-content" className="pt-20">
          <FullConsultationPage onBack={goToHome} />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    )
  }

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text-primary)]">
      <ScrollProgress />
      <Navigation primaryLabel="Tienda y Pedidos" onPrimaryAction={goToStore} />
      <main id="main-content">
        <HeroSection />
        <TrustBar />
        <ProcessSection />
        <ProductsSection onGoToStore={goToStore} />
        <ImpactSection />
        <HumusCalculator onGoToStore={goToStore} />
        <PartnersStrip />
        <AcademicSection />
        <TestimonialsSection />
        <TeamSection />
        <FaqSection />
        <ContactSection onOpenFullConsultation={goToFullConsultation} />
      </main>
      <FinalCtaSection />
      <Footer />
      <ContactFab />
      <ScrollToTop />
      <MobileStickyBar onGoToStore={goToStore} />
      <ToastContainer />
    </div>
  )
}

export default App
