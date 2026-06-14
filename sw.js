// Minimal service worker — enables "Add to Home Screen" installability.
// Network-first; no offline caching of live data.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("fetch", () => {});
