import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { GALLERY_ITEMS } from '../data/siteData'

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)

  useEffect(() => {
    if (activeIndex === null) {
      document.body.style.overflow = ''
      return
    }
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        )
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [activeIndex])

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null

  return (
    <section
      id="our-work"
      className="relative overflow-hidden bg-[#071B3A] py-20 sm:py-28"
    >
      {/* Subtle Architectural Gold Line Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A52E]/50 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#D9A52E]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C15D]">
              Our Work &amp; Identity
            </span>
            <span className="h-[2px] w-7 bg-[#D9A52E]" aria-hidden="true" />
          </div>
          <h2 className="font-[var(--font-heading)] text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
            Our Personnel &amp; Official Branding
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Genuine photographs of SRA Security Services personnel in uniform
            alongside our official company emblem. Select any image to view it
            in full detail.
          </p>
        </div>

        {/* Genuine Uploaded Gallery Grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/12 bg-[#0D3470]/35 shadow-[0_14px_38px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A52E]/60"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View full image: ${item.title}`}
                className="relative block w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D9A52E]"
              >
                {item.isLogo ? (
                  <div className="relative flex aspect-[4/5] w-full items-center justify-center bg-[#051329] p-10">
                    {/* Decorative gold corner brackets */}
                    <span
                      aria-hidden="true"
                      className="absolute left-5 top-5 h-7 w-7 border-l-2 border-t-2 border-[#D9A52E]/60"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-5 top-5 h-7 w-7 border-r-2 border-t-2 border-[#D9A52E]/60"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-5 left-5 h-7 w-7 border-b-2 border-l-2 border-[#D9A52E]/60"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-5 right-5 h-7 w-7 border-b-2 border-r-2 border-[#D9A52E]/60"
                    />
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="max-h-64 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#051329]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className={`h-full w-full object-cover ${item.objectPosition} transition-transform duration-500 group-hover:scale-[1.03]`}
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-20 opacity-75 transition-opacity group-hover:opacity-90"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(5,19,41,0.82), transparent)',
                      }}
                    />
                  </div>
                )}

                <span className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#071B3A]/85 text-white opacity-90 backdrop-blur-xs ring-1 ring-white/20 transition-all duration-200 group-hover:bg-[#D9A52E] group-hover:text-[#071B3A] group-hover:ring-[#D9A52E]">
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <figcaption className="flex flex-1 flex-col border-t border-white/10 p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8C15D]">
                  {item.category}
                </span>
                <h3 className="mt-1.5 font-[var(--font-heading)] text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {item.description}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#051329]/92 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#D9A52E]/35 bg-[#071B3A] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8C15D]">
                    {activeItem.category}
                  </p>
                  <h3 className="text-base font-bold text-white">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close image preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#051329] p-4 sm:p-6">
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  className="max-h-[65vh] w-auto rounded-md object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) =>
                        (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#071B3A]/85 text-white transition-colors hover:border-[#D9A52E] hover:bg-[#D9A52E] hover:text-[#071B3A]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
                  }
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#071B3A]/85 text-white transition-colors hover:border-[#D9A52E] hover:bg-[#D9A52E] hover:text-[#071B3A]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="border-t border-white/10 px-5 py-3.5 text-sm text-white/75">
                {activeItem.description}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
