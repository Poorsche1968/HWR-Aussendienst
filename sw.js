'use strict';
// Nur die Programmdateien bleiben im Browsercache. Der LGLN-Dienst wird
// nie durch diesen Worker abgefangen. Projekte speichert die App als Datei.
const cacheName='hwr-rissansicht-shell-v33';
const shell=['./v20-core.js?v=20.1','./feld.js?v=20.1','./feld.css?v=20.1','./vendor/pdf.min.mjs','./vendor/pdf.worker.min.mjs','./index.html','./vendor/proj4.js','./vendor/jspdf.umd.min.js'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(shell)));
});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url),scope=new URL(self.registration.scope);
  if(event.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  const relative=url.pathname.slice(scope.pathname.length);
  if(event.request.mode==='navigate'&&(!relative||relative==='index.html')){
    event.respondWith(fetch(event.request).catch(()=>caches.open(cacheName).then(cache=>cache.match('./index.html'))));
  }else if(shell.includes('./'+relative+url.search)){
    event.respondWith(fetch(event.request).catch(()=>caches.open(cacheName).then(cache=>cache.match('./'+relative+url.search))));
  }
});
