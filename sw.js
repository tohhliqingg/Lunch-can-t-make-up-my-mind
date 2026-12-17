// Newest files when online, last saved copy when offline.
const C='lunch-v1',CORE=['./','places.json','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lunch-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 const keep=x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x};
 if(u.origin==location.origin)e.respondWith(fetch(r).then(keep).catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode=='navigate'?caches.match('./'):Response.error())));
 else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(r).then(h=>h||fetch(r).then(keep)))});
