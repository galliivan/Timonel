const CACHE='timonel-v062-pwa-5';
const ROOT=new URL('./',self.location.href).href;
const ASSETS=['','index.html','original-pdf.js','original-figures.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','book-figures/ia-12-13.webp','book-figures/ia-10-11.webp','book-figures/ia-11-14.webp','book-figures/p10-035.webp','book-figures/p11-038.webp','book-figures/p13-048.webp','book-figures/p14-051.webp','book-figures/p17-060.webp','book-figures/p18-063.webp','book-figures/p18-064.webp','book-figures/p19-067.webp','book-figures/p21-073.webp','book-figures/p22-076.webp','book-figures/p22-077.webp','book-figures/p22-078.webp','book-figures/p23-082.webp','book-figures/p23-083.webp','book-figures/p24-086.webp','book-figures/p24-087.webp','book-figures/p26-094.webp','book-figures/p27-099.webp','book-figures/p29-109.webp','book-figures/p30-114.webp','book-figures/p31-117.webp','book-figures/p32-121.webp','book-figures/p32-122.webp','book-figures/p32-123.webp','book-figures/p33-127.webp','book-figures/p33-128.webp','book-figures/p38-146.webp','book-figures/p39-152.webp','book-figures/p4-013.webp','book-figures/p40-156.webp','book-figures/p41-161.webp','book-figures/p42-164.webp','book-figures/p43-167.webp','book-figures/p43-168.webp','book-figures/p45-175.webp','book-figures/p47-181.webp','book-figures/p47-182.webp','book-figures/p48-188.webp','book-figures/p50-194.webp','book-figures/p50-195.webp','book-figures/p51-198.webp','book-figures/p51-201.webp','book-figures/p52-205.webp','book-figures/p54-215.webp','book-figures/p54-216.webp','book-figures/p54-217.webp','book-figures/p54-218.webp','book-figures/p55-221.webp','book-figures/p55-222.webp','book-figures/p55-224.webp','book-figures/p58-261.webp','book-figures/p59-264.webp','book-figures/p6-016.webp','book-figures/p6-019.webp','book-figures/p60-268.webp','book-figures/p60-269.webp','book-figures/p61-273.webp','book-figures/p64-291.webp','book-figures/p64-292.webp','book-figures/p65-295.webp','book-figures/p66-299.webp','book-figures/p66-300.webp','book-figures/p66-301.webp','book-figures/p68-306.webp','book-figures/p68-307.webp','book-figures/p69-310.webp','book-figures/p7-022.webp','book-figures/p71-317.webp','book-figures/p73-322.webp','book-figures/p74-325.webp','book-figures/p76-331.webp','book-figures/p78-336.webp','book-figures/p78-337.webp','book-figures/p79-340.webp','book-figures/p79-341.webp','book-figures/p8-025.webp','book-figures/p8-026.webp','book-figures/p80-344.webp','book-figures/p80-346.webp','book-figures/p81-349.webp','book-figures/p81-350.webp','book-figures/p82-353.webp','book-figures/p83-356.webp','book-figures/p84-359.webp','book-figures/p85-362.webp','book-figures/p86-365.webp','book-figures/p87-371.webp','book-figures/p88-376.webp','book-figures/p88-378.webp','book-figures/p9-029.webp','book-figures/p9-030.webp','book-figures/p9-031.webp','book-figures/p9-032.webp'].map(p=>new URL(p,ROOT).href);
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