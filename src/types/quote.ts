export type PropertyType = "short-term rental" | "residential";
export type ServiceArea = "Franklin" | "Highlands" | "Cashiers";
export type AddOn =
  | "deep clean"
  | "laundry"
  | "restocking"
  | "grill"
  | "fireplace"
  | "interior windows"
  | "oven deep clean"
  | "refrigerator interior"
  | "patio or deck"
  | "hot tub"
  | "garage tidy"
  | "ceiling fans";

export interface QuoteFormData {
  bedrooms: number;
  bathrooms: number;
  squareFootage: number;
  propertyType: PropertyType;
  serviceArea: ServiceArea;
  addOns: AddOn[];
  name: string;
  email: string;
  phone: string;
}

/** Single line on the estimate breakdown (for UI + CRM). */
export interface QuoteLineItem {
  id: string;
  label: string;
  amount: number;
}

export interface QuoteEstimate {
  /** Itemized rows shown to the customer */
  lineItems: QuoteLineItem[];
  /** Core cleaning subtotal (sqft + rooms + property type), before add-ons and area multiplier */
  subtotal: number;
  addOnTotal: number;
  /** Dollar change from service-area multiplier (can be negative in theory) */
  areaAdjustment: number;
  /** Final point estimate before rounding to “friendly” display */
  estimatedPrice: number;
  /** Typical range — actual jobs vary with condition, access, and extras */
  rangeLow: number;
  rangeHigh: number;
  /** If a minimum visit fee was applied, this is the bump amount */
  minimumApplied?: number;
}

export interface QuoteRequestPayload {
  formData: QuoteFormData;
  estimate: QuoteEstimate;
  source: "website_quote_form";
  submittedAt: string;
}
