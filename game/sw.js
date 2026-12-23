const C='rimfall-v2';
self.oninstall=()=>self.skipWaiting();
self.onactivate=e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('rimfall')&&k!=C)await caches.delete(k);await clients.claim()})());
/* network first, so a fixed file always replaces an old one; the cache is only for offline */
self.onfetch=e=>{const q=e.request;if(q.method!='GET')return;
e.respondWith((async()=>{const c=await caches.open(C);
try{const r=await fetch(q,new URL(q.url).origin==location.origin?{cache:'no-cache'}:{});if(r.ok||r.type=='opaque')c.put(q,r.clone()).catch(()=>{});return r}catch(err){const hit=await c.match(q);if(hit)return hit;throw err}})())};
