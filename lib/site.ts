// Site-wide settings. Everything that links to the app reads from here.

export const SITE_NAME = "Zappit";
export const SITE_URL = "https://zappit.shop";
export const APP_HOST = "zappit.shop";

// The APK is served from /public/downloads by this site.
// To release a new app: add public/downloads/Zappit-<version>.apk, remove the old one, and update these two.
export const APP_VERSION = "1.1.0";
export const APP_SIZE_MB = 75;
export const APP_FILE = `Zappit-${APP_VERSION}.apk`;
export const APP_URL = `/downloads/${APP_FILE}`;

export const CONTACT_EMAIL = "zappt.shop@gmail.com";
// The same WhatsApp number as the help buttons in the app.
export const WHATSAPP_NUMBER = "+91 84630 37671";
export const WHATSAPP_URL = "https://wa.me/918463037671";

// Shown on the contact page once filled in. Empty lines stay hidden.
export const LEGAL_NAME = "";
export const BUSINESS_ADDRESS = "";
export const GRIEVANCE_OFFICER = "";

// Change this whenever a policy page changes.
export const POLICIES_UPDATED = "1 January 2027";

export const PRIVACY_URL = "/privacy";
export const TERMS_URL = "/terms";
export const REFUNDS_URL = "/refunds";
export const DELIVERY_URL = "/delivery";
export const CONTACT_URL = "/contact";
export const DOWNLOAD_URL = "/download";

// The Zappit app's Profile page links to these addresses too, so don't rename them.
export const POLICIES = [
  { href: TERMS_URL, label: "Terms" },
  { href: PRIVACY_URL, label: "Privacy" },
  { href: REFUNDS_URL, label: "Refunds" },
  { href: DELIVERY_URL, label: "Delivery" },
  { href: CONTACT_URL, label: "Contact" },
];
