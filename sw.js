const CACHE_NAME='deutsch-meister-shell-v86';
const APP_ASSETS=[
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./design.css?v=7",
  "./b-levels.js?v=2",
  "./b-levels-expansion.js?v=1",
  "./grammar-expansion-1.js?v=1",
  "./vocabulary-expansion.js?v=3",
  "./vocabulary-expansion-2.js?v=6",
  "./vocabulary-expansion-3.js?v=5",
  "./vocabulary-expansion-4.js?v=3",
  "./vocabulary-expansion-5.js?v=1",
  "./vocabulary-expansion-6.js?v=1",
  "./vocabulary-expansion-7.js?v=1",
  "./vocabulary-expansion-8.js?v=1",
  "./vocabulary-expansion-9.js?v=2",
  "./vocabulary-expansion-10.js?v=1",
  "./vocabulary-expansion-11.js?v=4",
  "./vocabulary-expansion-12.js?v=2",
  "./vocabulary-expansion-13.js?v=2",
  "./vocabulary-expansion-14.js?v=2",
  "./vocabulary-expansion-15.js?v=1",
  "./phrase-expansion-3.js?v=4",
  "./phrase-expansion-4.js?v=2",
  "./phrase-expansion-5.js?v=3",
  "./phrase-expansion-6.js?v=2",
  "./phrase-expansion-7.js?v=1",
  "./phrase-expansion-8.js?v=1",
  "./phrase-expansion-9.js?v=2",
  "./phrase-expansion-10.js?v=2",
  "./phrase-expansion-11.js?v=1",
  "./phrase-expansion-12.js?v=1",
  "./phrase-expansion-13.js?v=1",
  "./phrase-expansion-14.js?v=1",
  "./phrase-expansion-15.js?v=1",
  "./phrase-expansion-16.js?v=2",
  "./phrase-expansion-17.js?v=1",
  "./phrase-expansion-18.js?v=1",
  "./a1-a2-completion.js?v=1",
  "./conversation-expansion.js?v=2",
  "./vocabulary-expansion-16.js?v=4",
  "./vocabulary-expansion-17.js?v=1",
  "./vocabulary-expansion-18.js?v=1",
  "./vocabulary-expansion-19.js?v=1",
  "./vocabulary-expansion-20.js?v=1",
  "./vocabulary-expansion-21.js?v=1",
  "./vocabulary-expansion-22.js?v=1",
  "./vocabulary-expansion-23.js?v=1",
  "./vocabulary-expansion-24.js?v=1",
  "./vocabulary-expansion-25.js?v=1",
  "./vocabulary-expansion-26.js?v=1",
  "./vocabulary-expansion-27.js?v=1",
  "./vocabulary-expansion-28.js?v=1",
  "./vocabulary-expansion-29.js?v=1",
  "./vocabulary-expansion-30.js?v=1",
  "./vocabulary-expansion-31.js?v=1",
  "./vocabulary-expansion-32.js?v=1",
  "./vocabulary-expansion-33.js?v=1",
  "./vocabulary-expansion-34.js?v=1",
  "./vocabulary-expansion-35.js?v=1",
  "./vocabulary-expansion-36.js?v=1",
  "./vocabulary-expansion-37.js?v=1",
  "./vocabulary-expansion-38.js?v=1",
  "./vocabulary-expansion-39.js?v=1",
  "./vocabulary-expansion-40.js?v=1",
  "./vocabulary-expansion-41.js?v=1",
  "./vocabulary-expansion-42.js?v=1",
  "./vocabulary-expansion-43.js?v=1",
  "./vocabulary-expansion-44.js?v=1",
  "./vocabulary-expansion-45.js?v=1",
  "./vocabulary-expansion-46.js?v=1",
  "./vocabulary-expansion-47.js?v=1",
  "./vocabulary-expansion-48.js?v=1",
  "./vocabulary-expansion-49.js?v=1",
  "./vocabulary-expansion-50.js?v=1",
  "./vocabulary-expansion-51.js?v=1",
  "./vocabulary-expansion-52.js?v=1",
  "./vocabulary-expansion-53.js?v=1",
  "./vocabulary-expansion-54.js?v=1",
  "./vocabulary-expansion-55.js?v=1",
  "./vocabulary-expansion-56.js?v=1",
  "./vocabulary-expansion-57.js?v=1",
  "./vocabulary-expansion-58.js?v=1",
  "./vocabulary-expansion-59.js?v=1",
  "./vocabulary-expansion-60.js?v=1",
  "./vocabulary-expansion-61.js?v=1",
  "./phrase-expansion-19.js?v=4",
  "./phrase-expansion-20.js?v=1",
  "./phrase-expansion-21.js?v=1",
  "./sentence-writing.js?v=4",
  "./cefr-assessment.js?v=4",
  "./b-cefr-assessment.js?v=1",
  "./cefr-speaking.js?v=1",
  "./pronunciation-drills.js?v=1",
  "./dashboard.js?v=1",
  "./a1-mixed-dsi-module.js?v=1"
];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  await Promise.all(APP_ASSETS.map(async path=>{
   try{
    const request=new Request(new URL(path,self.registration.scope),{cache:'reload'});
    const response=await fetch(request);
    if(response.ok)await cache.put(request,response.clone());
   }catch(_){}
  }));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('deutsch-meister-shell-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 if(request.mode==='navigate'){
  event.respondWith((async()=>{
   try{
    const response=await fetch(request);
    if(response.ok){const cache=await caches.open(CACHE_NAME);await cache.put(new URL('./index.html',self.registration.scope),response.clone());}
    return response;
   }catch(_){
    const cache=await caches.open(CACHE_NAME);
    return (await cache.match(new URL('./index.html',self.registration.scope)))||Response.error();
   }
  })());
  return;
 }
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE_NAME);
  const cached=await cache.match(request);
  if(cached)return cached;
  try{
   const response=await fetch(request);
   if(response.ok)await cache.put(request,response.clone());
   return response;
  }catch(_){return Response.error()}
 })());
});
