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

export const PRIVACY_URL = "/privacy";
export const TERMS_URL = "/terms";
export const DOWNLOAD_URL = "/download";
