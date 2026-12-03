/*
 * NOVENARIO — Service Worker v13
 * Pre-carrega a aplicação, o manifesto, os ícones e todos os retratos locais.
 * O primeiro acesso precisa ser feito com internet e em HTTPS (GitHub Pages).
 */
const CACHE_VERSION = "novenario-v17-bloco04";
const SHELL_CACHE = `${CACHE_VERSION}-shell`;
const ASSET_CACHE = `${CACHE_VERSION}-assets`;

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./favicon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];

// Todos estes arquivos existem dentro da pasta retratos/ do projeto.
const PORTRAITS = [
  "./retratos/alberione.jpg",
  "./retratos/albertina.jpg",
  "./retratos/aleksandra-woznego.jpg",
  "./retratos/alexandrina.jpg",
  "./retratos/aloisio-boing.jpg",
  "./retratos/aloysius-schwartz.jpg",
  "./retratos/ana-emmerich.jpg",
  "./retratos/anne-guigne.jpg",
  "./retratos/anselmo-corsini.jpg",
  "./retratos/antonio-padua.jpg",
  "./retratos/assunta-marchetti.jpg",
  "./retratos/barbara-maix.jpg",
  "./retratos/boccardo.jpg",
  "./retratos/bruna-pellesi.jpg",
  "./retratos/carlo-acutis.jpg",
  "./retratos/carlo-gnocchi.jpg",
  "./retratos/carminha.jpg",
  "./retratos/catherine-doherty.jpg",
  "./retratos/chico-victor.jpg",
  "./retratos/clelia-merloni.jpg",
  "./retratos/concepcion-cabrera.jpg",
  "./retratos/conchita-barrecheguren.jpg",
  "./retratos/consolata-betrone.jpg",
  "./retratos/daniel-brottier.jpg",
  "./retratos/diego-hernandez.jpg",
  "./retratos/donizete.jpg",
  "./retratos/durcovici.jpg",
  "./retratos/edoardo-rosaz.jpg",
  "./retratos/elizabeth-lange.jpg",
  "./retratos/elvira-moragas.jpg",
  "./retratos/esperanca-jesus.jpg",
  "./retratos/felix-rougier.jpg",
  "./retratos/filippo-smaldone.jpg",
  "./retratos/filomena.jpg",
  "./retratos/francesco-spinelli.jpg",
  "./retratos/francisco-chiesa.jpg",
  "./retratos/francisco-garate.jpg",
  "./retratos/frei-galvao.jpg",
  "./retratos/gerardo-majella.jpg",
  "./retratos/gertrude-comensoli.jpg",
  "./retratos/guido-schaffer.jpg",
  "./retratos/helder.jpg",
  "./retratos/isabel-trindade.jpg",
  "./retratos/joao-paulo-i.jpg",
  "./retratos/joao-paulo-ii.jpg",
  "./retratos/joao-reus.jpg",
  "./retratos/joao-vianney.jpg",
  "./retratos/jorge-preca.jpg",
  "./retratos/jose-moscati.jpg",
  "./retratos/josef-kentenich.jpg",
  "./retratos/josefina-bakhita.jpg",
  "./retratos/josefina-vannini.jpg",
  "./retratos/juan-bonal.jpg",
  "./retratos/katherine-drexel.jpg",
  "./retratos/komorek.jpg",
  "./retratos/leopoldo-mandic.jpg",
  "./retratos/liberio.jpg",
  "./retratos/lindalva.jpg",
  "./retratos/lolo.jpg",
  "./retratos/lucia-fatima.jpg",
  "./retratos/luis-orione.jpg",
  "./retratos/madre-trindade.jpg",
  "./retratos/maggiorino.jpg",
  "./retratos/maravilhas.jpg",
  "./retratos/margarida-savoia.jpg",
  "./retratos/maria-addolorata.jpg",
  "./retratos/maria-agreda.jpg",
  "./retratos/maria-candida.jpg",
  "./retratos/maria-celina.jpg",
  "./retratos/maria-cristina-brando.jpg",
  "./retratos/maria-diomira.jpg",
  "./retratos/maria-eugenio.jpg",
  "./retratos/maria-grazia-tarallo.jpg",
  "./retratos/maria-merkert.jpg",
  "./retratos/maria-oliva.jpg",
  "./retratos/maria-rafols.jpg",
  "./retratos/maria-rosa-flesch.jpg",
  "./retratos/maria-teresa-eucaristico.jpg",
  "./retratos/maria-teresa-merlo.jpg",
  "./retratos/mariam-baouardy.jpg",
  "./retratos/marie-deluil.jpg",
  "./retratos/marie-rose-ferron.jpg",
  "./retratos/mcgivney.jpg",
  "./retratos/michal-zbigniew.jpg",
  "./retratos/nha-chica.jpg",
  "./retratos/nicolo-rusca.jpg",
  "./retratos/pablo-de-anda.jpg",
  "./retratos/padre-leo.jpg",
  "./retratos/padre-pio.jpg",
  "./retratos/paulo-vi.jpg",
  "./retratos/pelagio-sauter.jpg",
  "./retratos/pilar-izquierdo.jpg",
  "./retratos/pio-xii.jpg",
  "./retratos/popieluszko.jpg",
  "./retratos/rafael-arnaiz.jpg",
  "./retratos/rita-amada.jpg",
  "./retratos/rita-cassia.jpg",
  "./retratos/rita-francisca.jpg",
  "./retratos/rolando-rivi.jpg",
  "./retratos/santa-paulina.jpg",
  "./retratos/sara-salkahazi.jpg",
  "./retratos/silvio-dissegna.jpg",
  "./retratos/teresa-jornet.jpg",
  "./retratos/teresa-neumann.jpg",
  "./retratos/teresa-verzeri.jpg",
  "./retratos/teresa-zavagli.jpg",
  "./retratos/tiburcio-arnaiz.jpg",
  "./retratos/timoteo-giaccardo.jpg",
  "./retratos/ursula-ledochowska.jpg",
  "./retratos/van-thuan.jpg",
  "./retratos/vasyl-velychkovsky.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    // O núcleo do app é obrigatório; cada retrato é armazenado individualmente.
    // Assim, um único arquivo ausente não impede o Service Worker inteiro de instalar.
    const shell = await caches.open(SHELL_CACHE);
    await shell.addAll(APP_SHELL);

    const assets = await caches.open(ASSET_CACHE);
    const results = await Promise.all(PORTRAITS.map(async (path) => {
      const request = new Request(new URL(path, self.registration.scope).href, { cache: "reload" });
      try {
        const response = await fetch(request);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        await assets.put(request, response.clone());
        return { path, ok: true };
      } catch (error) {
        console.warn("Novenário: retrato não foi armazenado nesta instalação:", path, error);
        return { path, ok: false };
      }
    }));

    const failed = results.filter((item) => !item.ok);
    if (failed.length) {
      console.warn(`Novenário: ${failed.length} retrato(s) não entraram no cache offline.`);
    }

    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keep = new Set([SHELL_CACHE, ASSET_CACHE]);
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith("novenario-") && !keep.has(name))
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navegação: tenta atualizar online; sem rede, abre o HTML previamente guardado.
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const shell = await caches.open(SHELL_CACHE);
      try {
        const fresh = await fetch(request);
        if (fresh && fresh.ok) {
          await shell.put("./index.html", fresh.clone());
        }
        return fresh;
      } catch (_) {
        const cached = await shell.match(request) ||
          await shell.match("./index.html") ||
          await shell.match("./");
        return cached || new Response(
          "<main lang=\"pt-BR\"><h1>Novenário</h1><p>Este aparelho ainda não guardou o aplicativo para uso offline. Conecte-se à internet, abra o Novenário e aguarde a preparação do conteúdo.</p></main>",
          { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }
        );
      }
    })());
    return;
  }

  // Recursos locais: cache primeiro, rede como alternativa.
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const assets = await caches.open(ASSET_CACHE);
        await assets.put(request, response.clone());
      }
      return response;
    } catch (_) {
      return new Response("Recurso indisponível offline.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
