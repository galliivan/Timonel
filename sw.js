const CACHE='timonel-v062-pwa-1';
const ROOT=new URL('./',self.location.href).href;
const ASSETS=['','index.html','original-pdf.js','original-figures.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'].map(p=>new URL(p,ROOT).href);
const SHELL=new URL('index.html',ROOT).href;
function assetKey(raw,nav=false){
 const u=new URL(raw);
 if(!u.href.startsWith(ROOT))return null;
 u.search='';u.hash='';
 if(nav&&(u.href===ROOT||u.href===SHELL))return SHELL;
 return ASSETS.includes(u.href)?u.href:null;
}
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>/^timonel-v\d+-pwa-\d+$/.test(k)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const key=assetKey(e.request.url,e.request.mode==='navigate');
 if(!key)return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const cached=await cache.match(key);
  if(cached)return cached;
  try{
   const response=await fetch(key,{cache:'reload'});
   if(response.ok)await cache.put(key,response.clone());
   return response;
  }catch{return Response.error()}
 })());
});