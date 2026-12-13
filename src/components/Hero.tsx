import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Expand,
  Mail,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  HERO_TRUST_METRICS,
  HERO_WORK_GALLERY,
  type HeroWorkPhoto,
} from '../data/portfolioData';
import { EASE_SMOOTH, Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface HeroProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Hero({ onSelectService }: HeroProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const activePhoto: HeroWorkPhoto | null =
    activePhotoIndex !== null ? HERO_WORK_GALLERY[activePhotoIndex] ?? null : null;

  useEffect(() => {
    if (activePhotoIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActivePhotoIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActivePhotoIndex((prev) =>
          prev === null ? null : (prev + 1) % HERO_WORK_GALLERY.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + HERO_WORK_GALLERY.length) % HERO_WORK_GALLERY.length
        );
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex]);

  function markImageFailed(id: string) {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  }

  function handleInquireFromLightbox(serviceTitle: string) {
    setActivePhotoIndex(null);
    if (onSelectService) {
      onSelectService(serviceTitle);
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle Architectural Blue Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 w-[520px] h-[340px] rounded-full bg-[#1D4ED8]/20 blur-[110px] ambient-blue-glow"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Blue-Shaded Display Typography & Conversion CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <Reveal immediate y={20}>
              <h1 className="text-[clamp(2.05rem,3.3vw,3.15rem)] font-extrabold text-[#E0F2FE] leading-[1.12] tracking-tight [text-wrap:balance]">
                Automate Your Operations, Prevent Stockouts &amp;{' '}
                <span className="text-[#60A5FA]">
                  Grow Your Business with Data &amp; AI
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.1} y={16}>
              <p className="mt-6 text-base sm:text-lg text-[#A8CCF5] leading-relaxed max-w-xl">
                I help e-commerce sellers, wholesalers, and growing businesses
                scale through automated inventory systems, weekly Power BI
                reporting, custom website building, ongoing website handling,
                and data-driven digital marketing.
              </p>
            </Reveal>

            <Reveal immediate delay={0.18} y={14}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15, ease: EASE_SMOOTH }}
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-[#F0F9FF] text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B17] focus-visible:ring-[#38BDF8]"
                >
                  <span>Explore Services</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15, ease: EASE_SMOOTH }}
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-[#0D1628] hover:bg-[#13203B] text-[#BAE6FD] border border-[#243C66] text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B17] focus-visible:ring-[#38BDF8]"
                >
                  <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span>Email Me</span>
                </motion.a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: 2x2 Dark Editorial Work Photo Showcase (4 Core Domains) */}
          <StaggerGrid
            immediate
            staggerDelay={0.08}
            className="lg:col-span-6 grid grid-cols-2 gap-3.5 sm:gap-4"
          >
            {HERO_WORK_GALLERY.map((photo, index) => (
              <StaggerItem key={photo.id}>
                <button
                  type="button"
                  onClick={() => setActivePhotoIndex(index)}
                  aria-label={`View ${photo.title} work photo: ${photo.subtitle}`}
                  className="group relative block w-full aspect-[4/3] rounded-xl overflow-hidden border border-[#1E3356] hover:border-[#38BDF8]/70 bg-[#0D1628] text-left shadow-[0_10px_28px_rgba(2,8,23,0.5)] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B17] focus-visible:ring-[#38BDF8]"
                >
                  {!failedImages[photo.id] ? (
                    <img
                      src={photo.imageSrc}
                      alt={photo.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(photo.id)}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#0D1628] to-[#0B1D3A]">
                      <BarChart3
                        className="w-7 h-7 text-[#60A5FA] mb-2"
                        aria-hidden="true"
                      />
                      <p className="font-display text-sm font-semibold text-[#E0F2FE]">
                        {photo.title}
                      </p>
                    </div>
                  )}

                  {/* Measured Contrast Scrim for Legible Overlay Titles */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040812]/92 via-[#060B17]/30 to-transparent"
                  />

                  <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-md bg-[#060B17]/75 border border-[#243C66] text-[#BAE6FD] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
                    <p className="font-display text-xs sm:text-sm font-bold text-[#F0F9FF] leading-tight tracking-tight">
                      {photo.title}
                    </p>
                    <p className="mt-0.5 text-[11px] sm:text-xs text-[#93C5FD] leading-snug truncate">
                      {photo.subtitle}
                    </p>
                  </div>
                </button>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Full-Width Trust Metrics Bar */}
        <StaggerGrid
          immediate
          staggerDelay={0.08}
          className="mt-12 lg:mt-16 bg-[#0D1628] border border-[#1E3356] rounded-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1A2D4F]">
            {HERO_TRUST_METRICS.map((metric) => (
              <StaggerItem key={metric.value} className="p-6 sm:p-7">
                <p className="font-display text-lg font-bold text-[#E0F2FE] tracking-tight">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm text-[#93C5FD] leading-relaxed">
                  {metric.detail}
                </p>
              </StaggerItem>
            ))}
          </div>
        </StaggerGrid>
      </div>

      {/* Clean Dark Lightbox Preview Modal for All 4 Work Photos */}
      <AnimatePresence>
        {activePhoto && activePhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activePhoto.title} preview`}
            onClick={() => setActivePhotoIndex(null)}
            className="fixed inset-0 z-50 bg-[#040812]/90 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: EASE_SMOOTH }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#0D1628] border border-[#243C66] rounded-2xl overflow-hidden shadow-[0_24px_64px_rgba(2,8,23,0.85)]"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#182B4C]">
                <div className="min-w-0">
                  <p className="font-display text-base sm:text-lg font-bold text-[#E0F2FE] truncate">
                    {activePhoto.title}
                  </p>
                  <p className="text-xs text-[#79A6DA] truncate">
                    {activePhoto.subtitle} · {activePhotoIndex + 1} / {HERO_WORK_GALLERY.length}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIndex(
                        (activePhotoIndex - 1 + HERO_WORK_GALLERY.length) %
                          HERO_WORK_GALLERY.length
                      )
                    }
                    aria-label="Previous work photo"
                    className="w-9 h-9 rounded-lg border border-[#243C66] bg-[#081020] hover:bg-[#13223D] text-[#BAE6FD] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIndex(
                        (activePhotoIndex + 1) % HERO_WORK_GALLERY.length
                      )
                    }
                    aria-label="Next work photo"
                    className="w-9 h-9 rounded-lg border border-[#243C66] bg-[#081020] hover:bg-[#13223D] text-[#BAE6FD] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePhotoIndex(null)}
                    aria-label="Close photo preview"
                    className="w-9 h-9 rounded-lg border border-[#243C66] bg-[#081020] hover:bg-[#13223D] text-[#E0F2FE] flex items-center justify-center transition-colors cursor-pointer ml-1"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="aspect-[16/10] bg-[#060B17] overflow-hidden">
                <img
                  src={activePhoto.imageSrc}
                  alt={activePhoto.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-sm text-[#A8CCF5] leading-relaxed max-w-xl">
                  {activePhoto.description}
                </p>

                <button
                  type="button"
                  onClick={() => handleInquireFromLightbox(activePhoto.serviceTitle)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-[#F0F9FF] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Inquire About This</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
