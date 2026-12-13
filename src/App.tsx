import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EngagementSection } from './components/EngagementSection';
import { FaqPage } from './components/FaqPage';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { EASE_SMOOTH } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { ProcessPage } from './components/ProcessPage';
import { ServicesSection } from './components/ServicesSection';
import { TechStackSection } from './components/TechStackSection';
import { SERVICE_TITLES } from './data/portfolioData';
import {
  buildNavigationUrl,
  resolvePageFromHash,
  resolvePageFromLocation,
  type ActivePage,
} from './utils/navigationLogic';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(() =>
    typeof window !== 'undefined'
      ? resolvePageFromLocation(window.location.pathname, window.location.hash)
      : 'home'
  );
  const [selectedService, setSelectedService] = useState<string>(
    SERVICE_TITLES[0]
  );

  useEffect(() => {
    function syncPageFromUrl() {
      setActivePage(
        resolvePageFromLocation(window.location.pathname, window.location.hash)
      );
    }

    window.addEventListener('hashchange', syncPageFromUrl);
    window.addEventListener('popstate', syncPageFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncPageFromUrl);
      window.removeEventListener('popstate', syncPageFromUrl);
    };
  }, []);

  function scrollToSection(sectionId: string) {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleNavigate(href: string) {
    const nextPage = resolvePageFromHash(href);
    const cleanId = href.replace(/^[#/]+/, '') || 'top';
    const nextUrl = buildNavigationUrl(href);
    const currentUrl = `${window.location.pathname}${window.location.hash}`;

    if (currentUrl !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }

    if (nextPage !== activePage) {
      setActivePage(nextPage);
      if (nextPage === 'home') {
        if (cleanId === 'top') {
          window.scrollTo({ top: 0, behavior: 'instant' });
        } else {
          window.requestAnimationFrame(() => {
            window.setTimeout(() => scrollToSection(cleanId), 260);
          });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      return;
    }

    if (nextPage === 'home') {
      scrollToSection(cleanId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleSelectServiceAndScroll(serviceTitle: string) {
    setSelectedService(serviceTitle);
    handleNavigate('#contact');
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060B17] text-[#E0F2FE] flex flex-col">
        <Navbar activePage={activePage} onNavigate={handleNavigate} />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activePage === 'process' ? (
              <motion.div
                key="process-page"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: EASE_SMOOTH }}
              >
                <ProcessPage
                  onBackHome={() => handleNavigate('#top')}
                  onStartProject={handleSelectServiceAndScroll}
                />
              </motion.div>
            ) : activePage === 'faq' ? (
              <motion.div
                key="faq-page"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: EASE_SMOOTH }}
              >
                <FaqPage
                  onBackHome={() => handleNavigate('#top')}
                  onGoToContact={handleSelectServiceAndScroll}
                />
              </motion.div>
            ) : (
              <motion.div
                key="home-page"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE_SMOOTH }}
              >
                <Hero onSelectService={handleSelectServiceAndScroll} />
                <ServicesSection
                  onSelectService={handleSelectServiceAndScroll}
                />
                <AboutSection
                  onViewProcess={() => handleNavigate('#process')}
                  onContact={() => handleNavigate('#contact')}
                />
                <TechStackSection />
                <EngagementSection
                  onSelectEngagement={handleSelectServiceAndScroll}
                />
                <ContactSection selectedService={selectedService} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
