export type ProcessTrackId = 'automation' | 'website';

export interface ProcessStep {
  number: string;
  title: string;
  timeframe: string;
  summary: string;
  deliverables: readonly string[];
}

export interface ProcessTrack {
  id: ProcessTrackId;
  label: string;
  tagline: string;
  totalTimeline: string;
  defaultService: string;
  steps: readonly ProcessStep[];
}

export const PROCESS_TRACKS: readonly ProcessTrack[] = [
  {
    id: 'automation',
    label: 'Data, Inventory & AI Automation',
    tagline:
      'For e-commerce sellers, wholesalers, and distributors eliminating manual spreadsheets and stockouts.',
    totalTimeline: 'Typical Delivery: 7 – 14 Days',
    defaultService: 'E-Commerce Inventory & Catalog Management',
    steps: [
      {
        number: '01.',
        title: 'Operations Audit & Data Discovery',
        timeframe: 'Days 1 – 2',
        summary:
          'We review your current Excel/Google Sheets files, Amazon/Flipkart/Shopify exports, SKU count, supplier lead times, and manual bottlenecks.',
        deliverables: [
          'Audit of existing spreadsheets and SKU data quality',
          'Clear automation blueprint & KPI list',
          'Fixed project scope, timeline, and transparent quote',
        ],
      },
      {
        number: '02.',
        title: 'Pipeline & Dashboard Architecture',
        timeframe: 'Days 3 – 6',
        summary:
          'I clean and structure your catalog into a reliable SQL/Python or Sheets model and share an early interactive prototype for feedback.',
        deliverables: [
          'Standardized SKU master table with zero duplicate entries',
          'Automated reorder point & safety-stock formula rules',
          'Working Power BI or Google Sheets prototype preview',
        ],
      },
      {
        number: '03.',
        title: 'Automation Build, AI Workflows & Testing',
        timeframe: 'Days 7 – 11',
        summary:
          'Connect scheduled refreshes, color-coded warehouse trackers, and AI document/inquiry workflows—validated against real historical orders.',
        deliverables: [
          'End-to-end automated data refresh scripts',
          'Accuracy verification against your recent sales & stock counts',
          'Alert formatting for Critical, Low, and Healthy inventory tiers',
        ],
      },
      {
        number: '04.',
        title: 'Team Handover & Optional Monthly Retainer',
        timeframe: 'Days 12 – 14+',
        summary:
          'Full deployment, a live walkthrough for your staff, and clean documentation—with optional ongoing weekly reporting and maintenance.',
        deliverables: [
          '30-minute recorded team walkthrough & usage guide',
          '100% ownership of all scripts, databases, and dashboards',
          'Optional monthly retainer for weekly updates & upkeep',
        ],
      },
    ],
  },
  {
    id: 'website',
    label: 'Local Business Website Build',
    tagline:
      'For local shops, clinics, distributors, and service businesses turning online visitors into WhatsApp & phone leads.',
    totalTimeline: 'Typical Delivery: 7 – 12 Days',
    defaultService: 'Website Building & Ongoing Website Handling',
    steps: [
      {
        number: '01.',
        title: 'Business Goals & Content Alignment',
        timeframe: 'Days 1 – 2',
        summary:
          'We clarify your ideal local customers, key services/products, service area, and direct inquiry channels (WhatsApp, calls, lead form).',
        deliverables: [
          'Single-page or multi-section site structure plan',
          'Conversion-focused headline & service copy draft',
          'Fixed pricing and launch milestone schedule',
        ],
      },
      {
        number: '02.',
        title: 'Mobile-First Design & Preview Link',
        timeframe: 'Days 3 – 5',
        summary:
          'I build a fast, clean, mobile-first layout tailored to your business so you can review the real site on your phone and desktop early.',
        deliverables: [
          'Responsive desktop and mobile layout preview',
          'Clear service showcase, trust markers, and location details',
          'Fast-loading assets with readable typography',
        ],
      },
      {
        number: '03.',
        title: 'WhatsApp Lead Flow & Local SEO Setup',
        timeframe: 'Days 6 – 9',
        summary:
          'Wire validated contact forms, direct WhatsApp buttons, structured page titles, meta descriptions, and performance optimizations.',
        deliverables: [
          'Click-to-WhatsApp, tap-to-call, and validated inquiry forms',
          'On-page local SEO metadata and clean semantic structure',
          'Cross-device testing across mobile and desktop screens',
        ],
      },
      {
        number: '04.',
        title: 'Domain Launch & Smooth Handover',
        timeframe: 'Days 10 – 12',
        summary:
          'Publish your website live on your domain, verify every link and form submission, and share a quick guide for future edits.',
        deliverables: [
          'Live production deployment and SSL verification',
          'Post-launch check of speed, forms, and WhatsApp links',
          'Support window for minor copy or photo updates',
        ],
      },
    ],
  },
] as const;

