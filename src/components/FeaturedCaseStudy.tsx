import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  FileSpreadsheet,
  Film,
  Image as ImageIcon,
  RotateCcw,
  SlidersHorizontal,
  Upload,
} from 'lucide-react';
import {
  CASE_STUDY_SKUS,
  GENERATED_ASSETS,
  POWER_BI_CATEGORY_KPIS,
} from '../data/portfolioData';
import {
  evaluateSkuRecord,
  filterSkusByStatus,
  summarizeInventory,
  type StockStatus,
} from '../utils/inventoryLogic';

type PreviewTabId = 'powerbi' | 'reorder' | 'sheets';

interface UploadedMedia {
  url: string;
  name: string;
  kind: 'image' | 'video';
}

const PREVIEW_TABS: readonly {
  id: PreviewTabId;
  label: string;
  shortDesc: string;
}[] = [
  {
    id: 'powerbi',
    label: 'Power BI KPI Summary',
    shortDesc: 'Executive fill-rate, revenue mix & stockout reduction view',
  },
  {
    id: 'reorder',
    label: 'Reorder Alert Logic',
    shortDesc: 'Python & SQL safety-stock rules and PO quantity triggers',
  },
  {
    id: 'sheets',
    label: 'Google Sheets Daily View',
    shortDesc: 'Color-coded warehouse floor tracker synced every morning',
  },
];

function StatusBadge({ status }: { status: StockStatus }) {
  if (status === 'Critical') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 whitespace-nowrap">
        <AlertOctagon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Critical</span>
      </span>
    );
  }
  if (status === 'Low') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 whitespace-nowrap">
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Low</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>Healthy</span>
    </span>
  );
}

