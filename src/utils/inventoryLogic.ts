export type StockStatus = 'Critical' | 'Low' | 'Healthy';

export interface SkuInventoryInput {
  skuCode: string;
  productName: string;
  category: string;
  warehouseBin: string;
  supplier: string;
  onHand: number;
  dailyVelocity: number;
  leadTimeDays: number;
  safetyStock: number;
  unitCostInr: number;
  lastSynced: string;
}

export interface EvaluatedSku extends SkuInventoryInput {
  reorderPoint: number;
  daysOfCover: number;
  status: StockStatus;
  suggestedOrderQty: number;
  stockValueInr: number;
}

export interface InventorySummary {
  totalTrackedSkus: number;
  sampleUnitsOnHand: number;
  criticalCount: number;
  lowCount: number;
  healthyCount: number;
  avgDaysOfCover: number;
  totalSampleValueInr: number;
}

export function calculateReorderPoint(
  dailyVelocity: number,
  leadTimeDays: number,
  safetyStock: number
): number {
  const safeVelocity = Math.max(0, dailyVelocity);
  const safeLead = Math.max(0, leadTimeDays);
  const safeBuffer = Math.max(0, safetyStock);
  return Math.ceil(safeVelocity * safeLead + safeBuffer);
}

export function calculateDaysOfCover(onHand: number, dailyVelocity: number): number {
  if (dailyVelocity <= 0) {
    return onHand > 0 ? 999 : 0;
  }
  return Math.round((Math.max(0, onHand) / dailyVelocity) * 10) / 10;
}

export function evaluateStockStatus(
  onHand: number,
  reorderPoint: number,
  safetyStock: number
): StockStatus {
  if (onHand <= safetyStock) {
    return 'Critical';
  }
  if (onHand <= reorderPoint) {
    return 'Low';
  }
  return 'Healthy';
}

export function calculateSuggestedOrderQty(
  onHand: number,
  reorderPoint: number,
  dailyVelocity: number,
  targetCoverDays = 21
): number {
  if (onHand > reorderPoint) {
    return 0;
  }
  const targetStock = Math.ceil(Math.max(0, dailyVelocity) * targetCoverDays + reorderPoint * 0.25);
  return Math.max(0, targetStock - Math.max(0, onHand));
}

export function evaluateSkuRecord(record: SkuInventoryInput): EvaluatedSku {
  const reorderPoint = calculateReorderPoint(
    record.dailyVelocity,
    record.leadTimeDays,
    record.safetyStock
  );
  const daysOfCover = calculateDaysOfCover(record.onHand, record.dailyVelocity);
  const status = evaluateStockStatus(record.onHand, reorderPoint, record.safetyStock);
  const suggestedOrderQty = calculateSuggestedOrderQty(
    record.onHand,
    reorderPoint,
    record.dailyVelocity
  );
  const stockValueInr = Math.max(0, record.onHand) * Math.max(0, record.unitCostInr);

  return {
    ...record,
    reorderPoint,
    daysOfCover,
    status,
    suggestedOrderQty,
    stockValueInr,
  };
}

export function summarizeInventory(
  evaluatedSkus: EvaluatedSku[],
  totalCatalogCount = 248
): InventorySummary {
  if (evaluatedSkus.length === 0) {
    return {
      totalTrackedSkus: totalCatalogCount,
      sampleUnitsOnHand: 0,
      criticalCount: 0,
      lowCount: 0,
      healthyCount: 0,
      avgDaysOfCover: 0,
      totalSampleValueInr: 0,
    };
  }

  let sampleUnitsOnHand = 0;
  let criticalCount = 0;
  let lowCount = 0;
  let healthyCount = 0;
  let totalCover = 0;
  let totalSampleValueInr = 0;

  for (const sku of evaluatedSkus) {
    sampleUnitsOnHand += sku.onHand;
    totalCover += sku.daysOfCover;
    totalSampleValueInr += sku.stockValueInr;
    if (sku.status === 'Critical') criticalCount += 1;
    else if (sku.status === 'Low') lowCount += 1;
    else healthyCount += 1;
  }

  return {
    totalTrackedSkus: totalCatalogCount,
    sampleUnitsOnHand,
    criticalCount,
    lowCount,
    healthyCount,
    avgDaysOfCover: Math.round((totalCover / evaluatedSkus.length) * 10) / 10,
    totalSampleValueInr,
  };
}

export function filterSkusByStatus(
  skus: EvaluatedSku[],
  filter: 'All' | StockStatus
): EvaluatedSku[] {
  if (filter === 'All') {
    return skus;
  }
  return skus.filter((sku) => sku.status === filter);
}
