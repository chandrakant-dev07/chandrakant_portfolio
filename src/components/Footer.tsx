import type { MouseEvent } from 'react';
import { CONTACT_INFO, NAV_LINKS } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  function handleQuickLink(event: MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault();
    onNavigate(href);
  }

  return (
    <footer className="bg-[#040812] text-[#93C5FD] border-t border-[#162744]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#162744]">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold text-[#E0F2FE] tracking-wide">
              {CONTACT_INFO.footerTitle}
            </p>
            <p className="mt-3 text-sm text-[#79A6DA] leading-relaxed max-w-sm">
              Helping e-commerce brands, wholesalers, and local businesses turn manual workflows into dependable automated systems.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#E0F2FE] tracking-wide">
              Quick Links
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleQuickLink(e, link.href)}
                    className="text-[#93C5FD] hover:text-[#E0F2FE] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#E0F2FE] tracking-wide">
              Direct Contact
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-[#BAE6FD] hover:text-[#E0F2FE] transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-mono text-[#BAE6FD] hover:text-[#E0F2FE] transition-colors tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#79A6DA]">
          <p>&copy; {currentYear} Chandrakant. All rights reserved.</p>
          <p>BCA &amp; MCA Postgraduate · Supply Chain Management Certified</p>
        </div>
      </div>
    </footer>
  );
}
