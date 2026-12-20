import { motion } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { COMPANY } from '../data/siteData'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#071B3A] pt-20"
    >
      {/* Background Photograph */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-security.webp"
          alt="Uniformed corporate security guard outside a modern glass office building in Chennai at dusk"
          className="h-full w-full object-cover object-[72%_25%] sm:object-[68%_28%] lg:object-[76%_30%]"
          fetchPriority="high"
        />
        {/* Deep Navy Directional Overlay for crisp readability while keeping the officer visible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(7,27,58,0.95) 0%, rgba(7,27,58,0.88) 42%, rgba(7,27,58,0.52) 72%, rgba(7,27,58,0.28) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background:
              'linear-gradient(to top, rgba(7,27,58,0.96) 0%, rgba(7,27,58,0) 100%)',
          }}
        />
        {/* Refined subtle diagonal gold hairline inspired by the official SRA listing */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-full lg:block"
          viewBox="0 0 1440 820"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0 L840 0 L690 820 L0 820 Z"
            fill="rgba(7,27,58,0.18)"
          />
          <line
            x1="840"
            y1="0"
            x2="690"
            y2="820"
            stroke="rgba(217,165,46,0.28)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex items-center gap-2.5 border-l-2 border-[#D9A52E] pl-3.5"
          >
            <ShieldCheck className="h-4 w-4 text-[#D9A52E]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C15D]">
              SRA Security Services &middot; Thiruvanmiyur, Chennai
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-[var(--font-heading)] text-4xl font-extrabold leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.5rem]"
          >
            Professional Security &amp;{' '}
            <span className="text-[#E8C15D]">Housekeeping</span> Solutions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            Reliable security personnel and professional housekeeping services
            for corporate offices, IT companies, educational institutions and
            commercial establishments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#D9A52E] px-7 py-3.5 text-sm font-semibold text-[#071B3A] shadow-lg shadow-black/20 transition-all duration-200 hover:bg-[#E8C15D] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:border-[#D9A52E] hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A52E]"
            >
              Explore Our Services
            </a>
          </motion.div>
        </div>
      </div>

      {/* Grounded Bottom Fact Bar — zero invented metrics */}
      <div className="relative z-10 border-t border-white/12 bg-[#051329]/80 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5 py-4 sm:pr-6">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0D3470] text-[#D9A52E]">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
                Head Office
              </p>
              <p className="truncate text-sm font-medium text-white">
                Thiruvanmiyur, Chennai, Tamil Nadu
              </p>
            </div>
          </div>

          <a
            href={COMPANY.phoneHref}
            className="group flex items-center gap-3.5 py-4 transition-colors sm:px-6"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0D3470] text-[#D9A52E] transition-colors group-hover:bg-[#D9A52E] group-hover:text-[#071B3A]">
              <Phone className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
                Direct Phone
              </p>
              <p className="text-sm font-medium text-white group-hover:text-[#E8C15D]">
                {COMPANY.phoneDisplay}
              </p>
            </div>
          </a>

          <a
            href={`mailto:${COMPANY.email}`}
            className="group flex items-center gap-3.5 py-4 transition-colors sm:pl-6"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0D3470] text-[#D9A52E] transition-colors group-hover:bg-[#D9A52E] group-hover:text-[#071B3A]">
              <Mail className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
                Email Us
              </p>
              <p className="truncate text-sm font-medium text-white group-hover:text-[#E8C15D]">
                {COMPANY.email}
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
