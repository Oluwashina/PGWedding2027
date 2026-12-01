/**
 * Proxies RSVP / wishes to Google Apps Script (avoids browser CORS on production).
 * Set GAS_EXEC_URL (or VITE_FORM_ENDPOINT) in Vercel → Settings → Environment Variables.
 */
export default async function handler(req, res) {
  const gas = (process.env.GAS_EXEC_URL || process.env.VITE_FORM_ENDPOINT || "").trim();
  if (!gas) {
    res.status(500).json({ error: "Server missing GAS_EXEC_URL" });
    return;
  }

  try {
    if (req.method === "GET") {
      const u = new URL(gas);
      for (const [key, val] of Object.entries(req.query || {})) {
        if (val != null && val !== "") u.searchParams.set(key, String(val));
      }
      const upstream = await fetch(u.toString(), { method: "GET", redirect: "follow" });
      const text = await upstream.text();
      res.status(upstream.status);
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=60");
      res.end(text);
      return;
    }

    if (req.method === "POST") {
      const body =
        typeof req.body === "string"
          ? req.body
          : req.body && typeof req.body === "object"
            ? JSON.stringify(req.body)
            : "";

      const upstream = await fetch(gas, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body,
        redirect: "follow",
      });
      const text = await upstream.text();
      res.status(upstream.status);
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(text);
      return;
    }

    res.setHeader("Allow", "GET, POST");
    res.status(405).json({ error: "Method not allowed" });
  } catch {
    res.status(502).json({ error: "Upstream request failed" });
  }
}