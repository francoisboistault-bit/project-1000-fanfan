const CACHE='project1000-fanfan-supabase-v332';
const PREFIX='project1000-fanfan-supabase-';
const SDK='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
const ASSETS=['./','./avatars-3d-v331.png','./index.html','./manifest.webmanifest?v=332','./favicon-v332.png','./apple-touch-icon-v332.png','./icon-192-v332.png','./icon-512-v332.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
 try{const response=await fetch(SDK,{cache:'reload'});if(response.ok)await cache.put(SDK,response);}catch(e){}
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET')return;
 if(req.mode==='navigate'&&u.origin===self.location.origin){
  event.respondWith((async()=>{
   try{const response=await fetch(req,{cache:'no-store'});if(response.ok){const cache=await caches.open(CACHE);await cache.put('./index.html',response.clone());}return response;}
   catch(e){return (await caches.match('./index.html'))||Response.error();}
  })());return;
 }
 if(u.href===SDK||(u.origin===self.location.origin&&ASSETS.some(x=>new URL(x,self.registration.scope).href===u.href))){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   try{const response=await fetch(req);if(response.ok)await cache.put(req,response.clone());return response;}
   catch(e){return (await cache.match(req))||Response.error();}
  })());
 }
 // Never intercept/cache Supabase authentication or data requests.
});
