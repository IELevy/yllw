// Versions arrive in the address: sw.js?c=<controller>&s=<scramjet>
const query = new URL(self.location.href).searchParams;
const NPM = 'https://cdn.jsdelivr.net/npm/@mercuryworkshop/';
const BASE = new URL('./', self.location.href).pathname; // the folder this file is in
const files = {
  [BASE + 'controller/']: `${NPM}scramjet-controller@${query.get('c')}/dist/`,
  [BASE + 'scramjet/']: `${NPM}scramjet@${query.get('s')}/dist/`
};
importScripts(files[BASE + 'controller/'] + 'controller.sw.js');

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const folder = url.origin === self.location.origin && Object.keys(files).find(f => url.pathname.startsWith(f));
  // hand out Scramjet's files at the paths it expects, straight from the CDN
  if (folder) return e.respondWith(fetch(files[folder] + url.pathname.slice(folder.length)));
  if ($scramjetController.shouldRoute(e)) e.respondWith($scramjetController.route(e));
});
