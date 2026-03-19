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
      "Turnover cleaning built for real check-out pressure. Guest-ready every time across Franklin, Highlands & Cashiers NC. See your price in 2 minutes.",
    h1: "Vacation Rental & STR Cleaning",
    intro:
      "Your reviews live and die by turnover quality. We built our entire workflow around the reality hosts actually face \u2014 tight windows, late checkouts, and guests who notice everything. Every turnover in Franklin, Highlands, and Cashiers gets the same checklist-driven standard.",
    bullets: [
      "Turnover workflow built around real check-out/check-in times, not guesswork",
      "Custom checklists for cabins, condos, lake houses \u2014 your property, your priorities",
      "Add-ons for laundry, restocking, grills, hot tubs \u2014 scoped and priced before we start",
      "Same-day turnovers when the window and our route allow \u2014 we\u2019ll be honest about feasibility",
    ],
    relatedLocations:
      "We clean in Franklin, Highlands, and Cashiers daily. Drop your address in the quote form and we\u2019ll confirm coverage.",
  },
  "airbnb-cleaning": {
    slug: "airbnb-cleaning",
    title: "Airbnb Cleaning Service | Western North Carolina",
    description:
      "The Airbnb turnover cleaner hosts stop worrying about. Reliable timing, photo-ready results, and zero missed details across WNC mountain rentals.",
    h1: "Airbnb Turnover Cleaning",
    intro:
      "Airbnb guests notice what your last cleaner missed. We clean for hosts who need one thing above all else: reliability. Dependable timing, repeatable quality, and clear communication \u2014 whether you manage one listing or a small portfolio across the Franklin\u2013Highlands\u2013Cashiers corridor.",
    bullets: [
      "Designed around your actual departure and arrival times \u2014 not a vague afternoon window",
      "Consistent kitchen and bathroom presentation that protects your rating",
      "Simple quote flow: bedrooms, baths, square footage, add-ons, service area \u2014 done",
      "Optional deep-clean blocks between guests when you have a longer gap",
    ],
    relatedLocations:
      "Serving mountain Airbnb markets near Franklin, Highlands, and Cashiers. Tell us your address when you book.",
  },
  "deep-cleaning": {
    slug: "deep-cleaning",
    title: "Deep Cleaning Services | Mountain Homes & Rentals",
    description:
      "The reset your property actually needs. Top-to-bottom deep cleaning for WNC mountain homes \u2014 baseboards, fixtures, buildup, and everything regular cleaning skips.",
    h1: "Deep Cleaning for Homes & Rentals",
    intro:
      "Deep cleaning is the reset button. Before listing season, after a brutal rental stretch, or when a regular clean just isn\u2019t cutting it anymore. We agree on scope up front so you know exactly what\u2019s included \u2014 no guessing, no surprises.",
    bullets: [
      "Ideal for spring refresh, owner stays, pre-sale prep, or post-season recovery",
      "Kitchens and bathrooms get the extra attention they need \u2014 buildup, edges, corners",
      "Pair with recurring service after the deep clean to keep the momentum",
      "Priced by home size, bathrooms, and selected add-ons \u2014 confirmed in writing",
    ],
    relatedLocations:
      "Available in Franklin, Highlands, Cashiers, and nearby communities. Request a quote with your service area.",
  },
  "move-out-cleaning": {
    slug: "move-out-cleaning",
    title: "Move-Out Cleaning | Franklin, Highlands, Cashiers NC",
    description:
      "Leave it spotless and move on. Move-out and transition cleaning for tenants, homeowners, and hosts switching between rental models in Western NC.",
    h1: "Move-Out & Transition Cleaning",
    intro:
      "Moving is stressful enough without scrubbing baseboards at midnight. We clean for vacant handoffs so you can focus on the logistics \u2014 whether you\u2019re a tenant protecting a deposit, a homeowner selling, or a host switching between long-term and short-term use.",
    bullets: [
      "Kitchens, bathrooms, floors, dusting, and every agreed-upon touch point",
      "Scope aligned with landlord or property manager requirements when you share them",
      "Combine with deep-clean add-ons for tougher jobs \u2014 priced before we start",
      "Book ahead when possible for best crew availability",
    ],
    relatedLocations:
      "Based in the Franklin / Highlands / Cashiers market. Include your town in the quote form.",
  },
};

export function isServiceSlug(s: string): s is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(s);
}
