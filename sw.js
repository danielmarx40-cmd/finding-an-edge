// Offline support. The newest files are used when online; the saved copies are the fallback.
const CACHE='finding-an-edge-v5';
const FILES=['./','index.html','style.css','manifest.webmanifest','fonts/libre-franklin.woff2','icons/icon-192.png','data/prices.json','data/insiders.json','data/daily.json',
 ...['core','charts','quant','syllabus','dates','score','screener','maker','tools','practice','games/play','games/company','games/risk','games/trading','games/events','saved','guide/guide','guide/pages','guide/games','guide/lessons','guide/lessons-more','app','lessons/ways','lessons/insiders','lessons/more-ways','lessons/company','lessons/technical','lessons/arbitrage','lessons/options','lessons/risk'].map(f=>`js/${f}.js`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('finding-an-edge-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const keep=async res=>{if(res.ok&&res.status!==206)try{const c=await caches.open(CACHE);await c.put(r,res.clone())}catch{}return res}; // a full disk must not lose a good answer
  e.respondWith(fetch(r).then(keep).catch(async()=>await caches.match(r,{ignoreSearch:true})||Response.error()));
});
