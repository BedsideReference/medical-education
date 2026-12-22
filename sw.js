/* Guide to Ventilation, public edition: retired.
   Clears the copies this guide saved for offline reading, then removes itself. Nothing else on the site is touched. */
'use strict';
const GUIDE_CACHES = /^(ventilation-guide-|core-vent-|runtime-vent-)/;
const GUIDE_PAGES = /\/(mechanical-ventilation-teaching-reference|ventilation-guide-app|vent-guide-recovery|ventilation_guide_[^/]*)\.html/i;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (GUIDE_CACHES.test(name)) await caches.delete(name);
  await self.registration.unregister();
  for (const page of await self.clients.matchAll({ type: 'window' })) if (GUIDE_PAGES.test(page.url)) page.navigate(page.url).catch(() => {});
})()));
