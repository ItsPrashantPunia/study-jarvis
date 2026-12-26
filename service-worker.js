// Ember: cache static assets only. Firebase and user data remain network-only.
const CACHE='study-jarvis-public-shell-ember-v3';
const ROOT = new URL('./', self.location).pathname;
const FILES = ["./", "./index.html", "./app-icon-192.png", "./app-icon-512.png", "./app-icon-maskable.png", "./favicon.svg", "./index-B-2t03OV.css", "./index-CTDiT6Ps.js", "./install.js", "./inter-400Regular-DxfCxPMm.woff", "./inter-400Regular.woff", "./inter-700Bold-3h10tZhX.woff", "./inter-700Bold.woff", "./kid-01.webp", "./kid-02.webp", "./kid-03.webp", "./kid-04.webp", "./kid-05.webp", "./kid-06.webp", "./kid-07.webp", "./kid-08.webp", "./kid-09.webp", "./kid-10.webp", "./kid-11.webp", "./kid-12.webp", "./kid-13.webp", "./kid-14.webp", "./kid-15.webp", "./kid-16.webp", "./kid-17.webp", "./kid-18.webp", "./kid-19.webp", "./kid-20.webp", "./kid-21.webp", "./kid-22.webp", "./kid-23.webp", "./kid-24.webp", "./kid-25.webp", "./kid-26.webp", "./kid-27.webp", "./kid-28.webp", "./manifest.webmanifest", "./summit-Dpmw_qWR.webp", "./summit.webp"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('study-jarvis-public-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(ROOT))return;
 const file=url.pathname.slice(ROOT.length);
 if(req.mode==='navigate'&&(file===''||file==='index.html')){
  e.respondWith(fetch(req).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(ROOT,copy)))}return res}).catch(()=>caches.match(ROOT)));
  return;
 }
 if(!FILES.includes('./'+file))return;
 e.respondWith(caches.match(req).then(hit=>hit&&/^(?:index-[\w-]+\.(?:js|css)|kid-\d+\.webp|inter-[\w-]+\.woff|summit(?:-[\w-]+)?\.webp)$/.test(file)?hit:fetch(req).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(req,copy)))}return res}).catch(()=>hit)));
});
