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
    title: "Franklin NC Cleaning Services | Homes & Rentals",
    description:
      "Professional house cleaning Franklin NC—plus deep cleans and STR/Airbnb turnovers. Same-day turnover cleaning when scheduling allows. Get an instant quote online.",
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
      "Franklin sits at the crossroads of Macon County—close to Nantahala recreation, weekend traffic to Highlands and Cashiers, and plenty of long-term residents who want a steady housekeeping rhythm. We’re the local crew homeowners call for dependable house cleaning in Franklin, NC, and the team hosts trust when a rental needs to flip fast before the next arrival.",
    bullets: [
      "Recurring and one-time house cleaning tailored to primary homes and second homes",
      "Rental support: turnovers, owner-block deep cleans, and add-ons you don’t want on your plate",
      "Same-day turnover cleaning when the calendar allows—we’ll be honest about drive time and crew availability",
      "Written scope before we clean—no mystery “extras” after the fact",
    ],
    neighborhoods:
      "Franklin town limits, Otto, Holly Springs community, and outlying Macon County—we’ll confirm your address on the quote form.",
    seoBody:
      "If you searched house cleaning Franklin NC, you’re probably balancing muddy boots from the trail, guest turnover stress, or simply not having time for baseboards. Franklin’s mix of full-time families and drive-to rentals means every job is a little different: some need a quiet monthly reset, others need a lightning-fast same-day turnover cleaning before a five-star review is on the line. We know the roads, the weather patterns that track grit into entryways, and how to stage a kitchen so it photographs well for your next booking. Linking Franklin to Highlands and Cashiers is easy for us operationally—ask about portfolio pricing if you own more than one mountain property.",
  },
  highlands: {
    city: "highlands",
    name: "Highlands",
    region: "Blue Ridge Plateau",
    title: "Highlands NC Airbnb Cleaning | Luxury Turnovers",
    description:
      "Airbnb cleaning Highlands NC: guest-ready turnovers, same-day windows when possible, add-ons, and clear quotes. Book online—know your price before we step on site.",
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
      "Highlands is a destination market: short summer weekends, holiday peaks, and guests who expect boutique-hotel levels of polish. That’s why Airbnb cleaning in Highlands, NC has to be more than a quick vacuum—it’s staging throw pillows, resetting coffee stations, and making sure every bathroom shines before a guest snaps their first photo.",
    bullets: [
      "Turnovers built around real departure times—not generic “sometime this afternoon”",
      "Same-day turnover cleaning when we can safely fit your check-out/check-in gap",
      "Fine-home awareness: stone, wood, and fixtures that need the right products",
      "Host communication: lockbox, keypad, cleaner notes—we document what matters",
    ],
    neighborhoods:
      "Downtown Highlands, Satulah Mountain, Horse Cove, and nearby plateau communities—coverage confirmed at quote.",
    seoBody:
      "Tourism here is year-round but spiky: leaf season, July Fourth, and spontaneous long weekends from Atlanta or Greenville. Hosts competing for Airbnb cleaning Highlands NC need a partner who treats every turnover like brand protection. We’re used to multi-level floor plans, outdoor living spaces that collect pollen, and the little details that separate a four-star and five-star review (think: emptying the last guest’s fridge surprises, refreshing welcome baskets, and aligning with your digital guidebook). If you also need vacation rental cleaning in Cashiers or house cleaning in Franklin for a second property, we can coordinate routing so you’re not juggling multiple vendors.",
  },
  cashiers: {
    city: "cashiers",
    name: "Cashiers",
    region: "Jackson County, NC",
    title: "Cashiers NC Vacation Rental Cleaning | Lake & Mountain STRs",
    description:
      "Vacation rental cleaning Cashiers NC—fast turnovers, checklist quality, deep cleans between seasons. Request an instant quote for cabins & lake homes near Glenville.",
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
      "Cashiers and the Lake Glenville corridor are built for long weekends on the water and golf-course getaways. Guests show up tired, excited, and picky about cleanliness—which makes vacation rental cleaning in Cashiers, NC one of the highest ROI services a host can outsource. We’re here to protect your calendar, your reviews, and your sanity.",
    bullets: [
      "Full turnover workflow: strip, sanitize, remake beds, reset kitchens, stage common areas",
      "Lake-house realities: damp towels, sandy floors, humid baths—we don’t skip the edges",
      "Same-day turnover cleaning whenever crew routing and your gap allow",
      "Seasonal deep cleaning so spring pollen or winter wood smoke doesn’t linger into peak rates",
    ],
    neighborhoods:
      "Cashiers, Glenville, Sapphire, Whiteside Cove—mileage and timing confirmed on your quote.",
    seoBody:
      "The Cashiers plateau competes with Aspen-minded expectations at Carolina drive times. That means vacuum lines in carpets, streak-free glass facing the view, and trash pulled before photographers or new guests arrive. Whether you’re on Airbnb, Vrbo, or a property manager’s rotation, our vacation rental cleaning Cashiers NC service starts with your checklist and ends with a home that feels intentionally prepared—not “just cleaned.” Full-time residents along the lake book us for house cleaning too; the same eye for detail applies, just on a recurring rhythm instead of a turnover clock. Heading toward Franklin or Highlands? We already route between all three markets daily.",
  },
};

export function isLocationCity(s: string): s is LocationCity {
  return (LOCATION_CITIES as readonly string[]).includes(s);
}
