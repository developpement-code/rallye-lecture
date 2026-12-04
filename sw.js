// Version simplifiée : ce fichier n'intercepte plus aucun chargement.
// Il fait seulement le ménage dans l'ancienne version.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));