export function FeaturedCaseStudy() {
  const [activeTab, setActiveTab] = useState<PreviewTabId>('powerbi');
  const [statusFilter, setStatusFilter] = useState<'All' | StockStatus>('All');
  const [uploadedMedia, setUploadedMedia] = useState<UploadedMedia | null>(null);
  const [defaultImgFailed, setDefaultImgFailed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const evaluatedSkus = useMemo(
    () => CASE_STUDY_SKUS.map(evaluateSkuRecord),
    []
  );

  const summary = useMemo(
    () => summarizeInventory(evaluatedSkus, 248),
    [evaluatedSkus]
  );

  const filteredSkus = useMemo(
    () => filterSkusByStatus(evaluatedSkus, statusFilter),
    [evaluatedSkus, statusFilter]
  );

  function handleFileUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (uploadedMedia?.url) {
      URL.revokeObjectURL(uploadedMedia.url);
    }

    const isVideo = file.type.startsWith('video/');
    const objectUrl = URL.createObjectURL(file);
    setUploadedMedia({
      url: objectUrl,
      name: file.name,
      kind: isVideo ? 'video' : 'image',
    });
  }

  function handleResetMedia() {
    if (uploadedMedia?.url) {
      URL.revokeObjectURL(uploadedMedia.url);
    }
    setUploadedMedia(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  return (
    <section
      id="featured-work"
      className="py-16 sm:py-20 lg:py-24 border-t border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#2563EB] tracking-tight">
            Featured Case Study
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#0F172A] tracking-tight leading-tight [text-wrap:balance]">
            Automated Wholesale Inventory &amp; Demand Alert System
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Built for a multi-category wholesale distributor managing 200+ active SKUs across e-commerce and B2B retail orders.
          </p>
        </div>

        {/* Single-Elevation Flagship Case Study Shell */}
        <div className="mt-10 bg-white border border-slate-200/90 rounded-2xl shadow-[0_2px_12px_rgba(15,23,42,0.04)] overflow-hidden">
          {/* Problem Solved & Solution Built Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200/90">
            <div className="p-6 sm:p-8">
              <h3 className="text-sm font-semibold text-[#0F172A] tracking-tight">
                Problem Solved
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                Manual tracking of 200+ SKUs causing frequent stockouts and delayed vendor reorders. Warehouse staff spent hours reconciling stock spreadsheets each week while fast-moving SKUs ran dry without warning.
              </p>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="text-sm font-semibold text-[#0F172A] tracking-tight">
                Solution Built
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                Automated Python &amp; SQL data pipeline connected to a live Power BI executive dashboard and a color-coded Google Sheets daily warehouse tracker that flags reorder quantities before stock hits safety levels.
              </p>
            </div>
          </div>

          {/* Interactive Preview Tab Bar */}
          <div className="px-6 sm:px-8 py-4 bg-[#F8FAFC] border-y border-slate-200/90 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div
              role="tablist"
              aria-label="Case study interactive views"
              className="flex items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg overflow-x-auto max-w-full"
            >
              {PREVIEW_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-md text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isSelected
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-500">
              {PREVIEW_TABS.find((t) => t.id === activeTab)?.shortDesc}
            </p>
          </div>

          {/* Interactive Tab Panels */}
          <div className="p-6 sm:p-8">
            {activeTab === 'powerbi' && (
              <div
                id="panel-powerbi"
                role="tabpanel"
                aria-labelledby="tab-powerbi"
              >
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-6 border-b border-slate-200/80">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Active SKUs Tracked
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                      {summary.totalTrackedSkus}
                    </p>
                    <p className="text-xs text-[#10B981] font-medium mt-0.5">
                      100% automated sync
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Order Fill Rate
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                      97.9%
                    </p>
                    <p className="text-xs text-[#10B981] font-medium mt-0.5">
                      Up from 84.2% baseline
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Immediate Reorder Flags
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                      {summary.criticalCount} Critical · {summary.lowCount} Low
                    </p>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Sample cohort shown below
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Avg Days of Stock Cover
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                      {summary.avgDaysOfCover} days
                    </p>
                    <p className="text-xs text-[#475569] mt-0.5">
                      11.5 hrs saved weekly
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                      <h4 className="text-sm font-bold text-[#0F172A]">
                        Category Performance Breakdown (Power BI Executive Matrix)
                      </h4>
                    </div>
                    <span className="text-xs text-slate-500 font-mono tabular-nums">
                      Last Refresh: 08:30 AM IST
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                          <th className="py-3 pr-4">Category</th>
                          <th className="py-3 px-4 text-right">SKUs</th>
                          <th className="py-3 px-4 text-right">Fill Rate</th>
                          <th className="py-3 px-4 text-right">Stockouts YoY</th>
                          <th className="py-3 px-4 text-right">Monthly Rev.</th>
                          <th className="py-3 pl-4 w-44">Volume Share</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {POWER_BI_CATEGORY_KPIS.map((row) => (
                          <tr key={row.category} className="hover:bg-slate-50/70">
                            <td className="py-3.5 pr-4 font-medium text-[#0F172A]">
                              {row.category}
                            </td>
                            <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#475569]">
                              {row.skus}
                            </td>
                            <td className="py-3.5 px-4 text-right font-mono tabular-nums font-medium text-[#0F172A]">
                              {row.fillRate}
                            </td>
                            <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-[#10B981]">
                              {row.stockoutReduction}
                            </td>
                            <td className="py-3.5 px-4 text-right font-mono tabular-nums font-medium text-[#0F172A]">
                              {row.monthlyRevenue}
                            </td>
                            <td className="py-3.5 pl-4">
                              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[#2563EB]"
                                  style={{ width: `${row.barWidthPct}%` }}
                                />
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reorder' && (
              <div
                id="panel-reorder"
                role="tabpanel"
                aria-labelledby="tab-reorder"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-200/80">
                  <div>
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                      <h4 className="text-sm font-bold text-[#0F172A]">
                        Automated Reorder Point &amp; Safety Stock Rule Engine
                      </h4>
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#475569]">
                      ROP = CEIL(Daily Velocity × Supplier Lead Time + Safety Stock)
                    </p>
                  </div>

                  {/* Interactive Filter Control */}
                  <div
                    className="flex flex-wrap items-center gap-1.5"
                    role="group"
                    aria-label="Filter SKUs by stock status"
                  >
                    {(['All', 'Critical', 'Low', 'Healthy'] as const).map(
                      (statusOption) => {
                        const active = statusFilter === statusOption;
                        return (
                          <button
                            key={statusOption}
                            type="button"
                            onClick={() => setStatusFilter(statusOption)}
                            aria-pressed={active}
                            className={`px-3 py-1.5 min-h-[36px] rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                              active
                                ? 'bg-[#0F172A] text-white'
                                : 'bg-slate-100 text-[#475569] hover:bg-slate-200/80 hover:text-[#0F172A]'
                            }`}
                          >
                            {statusOption}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[720px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                        <th className="py-3 pr-3">SKU</th>
                        <th className="py-3 px-3">Product</th>
                        <th className="py-3 px-3 text-right">On Hand</th>
                        <th className="py-3 px-3 text-right">Velocity/Day</th>
                        <th className="py-3 px-3 text-right">Reorder Pt.</th>
                        <th className="py-3 px-3 text-right">Days Cover</th>
                        <th className="py-3 px-3 text-right">Suggested PO</th>
                        <th className="py-3 pl-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredSkus.map((sku) => (
                        <tr key={sku.skuCode} className="hover:bg-slate-50/70">
                          <td className="py-3 pr-3 font-mono text-xs font-semibold text-[#2563EB] whitespace-nowrap">
                            {sku.skuCode}
                          </td>
                          <td className="py-3 px-3">
                            <p className="font-medium text-[#0F172A]">
                              {sku.productName}
                            </p>
                            <p className="text-xs text-slate-500">
                              {sku.supplier} · {sku.leadTimeDays}d lead
                            </p>
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums font-medium text-[#0F172A]">
                            {sku.onHand}
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums text-[#475569]">
                            {sku.dailyVelocity}
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums text-[#475569]">
                            {sku.reorderPoint}
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums text-[#0F172A]">
                            {sku.daysOfCover}d
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-[#0F172A]">
                            {sku.suggestedOrderQty > 0
                              ? `+${sku.suggestedOrderQty} units`
                              : '—'}
                          </td>
                          <td className="py-3 pl-3 text-right">
                            <StatusBadge status={sku.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'sheets' && (
              <div
                id="panel-sheets"
                role="tabpanel"
                aria-labelledby="tab-sheets"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-200/80">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      Warehouse_Daily_Reorder_Tracker.gsheet
                    </h4>
                  </div>
                  <div className="font-mono text-xs text-[#475569] bg-slate-100 px-3 py-1.5 rounded-md overflow-x-auto">
                    fx =IF(E2&lt;=G2,&quot;Critical&quot;,IF(E2&lt;=F2,&quot;Low&quot;,&quot;Healthy&quot;))
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                      <tr className="bg-slate-100/90 border-b border-slate-200 text-xs font-mono text-slate-500">
                        <th className="py-2 px-3 border-r border-slate-200 w-10 text-center">
                          #
                        </th>
                        <th className="py-2 px-3 border-r border-slate-200">
                          A · Bin
                        </th>
                        <th className="py-2 px-3 border-r border-slate-200">
                          B · SKU Code
                        </th>
                        <th className="py-2 px-3 border-r border-slate-200">
                          C · Item &amp; Vendor
                        </th>
                        <th className="py-2 px-3 border-r border-slate-200 text-right">
                          D · Stock
                        </th>
                        <th className="py-2 px-3 border-r border-slate-200 text-right">
                          E · Reorder Pt
                        </th>
                        <th className="py-2 px-3 text-right">
                          F · Alert Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm">
                      {evaluatedSkus.map((sku, idx) => (
                        <tr
                          key={sku.skuCode}
                          className={
                            sku.status === 'Critical'
                              ? 'bg-rose-50/35'
                              : sku.status === 'Low'
                                ? 'bg-amber-50/35'
                                : 'bg-white'
                          }
                        >
                          <td className="py-2.5 px-3 border-r border-slate-200 text-center font-mono text-xs text-slate-400">
                            {idx + 2}
                          </td>
                          <td className="py-2.5 px-3 border-r border-slate-200 font-mono text-xs text-[#475569] whitespace-nowrap">
                            {sku.warehouseBin}
                          </td>
                          <td className="py-2.5 px-3 border-r border-slate-200 font-mono text-xs font-semibold text-[#0F172A] whitespace-nowrap">
                            {sku.skuCode}
                          </td>
                          <td className="py-2.5 px-3 border-r border-slate-200">
                            <span className="font-medium text-[#0F172A]">
                              {sku.productName}
                            </span>
                            <span className="text-slate-400 mx-1.5">·</span>
                            <span className="text-xs text-slate-500">
                              {sku.supplier}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 border-r border-slate-200 text-right font-mono tabular-nums font-medium text-[#0F172A]">
                            {sku.onHand}
                          </td>
                          <td className="py-2.5 px-3 border-r border-slate-200 text-right font-mono tabular-nums text-[#475569]">
                            {sku.reorderPoint}
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <StatusBadge status={sku.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Project Screenshot / Demo Video Upload & Preview Frame */}
          <div className="px-6 sm:px-8 py-6 bg-[#F8FAFC] border-t border-slate-200/90">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
              <div>
                <h4 className="text-sm font-bold text-[#0F172A]">
                  Project Screenshot &amp; Demo Video Frame
                </h4>
                <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                  {uploadedMedia
                    ? `Previewing uploaded media: ${uploadedMedia.name}`
                    : 'Default Power BI dashboard showcase — upload your own project screenshot or walkthrough video anytime to preview it here.'}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <input
                  ref={fileInputRef}
                  id="case-study-media-upload"
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileUpload}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-xs sm:text-sm font-semibold text-[#0F172A] cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <Upload className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  <span>Upload Screenshot / Video</span>
                </button>

                {uploadedMedia && (
                  <button
                    type="button"
                    onClick={handleResetMedia}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            <div className="aspect-[16/9] w-full max-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center">
              {uploadedMedia ? (
                uploadedMedia.kind === 'video' ? (
                  <video
                    src={uploadedMedia.url}
                    controls
                    className="w-full h-full object-contain bg-[#0F172A]"
                  />
                ) : (
                  <img
                    src={uploadedMedia.url}
                    alt={`Uploaded project preview: ${uploadedMedia.name}`}
                    className="w-full h-full object-contain bg-slate-50"
                  />
                )
              ) : !defaultImgFailed ? (
                <img
                  src={GENERATED_ASSETS.caseStudyPreview}
                  alt="Supply Chain Inventory Power BI dashboard displayed on a clean studio monitor"
                  referrerPolicy="no-referrer"
                  onError={() => setDefaultImgFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="p-8 text-center flex flex-col items-center justify-center">
                  <div className="flex items-center gap-3 text-slate-400 mb-3">
                    <ImageIcon className="w-7 h-7" aria-hidden="true" />
                    <Film className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Ready for Project Screenshots or Demo Video
                  </p>
                  <p className="text-xs text-[#475569] mt-1">
                    Click &ldquo;Upload Screenshot / Video&rdquo; above to preview your live Power BI or Google Sheets walkthrough.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
