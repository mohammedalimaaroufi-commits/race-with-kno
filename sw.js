// Keeps the whole game on the device, so it opens without internet after the first visit.
// When a new index.html is uploaded, raise the number below.
const NAME='sabiq-kno-3.0',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sabiq-kno-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const page=e.request.mode==='navigate';
  e.respondWith(caches.open(NAME).then(c=>c.match(page?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
