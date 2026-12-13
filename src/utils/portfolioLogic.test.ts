import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDaysOfCover,
  calculateReorderPoint,
  calculateSuggestedOrderQty,
  evaluateSkuRecord,
  evaluateStockStatus,
  filterSkusByStatus,
  summarizeInventory,
} from './inventoryLogic';
import { buildWhatsAppInquiryUrl, validateInquiryForm } from './contactValidation';
import { filterItemsByCategory, resolvePageFromHash } from './navigationLogic';
import { CASE_STUDY_SKUS, SERVICE_TITLES } from '../data/portfolioData';
import { FAQ_ITEMS } from '../data/pagesData';

test('calculateReorderPoint computes velocity * leadTime + safetyStock', () => {
  assert.equal(calculateReorderPoint(14, 6, 40), 124);
  assert.equal(calculateReorderPoint(8.5, 3, 10), 36);
  assert.equal(calculateReorderPoint(-5, 4, 20), 20);
});

test('evaluateStockStatus classifies Critical, Low, and Healthy accurately', () => {
  assert.equal(evaluateStockStatus(30, 100, 40), 'Critical');
  assert.equal(evaluateStockStatus(40, 100, 40), 'Critical');
  assert.equal(evaluateStockStatus(75, 100, 40), 'Low');
  assert.equal(evaluateStockStatus(100, 100, 40), 'Low');
  assert.equal(evaluateStockStatus(101, 100, 40), 'Healthy');
});

test('calculateDaysOfCover and suggested order quantities work across edge cases', () => {
  assert.equal(calculateDaysOfCover(34, 14), 2.4);
  assert.equal(calculateDaysOfCover(50, 0), 999);
  assert.equal(calculateDaysOfCover(0, 0), 0);

  assert.equal(calculateSuggestedOrderQty(200, 120, 10), 0);
  const reorderQty = calculateSuggestedOrderQty(34, 124, 14);
  assert.ok(reorderQty > 200);
});

test('CASE_STUDY_SKUS evaluate into all three status tiers and filter cleanly', () => {
  const evaluated = CASE_STUDY_SKUS.map(evaluateSkuRecord);
  const summary = summarizeInventory(evaluated, 248);

  assert.equal(summary.totalTrackedSkus, 248);
  assert.ok(summary.criticalCount >= 1, 'Expected at least one Critical SKU');
  assert.ok(summary.lowCount >= 1, 'Expected at least one Low SKU');
  assert.ok(summary.healthyCount >= 1, 'Expected at least one Healthy SKU');
  assert.equal(
    summary.criticalCount + summary.lowCount + summary.healthyCount,
    evaluated.length
  );

  assert.equal(filterSkusByStatus(evaluated, 'Critical').length, summary.criticalCount);
  assert.equal(filterSkusByStatus(evaluated, 'Low').length, summary.lowCount);
  assert.equal(filterSkusByStatus(evaluated, 'Healthy').length, summary.healthyCount);
  assert.equal(filterSkusByStatus(evaluated, 'All').length, evaluated.length);
});

test('validateInquiryForm rejects empty or invalid inputs without silent fallbacks', () => {
  const emptyResult = validateInquiryForm(
    { name: '', businessName: '', service: '', projectDetails: '' },
    SERVICE_TITLES
  );
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.businessName);
  assert.ok(emptyResult.errors.service);
  assert.ok(emptyResult.errors.projectDetails);

  const shortDetails = validateInquiryForm(
    {
      name: 'Rohan',
      businessName: 'Rohan Traders',
      service: SERVICE_TITLES[0],
      projectDetails: 'Too short',
    },
    SERVICE_TITLES
  );
  assert.equal(shortDetails.valid, false);
  assert.ok(shortDetails.errors.projectDetails);
  assert.equal(shortDetails.errors.name, undefined);
});

test('validateInquiryForm accepts valid inquiry and builds WhatsApp deep link', () => {
  const validPayload = {
    name: 'Priya Sharma',
    businessName: 'Deccan Home Goods',
    service: SERVICE_TITLES[1],
    projectDetails: 'Need weekly Power BI dashboard for 350 Amazon and Flipkart SKUs.',
  };

  const result = validateInquiryForm(validPayload, SERVICE_TITLES);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});

  const url = buildWhatsAppInquiryUrl('+91 8830594721', validPayload);
  assert.ok(url.startsWith('https://wa.me/918830594721?text='));
  assert.ok(url.includes(encodeURIComponent('Priya Sharma')));
  assert.ok(url.includes(encodeURIComponent('Deccan Home Goods')));
});

test('resolvePageFromHash routes Process, FAQ, and Home section hashes cleanly', () => {
  assert.equal(resolvePageFromHash('#process'), 'process');
  assert.equal(resolvePageFromHash('#FAQ'), 'faq');
  assert.equal(resolvePageFromHash('#services'), 'home');
  assert.equal(resolvePageFromHash('#contact'), 'home');
  assert.equal(resolvePageFromHash(''), 'home');
});

test('filterItemsByCategory returns all or matching FAQ category items', () => {
  assert.equal(filterItemsByCategory(FAQ_ITEMS, 'All').length, FAQ_ITEMS.length);
  const biItems = filterItemsByCategory(FAQ_ITEMS, 'Inventory & Power BI');
  assert.ok(biItems.length >= 2);
  assert.ok(biItems.every((item) => item.category === 'Inventory & Power BI'));
});
