export const SERVICE_SLUGS = [
  "vacation-rental-cleaning",
  "airbnb-cleaning",
  "deep-cleaning",
  "move-out-cleaning",
] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export type ServiceContent = {
  slug: ServiceSlug;
  title: string;
  description: string;
  h1: string;
  intro: string;
  bullets: string[];
  relatedLocations: string;
};

export const SERVICES: Record<ServiceSlug, ServiceContent> = {
  "vacation-rental-cleaning": {
    slug: "vacation-rental-cleaning",
    title: "Vacation Rental & STR Cleaning | Franklin, Highlands, Cashiers",
    description:
      "Professional short-term rental turnover cleaning in Western NC. Guest-ready standards, fast turnaround, optional laundry & restocking.",
    h1: "Vacation Rental & Short-Term Rental Cleaning",
    intro:
      "Your occupancy and reviews depend on spotless turnovers. We specialize in vacation rental and STR cleaning across Franklin, Highlands, and Cashiers—so every check-in feels five-star, from floors and bathrooms to kitchens and finishing touches you define.",
    bullets: [
      "Turnover-focused workflows: speed without cutting corners",
      "Custom checklists for your property type (cabins, condos, large homes)",
      "Add-ons for laundry, restocking, grills, hot tubs, and more—scoped in your quote",
      "Written estimates and consistent pricing you can plan around",
    ],
    relatedLocations:
      "We actively clean in Franklin, Highlands, and Cashiers. Choose your area on the quote form.",
  },
  "airbnb-cleaning": {
    slug: "airbnb-cleaning",
    title: "Airbnb Cleaning Service in Western North Carolina",
    description:
      "Airbnb turnover cleaning for NC mountain rentals. Reliable scheduling, photo-ready results, and clear communication with hosts.",
    h1: "Airbnb Turnover Cleaning",
    intro:
      "Airbnb guests notice the details. We clean for hosts who need dependable timing, strong communication, and repeatable quality—whether you manage one listing or a small portfolio in the Franklin–Highlands–Cashiers corridor.",
    bullets: [
      "Designed around check-out and check-in windows",
      "Help protect your rating with consistent kitchen and bath presentation",
      "Easy quote flow: bedrooms, baths, sq ft, add-ons, and service area",
      "Optional deep-clean blocks for longer gaps between guests",
    ],
    relatedLocations:
      "Serving mountain markets near Franklin, Highlands, and Cashiers—tell us your address when you book.",
  },
  "deep-cleaning": {
    slug: "deep-cleaning",
    title: "Deep Cleaning Services | Mountain Homes & Rentals",
    description:
      "Seasonal and top-to-bottom deep cleaning for NC mountain homes. Baseboards, fixtures, kitchens, baths, and owner priorities.",
    h1: "Deep Cleaning for Homes & Rentals",
    intro:
      "Deep cleaning is the reset button: ideal before listing season, after a busy rental stretch, or when a standard clean isn’t enough. We prioritize high-impact areas and agree on scope up front so you know what’s included.",
    bullets: [
      "Great for spring refresh, owner stays, or pre-sale presentation",
      "Kitchens and bathrooms get extra attention on request",
      "Pair with our standard recurring service after a deep clean",
      "Estimates reflect home size, baths, and selected add-ons",
    ],
    relatedLocations:
      "Available in Franklin, Highlands, Cashiers, and nearby—request a quote with your service area.",
  },
  "move-out-cleaning": {
    slug: "move-out-cleaning",
    title: "Move-Out Cleaning | Franklin, Highlands, Cashiers NC",
    description:
      "Move-out and rental transition cleaning in Western NC. Help protect deposits and hand off a clean space to the next guest or owner.",
    h1: "Move-Out & Transition Cleaning",
    intro:
      "Moving is stressful enough. We clean for vacant handoffs so you can focus on logistics—whether you’re a tenant, homeowner, or host between long-term and short-term use.",
    bullets: [
      "Kitchens, baths, floors, dusting, and agreed touch points",
      "Scope aligned with landlord or PM requirements when you share them",
      "Combine with deep-clean add-ons for tougher jobs",
      "Book ahead when possible for best availability",
    ],
    relatedLocations:
      "Based in the Franklin / Highlands / Cashiers market—include your town in the quote form.",
  },
};

export function isServiceSlug(s: string): s is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(s);
}
