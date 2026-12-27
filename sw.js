/* Riceve le immagini mandate con "Condividi" dalla galleria. Non tocca nient'altro. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='POST'||u.pathname!==new URL('ricevi',self.registration.scope).pathname)return;
  e.respondWith((async()=>{
    try{const d=await e.request.formData(),c=await caches.open('raf-arrivi');let n=0;
      for(const f of d.getAll('immagini'))if(f&&f.size)await c.put('https://archivio.locale/arrivo/'+Date.now()+'-'+n++,new Response(f,{headers:{'Content-Type':f.type||'','X-Nome':encodeURIComponent(f.name||'immagine')}}));
    }catch(x){}
    return Response.redirect(new URL('./#arrivi',self.registration.scope).href,303);
  })());
});
