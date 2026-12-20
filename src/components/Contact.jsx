import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  Copy,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { COMPANY, SERVICE_OPTIONS, buildWhatsAppUrl } from '../data/siteData'

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  service: SERVICE_OPTIONS[0],
  message: '',
}

export default function Contact({ preselectedService }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [preparedInquiry, setPreparedInquiry] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }))
      setPreparedInquiry(null)
    }
  }, [preselectedService])

  const validate = (values) => {
    const nextErrors = {}
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your full name.'
    }
    const cleanPhone = values.phone.replace(/[\s\-()]/g, '')
    if (!cleanPhone || !/^\+?\d{8,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid phone number.'
    }
    if (
      !values.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!values.service.trim()) {
      nextErrors.service = 'Please select a service.'
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).'
    }
    return nextErrors
  }

  const handleChange = (field) => (e) => {
    const value = e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (preparedInquiry) {
      setPreparedInquiry(null)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const summary = [
      `Hello ${COMPANY.name},`,
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Service Required: ${form.service}`,
      '',
      `Message:`,
      form.message.trim(),
    ].join('\n')

    setPreparedInquiry({
      summary,
      whatsappUrl: buildWhatsAppUrl(summary),
      mailtoUrl: `mailto:${COMPANY.email}?subject=${encodeURIComponent(
        `Service Inquiry: ${form.service} - ${form.name.trim()}`
      )}&body=${encodeURIComponent(summary)}`,
    })
  }

  const handleCopy = async () => {
    if (!preparedInquiry) return
    try {
      await navigator.clipboard.writeText(preparedInquiry.summary)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#D9A52E]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D3470]">
              Contact Us
            </span>
            <span className="h-[2px] w-7 bg-[#D9A52E]" aria-hidden="true" />
          </div>
          <h2 className="font-[var(--font-heading)] text-3xl font-bold tracking-[-0.02em] text-[#071B3A] sm:text-4xl">
            Request a Quote or Speak With Us
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Reach out to {COMPANY.name} in Thiruvanmiyur, Chennai to discuss
            security guard or housekeeping requirements for your premises.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Details + WhatsApp + Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="rounded-xl bg-[#071B3A] p-7 text-white shadow-[0_16px_42px_rgba(7,27,58,0.18)]">
              <div className="flex items-center gap-3 border-b border-white/12 pb-5">
                <img
                  src="/images/sra-logo.webp"
                  alt="SRA Security Services logo"
                  className="h-12 w-auto object-contain"
                />
                <div>
                  <h3 className="font-[var(--font-heading)] text-lg font-bold text-white">
                    {COMPANY.name}
                  </h3>
                  <p className="text-xs text-[#E8C15D]">
                    {COMPANY.category}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <a
                  href={COMPANY.phoneHref}
                  className="group flex items-start gap-4 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0D3470] text-[#D9A52E] transition-colors group-hover:bg-[#D9A52E] group-hover:text-[#071B3A]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                      Phone
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-white group-hover:text-[#E8C15D]">
                      {COMPANY.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY.email}`}
                  className="group flex items-start gap-4 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0D3470] text-[#D9A52E] transition-colors group-hover:bg-[#D9A52E] group-hover:text-[#071B3A]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                      Email
                    </p>
                    <p className="mt-0.5 break-all text-base font-semibold text-white group-hover:text-[#E8C15D]">
                      {COMPANY.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0D3470] text-[#D9A52E]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                      Address
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-white/90">
                      {COMPANY.addressShort}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1F8B4C] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#19743F]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D9A52E] px-4 py-3 text-sm font-semibold text-[#071B3A] transition-colors hover:bg-[#E8C15D]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F4F6FA] shadow-sm">
              <iframe
                title="SRA Security Services location on Google Maps - Pillaiyar Kovil Street, Thiruvanmiyur, Chennai"
                src={COMPANY.mapsEmbedUrl}
                className="h-56 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-3">
                <span className="text-xs font-medium text-slate-600">
                  Thiruvanmiyur, Chennai
                </span>
                <a
                  href={COMPANY.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D3470] hover:text-[#D9A52E]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-xl border border-slate-200 bg-[#F4F6FA] p-6 shadow-[0_8px_30px_rgba(7,27,58,0.05)] sm:p-8 lg:col-span-7"
          >
            <h3 className="font-[var(--font-heading)] text-2xl font-bold text-[#071B3A]">
              Send an Inquiry
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Complete the details below to prepare your quote request for our
              team.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-7 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#071B3A]"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-[#071B3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-[#0D3470] focus:ring-[#0D3470]/15'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#071B3A]"
                  >
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    placeholder="+91 XXXXX XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-[#071B3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-[#0D3470] focus:ring-[#0D3470]/15'
                    }`}
                  />
                  {errors.phone && (
                    <p id="error-phone" className="mt-1.5 text-xs text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#071B3A]"
                  >
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-[#071B3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-[#0D3470] focus:ring-[#0D3470]/15'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#071B3A]"
                  >
                    Service Required <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="contact-service"
                    value={form.service}
                    onChange={handleChange('service')}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? 'error-service' : undefined
                    }
                    className={`w-full rounded-md border bg-white px-4 py-3 text-sm text-[#071B3A] focus:outline-none focus:ring-2 ${
                      errors.service
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-[#0D3470] focus:ring-[#0D3470]/15'
                    }`}
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p
                      id="error-service"
                      className="mt-1.5 text-xs text-red-600"
                    >
                      {errors.service}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#071B3A]"
                >
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Share your establishment type, location in Chennai, and staffing requirements..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'error-message' : undefined
                  }
                  className={`w-full resize-y rounded-md border bg-white px-4 py-3 text-sm text-[#071B3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                    errors.message
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#0D3470] focus:ring-[#0D3470]/15'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#071B3A] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#0D3470] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A52E]"
                >
                  <Send className="h-4 w-4 text-[#D9A52E]" />
                  <span>Prepare Quote Request</span>
                </button>
                <p className="text-xs text-slate-500">
                  Direct submission via WhatsApp or email.
                </p>
              </div>
            </form>

            {/* Honest Client-Side Submission State */}
            {preparedInquiry && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-lg border border-[#D9A52E]/60 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0D3470]" />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-[#071B3A]">
                      Your inquiry is ready to send
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      This website does not yet have a backend form server
                      connected, so your message has not been sent
                      automatically. Use one of the direct options below to
                      deliver your pre-filled details to {COMPANY.name}.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={preparedInquiry.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-[#1F8B4C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#19743F]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={preparedInquiry.mailtoUrl}
                        className="inline-flex items-center gap-2 rounded-md bg-[#0D3470] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#071B3A]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send via Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#071B3A] transition-colors hover:bg-slate-50"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
