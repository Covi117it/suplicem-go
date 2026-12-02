export interface SellerProductLot {
  qty: number;
  price: number;
  effectiveUnitPrice: number;
  hasDiscount: boolean;
  savingsPercent: number;
  tons: number | null;
}

export interface SellerProductItem {
  id: string;
  name: string;
  price: number;
  unit: string;
  imageUrl?: string;
  weightKg?: number;
  lotSize?: number;
  lotPrice?: number;
  lotPrices?: Record<string, number>;
  manualLotPrices?: Record<string, number>;
}

const FEATURED_MILESTONES = [100, 500, 1000];

export function extractSellerProductLots(
  product: SellerProductItem
): SellerProductLot[] {
  const combined: Record<string, number> = {
    ...(product.lotPrices || {}),
    ...(product.manualLotPrices || {}),
  };

  if (product.lotSize && product.lotPrice && !combined[String(product.lotSize)]) {
    combined[String(product.lotSize)] = product.lotPrice;
  }

  const baseUnitPrice = Number(product.price) || 0;
  const weightKg = Number(product.weightKg) || 0;

  return Object.entries(combined)
    .map(([qtyKey, rawPrice]) => {
      const qty = Number(qtyKey);
      const price = Number(rawPrice);
      const baseTotal = baseUnitPrice * qty;
      const hasDiscount = baseTotal > 0 && price < baseTotal - 0.5;
      const savingsPercent = hasDiscount
        ? Math.round(((baseTotal - price) / baseTotal) * 100)
        : 0;
      const effectiveUnitPrice = qty > 0 ? price / qty : 0;
      const tons =
        weightKg > 0 ? Number(((qty * weightKg) / 1000).toFixed(2)) : null;

      return { qty, price, effectiveUnitPrice, hasDiscount, savingsPercent, tons };
    })
    .filter((entry) => entry.qty > 0 && entry.price > 0)
    .sort((a, b) => a.qty - b.qty);
}

export function selectFeaturedSellerLots(
  lots: SellerProductLot[],
  max = 3
): SellerProductLot[] {
  if (lots.length <= max) return lots;

  const discounted = lots.filter((l) => l.hasDiscount);
  const milestones = lots.filter((l) => FEATURED_MILESTONES.includes(l.qty));
  const merged: SellerProductLot[] = [];

  for (const candidate of [...discounted, ...milestones, ...lots]) {
    if (merged.length >= max) break;
    if (!merged.some((item) => item.qty === candidate.qty)) {
      merged.push(candidate);
    }
  }

  return merged.sort((a, b) => a.qty - b.qty);
}
