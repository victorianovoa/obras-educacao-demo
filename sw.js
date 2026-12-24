// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-1st5hlc';
const ARQUIVOS = ["./","assets/Acessibilidade-CsmtNLY6.js","assets/Ajuda-D_UHByH-.js","assets/Alertas-DX4bGLgs.js","assets/BarraDupla-CMVmCroQ.js","assets/Calendario-WCAqJ6Ew.js","assets/Campo-OI_fNiSu.js","assets/Captacao-CyljGDsM.js","assets/Carteira-CXd36Y_V.js","assets/Configuracoes-Soj1KIH5.js","assets/Entrar-VtwRQTev.js","assets/Escolas-FXWpAGhi.js","assets/Financeiro-RK-sgFHT.js","assets/Formularios-BMRtUB-9.js","assets/FotoObra-C3WkU94b.js","assets/Fundeb-Ce6ZKLEV.js","assets/GraficoEvolucao-Dkbh5D7v.js","assets/GraficoMensal-Dh9chkQk.js","assets/Importar-pv1cEVIf.js","assets/Inicio-B0ijkyG6.js","assets/Mapa-DnhqrwCt.js","assets/NovaTarefa-R9UrKYqL.js","assets/Obra-B1X2Ai7K.js","assets/Painel-CXhzwSMD.js","assets/PainelInicio-dpP2Ij6W.js","assets/Prestacao-Dp34U_yh.js","assets/Privacidade-CGbjfG_p.js","assets/Programas-2R9Chj6H.js","assets/Publico-BHcVoQuV.js","assets/Rede-KEbR-yPC.js","assets/Relatorios-C2-REWr0.js","assets/Tabela-DOCd2R2D.js","assets/arrow-down-right-B3nOdnbm.js","assets/arrow-right-e254KOPG.js","assets/arrow-up-right-DVBs6G-e.js","assets/calendar-clock-BHVqTBAY.js","assets/camera-BAUTXyA7.js","assets/chart-column-BVFXcKPP.js","assets/check-check-C8shgL6K.js","assets/check-r65N_OEr.js","assets/chevron-left-TAciCX90.js","assets/chevron-right-VJw1Pi2d.js","assets/circle-dashed-C-ZrQO3v.js","assets/circle-x-Dw39ubB6.js","assets/clipboard-list-CNPxk4LE.js","assets/download-BJ6IVnTv.js","assets/guarulhos-CwLM9w82.js","assets/list-checks-BotPlL8E.js","assets/locate-fixed-CmLVXcI2.js","assets/log-in-BmW1xX_s.js","assets/main-C2RP8bzt.js","assets/main-Cygm2Lno.css","assets/mapa-DuIUlMYg.js","assets/minus-DGdO_tcs.js","assets/osasco-BRIsqprx.js","assets/pencil-CRHimvvq.js","assets/plus-2ERbo1vX.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-DjHZ26yI.js","assets/search-DrkWM0jE.js","assets/send-Bv4mGsxR.js","assets/shield-check-CqXrO0id.js","assets/table-2-B6sBXg7g.js","assets/timoteo-DMxLC2fb.js","assets/trash-2-BL-OwigK.js","assets/upload-BBFNxbxo.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
