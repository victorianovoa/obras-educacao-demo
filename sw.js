// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-1itchvh';
const ARQUIVOS = ["./","assets/Acessibilidade-BRTQM6H-.js","assets/Ajuda-BePVAC3M.js","assets/Alertas-M4Gqo5kf.js","assets/BarraDupla-B3VUyI-b.js","assets/Calendario-ZysiMlcO.js","assets/Campo-BWrBSf5R.js","assets/Captacao-DBkx-Ph_.js","assets/Carteira-C3qBkt08.js","assets/Configuracoes-BEj6wZNy.js","assets/Entrar-ClCOYwzb.js","assets/Escolas-CZlgBo_L.js","assets/Financeiro-CJ0QDEY8.js","assets/Formularios-DihVtsVg.js","assets/FotoObra-D15UVcpZ.js","assets/Fundeb-DGL3QqT3.js","assets/GraficoEvolucao-KIYm_dnu.js","assets/GraficoMensal-17KmaPFq.js","assets/Importar-GAz37BrM.js","assets/Inicio-Dqt3q7Hz.js","assets/Mapa-DssxzkW4.js","assets/NovaTarefa-BjF9PoC9.js","assets/Obra-DWULq_vA.js","assets/Painel-BGlD73aI.js","assets/PainelInicio-BVl7Qn7i.js","assets/Prestacao-TTlc4v7x.js","assets/Privacidade-DDPuwyPB.js","assets/Programas-BCQpBp5e.js","assets/Publico-ASFBiHGO.js","assets/Rede-mLii9sw7.js","assets/Relatorios-A5HwkSXb.js","assets/Tabela-DI_2IJKV.js","assets/arrow-down-right-BHhMRy0v.js","assets/arrow-right-DrHx4uJC.js","assets/arrow-up-right-DWF5I04m.js","assets/calendar-clock-D7KI-f9F.js","assets/camera-BmjE1cYD.js","assets/chart-column-CtYENM-s.js","assets/check-B2D-PCXx.js","assets/check-check-DkymuhdR.js","assets/chevron-left-CL07UBLR.js","assets/chevron-right-Cm5m3Ptd.js","assets/circle-dashed-D9LuerM9.js","assets/circle-x-C62KJsks.js","assets/clipboard-list-9VUtUNv9.js","assets/download-DWyYgfve.js","assets/guarulhos-183fAiAx.js","assets/list-checks-BTv0qp08.js","assets/locate-fixed-BH-n4ZsI.js","assets/log-in-B2rVgJDs.js","assets/main-Cygm2Lno.css","assets/main-DwmDaiTX.js","assets/mapa-DuIUlMYg.js","assets/minus-CY5IkgQs.js","assets/osasco-DW1XGWRy.js","assets/pencil-6s0hX2v5.js","assets/plus-CREomYsS.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-KCaBgMiE.js","assets/search-CPxcEVfq.js","assets/send-B6Dvuyu1.js","assets/shield-check-CrdfkFvl.js","assets/table-2-ChICvvTx.js","assets/timoteo-DmOyHxQb.js","assets/trash-2-DXbaoV9u.js","assets/upload-Dk9dy7eL.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
