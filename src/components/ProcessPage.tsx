import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  MessageCircle,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import {
  CLIENT_PREP_ITEMS,
  PROCESS_TRACKS,
  type ProcessTrackId,
} from '../data/pagesData';
import { EASE_SMOOTH, Reveal } from './MotionPrimitives';

interface ProcessPageProps {
  onBackHome: () => void;
  onStartProject: (defaultService: string) => void;
}

export function ProcessPage({ onBackHome, onStartProject }: ProcessPageProps) {
  const [activeTrackId, setActiveTrackId] =
    useState<ProcessTrackId>('automation');

  const activeTrack =
    PROCESS_TRACKS.find((track) => track.id === activeTrackId) ??
    PROCESS_TRACKS[0];

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Back Link */}
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#93C5FD] hover:text-[#E0F2FE] transition-colors mb-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Back to Portfolio Overview</span>
        </button>

        {/* Page Hero Header */}
        <Reveal immediate className="max-w-3xl">
          <p className="text-sm font-semibold text-[#38BDF8] tracking-tight">
            Process
          </p>
          <h1 className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-extrabold text-[#E0F2FE] tracking-tight leading-[1.12] [text-wrap:balance]">
            A Structured 4-Step Process from Manual Work to Reliable Automation
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#A8CCF5] leading-relaxed">
            Every engagement follows clear milestones, early interactive previews, and zero disruption to your daily sales or warehouse operations.
          </p>
        </Reveal>

        {/* Interactive Track Switcher */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#162744]">
          <div
            role="tablist"
            aria-label="Choose project process track"
            className="inline-flex items-center gap-1.5 p-1 bg-[#0D1628] border border-[#1E3356] rounded-lg w-fit max-w-full overflow-x-auto"
          >
            {PROCESS_TRACKS.map((track) => {
              const selected = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTrackId(track.id)}
                  className={`px-4 py-2 min-h-[40px] rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    selected
                      ? 'bg-[#2563EB] text-[#F0F9FF]'
                      : 'text-[#93C5FD] hover:text-[#E0F2FE]'
                  }`}
                >
                  {track.label}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#BAE6FD]">
            <Clock className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
            <span>{activeTrack.totalTimeline}</span>
          </div>
        </div>

        <p className="mt-5 text-sm sm:text-base text-[#A8CCF5]">
          {activeTrack.tagline}
        </p>

        {/* Animated 4-Step Delivery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTrack.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
            className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {activeTrack.steps.map((step) => (
              <motion.article
                key={step.number}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.16, ease: EASE_SMOOTH }}
                className="bg-[#0D1628] border border-[#1E3356] hover:border-[#3B82F6]/50 transition-colors rounded-xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm font-bold text-[#38BDF8] tabular-nums">
                      {step.number}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#79A6DA] tabular-nums">
                      {step.timeframe}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-bold text-[#E0F2FE] tracking-tight">
                    {step.title}
                  </h2>

                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#A8CCF5] leading-relaxed">
                    {step.summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#182B4C]">
                  <p className="text-xs font-semibold text-[#79A6DA] mb-3">
                    Key Deliverables
                  </p>
                  <ul className="space-y-2.5">
                    {step.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#A8CCF5]"
                      >
                        <Check
                          className="w-4 h-4 text-[#34D399] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* What You Need to Get Started */}
        <Reveal className="mt-14 pt-12 border-t border-[#162744]">
          <section aria-labelledby="prep-heading">
            <h2
              id="prep-heading"
              className="text-xl sm:text-2xl font-bold text-[#E0F2FE] tracking-tight"
            >
              What You Need to Get Started
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A8CCF5] max-w-2xl">
              No complex technical brief or internal IT team is required—just the basics of how your business runs today.
            </p>

            <div className="mt-6 bg-[#0D1628] border border-[#1E3356] rounded-xl">
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#182B4C]">
                {CLIENT_PREP_ITEMS.map((item) => (
                  <div key={item.title} className="p-6">
                    <h3 className="text-base font-bold text-[#E0F2FE]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#A8CCF5] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* Bottom Conversion Strip */}
        <Reveal className="mt-12 bg-[#0D1628] border border-[#1E3356] rounded-2xl p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-xl sm:text-2xl font-bold text-[#E0F2FE] tracking-tight">
              Ready for Step 1? Let&apos;s Map Out Your System
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A8CCF5] leading-relaxed">
              Share your SKU count, reporting goals, or website needs and get a clear timeline and fixed quote within 24 hours.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onStartProject(activeTrack.defaultService)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-[#F0F9FF] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1628] focus-visible:ring-[#38BDF8]"
            >
              <span>Start Your Project Inquiry</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href={CONTACT_INFO.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1628] focus-visible:ring-[#10B981]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
