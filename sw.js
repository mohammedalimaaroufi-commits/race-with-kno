// Keeps the whole game on the device, so it opens without internet after the first visit.
// When a new index.html is uploaded, raise the number below.
const NAME='sabiq-kno-8.1',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sabiq-kno-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Models, music and voice are in the folder a. Their names change when they change, so a kept copy is always the right one.
const BIG='kno-files',keep=async q=>{const c=await caches.open(BIG),h=await c.match(q);if(h)return h;const r=await fetch(q);if(r.ok)await c.put(q,r.clone());return r};
self.addEventListener('message',e=>{if(!Array.isArray(e.data))return;e.waitUntil((async()=>{const c=await caches.open(BIG),want=new Set(e.data.map(f=>new URL(f,self.registration.scope).href));for(const q of await c.keys())if(!want.has(q.url))await c.delete(q);for(const f of want)try{await keep(f)}catch{}})())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.startsWith(new URL('a/',self.registration.scope).pathname)){e.respondWith(keep(e.request.url));return}
  const page=e.request.mode==='navigate';
  e.respondWith(caches.open(NAME).then(c=>c.match(page?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
