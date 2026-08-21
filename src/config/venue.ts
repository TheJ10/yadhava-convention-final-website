/**
 * Central venue configuration.
 *
 * Every piece of real-world data (contact details, capacities, addresses,
 * copy) lives here so the rest of the codebase never hardcodes content.
 * Replace PLACEHOLDER values with real client-supplied information before
 * launch — search this file for "PLACEHOLDER" prior to going live.
 */

export const venue = {
  name: "Yadhava Convention Centre",
  shortName: "Yadhava",
  tagline: "A convention and wedding venue.", // PLACEHOLDER — refine once brand voice is confirmed

  logo: {
    src: "/media/logo/yadhava-emblem.png",
    alt: "Yadhava Convention Centre — official emblem",
    // Original asset is a circular emblem, roughly square (1:1).
    width: 512,
    height: 512,
  },

  contact: {
    phone: "+91 00000 00000", // PLACEHOLDER
    whatsapp: "+91 00000 00000", // PLACEHOLDER
    email: "enquiries@yadhavaconventionhall.com", // PLACEHOLDER
    address: {
      line1: "PLACEHOLDER — Street / Locality",
      line2: "PLACEHOLDER — City, State, PIN",
    },
    mapsUrl: "", // PLACEHOLDER — Google Maps share link
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],

  enquireCta: { label: "Make an Enquiry", href: "/contact" },
} as const;

/**
 * Hero media configuration.
 *
 * The Hero component reads this object and renders whichever `type` is
 * set — swap the value here (and supply real assets under /public/media)
 * to change the hero without touching component code.
 */
export type HeroMedia =
  | {
      type: "video";
      sources: { src: string; type: string }[];
      poster: string;
      alt: string;
    }
  | {
      type: "image";
      src: string;
      alt: string;
    }
  | {
      type: "sequence";
      images: { src: string; alt: string }[];
      intervalMs: number;
    };

/**
 * Home page — Section 01: primary spaces.
 * PLACEHOLDER copy and imagery throughout; replace `image` with real
 * photography and rewrite `description` once the client confirms details.
 */
export const spaces = [
  {
    name: "The Main Hall",
    description:
      "The primary hall for ceremonies and receptions. [Placeholder — exact seating and capacity to be confirmed.]",
    image: "/media/placeholders/main-hall.svg",
    alt: "Placeholder image of the main convention hall — replace with real photography",
  },
  {
    name: "Dining Hall",
    description:
      "A separate hall for catering, kept apart from the ceremony space so service never interrupts the occasion. [Placeholder.]",
    image: "/media/placeholders/dining.svg",
    alt: "Placeholder image of the dining hall — replace with real photography",
  },
  {
    name: "Stage",
    description:
      "A raised stage sized for a wedding party, sangeet performances, or a corporate address. [Placeholder.]",
    image: "/media/placeholders/stage.svg",
    alt: "Placeholder image of the stage — replace with real photography",
  },
  {
    name: "Lobby & Entrance",
    description:
      "The arrival sequence — where guests are received before moving into the hall. [Placeholder.]",
    image: "/media/placeholders/lobby.svg",
    alt: "Placeholder image of the lobby and entrance — replace with real photography",
  },
  {
    name: "Outdoor Lawn",
    description:
      "An open-air area suited to daytime ceremonies or evening receptions. [Placeholder — confirm availability.]",
    image: "/media/placeholders/outdoor.svg",
    alt: "Placeholder image of the outdoor lawn — replace with real photography",
  },
  {
    name: "Parking",
    description:
      "On-site parking for guest vehicles. [Placeholder — confirm capacity.]",
    image: "/media/placeholders/parking.svg",
    alt: "Placeholder image of the parking area — replace with real photography",
  },
] as const;

