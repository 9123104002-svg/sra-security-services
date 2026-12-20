import { motion } from 'framer-motion'
import {
  ArrowRight,
  Headphones,
  Layers,
  Shield,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import { WHY_CHOOSE_US } from '../data/siteData'

const ICON_MAP = {
  Shield,
  Sparkles,
  Layers,
  Headphones,
  SlidersHorizontal,
}

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-[#F4F6FA] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Summary */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#D9A52E]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D3470]">
                Why Choose Us
              </span>
            </div>

            <h2 className="font-[var(--font-heading)] text-3xl font-bold leading-[1.18] tracking-[-0.02em] text-[#071B3A] sm:text-4xl">
              Built on Dependability &amp; Direct Support
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              We focus on straightforward, dependable staffing for security and
              housekeeping—backed by clear communication and practical
              coordination tailored to your site.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#071B3A] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#0D3470] hover:-translate-y-0.5"
            >
              <span>Discuss Your Requirement</span>
              <ArrowRight className="h-4 w-4 text-[#D9A52E]" />
            </a>
          </motion.div>

          {/* Right Architectural Cards Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {WHY_CHOOSE_US.map((item, index) => {
              const Icon = ICON_MAP[item.icon] || Shield
              const isLastOdd =
                index === WHY_CHOOSE_US.length - 1 &&
                WHY_CHOOSE_US.length % 2 === 1
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className={`group rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_20px_rgba(7,27,58,0.04)] transition-all duration-250 hover:border-[#D9A52E]/60 hover:shadow-[0_12px_32px_rgba(7,27,58,0.09)] ${
                    isLastOdd ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#071B3A] text-[#D9A52E] transition-colors duration-200 group-hover:bg-[#0D3470]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-heading)] text-lg font-bold text-[#071B3A]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
