/* Service worker - guida ospiti La Ciucarina
   Cambia CACHE_VERSION ad ogni aggiornamento per forzare il refresh. */
var CACHE_VERSION = 'ciucarina-v1';
var CORE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './content.js',
  './cover.jpg',
  './favicon.png',
  './icon-192.png',
  './icon-512.png',
  './manifest.webmanifest'
];

self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_VERSION).then(function(c){
      return Promise.all(CORE.map(function(u){
        return c.add(u).catch(function(){ /* ignora file mancanti */ });
      }));
    })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){ if(k!==CACHE_VERSION) return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;
  // pagina: network-first cosi vede gli aggiornamenti quando online, cache se offline
  if(req.mode === 'navigate'){
    e.respondWith(
      fetch(req).then(function(res){
        var copy = res.clone(); caches.open(CACHE_VERSION).then(function(c){ c.put('./index.html', copy); });
        return res;
      }).catch(function(){ return caches.match('./index.html'); })
    );
    return;
  }
  // tutto il resto (css/font/img/js): cache-first, poi rete, e salva in cache
  e.respondWith(
    caches.match(req).then(function(cached){
      if(cached) return cached;
      return fetch(req).then(function(res){
        var copy = res.clone();
        caches.open(CACHE_VERSION).then(function(c){ c.put(req, copy); });
        return res;
      }).catch(function(){ return cached; });
    })
  );
});
