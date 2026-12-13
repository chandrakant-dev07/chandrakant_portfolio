import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  MessageCircle,
} from 'lucide-react';
import { CONTACT_INFO, SERVICE_TITLES } from '../data/portfolioData';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  type FaqCategory,
} from '../data/pagesData';
import { filterItemsByCategory } from '../utils/navigationLogic';
import { EASE_SMOOTH, Reveal } from './MotionPrimitives';

interface FaqPageProps {
  onBackHome: () => void;
  onGoToContact: (defaultService: string) => void;
}

export function FaqPage({ onBackHome, onGoToContact }: FaqPageProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('All');
  const [openIds, setOpenIds] = useState<string[]>([
    FAQ_ITEMS[0].id,
    FAQ_ITEMS[1].id,
  ]);

  const visibleFaqs = useMemo(
    () => filterItemsByCategory(FAQ_ITEMS, activeCategory),
    [activeCategory]
  );

  function toggleFaq(id: string) {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
        <Reveal immediate>
          <p className="text-sm font-semibold text-[#38BDF8] tracking-tight">
            FAQ
          </p>
          <h1 className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-extrabold text-[#E0F2FE] tracking-tight leading-[1.12] [text-wrap:balance]">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#A8CCF5] leading-relaxed max-w-2xl">
            Straightforward answers on tools, turnaround times, data privacy, websites, and how monthly retainers or one-time builds work.
          </p>
        </Reveal>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter FAQs by topic"
          className="mt-8 flex flex-wrap items-center gap-2 pb-6 border-b border-[#162744]"
        >
          {FAQ_CATEGORIES.map((category) => {
            const selected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  selected
                    ? 'bg-[#2563EB] text-[#F0F9FF]'
                    : 'bg-[#0D1628] border border-[#1E3356] text-[#93C5FD] hover:text-[#E0F2FE] hover:border-[#3B82F6]/50'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Accessible Animated Accordion List */}
        <div className="mt-6 bg-[#0D1628] border border-[#1E3356] rounded-2xl divide-y divide-[#182B4C] overflow-hidden">
          {visibleFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div key={faq.id}>
                <h2 className="m-0">
                  <button
                    type="button"
                    id={`faq-btn-${faq.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-5 text-left flex items-start justify-between gap-4 hover:bg-[#111E36] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
                  >
                    <div>
                      <span className="block text-xs font-medium text-[#38BDF8] mb-1">
                        {faq.category}
                      </span>
                      <span className="font-display text-base sm:text-[17px] font-bold text-[#E0F2FE] leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#79A6DA] shrink-0 mt-1 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#38BDF8]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h2>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                      className="px-6 pb-6 pt-0 text-sm sm:text-[15px] text-[#A8CCF5] leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA */}
        <Reveal className="mt-10 bg-[#0D1628] border border-[#1E3356] rounded-2xl p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#E0F2FE] tracking-tight">
              Still have a specific question about your workflow?
            </h2>
            <p className="mt-1.5 text-sm text-[#A8CCF5]">
              Message me directly on WhatsApp or send your requirements through the contact form.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={CONTACT_INFO.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1628] focus-visible:ring-[#10B981]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ask on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onGoToContact(SERVICE_TITLES[0])}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg border border-[#243C66] bg-[#081020] hover:bg-[#13223D] text-[#BAE6FD] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1628] focus-visible:ring-[#38BDF8]"
            >
              <span>Send Inquiry</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
