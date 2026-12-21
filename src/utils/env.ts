// The only module that reads environment variables. One getter per variable.
import { PUBLIC_CONTACT_EMAIL, PUBLIC_SITE_URL, PUBLIC_WEB3FORMS_KEY, PUBLIC_WHATSAPP_NUMBER } from 'astro:env/client';

export const getSiteUrl = (): string => PUBLIC_SITE_URL.replace(/\/+$/, '');

/** Absolute URL of a site path (canonical, og:url, hreflang). */
export const getCanonicalUrl = (path = '/'): string => `${getSiteUrl()}${path.startsWith('/') ? path : `/${path}`}`;

/** Web3Forms public access key; null when unset (the contact form then shows the direct e-mail). */
export const getWeb3FormsKey = (): string | null => PUBLIC_WEB3FORMS_KEY || null;

/** WhatsApp number, digits only, with country code (wa.me format). */
export const getWhatsappNumber = (): string => PUBLIC_WHATSAPP_NUMBER.replace(/\D/g, '');

export const getContactEmail = (): string => PUBLIC_CONTACT_EMAIL;
