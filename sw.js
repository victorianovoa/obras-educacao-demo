// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-5e3dzk';
const ARQUIVOS = ["./","assets/Acessibilidade-CenoAsPE.js","assets/Ajuda-lCTX5Sf3.js","assets/Alertas-BE1f4OCf.js","assets/BarraDupla-G9QPvs4-.js","assets/Calendario-Bz47Bkny.js","assets/Campo-BTv6snux.js","assets/Captacao-Dl1KxD4E.js","assets/Carteira-C51o4rYa.js","assets/Configuracoes-Dv8wl7M4.js","assets/Entrar-D8EgX3CR.js","assets/Escolas-CweXAali.js","assets/Financeiro-lqVAn8eA.js","assets/Formularios-jQl9HcOZ.js","assets/FotoObra-fGJ-YoXs.js","assets/Fundeb-mzz2DeLC.js","assets/GraficoEvolucao-D2R24Tai.js","assets/GraficoMensal-BT23cqyp.js","assets/Importar-DU-5nAjd.js","assets/Inicio-lhKUv5M2.js","assets/Mapa-qF4OwZHk.js","assets/NovaTarefa-BGDF2kqB.js","assets/Obra-BH4-ipT5.js","assets/Painel-CKdW0O_X.js","assets/PainelInicio-Dc7mgUXl.js","assets/Prestacao-B9oHQvXe.js","assets/Privacidade-Di0hOkWq.js","assets/Programas-BPApz9Ze.js","assets/Publico-B0t7UszI.js","assets/Rede-CiPlg5x0.js","assets/Relatorios-cEoMA7Xb.js","assets/Tabela-DZ0D7fwZ.js","assets/arrow-down-right-3mCG9sAw.js","assets/arrow-right-BdVjokJv.js","assets/arrow-up-right-ypTWR7I9.js","assets/calendar-clock-DNq5u4ob.js","assets/camera-DzuX_44Z.js","assets/chart-column-DVE6s6P9.js","assets/check-DRxF5t6G.js","assets/check-check-DfA6xRSs.js","assets/chevron-left-C6KFFcBm.js","assets/chevron-right-kFfQxAZL.js","assets/circle-dashed-DG7MK1CZ.js","assets/circle-x-CGDgzRyS.js","assets/clipboard-list-D-lWET0g.js","assets/download-Ch1bUOCY.js","assets/guarulhos-CsHkmXCi.js","assets/list-checks-DGWQILnv.js","assets/locate-fixed-Bhs_eFjV.js","assets/log-in-DYz4KSTa.js","assets/main-Cygm2Lno.css","assets/main-DRlp5Brf.js","assets/mapa-DuIUlMYg.js","assets/minus-C8TXiAnj.js","assets/osasco-B1nVi6Rg.js","assets/pencil-lYTH95tI.js","assets/plus-68wbQyEk.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-B7cA3_Cf.js","assets/search-p-Vu5q1Q.js","assets/send-C_ctJhAq.js","assets/shield-check-0ehFNRt_.js","assets/table-2-CRkN55f9.js","assets/timoteo-MyqIKWzh.js","assets/trash-2-_tOiSTG8.js","assets/upload-Bszz5IGu.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // Página: tenta a rede (versão nova) e cai no cache sem internet. Arquivos com hash: cache primeiro.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then((r) => r || fetch(req)));
});
