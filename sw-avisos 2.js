// Recebe os avisos do guia do hóspede (D65) e abre o guia ao tocar.
self.addEventListener('push', (evento) => {
  let dados = {};
  try { dados = evento.data ? evento.data.json() : {}; } catch (e) { dados = { titulo: 'Aviso da sua hospedagem', texto: evento.data && evento.data.text() }; }
  evento.waitUntil(self.registration.showNotification(dados.titulo || 'Aviso da sua hospedagem', {
    body: dados.texto || '',
    tag: dados.etiqueta,
    icon: '/favicon.ico',
    data: { url: dados.url || '/' },
  }));
});

self.addEventListener('notificationclick', (evento) => {
  evento.notification.close();
  const url = (evento.notification.data && evento.notification.data.url) || '/entrar';
  evento.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((janelas) => {
    for (const j of janelas) {
      if (j.url === url && 'focus' in j) return j.focus();
    }
    return self.clients.openWindow(url);
  }));
});

// D230: guia sem internet. Depois da primeira visita, o guia abre mesmo sem conexão: os arquivos do app ficam guardados
// (cache-first, os nomes mudam a cada versão) e a página do guia /r/... é buscada na rede e, sem rede, vem da cópia.
// Os dados do guia (Wi-Fi, endereço, como entrar) ficam no aparelho pelo próprio app (api/guia.ts), até a saída.
const CACHE = 'habguest-guia-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (evento) => {
  evento.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('habguest-guia-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (evento) => {
  const req = evento.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate' && url.pathname.startsWith('/r/')) {
    evento.respondWith(fetch(req).then((resp) => {
      const copia = resp.clone();
      caches.open(CACHE).then((c) => c.put('/__guia__', copia));
      return resp;
    }).catch(() => caches.match('/__guia__').then((r) => r || Response.error())));
    return;
  }
  if (/^\/(_expo|assets)\/|\.(js|css|ttf|otf|woff2?|png|jpg|jpeg|svg|ico|webp)$/.test(url.pathname)) {
    evento.respondWith(caches.match(req).then((achado) => achado || fetch(req).then((resp) => {
      if (resp.ok) { const copia = resp.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
      return resp;
    })));
  }
});
