// shortcut: drawer-only strings live here, not in ui.{lang}.json (navbar agent can't edit shared files); move them there when integrating.
import refugio from "@/assets/cases/refugio.webp"

export const drawerStrings = {
  pt: {
    menu: "Menu",
    close: "Fechar",
    closeMenu: "Fechar menu",
    back: "Voltar para o menu",
    allServices: "Ver os três serviços",
    featured: {
      label: "Case em destaque",
      title: "Refúgio da Pedra",
      text: "Reservas montadas no site e entregues no WhatsApp da pousada.",
      cta: "Ver o case",
    },
  },
  en: {
    menu: "Menu",
    close: "Close",
    closeMenu: "Close menu",
    back: "Back to menu",
    allServices: "See all three services",
    featured: {
      label: "Featured case",
      title: "Refúgio da Pedra",
      text: "Bookings are put together on the site and delivered to the guesthouse's WhatsApp.",
      cta: "See the case",
    },
  },
  es: {
    menu: "Menú",
    close: "Cerrar",
    closeMenu: "Cerrar menú",
    back: "Volver al menú",
    allServices: "Ver los tres servicios",
    featured: {
      label: "Caso destacado",
      title: "Refúgio da Pedra",
      text: "Reservas armadas en el sitio y entregadas al WhatsApp de la posada.",
      cta: "Ver el caso",
    },
  },
} as const

export type DrawerLang = keyof typeof drawerStrings

/** Featured case card: same slug in every locale, appended to the locale's cases path. */
export const featuredCase = { slug: "refugio-da-pedra", image: refugio }
