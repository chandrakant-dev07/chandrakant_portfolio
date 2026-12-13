import {
  BarChart3,
  Bot,
  Code2,
  Database,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  Megaphone,
  Table2,
  Truck,
} from 'lucide-react';
import { TECH_STACK_ITEMS } from '../data/portfolioData';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

function getStackIcon(name: string) {
  const cls = 'w-4 h-4 text-[#60A5FA] shrink-0';
  switch (name) {
    case 'Python':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'SQL':
      return <Database className={cls} aria-hidden="true" />;
    case 'Power BI':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'Microsoft Excel':
      return <Table2 className={cls} aria-hidden="true" />;
    case 'Google Sheets':
      return <FileSpreadsheet className="w-4 h-4 text-[#34D399] shrink-0" aria-hidden="true" />;
    case 'AI Automation Tools':
      return <Bot className={cls} aria-hidden="true" />;
    case 'Website Building & Handling':
      return <Globe className={cls} aria-hidden="true" />;
    case 'Digital Marketing & SEO':
      return <Megaphone className="w-4 h-4 text-[#34D399] shrink-0" aria-hidden="true" />;
    case 'Supply Chain Management':
      return <Truck className="w-4 h-4 text-[#34D399] shrink-0" aria-hidden="true" />;
    default:
      return <GraduationCap className={cls} aria-hidden="true" />;
  }
}

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="py-16 sm:py-20 border-t border-[#162744]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#38BDF8] tracking-tight">
              Tech Stack &amp; Credentials
            </p>
            <h2 className="mt-2 text-[clamp(1.625rem,2.6vw,2.15rem)] font-bold text-[#E0F2FE] tracking-tight leading-tight">
              Tools, Platforms &amp; Academic Foundation
            </h2>
          </div>
          <p className="text-sm text-[#93C5FD] max-w-md">
            Combining postgraduate computer science training with certified supply chain operations expertise.
          </p>
        </Reveal>

        {/* Dark Architectural Hairline Grid */}
        <StaggerGrid
          staggerDelay={0.04}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-[#1A2D4F] gap-px border border-[#1E3356] rounded-xl overflow-hidden"
        >
          {TECH_STACK_ITEMS.map((item) => (
            <StaggerItem
              key={item.name}
              className="bg-[#0D1628] hover:bg-[#111E36] transition-colors px-5 py-4 flex items-center gap-3.5"
            >
              <div className="w-9 h-9 rounded-md bg-[#081020] border border-[#1E3356] flex items-center justify-center shrink-0">
                {getStackIcon(item.name)}
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm sm:text-[15px] font-semibold text-[#E0F2FE] leading-snug">
                  {item.name}
                </p>
                <p className="text-xs text-[#79A6DA] mt-0.5">
                  {item.category}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
