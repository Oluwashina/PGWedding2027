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

/**
 * Gifting = a small gift list + a cash option, so every guest is covered.
 *
 * TODO: replace the placeholder `items` with what you actually want.
 * - `image` path to a photo in /public/gifts (4:3 or square crops best). Swap in a product photo any time.
 * - `price` shown on the card, e.g. "₦85,000" or "From ₦60,000". These are PLACEHOLDER amounts.
 * - `url`   (optional) link to the exact product / store page. A "View gift" button appears when set.
 * - Remove an item to remove its card. Leave `items` empty to show only the cash option.
 */
export type GiftItem = {
  id: string;
  title: string;
  note: string;
  price?: string;
  image?: string;
  url?: string;
};

export const gifting = {
  message:
    "Your presence is the greatest gift. If you'd still like to bless our next chapter, you can pick something from our list or send a cash gift. Whatever you choose, we're grateful.",

  itemsTitle: "Gift ideas",
  items: [
    {
      id: "kitchen",
      title: "Kitchen & dining",
      note: "Dinnerware, glasses and cutlery for hosting the people we love.",
      price: "From ₦60,000",
      image: "/gifts/kitchen.jpg",
    },
    {
      id: "linens",
      title: "Bedding & linens",
      note: "Soft sheets, towels and throws for our first home together.",
      price: "From ₦45,000",
      image: "/gifts/linens.jpg",
    },
    {
      id: "appliances",
      title: "Home appliances",
      note: "A stand mixer, kettle or air fryer to make life in the kitchen easier.",
      price: "From ₦120,000",
      image: "/gifts/appliances.jpg",
    },
    {
      id: "honeymoon",
      title: "Honeymoon fund",
      note: "Help us make memories on our first trip as husband and wife.",
      price: "Any amount",
      image: "/gifts/honeymoon.jpg",
    },
  ] as GiftItem[],

  cashTitle: "Prefer to send a cash gift?",
  cashNote: "A bank transfer is just as loved. Use the account details here, and add your name as the reference so we can thank you properly.",
  bank: {
    bankName: "Polaris Bank",
    accountName: "Gbenga Mayowa",
    accountNumber: "3032179657",
  },

  /** Optional: a full registry page (Amazon, Wishlst, etc.). Adds a button when set. */
  registryUrl: "" as string,
  registryLabel: "View our full registry",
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
    q: "How do I give a gift?",
    a: "Choose from our gift ideas or send a cash gift by bank transfer. Both are in the Gifting section. Gifts are never expected, only appreciated.",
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
 * Well wishes shown on the page. Guests submit wishes through the form; you read
 * them (wherever VITE_FORM_ENDPOINT sends them) and paste the ones you want to show here.
 * The wall stays hidden until this list has at least one entry.
 *
 * Example:
 *   { name: "Aunty Bisi", message: "May your home be full of laughter and love." },
 */
export const wishes: { name: string; message: string }[] = [];

export const contact = {
  /** Optional WhatsApp number in international format, no plus: e.g. "2348012345678" */
  whatsapp: "",
};
