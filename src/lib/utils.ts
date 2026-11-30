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
export async function submitForm(kind: "rsvp" | "wish", data: Record<string, unknown>) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
  const payload = { kind, submittedAt: new Date().toISOString(), ...data };

  if (endpoint) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Request failed");
    return { stored: "remote" as const };
  }

  const key = `pg2027:${kind}`;
  const existing = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown[];
  localStorage.setItem(key, JSON.stringify([...existing, payload]));
  await new Promise((r) => setTimeout(r, 600));
  return { stored: "local" as const };
}
