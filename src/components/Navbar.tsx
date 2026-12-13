import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../data/portfolioData';
import type { ActivePage } from '../utils/navigationLogic';
import { EASE_SMOOTH } from './MotionPrimitives';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (href: string) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function handleLinkClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(href);
  }

  return (
    <header className="sticky top-0 z-40 bg-[#060B17]/90 backdrop-blur-md border-b border-[#1A2D4F]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="font-display text-xl font-extrabold tracking-tight text-[#E0F2FE] hover:text-[#BAE6FD] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
        >
          Chandrakant<span className="text-[#38BDF8]">.</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#93C5FD]"
        >
          {NAV_LINKS.map((link) => {
            const isCurrentPage =
              (link.page === 'process' && activePage === 'process') ||
              (link.page === 'faq' && activePage === 'faq');
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isCurrentPage ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`py-1 transition-colors duration-150 whitespace-nowrap shrink-0 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#38BDF8] after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm ${
                  isCurrentPage
                    ? 'text-[#E0F2FE] font-semibold after:w-full'
                    : 'hover:text-[#E0F2FE] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.14 }}
            href={CONTACT_INFO.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060B17] focus-visible:ring-[#10B981]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp Me</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#1E3356] text-[#BAE6FD] hover:bg-[#0D1628] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: EASE_SMOOTH }}
            className="md:hidden border-t border-[#1A2D4F] bg-[#091224] px-4 py-3"
          >
            <ul className="flex flex-col divide-y divide-[#162744]">
              {NAV_LINKS.map((link) => {
                const isCurrentPage =
                  (link.page === 'process' && activePage === 'process') ||
                  (link.page === 'faq' && activePage === 'faq');
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isCurrentPage ? 'page' : undefined}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`flex items-center min-h-[44px] py-2 text-base transition-colors ${
                        isCurrentPage
                          ? 'font-bold text-[#38BDF8]'
                          : 'font-medium text-[#BAE6FD] hover:text-[#E0F2FE]'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
