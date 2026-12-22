const C='rimfall';
self.oninstall=()=>self.skipWaiting();self.onactivate=e=>e.waitUntil(clients.claim());
self.onfetch=e=>{const q=e.request;if(q.method!='GET')return;
e.respondWith((async()=>{const c=await caches.open(C),page=q.mode=='navigate',hit=await c.match(q);
if(hit&&!page)return hit;
try{const r=await fetch(q,page?{cache:'no-cache'}:{});if(r.ok||r.type=='opaque'){const u=new URL(q.url);if(u.search)for(const k of await c.keys())if(new URL(k.url).pathname==u.pathname)await c.delete(k);await c.put(q,r.clone())}return r}catch(err){if(hit)return hit;throw err}})())};
