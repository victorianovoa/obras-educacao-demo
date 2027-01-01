// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-b632bp';
const ARQUIVOS = ["./","assets/Acessibilidade-CxRXKlJF.js","assets/Ajuda-BYDoltkQ.js","assets/Alertas-k_mWf2me.js","assets/BarraDupla-Bl0D-o5W.js","assets/Calendario-B0seYbQl.js","assets/Campo-Bkkfa8mN.js","assets/Captacao-F3GL0uMY.js","assets/Carteira-DUVG4FjZ.js","assets/Configuracoes-CVJowH2L.js","assets/Entrar-CC7hm9Dp.js","assets/Escolas-5hW0J3qZ.js","assets/Financeiro-DLKfwE3_.js","assets/Formularios-BcdPtjh6.js","assets/FotoObra-CvnLvvBP.js","assets/Fundeb-Bjl9Q6DO.js","assets/GraficoEvolucao-Bm2UPY9f.js","assets/GraficoMensal-BP7GV_2L.js","assets/Importar-mbkeKKmm.js","assets/Inicio-s1GxRI1_.js","assets/Mapa-sHCB0k75.js","assets/NovaTarefa-DI0nmRcp.js","assets/Obra-BsIx-6wW.js","assets/Painel-CaFrHmyr.js","assets/PainelInicio-CfYqRbV3.js","assets/Prestacao-CcCbNu1M.js","assets/Privacidade-DnjhbBvz.js","assets/Programas-CFA8hjzH.js","assets/Publico-C87o1e01.js","assets/Rede-DN8oNSk2.js","assets/Relatorios-DtoJc8Av.js","assets/Tabela-DE7u52Qd.js","assets/arrow-down-right-DrdPRi9u.js","assets/arrow-right-Bi-efFaC.js","assets/arrow-up-right-DUF9zuOt.js","assets/calendar-clock-BBz-s3dH.js","assets/camera-DUAQskl0.js","assets/chart-column-D3Rlq8UG.js","assets/check-BbyIOToW.js","assets/check-check-Bl582BZv.js","assets/chevron-left-CxfU4sCu.js","assets/chevron-right-DWJCO-D2.js","assets/circle-dashed-C_jJqsl9.js","assets/circle-x-Cuf_gXB6.js","assets/clipboard-list-Y12tV2vP.js","assets/download-CCkGFRcH.js","assets/guarulhos-DX9C3eH4.js","assets/list-checks-BEyhh-zB.js","assets/locate-fixed-JxITiKv-.js","assets/log-in-DExuyRIe.js","assets/main-Ccvqn_Ez.js","assets/main-Cygm2Lno.css","assets/mapa-DuIUlMYg.js","assets/minus-DclEDcSK.js","assets/osasco-D4oDeg6S.js","assets/pencil-dfMC3Tn6.js","assets/plus-BNnKGA9w.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-BI9qIdU9.js","assets/search-5OKEwkY3.js","assets/send-CYpP5aCo.js","assets/shield-check-B5prYQL5.js","assets/table-2-DhGvoekU.js","assets/timoteo-BDAEsgBO.js","assets/trash-2-CILoxqhc.js","assets/upload-DfbzE0Pk.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
