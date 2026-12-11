self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Monetag Push Notifications — preserve existing PWA lifecycle handlers.
self.options = { domain: "5gvci.com", zoneId: 11149487 };
self.lary = "";
try {
  importScripts('https://5gvci.com/act/files/service-worker.min.js?r=sw');
} catch (error) {
  console.warn('Monetag service worker unavailable', error);
}
