import type { SkuInventoryInput } from '../utils/inventoryLogic';

export const CONTACT_INFO = {
  brandName: 'Chandrakant.',
  footerTitle: 'Chandrakant — Supply Chain Data, AI Automation & Web Solutions',
  email: 'sonawanechandrakant28@gmail.com',
  phoneDisplay: '+91 8830594721',
  phoneHref: 'tel:+918830594721',
  whatsappDigits: '918830594721',
  whatsappDirectUrl: 'https://wa.me/918830594721',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services', page: 'home' as const },
  { label: 'About', href: '#about', page: 'home' as const },
  { label: 'Process', href: '#process', page: 'process' as const },
  { label: 'FAQ', href: '#faq', page: 'faq' as const },
  { label: 'Tech Stack', href: '#tech-stack', page: 'home' as const },
  { label: 'Contact', href: '#contact', page: 'home' as const },
] as const;

export const HERO_TRUST_METRICS = [
  {
    value: '10+ Hours Saved Weekly',
    detail: 'Eliminating manual spreadsheet exports, stock checks, and report formatting',
  },
  {
    value: 'End-to-End Automation',
    detail: 'Connecting Python & SQL pipelines to live Power BI dashboards and Google Sheets',
  },
  {
    value: 'Monthly Retainer & Custom Builds',
    detail: 'Flexible ongoing operational support or fixed-scope system & website delivery',
  },
] as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverable: string;
  iconName: 'boxes' | 'barChart' | 'workflow' | 'bot' | 'globe';
  featuredSpan: boolean;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'ecommerce-inventory',
    number: '01.',
    title: 'E-Commerce Inventory & Catalog Management',
    description:
      'Weekly stock updates, SKU catalog cleanup, reorder point tracking, and return management for Amazon, Flipkart, and Shopify sellers to eliminate costly stockouts.',
    deliverable: 'SKU Hygiene · Reorder Thresholds · Marketplace Sync',
    iconName: 'boxes',
    featuredSpan: true,
  },
  {
    id: 'weekly-reporting',
    number: '02.',
    title: 'Weekly Operations & Sales Reporting',
    description:
      'Transform messy raw spreadsheets into automated, self-updating Power BI, Excel, and Google Sheets dashboards tracking sales trends, profit margins, and supplier delays.',
    deliverable: 'Power BI Executive Views · Automated Weekly Refresh',
    iconName: 'barChart',
    featuredSpan: true,
  },
  {
    id: 'workflow-automation',
    number: '03.',
    title: 'Workflow Automation Maintenance',
    description:
      'Custom Python scripts, SQL databases, and Google Workspace automations that connect customer orders, billing, and dispatch tracking without manual data entry.',
    deliverable: 'Python & SQL Pipelines · Google Workspace Scripts',
    iconName: 'workflow',
    featuredSpan: false,
  },
  {
    id: 'ai-business-automation',
    number: '04.',
    title: 'AI-Powered Business Automation Services',
    description:
      'Smart AI workflows, automated customer inquiry handling, document/invoice data extraction, and AI-assisted business processes built to scale operations faster.',
    deliverable: 'Invoice Extraction · Smart Inquiry Routing',
    iconName: 'bot',
    featuredSpan: false,
  },
  {
    id: 'local-business-websites',
    number: '05.',
    title: 'Local Business Website Development',
    description:
      'Fast, mobile-friendly, SEO-ready websites tailored for local shops, clinics, distributors, and service businesses to attract more customers online.',
    deliverable: 'Mobile-First Speed · Local SEO · WhatsApp Lead Flow',
    iconName: 'globe',
    featuredSpan: false,
  },
] as const;

export const SERVICE_TITLES = SERVICES.map((s) => s.title);

