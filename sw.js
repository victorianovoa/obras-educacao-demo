// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-v2booq';
const ARQUIVOS = ["./","assets/Acessibilidade-rHJauQgm.js","assets/Ajuda-B5KpNY-I.js","assets/Alertas-BKyr-Mrd.js","assets/BarraDupla-BEzLJZf6.js","assets/Calendario-Bs_xJj4G.js","assets/Campo-DhswJlPg.js","assets/Captacao-fiYMjsI7.js","assets/Carteira-Dbc5xFWL.js","assets/Configuracoes-q771AhH_.js","assets/Entrar-DsUrhp1v.js","assets/Escolas-Bmtliygt.js","assets/Financeiro-D-f7N4we.js","assets/Formularios-DPCp9SWd.js","assets/FotoObra-BCNU6AVB.js","assets/Fundeb-d8Plc-Vh.js","assets/GraficoEvolucao-fJRa3c8J.js","assets/GraficoMensal-CL0_i47T.js","assets/Importar-Db6aOTBr.js","assets/Inicio-aZpbzHuF.js","assets/Mapa-C2rgZ0KK.js","assets/NovaTarefa-CkFtToAx.js","assets/Obra-C7Yqh0hf.js","assets/Painel-QSmqpEBP.js","assets/PainelInicio-DdrT3PGM.js","assets/Prestacao-TA3qQn7c.js","assets/Privacidade-uWYEXKxT.js","assets/Programas-DeHomqM2.js","assets/Publico-D76M8XNo.js","assets/Rede-IqvdMw47.js","assets/Relatorios-BIdojfVW.js","assets/Tabela-TUo-Ibew.js","assets/arrow-down-right-DeV_kX6g.js","assets/arrow-right-DWbQbV_6.js","assets/arrow-up-right-Cp44jeBU.js","assets/calendar-clock-DaGiRFqK.js","assets/camera-CfWW7ncm.js","assets/chart-column-KKKwV3eC.js","assets/check-CVBwnBMW.js","assets/check-check-CjbYxm70.js","assets/chevron-left-BH3oNU8j.js","assets/chevron-right-C4WZNTl4.js","assets/circle-dashed-BSNliil6.js","assets/circle-x-CvNBX8dJ.js","assets/clipboard-list-CMlJ4DpH.js","assets/download-CjSq0f3P.js","assets/guarulhos-dcPCAyBx.js","assets/list-checks-CCvQoaXl.js","assets/locate-fixed-CCvDI1OP.js","assets/log-in-BE5oc9cN.js","assets/main-Cygm2Lno.css","assets/main-uCWlqOA9.js","assets/mapa-DuIUlMYg.js","assets/minus-DL7fDQqn.js","assets/osasco-DtutSX0V.js","assets/pencil-CXbha7RZ.js","assets/plus-CBXHh_sP.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-C6tOD_qA.js","assets/search-Dn1Pr30f.js","assets/send-C5nxGzpM.js","assets/shield-check-DD0hmD5B.js","assets/table-2-B1PkTgDK.js","assets/timoteo-oYVnN07r.js","assets/trash-2-CtUDfmY-.js","assets/upload-cFUU8KI3.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
