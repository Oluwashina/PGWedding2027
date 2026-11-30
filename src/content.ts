/**
 * ─────────────────────────────────────────────────────────────
 *  ALL EDITABLE WEDDING CONTENT LIVES HERE.
 *  Change text, dates, venues and bank details in this one file
 *  and the whole site updates. Anything marked TODO is a
 *  placeholder waiting for your real details.
 * ─────────────────────────────────────────────────────────────
 */

export const wedding = {
  hashtag: "#PG2027",
  bride: "Pelumi",
  groom: "Gbenga",
  tagline: "We're getting married",

  /** Main wedding date/time (ISO, Lagos time). Drives the countdown. */
  dateISO: "2027-01-30T12:00:00+01:00" as string | null,
  dateLabel: "30 January 2027",
  locationLabel: "Genesis Hall, Yaba Baptist Church",
  /** Short invitation line shown right under the hero. */
  invitation:
    "Together with our families, we joyfully invite you to celebrate the beginning of our forever.",
};

export type Photo = { src: string; alt: string };

const p = (file: string, alt: string): Photo => ({
  src: `/photos/${file}`,
  alt,
});

/** Hero slideshow (the warm orange-backdrop shots work best here). */
export const heroPhotos: Photo[] = [
  p("p06-gaze.jpg", "Pelumi and Gbenga gazing up together"),
  p("p05-seated.jpg", "Pelumi and Gbenga seated close together"),
  p("p04-portrait.jpg", "Close portrait of Pelumi and Gbenga"),
  p("p13-gaze-b.jpg", "Pelumi and Gbenga looking toward the light"),
];

/** Gallery order. The first 8 show by default; guests can expand to see the rest. */
export const gallery: Photo[] = [
  p("p01-laugh.jpg", "Pelumi laughing as Gbenga holds her close"),
  p("p04-portrait.jpg", "Pelumi and Gbenga close portrait"),
  p("p02-studio-embrace.jpg", "Gbenga seated in a pinstripe suit with Pelumi behind him"),
  p("p07-smile-down.jpg", "Pelumi smiling down as Gbenga nuzzles her"),
  p("p12-dance.jpg", "Pelumi and Gbenga dancing"),
  p("p09-stool-a.jpg", "Gbenga on a stool with Pelumi leaning on his shoulder"),
  p("p03-cape.jpg", "Pelumi in a champagne cape gown beside Gbenga"),
  p("p08-almost-kiss.jpg", "Pelumi leaning in for a kiss"),
  p("p14-eyes-closed-a.jpg", "Pelumi and Gbenga with eyes closed, cheek to cheek"),
  p("p16-glasses.jpg", "Gbenga in glasses with Pelumi's arm over his shoulder"),
  p("p18-studio-close.jpg", "Studio close-up of Pelumi and Gbenga"),
  p("p05-seated.jpg", "Pelumi and Gbenga seated together"),
  p("p13-gaze-b.jpg", "Pelumi and Gbenga looking up"),
  p("p15-nuzzle.jpg", "Pelumi glancing at the camera as Gbenga nuzzles her"),
  p("p19-barefoot.jpg", "Pelumi and Gbenga standing barefoot"),
  p("p11-portrait-b.jpg", "Pelumi and Gbenga smiling together"),
  p("p17-chin-lift.jpg", "Gbenga tilting Pelumi's chin"),
  p("p10-stool-b.jpg", "Pelumi leaning on Gbenga's stool"),
  p("p06-gaze.jpg", "Pelumi and Gbenga gazing upward"),
  p("p20-eyes-closed-b.jpg", "A quiet moment, eyes closed"),
];

/** TODO: replace placeholder text with your real story. */
export const story = [
  {
    label: "Chapter one",
    title: "Hello",
    text: "Your story begins here. Tell your guests how it all started — the first hello, the first laugh, the moment it quietly became something more.",
    photo: p("p07-smile-down.jpg", "Pelumi smiling down as Gbenga leans close"),
  },
  {
    label: "Chapter two",
    title: "Us",
    text: "Share the in-between: the inside jokes, the road trips, the little rituals only the two of you understand. This is the part guests love reading most.",
    photo: p("p03-cape.jpg", "Pelumi in a champagne cape gown beside Gbenga"),
  },
  {
    label: "Chapter three",
    title: "Always",
    text: "And then, the question — and the yes. Tell the proposal story here, and what you're most excited about as you step into forever together.",
    photo: p("p12-dance.jpg", "Pelumi and Gbenga dancing"),
  },
];

