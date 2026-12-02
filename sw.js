const CACHE='timonel-v061-pwa-1';
const ROOT=new URL('./',self.location.href).href;
const ASSETS=['','index.html','original-pdf.js','original-figures.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('timonel-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(ROOT))return;
 const request=e.request,isNav=request.mode==='navigate';
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{
   const response=await fetch(request,isNav?{cache:'no-cache'}:undefined);
   if(response.ok){await cache.put(request,response.clone());if(isNav)await cache.put(ROOT+'index.html',response.clone())}
   if(response.status>=500||(response.status===404&&ASSETS.includes(request.url))){const fallback=await cache.match(request)||(isNav?await cache.match(ROOT+'index.html'):undefined);if(fallback)return fallback}
   return response;
  }catch{
   const cached=await cache.match(request);if(cached)return cached;
   if(isNav)return (await cache.match(ROOT+'index.html'))||Response.error();
   return Response.error();
  }
 })());
});