/** Home page — Section 02: events the venue can host. */
export const experiences = [
  {
    name: "Weddings",
    description: "Full-day ceremonies across the hall and outdoor lawn.",
    image: "/media/placeholders/wedding.svg",
    alt: "Placeholder image representing weddings — replace with real photography",
  },
  {
    name: "Receptions",
    description: "Evening receptions staged around the main hall and dining hall.",
    image: "/media/placeholders/reception.svg",
    alt: "Placeholder image representing receptions — replace with real photography",
  },
  {
    name: "Engagements",
    description: "Smaller ceremonies suited to the lobby or a partitioned hall.",
    image: "/media/placeholders/engagement.svg",
    alt: "Placeholder image representing engagements — replace with real photography",
  },
  {
    name: "Corporate Events",
    description: "Conferences, launches, and offsites with stage and AV support. [Placeholder — confirm AV capability.]",
    image: "/media/placeholders/corporate.svg",
    alt: "Placeholder image representing corporate events — replace with real photography",
  },
  {
    name: "Social Celebrations",
    description: "Anniversaries, birthdays, and family gatherings.",
    image: "/media/placeholders/social.svg",
    alt: "Placeholder image representing social celebrations — replace with real photography",
  },
] as const;

/**
 * Home page — Section 03: venue details.
 * Every value below is an explicit placeholder — do not treat any number
 * here as real until the client confirms it.
 */
export const venueDetails = [
  { label: "Guest Capacity", value: "PLACEHOLDER" },
  { label: "Hall Capacity", value: "PLACEHOLDER" },
  { label: "Dining Capacity", value: "PLACEHOLDER" },
  { label: "Parking", value: "PLACEHOLDER" },
  { label: "Rooms", value: "PLACEHOLDER" },
  { label: "Accessibility", value: "PLACEHOLDER" },
] as const;

/** Home page — Section 04: curated gallery preview (subset of the full Gallery page). */
export const galleryPreview = [
  { src: "/media/placeholders/gallery-01.svg", alt: "Placeholder — wide view of the venue", category: "Venue" },
  { src: "/media/placeholders/gallery-03.svg", alt: "Placeholder — wedding ceremony", category: "Weddings" },
  { src: "/media/placeholders/gallery-05.svg", alt: "Placeholder — corporate event setup", category: "Events" },
  { src: "/media/placeholders/gallery-06.svg", alt: "Placeholder — dining hall", category: "Dining" },
  { src: "/media/placeholders/gallery-07.svg", alt: "Placeholder — architectural facade", category: "Architecture" },
] as const;

/** Home page — Section 05: testimonials. Clearly placeholder until real quotes are supplied. */
export const testimonials = [
  {
    quote:
      "[Placeholder testimonial — replace with a real guest quote once supplied by the client.]",
    attribution: "Placeholder — Wedding, 2026",
  },
  {
    quote:
      "[Placeholder testimonial — replace with a real guest quote once supplied by the client.]",
    attribution: "Placeholder — Corporate Event, 2026",
  },
  {
    quote:
      "[Placeholder testimonial — replace with a real guest quote once supplied by the client.]",
    attribution: "Placeholder — Reception, 2025",
  },
] as const;

/** Full Gallery page categories and images. */
export const galleryCategories = [
  "All",
  "Venue",
  "Weddings",
  "Events",
  "Dining",
  "Architecture",
] as const;

export const galleryImages = [
  { src: "/media/placeholders/gallery-01.svg", alt: "Placeholder — venue wide view", category: "Venue" },
  { src: "/media/placeholders/gallery-02.svg", alt: "Placeholder — venue detail", category: "Venue" },
  { src: "/media/placeholders/gallery-03.svg", alt: "Placeholder — wedding ceremony", category: "Weddings" },
  { src: "/media/placeholders/gallery-04.svg", alt: "Placeholder — wedding reception", category: "Weddings" },
  { src: "/media/placeholders/gallery-05.svg", alt: "Placeholder — corporate event", category: "Events" },
  { src: "/media/placeholders/gallery-06.svg", alt: "Placeholder — dining hall", category: "Dining" },
  { src: "/media/placeholders/gallery-07.svg", alt: "Placeholder — architectural facade", category: "Architecture" },
  { src: "/media/placeholders/gallery-08.svg", alt: "Placeholder — architectural interior", category: "Architecture" },
] as const;

export const heroMedia: HeroMedia = {
  type: "image",
  // PLACEHOLDER — swap for a real venue photograph (or switch `type` to
  // "video" / "sequence") once photography is supplied.
  src: "/media/hero-placeholder.svg",
  alt: "Placeholder architectural photograph of the Yadhava Convention Centre main hall — replace with real venue photography",
};
