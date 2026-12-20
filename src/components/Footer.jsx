import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { COMPANY, NAV_LINKS, buildWhatsAppUrl } from '../data/siteData'

export default function Footer() {
  return (
    <footer className="relative bg-[#071B3A] text-white">
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#0D3470] via-[#D9A52E] to-[#0D3470]"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A52E] rounded-sm"
            >
              <img
                src="/images/sra-logo.webp"
                alt="SRA Security Services logo"
                className="h-14 w-auto object-contain"
                loading="lazy"
              />
              <div>
                <p className="font-[var(--font-heading)] text-base font-bold tracking-[0.04em] text-white">
                  {COMPANY.name}
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E8C15D]">
                  Thiruvanmiyur, Chennai
                </p>
              </div>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              Delivering dependable security guard and professional housekeeping
              services for corporate offices, IT companies, educational
              institutions, residential communities, commercial buildings, and
              industrial establishments.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[var(--font-heading)] text-xs font-bold uppercase tracking-[0.2em] text-[#E8C15D]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-[#E8C15D]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-[var(--font-heading)] text-xs font-bold uppercase tracking-[0.2em] text-[#E8C15D]">
              Our Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li>
                <a
                  href="#services"
                  className="transition-colors hover:text-[#E8C15D]"
                >
                  Security Guard Services
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="transition-colors hover:text-[#E8C15D]"
                >
                  Housekeeping Services
                </a>
              </li>
              <li>
                <a
                  href="#industries"
                  className="transition-colors hover:text-[#E8C15D]"
                >
                  Corporate &amp; IT Parks
                </a>
              </li>
              <li>
                <a
                  href="#industries"
                  className="transition-colors hover:text-[#E8C15D]"
                >
                  Schools &amp; Institutions
                </a>
              </li>
              <li>
                <a
                  href="#industries"
                  className="transition-colors hover:text-[#E8C15D]"
                >
                  Commercial &amp; Industrial Sites
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-[var(--font-heading)] text-xs font-bold uppercase tracking-[0.2em] text-[#E8C15D]">
              Contact Info
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-white/80">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-start gap-2.5 transition-colors hover:text-[#E8C15D]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A52E]" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-2.5 transition-colors hover:text-[#E8C15D]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A52E]" />
                  <span className="break-all">{COMPANY.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A52E]" />
                <span>{COMPANY.addressShort}</span>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#D9A52E] hover:text-[#E8C15D]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D9A52E]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-7 text-center text-xs text-white/60 sm:flex-row sm:text-left">
          <p>Copyright &copy; 2026 SRA Security Services. All Rights Reserved.</p>
          <p>Pillaiyar Kovil Street, Thiruvanmiyur, Chennai</p>
        </div>
      </div>
    </footer>
  )
}
