// @ts-check
import tailwindcss from "@tailwindcss/vite"
import { defineConfig, envField, fontProviders } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import robotsTxt from "astro-robots-txt"
import { loadEnv } from "vite"

const { PUBLIC_SITE_URL } = loadEnv(process.env.NODE_ENV ?? "development", process.cwd(), "")

// https://astro.build/config
export default defineConfig({
  site: PUBLIC_SITE_URL || "http://localhost:4321",
  server: { port: 4321 },
  // GitHub Pages serves /sobre from sobre.html with a 200; a folder index (/sobre/) would cost a 301 on every link.
  build: { format: "file" },
  trailingSlash: "never",
  i18n: {
    defaultLocale: "pt",
    locales: ["pt", "en", "es"],
    routing: { prefixDefaultLocale: false },
  },
  // No services index page: each locale's services path goes to the home's #servicos anchor.
  redirects: {
    "/servicos": { status: 301, destination: "/#servicos" },
    "/en/services": { status: 301, destination: "/en#servicos" },
    "/es/servicios": { status: 301, destination: "/es#servicos" },
  },
  env: {
    schema: {
      PUBLIC_SITE_URL: envField.string({ context: "client", access: "public", url: true, default: "http://localhost:4321" }),
      PUBLIC_WEB3FORMS_KEY: envField.string({ context: "client", access: "public", optional: true }),
      PUBLIC_WHATSAPP_NUMBER: envField.string({ context: "client", access: "public", default: "5512996661778" }),
      PUBLIC_CONTACT_EMAIL: envField.string({ context: "client", access: "public", default: "joaovitorcarmassi@gmail.com" }),
    },
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Bricolage Grotesque",
      cssVariable: "--font-bricolage",
      weights: [500, 800],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-inter",
      weights: [400, 500, 600],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["sans-serif"],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: "pt", locales: { pt: "pt-BR", en: "en", es: "es" } },
      // 404s are not indexable
      filter: (page) => !/\/404\/?$/.test(page),
      // canonicals have no trailing slash (except the root): keep the sitemap identical
      serialize: (item) => {
        /** @param {string} u */
        const strip = (u) => (/^https?:\/\/[^/]+\/((en|es)\/)?$/.test(u) ? u : u.replace(/\/$/, ""))
        item.url = strip(item.url)
        item.links?.forEach((l) => (l.url = strip(l.url)))
        return item
      },
    }),
    robotsTxt({ policy: [{ userAgent: "*", allow: "/" }] }),
  ],
})
