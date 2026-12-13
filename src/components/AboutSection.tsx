import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Layers,
  UserCheck,
} from 'lucide-react';
import { EASE_SMOOTH, Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface AboutSectionProps {
  onViewProcess: () => void;
  onContact: () => void;
}

const ABOUT_PILLARS = [
  {
    icon: Award,
    title: 'Education & Domain Certification',
    detail:
      'BCA & MCA Postgraduate paired with formal Supply Chain Management certification—combining software engineering with inventory and logistics fundamentals.',
  },
  {
    icon: Briefcase,
    title: 'Businesses I Support',
    detail:
      'E-commerce sellers on Amazon, Flipkart & Shopify, wholesale distributors managing 200+ SKUs, and local shops, clinics, and service businesses.',
  },
  {
    icon: Layers,
    title: 'Practical, Owned Systems',
    detail:
      'Built on dependable tools your team can actually use—Python, SQL, Power BI, Excel, Google Sheets, AI workflows, and fast modern websites with 100% client ownership.',
  },
  {
    icon: UserCheck,
    title: 'Direct One-on-One Execution',
    detail:
      'No agency handoffs or middlemen. You work directly with me from operational audit and data cleanup through launch, team walkthrough, and ongoing support.',
  },
] as const;

export function AboutSection({ onViewProcess, onContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#162744]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Narrative & Direct Actions */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#38BDF8] tracking-tight">
              About
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#E0F2FE] tracking-tight leading-tight [text-wrap:balance]">
              Combining Software Engineering with Real Supply Chain Operations
            </h2>

            <p className="mt-5 text-base text-[#A8CCF5] leading-relaxed">
              I&apos;m Chandrakant—a Supply Chain Data Analyst, AI Business
              Automation Specialist, and Web Developer with a postgraduate
              background in computer applications (BCA &amp; MCA) and
              certification in Supply Chain Management.
            </p>

            <p className="mt-4 text-base text-[#A8CCF5] leading-relaxed">
              Most growing sellers and wholesalers lose hours every week to
              disconnected spreadsheets, late stockout warnings, and manual
              order tracking. My focus is building clean, reliable automation
              and reporting systems—alongside fast local business websites—that
              save time immediately and stay simple for your team to run.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15, ease: EASE_SMOOTH }}
                type="button"
                onClick={onContact}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-[#F0F9FF] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B17] focus-visible:ring-[#38BDF8]"
              >
                <span>Work With Me</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </motion.button>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15, ease: EASE_SMOOTH }}
                type="button"
                onClick={onViewProcess}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#0D1628] hover:bg-[#13203B] border border-[#243C66] text-[#BAE6FD] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B17] focus-visible:ring-[#38BDF8]"
              >
                <span>See My 4-Step Process</span>
              </motion.button>
            </div>
          </Reveal>

          {/* Right Column: Clean Single-Elevation Credentials & Principles Card */}
          <StaggerGrid
            staggerDelay={0.07}
            className="lg:col-span-7 bg-[#0D1628] border border-[#1E3356] rounded-2xl divide-y divide-[#182B4C]"
          >
            {ABOUT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem
                  key={pillar.title}
                  className="p-6 sm:p-7 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#2563EB]/15 border border-[#3B82F6]/25 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-[#60A5FA]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#E0F2FE] tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-[15px] text-[#A8CCF5] leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
