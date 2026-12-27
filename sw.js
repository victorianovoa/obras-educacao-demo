// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-vl54te';
const ARQUIVOS = ["./","assets/Acessibilidade-DoGmrN1b.js","assets/Ajuda-ejRv_f3g.js","assets/Alertas-Xakua2kq.js","assets/BarraDupla-CN8DEOmP.js","assets/Calendario-BYXSXImC.js","assets/Campo-omK7Jb1Q.js","assets/Captacao-BID37JH6.js","assets/Carteira-DHSn_UAn.js","assets/Configuracoes-Ddoi_HXj.js","assets/Entrar-DASKxsSY.js","assets/Escolas-B52yedMj.js","assets/Financeiro-Csne6N4o.js","assets/Formularios-Bnoq0Iog.js","assets/FotoObra-DGSpEptl.js","assets/Fundeb-DcVz963K.js","assets/GraficoEvolucao-CLKHalgB.js","assets/GraficoMensal--SlrG8fO.js","assets/Importar-C010_lR7.js","assets/Inicio-BRXIYchy.js","assets/Mapa-Dc3r9_qB.js","assets/NovaTarefa-B7h1jeNx.js","assets/Obra-DC3Jz_JP.js","assets/Painel-D4kkKR4s.js","assets/PainelInicio-Br-ZAft7.js","assets/Prestacao-CmwuXBKw.js","assets/Privacidade-Us0yTOUR.js","assets/Programas-yyKUQYEd.js","assets/Publico-fQePGodz.js","assets/Rede-B7ctNJ1G.js","assets/Relatorios-DH4QxkBa.js","assets/Tabela-CUGsqBwQ.js","assets/arrow-down-right-B_WRSm-n.js","assets/arrow-right-62sqxAxk.js","assets/arrow-up-right-XqHXsZjC.js","assets/calendar-clock-Dc-K2GDR.js","assets/camera-CSdkGrWA.js","assets/chart-column-BeM1TvBK.js","assets/check-BNfF8ANn.js","assets/check-check-BBx_LqUO.js","assets/chevron-left-3sMC_yy9.js","assets/chevron-right-B6ZvroSh.js","assets/circle-dashed-DGEgjuel.js","assets/circle-x-BhwGHI8k.js","assets/clipboard-list-Wx8maH8Y.js","assets/download-dvcaLmzf.js","assets/guarulhos-D__b97Pa.js","assets/list-checks-B5CIBa7Z.js","assets/locate-fixed-BClClMRW.js","assets/log-in-DNFtKOdG.js","assets/main-CxytwafN.js","assets/main-Cygm2Lno.css","assets/mapa-DuIUlMYg.js","assets/minus-Ch4cl4FN.js","assets/osasco-tFMjJb41.js","assets/pencil-LBs7tbe4.js","assets/plus-mV3ON1-g.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-DPa6ZkDo.js","assets/search-BSgk2psx.js","assets/send-efRYU5qh.js","assets/shield-check-Dg6GruP_.js","assets/table-2-D9uqLdEq.js","assets/timoteo-CmrDqKb4.js","assets/trash-2-D8t3Gaaf.js","assets/upload-DXsWmNJ8.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
