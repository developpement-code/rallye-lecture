// Nécessaire pour que Chrome propose « Installer l'application ».
// Il ne garde rien en mémoire : l'application reste toujours à jour.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request)));
