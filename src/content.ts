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

  /**
   * TODO: set the main wedding date/time (ISO format, include timezone).
   * Example: "2027-06-12T10:00:00+01:00"
   * While this is null the site shows "Save the date · 2027" instead of a countdown.
   */
  dateISO: null as string | null,
  dateLabel: "2027",
  locationLabel: "Venue to be announced",
};

export type Photo = { src: string; alt: string; ratio?: string };

const p = (file: string, alt: string, ratio?: string): Photo => ({
  src: `/photos/${file}`,
  alt,
  ratio,
});

/** Hero slideshow (the warm orange-backdrop shots work best here). */
export const heroPhotos: Photo[] = [
  p("p06-gaze.jpg", "Pelumi and Gbenga gazing up together"),
  p("p05-seated.jpg", "Pelumi and Gbenga seated close together"),
  p("p04-portrait.jpg", "Close portrait of Pelumi and Gbenga"),
  p("p13-gaze-b.jpg", "Pelumi and Gbenga looking toward the light"),
];

/** Gallery order. `ratio` just varies tile shapes for a masonry feel. */
export const gallery: Photo[] = [
  p("p01-laugh.jpg", "Pelumi laughing as Gbenga holds her close", "2/3"),
  p("p04-portrait.jpg", "Pelumi and Gbenga close portrait", "4/5"),
  p("p02-studio-embrace.jpg", "Gbenga seated in a pinstripe suit with Pelumi behind him", "3/4"),
  p("p07-smile-down.jpg", "Pelumi smiling down as Gbenga nuzzles her", "2/3"),
  p("p12-dance.jpg", "Pelumi and Gbenga dancing", "3/4"),
  p("p09-stool-a.jpg", "Gbenga on a stool with Pelumi leaning on his shoulder", "4/5"),
  p("p03-cape.jpg", "Pelumi in a champagne cape gown beside Gbenga", "2/3"),
  p("p08-almost-kiss.jpg", "Pelumi leaning in for a kiss", "3/4"),
  p("p14-eyes-closed-a.jpg", "Pelumi and Gbenga with eyes closed, cheek to cheek", "4/5"),
  p("p16-glasses.jpg", "Gbenga in glasses with Pelumi's arm over his shoulder", "2/3"),
  p("p18-studio-close.jpg", "Studio close-up of Pelumi and Gbenga", "3/4"),
  p("p05-seated.jpg", "Pelumi and Gbenga seated together", "2/3"),
  p("p13-gaze-b.jpg", "Pelumi and Gbenga looking up", "4/5"),
  p("p15-nuzzle.jpg", "Pelumi glancing at the camera as Gbenga nuzzles her", "3/4"),
  p("p19-barefoot.jpg", "Pelumi and Gbenga standing barefoot", "2/3"),
  p("p11-portrait-b.jpg", "Pelumi and Gbenga smiling together", "4/5"),
  p("p17-chin-lift.jpg", "Gbenga tilting Pelumi's chin", "3/4"),
  p("p10-stool-b.jpg", "Pelumi leaning on Gbenga's stool", "2/3"),
  p("p06-gaze.jpg", "Pelumi and Gbenga gazing upward", "4/5"),
  p("p20-eyes-closed-b.jpg", "A quiet moment, eyes closed", "3/4"),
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
    photo: p("p01-laugh.jpg", "Pelumi laughing joyfully"),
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

/** TODO: edit, add or remove events. RSVP and calendar buttons adapt automatically. */
export const events: WeddingEvent[] = [
  {
    id: "traditional",
    title: "Traditional Wedding",
    startISO: null,
    dateLabel: "Date to be announced",
    timeLabel: "Time to be announced",
    venue: "Venue to be announced",
    address: "Address coming soon",
    mapUrl: null,
    dress: "Aso-ebi / traditional attire — details coming soon",
  },
  {
    id: "church",
    title: "White Wedding",
    startISO: null,
    dateLabel: "Date to be announced",
    timeLabel: "Time to be announced",
    venue: "Venue to be announced",
    address: "Address coming soon",
    mapUrl: null,
    dress: "Elegant formal — details coming soon",
  },
  {
    id: "reception",
    title: "Reception",
    startISO: null,
    dateLabel: "Date to be announced",
    timeLabel: "Time to be announced",
    venue: "Venue to be announced",
    address: "Address coming soon",
    mapUrl: null,
    dress: "Cocktail / formal — details coming soon",
  },
];

/** Colours of the day — inspired by the pre-wedding shoot. TODO: confirm. */
export const palette = [
  { name: "Terracotta", hex: "#B8683A" },
  { name: "Linen", hex: "#EFE3D2" },
  { name: "Champagne", hex: "#D5B88F" },
  { name: "Charcoal", hex: "#2B2623" },
];

/** TODO: add real bank details / registry. Leave a field empty to hide it. */
export const gifting = {
  message:
    "Your presence is the greatest gift. If you'd still like to bless our next chapter, here are a few ways to do it.",
  bank: {
    bankName: "Bank name — TODO",
    accountName: "Account name — TODO",
    accountNumber: "0000000000",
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
    a: "Each event lists its dress code in the Details section, along with our colours of the day.",
  },
  {
    q: "Can I take photos during the ceremony?",
    a: "We'd love for you to be present with us. A professional team will capture the day, and we'll share a guest gallery afterwards.",
  },
  {
    q: "I can't make it — can I still send love?",
    a: "Of course. Leave us a wish in the Well Wishes section, we'll read every single one.",
  },
];

/** TODO: optional — add curated well wishes to display on the page. */
export const wishes: { name: string; message: string }[] = [];

export const contact = {
  /** Optional WhatsApp number in international format, no plus: e.g. "2348012345678" */
  whatsapp: "",
};
