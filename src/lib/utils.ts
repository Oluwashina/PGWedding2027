import type { WeddingEvent } from "../content";

const pad = (n: number) => String(n).padStart(2, "0");

const toICSDate = (d: Date) =>
  `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(
    d.getUTCMinutes(),
  )}${pad(d.getUTCSeconds())}Z`;

/** Download a calendar (.ics) file for an event. */
export function downloadICS(event: WeddingEvent) {
  if (!event.startISO) return;
  const start = new Date(event.startISO);
  const end = event.endISO ? new Date(event.endISO) : new Date(start.getTime() + 3 * 60 * 60 * 1000);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PG2027//Wedding//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@pg2027`,
    `DTSTAMP:${toICSDate(new Date())}`,
    `DTSTART:${toICSDate(start)}`,
    `DTEND:${toICSDate(end)}`,
    `SUMMARY:Pelumi & Gbenga — ${event.title}`,
    `LOCATION:${event.venue}, ${event.address}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${event.id}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Sends a form submission.
 * - If VITE_FORM_ENDPOINT is set (Formspree, Getform, a Google Apps Script URL, your own API…)
 *   the data is POSTed there as JSON.
 * - Otherwise it's kept in localStorage so you can test the flow before wiring a backend.
 */
export type PublicWish = { name: string; message: string };

/** Real GAS /exec URL from .env — always keep this in VITE_FORM_ENDPOINT. */
function gasConfigured() {
  return (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim() || undefined;
}

/** URL the browser should call (dev proxy avoids CORS). */
function formEndpoint() {
  const configured = gasConfigured();
  if (!configured) return undefined;
  if (import.meta.env.DEV) return "/api/forms";
  return configured;
}

function formUrl(pathAndQuery?: string) {
  const base = formEndpoint();
  if (!base) throw new Error("No form endpoint");
  if (base.startsWith("/")) {
    return `${base}${pathAndQuery ?? ""}`;
  }
  const url = new URL(base);
  return url.toString();
}

/** Approved wishes from Google Sheets (GET ?action=wishes). */
export async function fetchApprovedWishes(limit: number): Promise<PublicWish[]> {
  if (!gasConfigured()) return [];

  const qs = `?action=wishes&limit=${encodeURIComponent(String(limit))}`;
  const res = await fetch(formUrl(qs), { method: "GET" });
  if (!res.ok) throw new Error("Failed to load wishes");

  const data = (await res.json()) as { wishes?: PublicWish[] };
  if (!Array.isArray(data.wishes)) return [];
  return data.wishes.filter((w) => w.name?.trim() && w.message?.trim());
}

export async function submitForm(kind: "rsvp" | "wish", data: Record<string, unknown>) {
  const payload = { kind, submittedAt: new Date().toISOString(), ...data };

  if (gasConfigured()) {
    // text/plain avoids a CORS preflight on production (GAS still receives JSON in the body).
    const headers: HeadersInit = import.meta.env.DEV
      ? { "Content-Type": "application/json" }
      : { "Content-Type": "text/plain;charset=utf-8" };

    const res = await fetch(formEndpoint()!, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });
    const text = await res.text();
    let body: { ok?: boolean } | null = null;
    try {
      body = JSON.parse(text) as { ok?: boolean };
    } catch {
      /* GAS sometimes returns plain text */
    }
    if (!res.ok || body?.ok === false) throw new Error("Request failed");
    return { stored: "remote" as const };
  }

  const key = `pg2027:${kind}`;
  const existing = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown[];
  localStorage.setItem(key, JSON.stringify([...existing, payload]));
  await new Promise((r) => setTimeout(r, 600));
  return { stored: "local" as const };
}
