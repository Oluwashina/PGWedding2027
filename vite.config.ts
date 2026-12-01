import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = (env.VITE_SITE_URL || "").replace(/\/$/, "");
  const ogImage = siteUrl ? `${siteUrl}/og-share.png` : "/og-share.png";

  const gasExec = (env.VITE_FORM_ENDPOINT || "").trim().replace(/\/$/, "");
  const gasPath = gasExec.startsWith("http") ? new URL(gasExec).pathname : "";

  return {
    plugins: [
      react(),
      {
        name: "html-share-meta",
        transformIndexHtml(html) {
          let out = html.replaceAll("__OG_IMAGE__", ogImage);
          if (siteUrl) {
            out = out.replaceAll("__OG_URL__", siteUrl).replaceAll("__CANONICAL__", siteUrl + "/");
          } else {
            out = out.replace(/\s*<meta property="og:url"[^>]*>\n?/g, "");
            out = out.replace(/\s*<link rel="canonical"[^>]*>\n?/g, "");
          }
          return out;
        },
      },
    ],
    server: gasPath
      ? {
          proxy: {
            // Avoid browser CORS to script.google.com while developing locally.
            "/api/forms": {
              target: "https://script.google.com",
              changeOrigin: true,
              secure: true,
              rewrite: (path) => {
                const qs = path.includes("?") ? path.slice(path.indexOf("?")) : "";
                return gasPath + qs;
              },
            },
          },
        }
      : undefined,
  };
});