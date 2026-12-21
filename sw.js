// Guarda a página para o app abrir mesmo sem internet. A previsão salva fica no próprio app.
const C='m-previsao-v1',CORE=['./','./index.html','./manifest.json','./icone-192.png','./icone-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 // rede primeiro (para pegar versões novas), cache se a rede falhar ou demorar
 e.respondWith(new Promise(res=>{let done=false;const fromCache=()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./index.html'));
  const t=setTimeout(()=>fromCache().then(x=>{if(x&&!done){done=true;res(x)}}),4000);
  fetch(r).then(x=>{clearTimeout(t);if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}if(!done){done=true;res(x)}}).catch(()=>{clearTimeout(t);fromCache().then(x=>{if(!done){done=true;res(x||Response.error())}})})}))});
