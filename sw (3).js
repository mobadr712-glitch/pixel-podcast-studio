
const CACHE='pixel-studio-v1';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const base=new URL('./',self.location.href);
 const response=await fetch(base);const html=await response.clone().text();
 await cache.put(base,response);
 // Cache the built JS, CSS and all bundled assets listed by Vite's generated manifest.
 const manifest=await fetch(new URL('offline-assets.json',base));
 const assets=await manifest.json();await cache.addAll(assets.map(x=>new URL(x,base).href));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('pixel-studio-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(e.request)||fetch(e.request);})());});
