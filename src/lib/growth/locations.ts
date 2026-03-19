export const LOCATION_CITIES = ["franklin", "highlands", "cashiers"] as const;
export type LocationCity = (typeof LOCATION_CITIES)[number];

export type LocationContent = {
  city: LocationCity;
  name: string;
  region: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  intro: string;
  bullets: string[];
  neighborhoods: string;
  seoBody: string;
};

export const LOCATIONS: Record<LocationCity, LocationContent> = {
  franklin: {
    city: "franklin",
    name: "Franklin",
    region: "Western North Carolina",
    title: "Franklin NC Cleaning Services | Homes & Rentals",
    description:
      "The house cleaning Franklin NC homeowners and rental hosts actually trust. On-time, checklist-driven, zero missed details. See your price in 2 minutes.",
    keywords: [
      "house cleaning Franklin NC",
      "maid service Franklin North Carolina",
      "Airbnb cleaning Franklin NC",
      "vacation rental cleaning Franklin",
      "short term rental cleaning Franklin NC",
      "same day turnover cleaning Franklin NC",
      "deep cleaning Franklin NC",
      "move out cleaning Franklin",
      "First Class Cleaners Franklin",
    ],
    h1: "Franklin, NC cleaning services for homes & rentals",
    intro:
      "Franklin sits at the crossroads of Macon County \u2014 close to Nantahala recreation, weekend traffic heading to Highlands and Cashiers, and plenty of year-round residents who just want their home to feel reset when they walk in. We\u2019re the local crew homeowners call for dependable house cleaning in Franklin, NC, and the team hosts trust when a rental needs to flip fast.",
    bullets: [
      "Recurring and one-time house cleaning for primary homes and second homes \u2014 on your schedule",
      "Rental turnovers, deep cleans between owner blocks, and add-ons you don\u2019t want on your plate",
      "Same-day turnover cleaning when the calendar allows \u2014 we\u2019re honest about drive time and availability",
      "Written scope before we clean. No mystery charges after the fact.",
    ],
    neighborhoods:
      "Franklin town limits, Otto, Holly Springs, and outlying Macon County \u2014 confirmed on your quote form.",
    seoBody:
      "If you searched house cleaning Franklin NC, you\u2019re probably balancing muddy boots from the trail, guest turnover stress, or simply not having time for the details. Franklin\u2019s mix of full-time families and drive-to rentals means every job is different: some need a quiet monthly reset, others need a lightning-fast same-day turnover before a review is on the line. We know the roads, the weather patterns that track grit into entryways, and how to stage a kitchen so it photographs well for your listing. If you own more than one mountain property, ask about portfolio pricing.",
  },
  highlands: {
    city: "highlands",
    name: "Highlands",
    region: "Blue Ridge Plateau",
    title: "Highlands NC Airbnb Cleaning | Luxury Turnovers",
    description:
      "Airbnb cleaning Highlands NC hosts trust with their reviews. Guest-ready turnovers, same-day windows when possible, and zero missed details. Get your price now.",
    keywords: [
      "Airbnb cleaning Highlands NC",
      "house cleaning Highlands NC",
      "cleaning service Highlands North Carolina",
      "vacation rental cleaning Highlands",
      "luxury cabin cleaning Highlands",
      "same day turnover cleaning Highlands NC",
      "short term rental cleaner Highlands",
      "deep cleaning Highlands NC",
      "First Class Cleaners Highlands",
    ],
    h1: "Highlands, NC Airbnb cleaning & luxury rental turnovers",
    intro:
      "Highlands is a destination market \u2014 short summer weekends, holiday peaks, and guests who expect boutique-hotel polish. Airbnb cleaning in Highlands, NC has to be more than a quick vacuum. It\u2019s staging every detail, resetting coffee stations, and making sure every bathroom shines before a guest snaps their first photo.",
    bullets: [
      "Turnovers built around real departure times \u2014 not a vague afternoon window",
      "Same-day turnover cleaning when we can safely fit your check-out/check-in gap",
      "Fine-home awareness: stone, wood, and fixtures that need the right products",
      "Host communication: lockbox details, keypad codes, cleaner notes \u2014 we document what matters",
    ],
    neighborhoods:
      "Downtown Highlands, Satulah Mountain, Horse Cove, and nearby plateau communities \u2014 coverage confirmed at quote.",
    seoBody:
      "Tourism here is year-round but spiky: leaf season, July Fourth, and spontaneous long weekends from Atlanta or Greenville. Hosts competing for Airbnb cleaning Highlands NC need a partner who treats every turnover like brand protection. Multi-level floor plans, outdoor living spaces that collect pollen, and the little details that separate a four-star and five-star review \u2014 we handle all of it. If you also need vacation rental cleaning in Cashiers or house cleaning in Franklin for a second property, we coordinate routing so you\u2019re not juggling multiple vendors.",
  },
  cashiers: {
    city: "cashiers",
    name: "Cashiers",
    region: "Jackson County, NC",
    title: "Cashiers NC Vacation Rental Cleaning | Lake & Mountain STRs",
    description:
      "Vacation rental cleaning Cashiers NC lake and mountain hosts trust. Fast turnovers, checklist quality, zero missed details. Get your price in 2 minutes.",
    keywords: [
      "vacation rental cleaning Cashiers NC",
      "house cleaning Cashiers NC",
      "Airbnb cleaning Cashiers NC",
      "cleaning service Cashiers North Carolina",
      "Glenville cleaning service",
      "same day turnover cleaning Cashiers",
      "short term rental cleaning Cashiers NC",
      "deep cleaning Cashiers",
      "First Class Cleaners Cashiers",
    ],
    h1: "Cashiers, NC vacation rental cleaning & guest-ready homes",
    intro:
      "Cashiers and the Lake Glenville corridor are built for long weekends on the water and golf-course getaways. Guests show up tired, excited, and picky about cleanliness. Vacation rental cleaning in Cashiers, NC is one of the highest-ROI services a host can outsource. We\u2019re here to protect your calendar, your reviews, and your peace of mind.",
    bullets: [
      "Full turnover workflow: strip, sanitize, remake beds, reset kitchens, stage common areas",
      "Lake-house realities: damp towels, sandy floors, humid bathrooms \u2014 we don\u2019t skip the edges",
      "Same-day turnover cleaning when crew routing and your window allow",
      "Seasonal deep cleaning so spring pollen or winter wood smoke doesn\u2019t linger into peak-rate season",
    ],
    neighborhoods:
      "Cashiers, Glenville, Sapphire, Whiteside Cove \u2014 mileage and timing confirmed on your quote.",
    seoBody:
      "The Cashiers plateau competes with Aspen-level expectations at Carolina drive times. That means vacuum lines in carpets, streak-free glass facing the view, and trash pulled before photographers or new guests arrive. Whether you\u2019re on Airbnb, Vrbo, or a property manager\u2019s rotation, our vacation rental cleaning Cashiers NC service starts with your checklist and ends with a home that feels intentionally prepared \u2014 not just cleaned. Full-time residents along the lake book us for house cleaning too; same eye for detail, just on a recurring rhythm instead of a turnover clock.",
  },
};

export function isLocationCity(s: string): s is LocationCity {
  return (LOCATION_CITIES as readonly string[]).includes(s);
}
