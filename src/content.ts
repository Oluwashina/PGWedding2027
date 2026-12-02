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

  /** Shown in link previews (WhatsApp, iMessage, etc.) */
  shareTitle: "#PG2027",
  shareDescription: "Pelumi & Gbenga",

  /** Main wedding date/time (ISO, Lagos time). Drives the countdown. */
  dateISO: "2027-01-30T12:00:00+01:00" as string | null,
  dateLabel: "30 January 2027",
  locationLabel: "Genesis Hall, Yaba Baptist Church",
  /** Short invitation line shown right under the hero. */
  invitation:
    "Together with our families, we joyfully invite you to celebrate the beginning of our forever.",
};

export const branding = {
  logoSrc: "/logo.png",
  logoAlt: "Pelumi & Gbenga — #PG2027",
  ogImage: "/og-share.png",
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
  p("p21-studio-grey.jpg", "Pelumi in a tan dress with bell sleeves and Gbenga in a pinstripe suit, studio portrait"),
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

/** Our story — three chapters. Use blank lines in `text` for separate paragraphs. */
export const story = [
  {
    label: "Chapter one",
    title: "Hello",
    text: `April 16, 2023 — the day our story began.

Who would have thought that an ordinary trip to an Aboki shop would become the beginning of something so beautiful?

Gbenga was simply driving by when he spotted Pelumi, parked his car and confidently walked up to her. His mission? To get her contact. 😂

After a little persuasion, she eventually gave in, and just like that, a conversation began.`,
    photo: p("p01-laugh.jpg", "Pelumi laughing as Gbenga holds her close"),
  },
  {
    label: "Chapter two",
    title: "Us",
    text: `What followed was months of phone calls, laughter, friendship and getting to know each other.

Somewhere along the way, Pelumi became his unofficial relationship therapist — and as she would later discover, her client was actually husband material. 😉`,
    photo: p("p07-smile-down.jpg", "Pelumi smiling down as Gbenga leans close"),
  },
  {
    label: "Chapter three",
    title: "Always",
    text: `From strangers to friends, from relationship therapist and client to something much deeper — what started as a random encounter became a love story neither of them could have predicted.

And the rest? HISTORY. ❤️`,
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

/**
 * Live stream on the day. Paste the YouTube watch or youtu.be link in `youtubeUrl` when ready.
 * Leave empty to show “link coming soon”.
 */
export const liveStream = {
  eyebrow: "Live stream",
  lead: "Can't be with us in person? You can still celebrate with us live on YouTube on the day.",
  cardKicker: "Remote guests welcome",
  cardTitle: "Stream the ceremony",
  /** Paste watch / youtu.be / youtube.com/live link here when you have it. Leave "" until then. */
  youtubeUrl: "" as string,
  buttonLabel: "Watch on YouTube",
  statusLabel: "Link coming soon",
  /** Shown under the URL once `youtubeUrl` is set. Leave "" to hide. */
  readyNote: "Press play below to watch with us.",
  placeholder:
    "We're setting up the YouTube live stream. The watch link will appear here before the wedding — bookmark this page and check back.",
};

/** Colours of the day. */
export const palette = [
  { name: "Peach", hex: "#F2B59B" },
  { name: "Cream", hex: "#F6EBD9" },
];

/**
 * Gele & cap (not full aso ebi). Update `price` and `orderUrl` when final.
 * `orderUrl` on each item is optional — falls back to `orderUrl` here, then WhatsApp in `contact`.
 */
export type PartyWearItem = {
  id: string;
  title: string;
  audience: string;
  note: string;
  /** Leave empty until price is confirmed — hidden on the site when omitted. */
  price?: string;
  accent: string;
  orderUrl?: string;
};

export const partyWear = {
  eyebrow: "Gele & cap",
  lead: "We're not doing full aso ebi — just optional gele for ladies and matching cap for gentlemen in peach and cream. Wear them if you like; your presence matters most.",
  orderNote: "Order via WhatsApp with your name and quantity. Payment and pickup details will be shared with you.",
  deadline: "Order deadline to be announced",
  /** WhatsApp for gele & cap orders only (no + or spaces): +234 902 012 5258 */
  orderWhatsapp: "2349020125258",
  orderUrl: "" as string,
  orderLabel: "Order",
  items: [
    {
      id: "gele",
      title: "Gele",
      audience: "Ladies",
      note: "Styled in our peach and cream palette for the day.",
      accent: "#F2B59B",
    },
    {
      id: "cap",
      title: "Cap",
      audience: "Gentlemen",
      note: "Matching cap in our colours for the celebration.",
      accent: "#F6EBD9",
    },
  ] as PartyWearItem[],
};

/** Gifting = Wishlst wishlist + bank transfer. */
export const gifting = {
  message:
    "Your presence is the greatest gift. If you'd still like to bless us, browse our wishlist online or send a cash gift by bank transfer — whatever feels right for you.",

  registryTitle: "Our wishlist",
  registryNote:
    "We've put our gift list on Wishlst so you can see what we need, with prices and links. Tap below to open it.",
  registryUrl: "https://wishlst.co/unjsuam",
  registryLabel: "Open our wishlist",

  cashTitle: "Bank transfer",
  cashNote: "Prefer cash? A transfer is just as loved. Use the details below and add your name as the reference so we can thank you.",
  bank: {
    bankName: "Polaris Bank",
    accountName: "Gbenga Mayowa",
    accountNumber: "3032179657",
  },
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
    a: "Our dress code is peach and cream. You'll find our colours in the Details section. Optional gele and cap are listed under Gele & cap.",
  },
  {
    q: "Do I need gele or a cap?",
    a: "No — they're optional. If you'd like one, order gele (ladies) or cap (gentlemen) in the Gele & cap section. Full aso ebi is not required.",
  },
  {
    q: "How do I give a gift?",
    a: "Open our Wishlst link for gift ideas, or use the bank details in the Gifting section for a cash gift. Gifts are never expected, only appreciated.",
  },
  {
    q: "Can I watch the wedding online?",
    a: "Yes. We'll stream on YouTube on the day. See the Live stream section for the link when it's live.",
  },
  {
    q: "Can I take photos during the ceremony?",
    a: "We'd love for you to be present with us. A professional team will capture the day, and we'll share a guest gallery afterwards.",
  },
  {
    q: "I can't make it — can I still send love?",
    a: "Of course, and thank you for letting us know. Just choose \"Regretfully decline\" in the RSVP section, no form needed. You're welcome to leave us a wish in the Wishes section too. We'll read every one.",
  },
];

/**
 * Wishes wall — loaded from Google Sheets when VITE_FORM_ENDPOINT is set.
 * Tick "approved" on rows in the Wishes tab to publish them on the site.
 *
 * `pinned` always shows at the top (optional). `limit` caps how many approved rows to fetch.
 */
export const wishesFeed = {
  limit: 12,
  pinned: [] as { name: string; message: string }[],
};

/**
 * Site music. Add your audio file at `public/audio/why-i-love-you.mp3` (or change `src`).
 * Use only a file you have rights to host on the wedding site.
 */
export const siteMusic = {
  enabled: true,
  src: "/audio/why-i-love-you.mp3",
  title: "Why I Love You",
  artist: "Major",
  /** 0–1 */
  volume: 0.42,
  loop: true,
  /**
   * One-tap enter screen on each page load — music starts on that tap (required by browsers).
   * Set false to skip the screen and rely on the music button / first click on the page.
   */
  enterPrompt: false,
  enterHint: "Tap anywhere to enter",
};

export const contact = {
  /** Optional WhatsApp number in international format, no plus: e.g. "2348012345678" */
  whatsapp: "2348179326585",
};
