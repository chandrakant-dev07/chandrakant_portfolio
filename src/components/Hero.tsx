import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, BarChart3, Mail } from 'lucide-react';
import {
  CONTACT_INFO,
  GENERATED_ASSETS,
  HERO_TRUST_METRICS,
} from '../data/portfolioData';
import { EASE_SMOOTH, Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

export function Hero() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Blue-Shaded Display Typography & Conversion CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <Reveal immediate y={20}>
              <h1 className="text-[clamp(2.125rem,3.6vw,3.35rem)] font-extrabold text-[#E0F2FE] leading-[1.12] tracking-tight [text-wrap:balance]">
                Automate Your Operations, Prevent Stockouts &amp;{' '}
                <span className="text-[#60A5FA]">
                  Grow Your Business with Data &amp; AI
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.1} y={16}>
              <p className="mt-6 text-base sm:text-lg text-[#A8CCF5] leading-relaxed max-w-2xl">
                I help e-commerce sellers, wholesalers, and local businesses
                eliminate manual spreadsheet work through automated inventory
                systems, weekly Power BI reporting, AI workflows, and
                high-converting websites.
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

          {/* Right Column: Matching-Height Dark Editorial Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.12, ease: EASE_SMOOTH }}
            className="lg:col-span-5"
          >
            <div className="h-64 sm:h-80 lg:h-full min-h-[300px] rounded-xl overflow-hidden border border-[#1E3356] bg-[#0D1628] shadow-[0_12px_36px_rgba(2,8,23,0.55)]">
              {!heroImgFailed ? (
                <img
                  src={GENERATED_ASSETS.heroImage}
                  alt="Dark architectural supply chain operations command desk overlooking an illuminated automated warehouse with analytics charts"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover object-center lg:object-[72%_center] transition-transform duration-500 hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0D1628] to-[#0B1D3A]">
                  <BarChart3 className="w-10 h-10 text-[#60A5FA] mb-3" aria-hidden="true" />
                  <p className="font-display font-semibold text-[#E0F2FE]">
                    Supply Chain &amp; Automation Systems
                  </p>
                  <p className="text-sm text-[#93C5FD] mt-1">
                    Python · SQL · Power BI · AI Workflows
                  </p>
                </div>
              )}
            </div>
          </motion.div>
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
    </section>
  );
}
