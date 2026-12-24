// Public identifier from Meta Events Manager. Empty it to switch the pixel and its notice off.
export const META_PIXEL_ID = "2060642577954968";

// Local runs and Netlify deploy previews must not count as visits.
const LIVE_HOSTS = ["andresmarquez.site", "www.andresmarquez.site", "andresmarquez02.netlify.app"];

const CONSENT_KEY = "ads-consent";

function loadPixel() {
  if (window.fbq) return;
  // Meta's queue: calls made before fbevents.js arrives are replayed by it.
  const fbq = (...args) => (fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args));
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq ??= fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
}

function contactMethod(href) {
  if (href.startsWith("https://wa.me/")) return "whatsapp";
  if (href.startsWith("mailto:")) return "email";
  return null;
}

export const isPixelAvailable = () => Boolean(META_PIXEL_ID) && LIVE_HOSTS.includes(window.location.hostname);

let consent = null;
let started = false;

// "granted", "denied" or null while the visitor has not chosen.
export function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null; // storage can be blocked
  }
}

const canTrack = () => started && consent === "granted";

export function trackLead() {
  if (canTrack()) window.fbq("track", "Lead");
}

function startPixel() {
  started = true;
  loadPixel();
  window.fbq("init", META_PIXEL_ID);
  window.fbq("track", "PageView");

  // One listener covers every WhatsApp and email link on the page.
  document.addEventListener("click", (event) => {
    if (!canTrack()) return;
    const link = event.target.closest?.("a[href]");
    const method = link && contactMethod(link.href);
    if (method) window.fbq("track", "Contact", { method });
  }, { capture: true });
}

function applyConsent(choice) {
  consent = choice;
  if (started) window.fbq("consent", choice === "granted" ? "grant" : "revoke");
  else if (choice === "granted") startPixel();
}

export function saveConsent(choice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* the choice still applies to this visit */
  }
  applyConsent(choice);
}

// Nothing is requested from Meta until the visitor has accepted.
export function initMetaPixel() {
  if (isPixelAvailable()) applyConsent(readConsent());
}
