'use strict';
// Nur die Programmdateien bleiben im Browsercache. Der LGLN-Dienst wird
// nie durch diesen Worker abgefangen. Projekte speichert die App als Datei.
const cacheName='hwr-rissansicht-shell-v14';
const shell=['./feld.js','./feld.css','./vendor/pdf.min.mjs','./vendor/pdf.worker.min.mjs','./index.html','./vendor/proj4.js','./vendor/jspdf.umd.min.js'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(shell)));
});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url),scope=new URL(self.registration.scope);
  if(event.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  const relative=url.pathname.slice(scope.pathname.length);
  if(event.request.mode==='navigate'&&(!relative||relative==='index.html')){
    event.respondWith(fetch(event.request).catch(()=>caches.match('./index.html')));
  }else if(shell.includes('./'+relative)){
    event.respondWith(fetch(event.request).catch(()=>caches.match('./'+relative)));
  }
});