export const CASE_STUDY_SKUS: readonly SkuInventoryInput[] = [
  {
    skuCode: 'WH-4021',
    productName: 'Stainless Insulated Flask 1L',
    category: 'Home & Kitchen',
    warehouseBin: 'A-04-R2',
    supplier: 'Apex Metalworks',
    onHand: 34,
    dailyVelocity: 14,
    leadTimeDays: 6,
    safetyStock: 40,
    unitCostInr: 420,
    lastSynced: 'Today, 08:30 AM',
  },
  {
    skuCode: 'WH-1189',
    productName: 'Heavy-Duty Packaging Tape (72mm)',
    category: 'Shipping Supplies',
    warehouseBin: 'C-01-R1',
    supplier: 'Kisan PolyPack',
    onHand: 18,
    dailyVelocity: 11,
    leadTimeDays: 5,
    safetyStock: 30,
    unitCostInr: 95,
    lastSynced: 'Today, 08:30 AM',
  },
  {
    skuCode: 'WH-3094',
    productName: 'Cotton Bedsheet Set (King, Ivory)',
    category: 'Home Textiles',
    warehouseBin: 'B-12-R4',
    supplier: 'Solapur Looms Co.',
    onHand: 74,
    dailyVelocity: 9,
    leadTimeDays: 7,
    safetyStock: 35,
    unitCostInr: 680,
    lastSynced: 'Today, 08:30 AM',
  },
  {
    skuCode: 'WH-5520',
    productName: 'USB-C Braided Fast Cable 2m',
    category: 'Electronics Accessories',
    warehouseBin: 'D-03-R2',
    supplier: 'VoltEdge Imports',
    onHand: 112,
    dailyVelocity: 15,
    leadTimeDays: 8,
    safetyStock: 45,
    unitCostInr: 145,
    lastSynced: 'Today, 08:30 AM',
  },
  {
    skuCode: 'WH-2207',
    productName: 'Ceramic Dinner Bowl Set (6 Pc)',
    category: 'Home & Kitchen',
    warehouseBin: 'A-09-R1',
    supplier: 'Morbi Craft Ceramics',
    onHand: 285,
    dailyVelocity: 8,
    leadTimeDays: 9,
    safetyStock: 36,
    unitCostInr: 510,
    lastSynced: 'Today, 08:30 AM',
  },
  {
    skuCode: 'WH-6042',
    productName: 'Organic Cold-Pressed Mustard Oil 1L',
    category: 'FMCG Wholesale',
    warehouseBin: 'E-02-R3',
    supplier: 'Sahyadri Agro Mills',
    onHand: 340,
    dailyVelocity: 16,
    leadTimeDays: 4,
    safetyStock: 50,
    unitCostInr: 190,
    lastSynced: 'Today, 08:30 AM',
  },
  {
    skuCode: 'WH-7715',
    productName: 'Corrugated Dispatch Box (12x10x6)',
    category: 'Shipping Supplies',
    warehouseBin: 'C-06-R2',
    supplier: 'Deccan Box Works',
    onHand: 460,
    dailyVelocity: 22,
    leadTimeDays: 5,
    safetyStock: 80,
    unitCostInr: 32,
    lastSynced: 'Today, 08:30 AM',
  },
];

export const POWER_BI_CATEGORY_KPIS = [
  {
    category: 'Home & Kitchen',
    skus: 78,
    fillRate: '98.4%',
    stockoutReduction: '-64%',
    monthlyRevenue: '₹14.8L',
    barWidthPct: 92,
  },
  {
    category: 'FMCG Wholesale',
    skus: 64,
    fillRate: '97.9%',
    stockoutReduction: '-58%',
    monthlyRevenue: '₹11.2L',
    barWidthPct: 76,
  },
  {
    category: 'Electronics Accessories',
    skus: 52,
    fillRate: '96.1%',
    stockoutReduction: '-52%',
    monthlyRevenue: '₹8.6L',
    barWidthPct: 62,
  },
  {
    category: 'Shipping Supplies',
    skus: 54,
    fillRate: '99.2%',
    stockoutReduction: '-71%',
    monthlyRevenue: '₹4.9L',
    barWidthPct: 44,
  },
] as const;

export const TECH_STACK_ITEMS = [
  { name: 'Python', category: 'Automation & ETL' },
  { name: 'SQL', category: 'Relational Data' },
  { name: 'Power BI', category: 'Executive Dashboards' },
  { name: 'Microsoft Excel', category: 'Modeling & Macros' },
  { name: 'Google Sheets', category: 'Live Operations' },
  { name: 'AI Automation Tools', category: 'Workflow Intelligence' },
  { name: 'Web Development', category: 'Fast B2B Websites' },
  { name: 'Supply Chain Management', category: 'Certified Domain' },
  { name: 'BCA & MCA', category: 'Postgraduate CS' },
] as const;

export const ENGAGEMENT_MODELS = [
  {
    id: 'monthly-retainer',
    label: 'Ongoing Partnership',
    title: 'Monthly Operations Retainer',
    description:
      'Ideal for e-commerce brands and distributors needing ongoing weekly reporting, inventory tracking, and automation maintenance.',
    highlights: [
      'Weekly Power BI & Google Sheets KPI refresh with variance commentary',
      'Continuous SKU catalog hygiene, reorder threshold tuning, and returns reconciliation',
      'Proactive maintenance of Python, SQL, and AI automation pipelines',
      'Direct WhatsApp & email priority support for urgent operational requests',
    ],
    ctaLabel: 'Inquire About Monthly Retainer',
    defaultService: 'Weekly Operations & Sales Reporting',
    accent: 'blue' as const,
  },
  {
    id: 'one-time-project',
    label: 'Fixed-Scope Delivery',
    title: 'One-Time Project / Website Build',
    description:
      'Ideal for local business websites, custom dashboards, or one-time data cleanup and AI workflow setups.',
    highlights: [
      'End-to-end custom dashboard build or legacy spreadsheet migration to SQL/Sheets',
      'Turnkey AI document/invoice extraction or automated inquiry handling setup',
      'Fast, mobile-responsive, SEO-ready local business website with WhatsApp lead capture',
      'Complete documentation and team handover walkthrough upon launch',
    ],
    ctaLabel: 'Start a One-Time Project',
    defaultService: 'Local Business Website Development',
    accent: 'emerald' as const,
  },
] as const;

export const GENERATED_ASSETS = {
  heroImage: '/src/assets/images/hero_dark_supply_chain_1797172555376.jpg',
  caseStudyPreview: '/src/assets/images/case_study_dashboard_preview_1797170607282.jpg',
} as const;
