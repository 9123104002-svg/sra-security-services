import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Industries from './components/Industries'
import Gallery from './components/Gallery'
import WhyChooseUs from './components/WhyChooseUs'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { buildWhatsAppUrl } from './data/siteData'

export default function App() {
  const [preselectedService, setPreselectedService] = useState('')
  const [showFloatingWa, setShowFloatingWa] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowFloatingWa(window.scrollY > 220)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#071B3A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-[#D9A52E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#071B3A]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Services onSelectService={setPreselectedService} />
          <Industries />
          <Gallery />
          <WhyChooseUs />
          <Contact preselectedService={preselectedService} />
        </main>

        <Footer />

        {/* Subtle Floating WhatsApp Quick-Contact Button (appears cleanly after hero) */}
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with SRA Security Services on WhatsApp"
          className={`fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1F8B4C] text-white shadow-[0_8px_24px_rgba(7,27,58,0.28)] ring-2 ring-white/90 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#19743F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A52E] sm:h-auto sm:w-auto sm:gap-2 sm:rounded-full sm:px-4 sm:py-3 ${
            showFloatingWa
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-4 opacity-0'
          }`}
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden text-xs font-semibold tracking-wide sm:inline">
            WhatsApp
          </span>
        </a>
      </div>
    </MotionConfig>
  )
}
