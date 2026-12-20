import { motion } from 'framer-motion'
import { CheckCircle2, ArrowUpRight } from 'lucide-react'
import { COMPANY } from '../data/siteData'

const PILLARS = [
  'Security Guard & Housekeeping Personnel',
  'Serving Businesses, Institutions & Commercial Sites',
  'Local Coordination from Thiruvanmiyur, Chennai',
]

export default function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Photograph Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="relative lg:col-span-6"
          >
            {/* Subtle Gold Architectural Corner Frame */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 hidden h-28 w-28 border-b-[3px] border-l-[3px] border-[#D9A52E] sm:block"
            />
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 hidden h-28 w-28 border-r-[3px] border-t-[3px] border-[#0D3470]/25 sm:block"
            />

            <div className="relative overflow-hidden rounded-lg bg-[#F4F6FA] shadow-[0_20px_50px_rgba(7,27,58,0.12)]">
              <img
                src="/images/about-facility.webp"
                alt="Security and housekeeping professionals inside a clean modern corporate office reception lobby"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Clean Navy Brand Tag */}
            <div className="absolute bottom-4 right-4 flex items-center gap-3 rounded-md bg-[#071B3A]/95 px-4 py-3 shadow-lg backdrop-blur-sm border border-[#D9A52E]/30">
              <img
                src="/images/sra-logo.webp"
                alt="SRA emblem"
                className="h-9 w-auto object-contain"
              />
              <div className="border-l border-white/15 pl-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C15D]">
                  Based in Chennai
                </p>
                <p className="text-xs font-medium text-white">
                  Thiruvanmiyur, Tamil Nadu
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#D9A52E]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D3470]">
                About Us
              </span>
            </div>

            <h2 className="font-[var(--font-heading)] text-3xl font-bold leading-[1.18] tracking-[-0.02em] text-[#071B3A] sm:text-4xl">
              Your Trusted Partner in Security &amp; Facility Management
            </h2>

            <p className="mt-6 text-base leading-[1.75] text-slate-600 sm:text-[17px]">
              SRA Security Services provides security guard and housekeeping
              solutions to businesses, institutions and commercial
              establishments. We focus on delivering dependable personnel and
              professional facility support to help maintain safe, clean and
              well-managed environments.
            </p>

            <div className="mt-8 space-y-3.5 border-t border-slate-200 pt-7">
              {PILLARS.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D9A52E]" />
                  <span className="text-sm font-medium text-[#071B3A] sm:text-[15px]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-md bg-[#071B3A] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#0D3470] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A52E]"
              >
                <span>View Our Services</span>
                <ArrowUpRight className="h-4 w-4 text-[#D9A52E]" />
              </a>
              <div className="text-xs text-slate-500">
                <p className="font-semibold uppercase tracking-[0.14em] text-[#071B3A]">
                  Category
                </p>
                <p className="mt-0.5">{COMPANY.category}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
