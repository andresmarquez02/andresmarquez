// Public identifier from Meta Events Manager. While it is empty the pixel never loads.
export const META_PIXEL_ID = "";

// Local runs and Netlify deploy previews must not count as visits.
const LIVE_HOSTS = ["andresmarquez.site", "www.andresmarquez.site", "andresmarquez02.netlify.app"];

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

export function initMetaPixel() {
  if (!META_PIXEL_ID || !LIVE_HOSTS.includes(window.location.hostname)) return;

  loadPixel();
  window.fbq("init", META_PIXEL_ID);
  window.fbq("track", "PageView");

  // One listener covers every WhatsApp and email link on the page.
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    const method = link && contactMethod(link.href);
    if (method) window.fbq("track", "Contact", { method });
  }, { capture: true });
}
