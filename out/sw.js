/* Service worker do PWA NailsJacone: abre offline depois da primeira visita.
 * - Navegação: rede primeiro (deploys novos chegam), cache como reserva.
 * - /_next/static e /icons: cache primeiro (arquivos com hash no nome).
 * Ao mudar este arquivo, incremente VERSAO para limpar caches antigos. */
const VERSAO = "nailsjacone-v1";
const PRE_CACHE = [
  "/",
  "/clientes/",
  "/servicos/",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches
      .open(VERSAO)
      // Uma falha isolada não pode abortar a instalação inteira.
      .then((cache) => Promise.all(PRE_CACHE.map((url) => cache.add(url).catch(() => undefined))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((chaves) => Promise.all(chaves.filter((c) => c !== VERSAO).map((c) => caches.delete(c))))
      .then(() => self.clients.claim()),
  );
});

function guardar(requisicao, resposta) {
  if (resposta.ok) {
    const copia = resposta.clone();
    caches.open(VERSAO).then((cache) => cache.put(requisicao, copia));
  }
  return resposta;
}

self.addEventListener("fetch", (evento) => {
  const requisicao = evento.request;
  if (requisicao.method !== "GET") return;

  const url = new URL(requisicao.url);
  if (url.origin !== self.location.origin) return;

  if (requisicao.mode === "navigate") {
    evento.respondWith(
      fetch(requisicao)
        .then((resposta) => guardar(requisicao, resposta))
        .catch(() => caches.match(requisicao).then((emCache) => emCache || caches.match("/"))),
    );
    return;
  }

  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    evento.respondWith(
      caches.match(requisicao).then((emCache) => emCache || fetch(requisicao).then((r) => guardar(requisicao, r))),
    );
  }
});
