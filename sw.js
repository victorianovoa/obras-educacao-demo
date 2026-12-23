// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-d7wmjg';
const ARQUIVOS = ["./","assets/Acessibilidade-NHd0D6r0.js","assets/Ajuda-CPwReNhf.js","assets/Alertas-DIaQ2f6E.js","assets/BarraDupla-DbeKDgHC.js","assets/Calendario-B50E_52S.js","assets/Campo-7cgQ7Stx.js","assets/Captacao-Ct78vvtj.js","assets/Carteira-Dna1pb9r.js","assets/Configuracoes-CkM8gyRI.js","assets/Entrar-DQK3EjZE.js","assets/Escolas-BZb7ShYI.js","assets/Financeiro-sFcbD-Uj.js","assets/Formularios-2vsBq6Jx.js","assets/FotoObra-MDtxa3B3.js","assets/Fundeb-BxDoJG66.js","assets/GraficoEvolucao-CmQjYipk.js","assets/GraficoMensal-dzjx98DI.js","assets/Importar-B_Cwk9gz.js","assets/Inicio-dp8-XNi8.js","assets/Mapa-TQ9u68ji.js","assets/NovaTarefa-CLs6l2ch.js","assets/Obra-Me1TO2W0.js","assets/Painel-BwkjPb7L.js","assets/PainelInicio-CPDfgQtW.js","assets/Prestacao-Bh66vULg.js","assets/Privacidade-BUPgnHq7.js","assets/Programas-BJGhY1zs.js","assets/Publico-D42Axmcu.js","assets/Rede-Cg9Y2iMk.js","assets/Relatorios-DynD66c-.js","assets/Tabela-CxO8gwj_.js","assets/arrow-down-right-Bj6gvDJ1.js","assets/arrow-right-6bBJ06G2.js","assets/arrow-up-right-D7BLngbL.js","assets/calendar-clock-Bndl8b8M.js","assets/camera-BVZqQeEk.js","assets/chart-column-BBG_YVHT.js","assets/check-CoFj2m-Y.js","assets/check-check-12U_-D6Z.js","assets/chevron-left-A1eYtO6s.js","assets/chevron-right-CKX-ta3Z.js","assets/circle-dashed-BNNjUVRm.js","assets/circle-x-QzZaREG3.js","assets/clipboard-list-DRxbDq2k.js","assets/download-DXBXHDPB.js","assets/guarulhos-jPXRIbjD.js","assets/list-checks-Dz72iq5T.js","assets/locate-fixed-VOz-j0X2.js","assets/log-in-DxCUBok1.js","assets/main-Cygm2Lno.css","assets/main-FqCAS6Zu.js","assets/mapa-DuIUlMYg.js","assets/minus-C6SiiViq.js","assets/osasco-dzVJdPKo.js","assets/pencil-BFXKrWS2.js","assets/plus-DezVThQB.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-C6y3sUi9.js","assets/search-CtFpJrys.js","assets/send-BRd0imTn.js","assets/shield-check-Cfa5DFS2.js","assets/table-2-BL7fGKeR.js","assets/timoteo-0HOBNCBY.js","assets/trash-2-CHMesA5x.js","assets/upload-Cy4e9G7d.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
