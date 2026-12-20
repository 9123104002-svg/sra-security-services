import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { COMPANY, NAV_LINKS } from '../data/siteData'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    if (menuOpen) {
      document.addEventListener('keydown', onKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#071B3A]/95 shadow-[0_8px_30px_rgba(5,19,41,0.28)] backdrop-blur-md border-b border-[#D9A52E]/25'
            : 'bg-[#071B3A]/85 backdrop-blur-sm border-b border-white/10'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#home"
            aria-label={`${COMPANY.name} Home`}
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A52E] rounded-sm"
          >
            <img
              src="/images/sra-logo.webp"
              alt="SRA Security Services logo"
              className="h-12 w-auto object-contain sm:h-[54px]"
              width="120"
              height="80"
            />
            <div className="hidden flex-col sm:flex">
              <span className="font-[var(--font-heading)] text-[15px] font-bold tracking-[0.04em] text-white leading-tight">
                SRA SECURITY
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#D9A52E] leading-tight mt-0.5">
                Facility Management
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-sm font-medium text-white/85 transition-colors hover:text-[#E8C15D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A52E] rounded-sm after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#D9A52E] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={COMPANY.phoneHref}
              className="flex items-center gap-2 text-xs font-medium tracking-wide text-white/80 transition-colors hover:text-white"
              aria-label={`Call ${COMPANY.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5 text-[#D9A52E]" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md bg-[#D9A52E] px-5 py-2.5 text-sm font-semibold text-[#071B3A] shadow-sm transition-all duration-200 hover:bg-[#E8C15D] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B3A]"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md bg-[#D9A52E] px-3.5 py-2 text-xs font-semibold text-[#071B3A] transition-colors hover:bg-[#E8C15D]"
            >
              Get a Quote
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A52E]"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#051329]/80 backdrop-blur-sm lg:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-xs flex-col justify-between bg-[#071B3A] px-6 pb-8 pt-24 shadow-2xl border-l border-[#D9A52E]/20"
            >
              <div className="flex flex-col divide-y divide-white/10">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="py-4 text-base font-medium text-white transition-colors hover:text-[#D9A52E]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="space-y-4 border-t border-white/10 pt-6">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3 text-sm font-medium text-white/90 hover:text-[#D9A52E]"
                >
                  <Phone className="h-4 w-4 text-[#D9A52E]" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-md bg-[#D9A52E] px-5 py-3 text-sm font-semibold text-[#071B3A] transition-colors hover:bg-[#E8C15D]"
                >
                  Get a Free Quote
                </a>
                <p className="text-xs leading-relaxed text-white/60">
                  {COMPANY.addressShort}
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
