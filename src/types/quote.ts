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
  lineItems: QuoteLineItem[];
  subtotal: number;
  addOnTotal: number;
  areaAdjustment: number;
  estimatedPrice: number;
  rangeLow: number;
  rangeHigh: number;
  minimumApplied?: number;
}

/** Metadata for photos (binary sent as multipart `images` fields, not in JSON). */
export interface QuotePropertyImageMeta {
  name: string;
  size: number;
  type: string;
}

export interface QuoteRequestPayload {
  formData: QuoteFormData;
  estimate: QuoteEstimate;
  source: "website_quote_form";
  submittedAt: string;
  propertyImages?: QuotePropertyImageMeta[];
}

/* ── Commercial / Office types ─────────────────────────────── */

export type CommercialSpaceType =
  | "office"
  | "retail"
  | "medical-dental"
  | "salon-studio"
  | "coworking"
  | "other";

export type CleaningFrequency =
  | "daily"
  | "3x-week"
  | "2x-week"
  | "weekly"
  | "biweekly"
  | "monthly"
  | "one-time";

export type CleaningTime = "business-hours" | "after-hours" | "flexible";

export type CommercialScope =
  | "floors"
  | "restrooms"
  | "trash-recycling"
  | "desks-surfaces"
  | "kitchen-breakroom"
  | "windows-interior"
  | "conference-rooms"
  | "lobby-reception";

export type CommercialCondition =
  | "well-maintained"
  | "standard"
  | "deep-clean-needed";

export interface CommercialFormData {
  spaceType: CommercialSpaceType;
  sqft: string;
  frequency: CleaningFrequency;
  cleaningTime: CleaningTime;
  scope: CommercialScope[];
  condition: CommercialCondition;
  name: string;
  phone: string;
  email: string;
  location: ServiceArea;
}

export interface CommercialQuotePayload {
  formData: CommercialFormData;
  source: "website_commercial_form";
  submittedAt: string;
}

/** Discriminated union for the API route */
export type AnyQuotePayload = QuoteRequestPayload | CommercialQuotePayload;

/** Top-level category the user picks before entering either flow */
export type QuoteCategory = "str" | "residential" | "commercial";
