import { motion } from 'framer-motion'
import {
  Building2,
  Cpu,
  Factory,
  GraduationCap,
  Home,
  Landmark,
} from 'lucide-react'
import { INDUSTRIES } from '../data/siteData'

const ICON_MAP = {
  Cpu,
  Building2,
  GraduationCap,
  Home,
  Landmark,
  Factory,
}

export default function Industries() {
  return (
    <section id="industries" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#D9A52E]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D3470]">
                Industries We Serve
              </span>
            </div>
            <h2 className="font-[var(--font-heading)] text-3xl font-bold tracking-[-0.02em] text-[#071B3A] sm:text-4xl">
              Security &amp; Facility Care Across Establishments
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Tailored security guard deployment and housekeeping support across
            commercial, educational, residential, and industrial environments.
          </p>
        </div>

        {/* 3x2 Responsive Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, index) => {
            const Icon = ICON_MAP[industry.icon] || Building2
            return (
              <motion.article
                key={industry.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                className="group overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_6px_24px_rgba(7,27,58,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A52E]/60 hover:shadow-[0_18px_40px_rgba(7,27,58,0.12)]"
              >
                <div className="relative overflow-hidden bg-[#071B3A]">
                  <img
                    src={industry.image}
                    alt={industry.imageAlt}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-20"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(7,27,58,0.72), transparent)',
                    }}
                  />
                  <div className="absolute bottom-3.5 left-4 flex h-10 w-10 items-center justify-center rounded-md bg-[#071B3A]/95 text-[#D9A52E] ring-1 ring-[#D9A52E]/50">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-[var(--font-heading)] text-lg font-bold text-[#071B3A] transition-colors group-hover:text-[#0D3470]">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {industry.description}
                  </p>
                  <div className="mt-4 h-[2px] w-10 bg-[#D9A52E]/70 transition-all duration-300 group-hover:w-20 group-hover:bg-[#D9A52E]" />
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
