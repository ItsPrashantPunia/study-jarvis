// Study Jarvis caches only same-origin public static files, not account data.
const CACHE = 'study-jarvis-public-shell-v1';
const ROOT = new URL('./', self.location).pathname;
const FILES = ['./', './index.html', './index-DfVbWlQp.js', './index-Bm5V7vjt.css', './summit-Dpmw_qWR.webp', './inter-400Regular-DxfCxPMm.woff', './inter-700Bold-3h10tZhX.woff', './install.js', './manifest.webmanifest', './app-icon-192.png', './app-icon-512.png', './app-icon-maskable.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('study-jarvis-public-shell-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req=e.request, url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(ROOT))return;
  const file=url.pathname.slice(ROOT.length);
  if(req.mode==='navigate' && (file===''||file==='index.html')){
    e.respondWith(fetch(req).then(res=>{
      if(res.ok){const copy=res.clone(); e.waitUntil(caches.open(CACHE).then(c=>c.put(ROOT,copy)));}
      return res;
    }).catch(()=>caches.match(ROOT)));
    return;
  }
  if(!/^(?:index-[\w-]+\.(?:js|css)|inter-[\w-]+\.woff|summit(?:-[\w-]+)?\.webp|app-icon-(?:192|512|maskable)\.png|manifest\.webmanifest|install\.js|favicon\.svg)$/.test(file))return;
  e.respondWith(fetch(req).then(res=>{
    if(res.ok){const copy=res.clone(); e.waitUntil(caches.open(CACHE).then(c=>c.put(req,copy)));}
    return res;
  }).catch(()=>caches.match(req)));
});
