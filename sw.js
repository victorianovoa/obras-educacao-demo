// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-9qpyk4';
const ARQUIVOS = ["./","assets/Acessibilidade-BvVbD3bH.js","assets/Ajuda-Dy_nJCvQ.js","assets/Alertas-DpTLE65A.js","assets/BarraDupla-BVKBfzXz.js","assets/Calendario-1rG2IqUF.js","assets/Campo-DQ-DWDUw.js","assets/Captacao-DUuHOrwD.js","assets/Carteira-BYF6QflQ.js","assets/Configuracoes-Tqbg3zZK.js","assets/Entrar-3ZYwl3jk.js","assets/Escolas-Db5vhdmo.js","assets/Financeiro-B2lPxSWl.js","assets/Formularios-CpE-tTCZ.js","assets/FotoObra-CtwAr88L.js","assets/Fundeb-C8eU5wEy.js","assets/GraficoEvolucao-CuOT5Yng.js","assets/GraficoMensal-DkZVrWWr.js","assets/Importar-Dsd4WmOb.js","assets/Inicio-ChFP9fiK.js","assets/Mapa-BWW9vVu5.js","assets/NovaTarefa-Dn5ar4Zu.js","assets/Obra-BcaHZfYm.js","assets/Painel-D8gT0JCs.js","assets/PainelInicio-bD5p_aZa.js","assets/Prestacao-C2UgolGR.js","assets/Privacidade-BTaNujVa.js","assets/Programas-BrbSDCnU.js","assets/Publico-1uT6yEtz.js","assets/Rede-C6C3BbZd.js","assets/Relatorios-DrOwJJyL.js","assets/Tabela-DxUxRwof.js","assets/arrow-down-right-DKRsGbXe.js","assets/arrow-right-CeN5zMJL.js","assets/arrow-up-right-CwY1bLPa.js","assets/calendar-clock-BODB14qN.js","assets/camera-B0r-5vHC.js","assets/chart-column-DQ-Zc0lW.js","assets/check-BSQFkhow.js","assets/check-check-BhtKStXK.js","assets/chevron-left-DBfYEFyQ.js","assets/chevron-right-BpZXZhZF.js","assets/circle-dashed-KqB2P4LI.js","assets/circle-x-DKKnWBAx.js","assets/clipboard-list-Bn_Rg_fN.js","assets/download-DMLQl7SI.js","assets/guarulhos-CqDhPRb9.js","assets/list-checks-ZuhnpmAf.js","assets/locate-fixed-BFd2U3l0.js","assets/log-in-DQdov-Uo.js","assets/main-CuP1BE3y.js","assets/main-Cygm2Lno.css","assets/mapa-DuIUlMYg.js","assets/minus-DnuN-j_A.js","assets/osasco-CgWSwJfk.js","assets/pencil-NszY7bUp.js","assets/plus-BS9ZpEpG.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-Du61Qam0.js","assets/search-BtCs7IM8.js","assets/send-B4ODrsp9.js","assets/shield-check-BrML9ILD.js","assets/table-2-Bj4iH2d6.js","assets/timoteo-DSP3dpsv.js","assets/trash-2-hwLwFMOJ.js","assets/upload-DuCj4OV4.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
