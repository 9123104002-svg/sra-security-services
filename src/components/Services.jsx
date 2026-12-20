import { motion } from 'framer-motion'
import { ArrowRight, Check, ShieldCheck, Sparkles } from 'lucide-react'
import { SERVICES } from '../data/siteData'

const ICON_MAP = {
  ShieldCheck,
  Sparkles,
}

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="bg-[#F4F6FA] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#D9A52E]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D3470]">
              Our Services
            </span>
            <span className="h-[2px] w-7 bg-[#D9A52E]" aria-hidden="true" />
          </div>
          <h2 className="font-[var(--font-heading)] text-3xl font-bold tracking-[-0.02em] text-[#071B3A] sm:text-4xl">
            Dedicated Security &amp; Housekeeping Support
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Focused staffing solutions designed to help organizations maintain
            secure entry points, orderly premises, and clean working
            environments.
          </p>
        </div>

        {/* Two Prominent Service Cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || ShieldCheck
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(7,27,58,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A52E]/50 hover:shadow-[0_20px_50px_rgba(7,27,58,0.12)]"
              >
                {/* Card Media */}
                <div className="relative overflow-hidden bg-[#071B3A]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-20"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(7,27,58,0.65), transparent)',
                    }}
                  />
                  <div className="absolute bottom-4 left-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#071B3A] text-[#D9A52E] shadow-lg ring-2 ring-[#D9A52E]/60">
                    <Icon className="h-6 w-6" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D9A52E]">
                    {service.eyebrow}
                  </p>
                  <h3 className="mt-2 font-[var(--font-heading)] text-2xl font-bold tracking-[-0.015em] text-[#071B3A]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    {service.description}
                  </p>

                  {/* Gold Divider */}
                  <div className="my-6 h-px w-full bg-slate-200">
                    <div className="h-full w-16 bg-[#D9A52E]" />
                  </div>

                  <ul className="space-y-3">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0D3470]/10 text-[#0D3470]">
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </span>
                        <span className="text-sm font-medium text-slate-700">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    <a
                      href="#contact"
                      onClick={() => onSelectService?.(service.value)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#071B3A] bg-[#071B3A] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#D9A52E] hover:bg-[#0D3470] sm:w-auto"
                    >
                      <span>Request This Service</span>
                      <ArrowRight className="h-4 w-4 text-[#D9A52E]" />
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
