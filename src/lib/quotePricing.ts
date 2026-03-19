import type { AddOn, QuoteEstimate, QuoteFormData, QuoteLineItem } from "@/types/quote";

const MIN_VISIT_FEE = 169;

const SQFT_RATE = 0.12;
const BEDROOM_RATE = 22;
const BATHROOM_RATE = 28;
/** Extra coordination / turnover standards for STRs */
const STR_TURNOVER_FEE = 55;

const AREA_MULTIPLIER: Record<QuoteFormData["serviceArea"], number> = {
  Franklin: 1,
  Highlands: 1.09,
  Cashiers: 1.06,
};

/** Display order in the quote form (most common first). */
export const QUOTE_FORM_ADD_ONS_ORDER: AddOn[] = [
  "deep clean",
  "laundry",
  "restocking",
  "grill",
  "fireplace",
  "interior windows",
  "oven deep clean",
  "refrigerator interior",
  "patio or deck",
  "hot tub",
  "garage tidy",
  "ceiling fans",
];

export const ADD_ON_SHORT_LABELS: Record<AddOn, string> = {
  "deep clean": "Deep clean",
  laundry: "Laundry",
  restocking: "Restocking",
  grill: "Grill",
  fireplace: "Fireplace",
  "interior windows": "Interior windows",
  "oven deep clean": "Oven deep clean",
  "refrigerator interior": "Fridge interior",
  "patio or deck": "Patio / deck",
  "hot tub": "Hot tub",
  "garage tidy": "Garage tidy",
  "ceiling fans": "Ceiling fans",
};

const ADD_ON_PRICING: Record<AddOn, number> = {
  "deep clean": 110,
  laundry: 45,
  restocking: 35,
  /** Exterior grill grates, hood exterior, drip trays (as accessible) */
  grill: 55,
  /** Hearth, surround, glass where applicable — wood/gas varies by home */
  fireplace: 70,
  "interior windows": 85,
  "oven deep clean": 55,
  "refrigerator interior": 50,
  "patio or deck": 55,
  /** Cover, surround, rails & accessible surfaces — not chemical water treatment */
  "hot tub": 75,
  "garage tidy": 45,
  /** Dust / wipe reachable fans and fixtures */
  "ceiling fans": 40,
};

const ADD_ON_LABELS: Record<AddOn, string> = {
  "deep clean": "Deep clean upgrade",
  laundry: "Laundry (linens / towels)",
  restocking: "Restocking supplies",
  grill: "Grill cleaning (exterior & grates)",
  fireplace: "Fireplace (hearth & surround)",
  "interior windows": "Interior windows & tracks",
  "oven deep clean": "Oven deep clean",
  "refrigerator interior": "Refrigerator interior",
  "patio or deck": "Patio or deck wipe-down",
  "hot tub": "Hot tub (cover, surround & rails — surfaces only)",
  "garage tidy": "Garage tidy & floor sweep",
  "ceiling fans": "Ceiling fans & reachable light fixtures",
};

const RANGE_VARIANCE = 0.15; // ±15% reflects condition-dependent work

export function calculateQuoteEstimate(formData: QuoteFormData): QuoteEstimate {
  const lineItems: QuoteLineItem[] = [];

  const sqftPortion = formData.squareFootage * SQFT_RATE;
  lineItems.push({
    id: "sqft",
    label: `Standard clean (by size, ${formData.squareFootage.toLocaleString()} sq ft)`,
    amount: roundToCents(sqftPortion),
  });

  const roomPortion =
    formData.bedrooms * BEDROOM_RATE + formData.bathrooms * BATHROOM_RATE;
  lineItems.push({
    id: "rooms",
    label: `Bedrooms & bathrooms (${formData.bedrooms} bed, ${formData.bathrooms} bath)`,
    amount: roundToCents(roomPortion),
  });

  let strPortion = 0;
  if (formData.propertyType === "short-term rental") {
    strPortion = STR_TURNOVER_FEE;
    lineItems.push({
      id: "str",
      label: "Short-term rental turnover prep",
      amount: roundToCents(strPortion),
    });
  }

  const subtotal = roundToCents(sqftPortion + roomPortion + strPortion);

  let addOnTotal = 0;
  for (const addOn of formData.addOns) {
    const price = ADD_ON_PRICING[addOn] ?? 0;
    if (price <= 0) continue;
    addOnTotal += price;
    lineItems.push({
      id: `addon-${addOn.replace(/\s+/g, "-")}`,
      label: ADD_ON_LABELS[addOn],
      amount: roundToCents(price),
    });
  }
  addOnTotal = roundToCents(addOnTotal);

  const preArea = subtotal + addOnTotal;
  const mult = AREA_MULTIPLIER[formData.serviceArea] ?? 1;
  const afterArea = preArea * mult;
  const areaAdjustment = roundToCents(afterArea - preArea);

  if (mult !== 1) {
    const areaLabel =
      formData.serviceArea === "Franklin"
        ? "Service area"
        : `Service area (${formData.serviceArea})`;
    lineItems.push({
      id: "area",
      label: `${areaLabel} adjustment`,
      amount: areaAdjustment,
    });
  }

  let estimatedPrice = roundToCents(afterArea);
  let minimumApplied: number | undefined;

  if (estimatedPrice < MIN_VISIT_FEE) {
    minimumApplied = roundToCents(MIN_VISIT_FEE - estimatedPrice);
    lineItems.push({
      id: "minimum",
      label: "Minimum visit fee (covers travel & setup)",
      amount: minimumApplied,
    });
    estimatedPrice = MIN_VISIT_FEE;
  }

  const rangeLow = roundToCents(estimatedPrice * (1 - RANGE_VARIANCE));
  const rangeHigh = roundToCents(estimatedPrice * (1 + RANGE_VARIANCE));

  return {
    lineItems,
    subtotal,
    addOnTotal,
    areaAdjustment,
    estimatedPrice,
    rangeLow,
    rangeHigh,
    minimumApplied,
  };
}

function roundToCents(value: number): number {
  return Math.round(value * 100) / 100;
}
