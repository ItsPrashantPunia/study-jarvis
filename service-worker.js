// Retire the old web app without touching saved notes or other sites.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await caches.delete('study-jarvis-public-shell-ember-v3');
  await self.registration.unregister();
})()));