export const CLIENT_PREP_ITEMS = [
  {
    title: 'Sample Exports or Current Sheet',
    detail:
      'Just share 1–2 recent sales, stock, or catalog spreadsheets (or your current business profile for websites). No cleanup needed beforehand.',
  },
  {
    title: 'Top 2–3 Operational Pain Points',
    detail:
      'Tell me what wastes the most hours every week—stockouts, manual report merging, invoice entry, or lack of online leads.',
  },
  {
    title: '20-Minute Kickoff Alignment',
    detail:
      'A focused WhatsApp call or chat to confirm goals, KPIs, and delivery dates so development starts cleanly without back-and-forth delays.',
  },
] as const;

export type FaqCategory =
  | 'All'
  | 'Inventory & Power BI'
  | 'AI & Automation'
  | 'Websites'
  | 'Pricing & Process';

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  'All',
  'Inventory & Power BI',
  'AI & Automation',
  'Websites',
  'Pricing & Process',
] as const;

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'software-licenses',
    category: 'Inventory & Power BI',
    question:
      'Do I need expensive software licenses to run automated inventory and reporting?',
    answer:
      'No. Most small and mid-sized businesses run smoothly on tools they already have—Google Sheets, Microsoft Excel, Python, SQL, and Power BI Desktop. If your team needs cloud-shared Power BI dashboards, I help you choose the lowest-cost setup before we build anything.',
  },
  {
    id: 'messy-exports',
    category: 'Inventory & Power BI',
    question:
      'Our Amazon, Flipkart, Shopify, and Tally spreadsheets are messy. Can you still automate them?',
    answer:
      'Yes—cleaning and unifying messy raw exports is one of the highest-impact parts of my work. I build repeatable Python and SQL transformations that normalize SKU codes, remove duplicates, reconcile returns, and feed clean data straight into your dashboards and reorder trackers.',
  },
  {
    id: 'timeline-reporting',
    category: 'Inventory & Power BI',
    question:
      'How long does it take to set up an automated inventory system or weekly Power BI dashboard?',
    answer:
      'Most core inventory trackers and executive dashboards go live within 7 to 14 days. You receive an early working prototype within the first week using your real SKU data so you can verify every calculation before final rollout.',
  },
  {
    id: 'ai-practical-use',
    category: 'AI & Automation',
    question:
      'What AI business automations actually save time for wholesalers and local businesses?',
    answer:
      'I focus strictly on practical workflows with clear time savings: extracting line items from supplier PDF invoices into Excel/Google Sheets, routing and drafting replies for repetitive customer inquiries, summarizing weekly sales anomalies, and automating order-to-dispatch notifications.',
  },
  {
    id: 'data-privacy',
    category: 'AI & Automation',
    question: 'How do you keep our sales figures, supplier pricing, and customer data secure?',
    answer:
      'Your operational data stays strictly within your own accounts (your Google Workspace, database, or Power BI workspace). I never share client datasets, can sign an NDA on request, and transfer 100% ownership of all code, queries, and templates to you upon completion.',
  },
  {
    id: 'format-changes',
    category: 'AI & Automation',
    question:
      'What happens if a marketplace changes its CSV format or a script needs an update later?',
    answer:
      'Clients on a Monthly Operations Retainer get proactive monitoring and quick script adjustments included. For one-time builds, everything is documented cleanly and I remain available for fast on-demand updates whenever your workflow evolves.',
  },
  {
    id: 'website-timeline',
    category: 'Websites',
    question:
      'How long does a local business website take, and will it work smoothly on mobile phones?',
    answer:
      'A high-converting local business website typically takes 7 to 12 days from kickoff to launch. Every site is built mobile-first for fast loading on Indian mobile networks, includes foundational local SEO, and features direct WhatsApp and call buttons to turn visitors into inquiries.',
  },
  {
    id: 'website-updates',
    category: 'Websites',
    question: 'Can I update my phone number, services, or project photos after launch?',
    answer:
      'Yes. I structure your website cleanly so routine text, pricing, or image updates are simple and fast. I also include a post-launch support window for minor refinements once your site is live.',
  },
  {
    id: 'retainer-vs-project',
    category: 'Pricing & Process',
    question:
      'Should I choose a Monthly Operations Retainer or a One-Time Project Build?',
    answer:
      'Choose a One-Time Project if you need a standalone local business website, a one-time SKU catalog cleanup, or an initial dashboard/AI workflow setup. Choose a Monthly Operations Retainer if you want ongoing weekly Power BI reporting, continuous inventory monitoring, and automation maintenance without hiring a full-time analyst.',
  },
  {
    id: 'how-to-start',
    category: 'Pricing & Process',
    question: 'How do we get started and how does project pricing work?',
    answer:
      'Send a quick message on WhatsApp or submit the inquiry form with your business details. After a brief 15–20 minute review of your goals or sample files, I provide a fixed, transparent quote with clear milestones before any work begins.',
  },
] as const;
