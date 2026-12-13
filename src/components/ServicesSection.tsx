import {
  ArrowRight,
  BarChart3,
  Bot,
  Boxes,
  Globe,
  Workflow,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'w-5 h-5 text-[#60A5FA]';
  switch (name) {
    case 'boxes':
      return <Boxes className={iconClass} aria-hidden="true" />;
    case 'barChart':
      return <BarChart3 className={iconClass} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={iconClass} aria-hidden="true" />;
    case 'bot':
      return <Bot className={iconClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#162744]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#38BDF8] tracking-tight">
            Services
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#E0F2FE] tracking-tight leading-tight [text-wrap:balance]">
            Practical Data, Automation &amp; Web Solutions Built for Real Operations
          </h2>
          <p className="mt-3 text-base text-[#A8CCF5] leading-relaxed">
            Every system is designed to replace repetitive manual work, surface clear numbers for daily decisions, and scale with your order volume.
          </p>
        </Reveal>

        {/* Asymmetric 6-column Bento Grid with Staggered Reveal & Subtle Hover Lift */}
        <StaggerGrid
          staggerDelay={0.07}
          className="mt-10 grid grid-cols-1 md:grid-cols-6 gap-6"
        >
          {SERVICES.map((service) => (
            <StaggerItem
              key={service.id}
              hoverLift
              className={service.featuredSpan ? 'md:col-span-3' : 'md:col-span-2'}
            >
              <article className="h-full bg-[#0D1628] border border-[#1E3356] hover:border-[#3B82F6]/60 rounded-xl p-6 sm:p-7 transition-colors duration-150 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-10 h-10 rounded-lg bg-[#2563EB]/15 border border-[#3B82F6]/25 flex items-center justify-center shrink-0">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <span className="font-mono text-xs font-medium text-[#79A6DA] tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#E0F2FE] tracking-tight leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-[#A8CCF5] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#182B4C] flex flex-col gap-3">
                  <p className="text-xs font-medium text-[#79A6DA]">
                    {service.deliverable}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    aria-label={`Inquire about ${service.title}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#60A5FA] hover:text-[#93C5FD] transition-colors w-fit min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm cursor-pointer"
                  >
                    <span>Inquire about this service</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