export type WeddingEvent = {
  id: string;
  title: string;
  /** ISO start time, or null until confirmed (enables “Add to calendar”) */
  startISO: string | null;
  /** ISO end time (optional) */
  endISO?: string | null;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  address: string;
  /** Google Maps / Apple Maps link, or null */
  mapUrl: string | null;
  dress: string;
};

/** Edit, add or remove events. RSVP and calendar buttons adapt automatically. */
export const events: WeddingEvent[] = [
  {
    id: "wedding",
    title: "The Wedding",
    startISO: "2027-01-30T12:00:00+01:00",
    endISO: "2027-01-30T17:00:00+01:00",
    dateLabel: "Saturday, 30 January 2027",
    timeLabel: "12 noon",
    venue: "Genesis Hall",
    address: "Yaba Baptist Church",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Genesis+Hall+Yaba+Baptist+Church",
    dress: "Peach and cream",
  },
];

/** Colours of the day. */
export const palette = [
  { name: "Peach", hex: "#F2B59B" },
  { name: "Cream", hex: "#F6EBD9" },
];

/**
 * TODO: Aso ebi details.
 * - Fill in each set's fabric, price and swatch colour when confirmed.
 * - Add `orderUrl` (WhatsApp / payment link) to enable the Order buttons.
 *   If left empty, we fall back to `contact.whatsapp` below, and otherwise
 *   show "Ordering opens soon".
 */
export const asoEbi = {
  lead: "Our colours are peach and cream. Our aso ebi is optional, but we'd be honoured to see you in it.",
  deadline: "Order deadline to be announced",
  orderUrl: "" as string,
  orderLabel: "Order aso ebi",
  steps: [
    { title: "Choose your set", text: "Pick the set that fits you from the options below." },
    { title: "Place your order", text: "Send us your order and size so we can reserve it for you." },
    { title: "Collect & wear", text: "Pickup or delivery details will be shared once ordering is confirmed." },
  ],
  sets: [
    {
      id: "ladies",
      title: "For the ladies",
      colour: "#F2B59B",
      fabric: "Fabric & style details coming soon",
      price: "Price to be announced",
    },
    {
      id: "gents",
      title: "For the gentlemen",
      colour: "#F6EBD9",
      fabric: "Fabric & style details coming soon",
      price: "Price to be announced",
    },
  ],
};

/** Bank details / registry. */
export const gifting = {
  message:
    "Your presence is the greatest gift. If you'd still like to bless our next chapter, here are a few ways to do it.",
  bank: {
    bankName: "Polaris Bank",
    accountName: "Gbenga Mayowa",
    accountNumber: "3032179657",
  },
  registryUrl: "" as string,
  registryLabel: "View our registry",
};

/** TODO: update answers to match your plans. */
export const faqs = [
  {
    q: "Is it mandatory to RSVP?",
    a: "Yes, please! It helps us plan seating, food and souvenirs. Kindly respond as early as you can.",
  },
  {
    q: "Are plus-ones or children welcome?",
    a: "Your invitation will state exactly who it includes. If you're unsure, just reach out and we'll gladly help.",
  },
  {
    q: "What should I wear?",
    a: "Our dress code is peach and cream. You'll find our colours in the Details section, and aso ebi options further down.",
  },
  {
    q: "Is aso ebi compulsory?",
    a: "Not at all. It's a lovely way to celebrate together in our colours, but you're welcome either way. See the Aso Ebi section for sets and how to order.",
  },
  {
    q: "Can I take photos during the ceremony?",
    a: "We'd love for you to be present with us. A professional team will capture the day, and we'll share a guest gallery afterwards.",
  },
  {
    q: "I can't make it — can I still send love?",
    a: "Of course, and thank you for letting us know. Just choose \"Regretfully decline\" in the RSVP section — no form needed. You'll be missed.",
  },
];

export const contact = {
  /** Optional WhatsApp number in international format, no plus: e.g. "2348012345678" */
  whatsapp: "",
};
