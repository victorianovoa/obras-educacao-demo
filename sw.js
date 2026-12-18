// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-1ebvi99';
const ARQUIVOS = ["./","assets/Acessibilidade-saLoer3_.js","assets/Ajuda-DeYrAkR4.js","assets/Alertas-7ht1oA54.js","assets/BarraDupla-CHzzVdsW.js","assets/Calendario-luGK7Ip4.js","assets/Campo-Bc5oVv3y.js","assets/Captacao-CC72DFxZ.js","assets/Carteira-jfYrDK0t.js","assets/Configuracoes-Bg2r_Jpt.js","assets/Entrar-Deuyyrd-.js","assets/Escolas-CRBzVpID.js","assets/Financeiro-D9w88srJ.js","assets/Formularios-CBxykelK.js","assets/FotoObra-oo5U12y4.js","assets/Fundeb-66wIcdqf.js","assets/GraficoEvolucao-BAn_kY4D.js","assets/GraficoMensal-BglCwcJO.js","assets/Importar-D2hu2G2A.js","assets/Inicio-DlzYSrLq.js","assets/Mapa-BZ-TS9xR.js","assets/NovaTarefa-OVgpHGWw.js","assets/Obra-BUd_cAs8.js","assets/Painel-CD44FGjQ.js","assets/PainelInicio-CumJTh79.js","assets/Prestacao-DRvamvTA.js","assets/Privacidade-D4kzsjCY.js","assets/Programas-A6Ze5VFw.js","assets/Publico-CbyrL_OQ.js","assets/Rede-P7Oq16Jn.js","assets/Relatorios-C1koKP1M.js","assets/Tabela-BeTBeDkE.js","assets/arrow-down-right-QPF9l8zv.js","assets/arrow-right-ZPFZEOGk.js","assets/arrow-up-right-mNkGRE8I.js","assets/calendar-clock-JETUYGNc.js","assets/camera-DaAMQoEw.js","assets/chart-column-B2iqb5oX.js","assets/check-BQFFS3MB.js","assets/check-check-DoSSvBSC.js","assets/chevron-left-Bz5lxYEU.js","assets/chevron-right-BADvB4AA.js","assets/circle-dashed-BEsd12s1.js","assets/circle-x-DesnqLaG.js","assets/clipboard-list-D73vIJ7E.js","assets/download-fqsLiBqb.js","assets/guarulhos-CHgMOziC.js","assets/list-checks-B3lAxZSW.js","assets/locate-fixed-C48EFQ9o.js","assets/log-in-BDuG9Bhy.js","assets/main-CKhnStRu.js","assets/main-Cygm2Lno.css","assets/mapa-DuIUlMYg.js","assets/minus-Cc1UCkq5.js","assets/osasco-BT2Z98ut.js","assets/pencil-Bq6DkZQN.js","assets/plus-Bm1Jtx2L.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-BylkYXRL.js","assets/search-DDQqM-Y8.js","assets/send-Bho3mn4u.js","assets/shield-check-B9wcAyhW.js","assets/table-2-pJ3EII1r.js","assets/timoteo-DJpObWxk.js","assets/trash-2-s4EyN80b.js","assets/upload-DJ71nZvq.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
