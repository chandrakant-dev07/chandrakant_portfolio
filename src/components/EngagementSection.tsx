import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { ENGAGEMENT_MODELS } from '../data/portfolioData';
import { EASE_SMOOTH, Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface EngagementSectionProps {
  onSelectEngagement: (defaultService: string) => void;
}

export function EngagementSection({
  onSelectEngagement,
}: EngagementSectionProps) {
  return (
    <section
      id="engagement"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#162744]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#38BDF8] tracking-tight">
            How We Can Work Together
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#E0F2FE] tracking-tight leading-tight [text-wrap:balance]">
            Two Flexible Ways to Automate &amp; Scale Your Business
          </h2>
        </Reveal>

        <StaggerGrid
          staggerDelay={0.1}
          className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {ENGAGEMENT_MODELS.map((model) => {
            const isBlue = model.accent === 'blue';
            return (
              <StaggerItem key={model.id} hoverLift>
                <div className="h-full bg-[#0D1628] border border-[#1E3356] hover:border-[#3B82F6]/50 transition-colors rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <p
                      className={`text-xs font-semibold tracking-tight ${
                        isBlue ? 'text-[#38BDF8]' : 'text-[#34D399]'
                      }`}
                    >
                      {model.label}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-[#E0F2FE] tracking-tight">
                      {model.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#A8CCF5] leading-relaxed">
                      {model.description}
                    </p>

                    <ul className="mt-6 pt-6 border-t border-[#182B4C] space-y-3.5">
                      {model.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm"
                        >
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              isBlue ? 'text-[#60A5FA]' : 'text-[#34D399]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed text-[#A8CCF5]">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.15, ease: EASE_SMOOTH }}
                      type="button"
                      onClick={() => onSelectEngagement(model.defaultService)}
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1628] ${
                        isBlue
                          ? 'bg-[#2563EB] hover:bg-[#3B82F6] text-[#F0F9FF] focus-visible:ring-[#38BDF8]'
                          : 'bg-[#13223D] hover:bg-[#1B2F52] border border-[#2B4878] text-[#E0F2FE] focus-visible:ring-[#38BDF8]'
                      }`}
                    >
                      <span>{model.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </motion.button>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
