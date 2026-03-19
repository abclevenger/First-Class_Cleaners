export const LOCATION_CITIES = ["franklin", "highlands", "cashiers"] as const;
export type LocationCity = (typeof LOCATION_CITIES)[number];

export type LocationContent = {
  city: LocationCity;
  name: string;
  region: string;
  title: string;
  description: string;
  /** Extra SEO keywords for meta tags (not shown on page) */
  keywords: string[];
  h1: string;
  intro: string;
  bullets: string[];
  neighborhoods: string;
  /** Additional crawlable copy — local + long-tail terms */
  seoBody: string;
};

export const LOCATIONS: Record<LocationCity, LocationContent> = {
  franklin: {
    city: "franklin",
    name: "Franklin",
    region: "Western North Carolina",
    title: "House & Vacation Rental Cleaning in Franklin, NC",
    description:
      "First Class Cleaners: home cleaning, deep cleaning, and Airbnb / STR turnover cleaning in Franklin, NC. Free estimates. Locally owned.",
    keywords: [
      "house cleaning Franklin NC",
      "maid service Franklin North Carolina",
      "Airbnb cleaning Franklin NC",
      "vacation rental cleaning Franklin",
      "short term rental cleaning Franklin NC",
      "deep cleaning Franklin NC",
      "move out cleaning Franklin",
      "First Class Cleaners Franklin",
    ],
    h1: "Cleaning Services in Franklin, NC",
    intro:
      "Franklin is a hub for mountain living and vacation rentals. We help homeowners and hosts keep properties guest-ready with reliable turnovers, deep cleans, and recurring residential service—without the hassle of coordinating last-minute turnovers yourself.",
    bullets: [
      "Short-term rental & Airbnb turnover cleaning with checklist-driven quality",
      "Residential weekly, biweekly, or monthly cleaning plans",
      "Deep cleans for move-outs, seasonal resets, and high-traffic cabins",
      "Clear communication and written quotes before work begins",
    ],
    neighborhoods:
      "We serve Franklin and nearby mountain communities. Ask about your address when you request a quote.",
    seoBody:
      "Searching for dependable house cleaning or Airbnb turnover help in Franklin? Mountain cabins and primary homes here get heavy use from guests and weather tracked in from the outdoors. We focus on consistent results—kitchens, bathrooms, floors, dusting, and owner priorities—so you can spend less time coordinating cleaners and more time hosting or relaxing. Franklin sits in Macon County with easy access to Highlands and Cashiers; if your property is between towns, include your address in the quote form and we will confirm drive time and pricing.",
  },
  highlands: {
    city: "highlands",
    name: "Highlands",
    region: "Blue Ridge Plateau",
    title: "Mountain Home & Rental Cleaning in Highlands, NC",
    description:
      "Premium cleaning for Highlands, NC homes and vacation rentals. Turnover cleaning, deep cleaning, and recurring service. Book a quote today.",
    keywords: [
      "house cleaning Highlands NC",
      "cleaning service Highlands North Carolina",
      "Airbnb cleaning Highlands NC",
      "vacation rental cleaning Highlands",
      "luxury cabin cleaning Highlands",
      "short term rental cleaner Highlands",
      "deep cleaning Highlands NC",
      "First Class Cleaners Highlands",
    ],
    h1: "Cleaning Services in Highlands, NC",
    intro:
      "Highlands properties often mean multi-level homes, heavy guest traffic, and tight turnaround windows. Our team is experienced with luxury cabins and rentals that need consistent, detail-oriented cleaning between every stay.",
    bullets: [
      "Turnover cleaning aligned with guest check-in windows",
      "Attention to kitchens, baths, floors, and owner-specified priorities",
      "Optional add-ons: laundry, restocking, appliances, and outdoor living areas",
      "Service area pricing transparent in our online quote tool",
    ],
    neighborhoods:
      "Serving Highlands and surrounding NC mountain communities—confirm coverage when you submit your quote.",
    seoBody:
      "Highlands attracts discerning guests and second-home owners who expect spotless turnovers and careful handling of fine finishes. Whether you list on Airbnb, Vrbo, or manage direct bookings, we align cleans with your check-in window and checklist. Recurring maintenance cleans are popular for owners who use their mountain home part-time and want it guest-ready on short notice. From seasonal deep cleans to laundry and restocking add-ons, we scope everything in writing before your first appointment.",
  },
  cashiers: {
    city: "cashiers",
    name: "Cashiers",
    region: "Jackson County, NC",
    title: "Cashiers, NC — STR & Residential Cleaning",
    description:
      "First Class Cleaners offers vacation rental turnover and home cleaning in Cashiers, NC. Insured, dependable, mountain-experienced.",
    keywords: [
      "house cleaning Cashiers NC",
      "cleaning service Cashiers North Carolina",
      "Airbnb cleaning Cashiers NC",
      "vacation rental cleaning Cashiers",
      "Glenville cleaning service",
      "short term rental cleaning Cashiers NC",
      "deep cleaning Cashiers",
      "First Class Cleaners Cashiers",
    ],
    h1: "Cleaning Services in Cashiers, NC",
    intro:
      "Cashiers is a major short-term rental market. We focus on fast, thorough turnovers so your calendar stays full and reviews stay strong—plus recurring cleans for full-time residents who want their home maintained to the same standard.",
    bullets: [
      "Guest-ready cleans: linens, surfaces, baths, kitchens, trash, quick resets",
      "Deep cleaning for owners who want a full refresh between seasons",
      "Simple online quoting so you can plan budget and scope quickly",
      "Local operators who understand mountain homes and access roads",
    ],
    neighborhoods:
      "Cashiers, Glenville area, and nearby—we’ll confirm drive time and scheduling on your quote.",
    seoBody:
      "Cashiers and the Glenville plateau are busy vacation rental markets—fast, reliable turnover cleaning helps protect ratings and calendar density. We clean cabins, lake-area homes, and family retreats with attention to kitchens, baths, bedrooms, floors, and trash removal. Full-time residents also book us for ongoing housekeeping and seasonal deep cleans. Tell us your square footage, beds and baths, and add-ons (grill, hot tub, laundry) for an instant estimate, then we finalize scope before any paid work.",
  },
};

export function isLocationCity(s: string): s is LocationCity {
  return (LOCATION_CITIES as readonly string[]).includes(s);
}
