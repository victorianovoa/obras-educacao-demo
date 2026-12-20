// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-1mlc48l';
const ARQUIVOS = ["./","assets/Acessibilidade-BaSaANBD.js","assets/Ajuda-D7wmDkLa.js","assets/Alertas-B8xdAjD9.js","assets/BarraDupla-BQ7at70i.js","assets/Calendario-JA387Tq3.js","assets/Campo-XQkk_aI9.js","assets/Captacao-BgfGVEFW.js","assets/Carteira-C-Xrf5MA.js","assets/Configuracoes-DTm8a4G3.js","assets/Entrar-ClNf7wXD.js","assets/Escolas-C90AtVBL.js","assets/Financeiro-IQRR7HmA.js","assets/Formularios-HxplFOiC.js","assets/FotoObra-CjbG3O1F.js","assets/Fundeb-BG-nKSLw.js","assets/GraficoEvolucao-CHD4nThP.js","assets/GraficoMensal-DEI-6Ufw.js","assets/Importar-BzwBVf5U.js","assets/Inicio-DPXk_05F.js","assets/Mapa-CsoexTGh.js","assets/NovaTarefa-nlCaTefB.js","assets/Obra-BIH6jec8.js","assets/Painel-D6D3mCq4.js","assets/PainelInicio-DC0NnURZ.js","assets/Prestacao-BeCfFjYc.js","assets/Privacidade-B1BHRTUU.js","assets/Programas-CH2rq0XD.js","assets/Publico-B0WwYeme.js","assets/Rede-Bwk4PPcw.js","assets/Relatorios-CqmcrGs7.js","assets/Tabela-lfQkuTy6.js","assets/arrow-down-right-U3im9Zu0.js","assets/arrow-right-CSahotZ3.js","assets/arrow-up-right-CTtshBkc.js","assets/calendar-clock-D-HILgnl.js","assets/camera-D7vNLVB6.js","assets/chart-column-zSle5Z1h.js","assets/check-BdrrX3kM.js","assets/check-check-CFJZ-zcU.js","assets/chevron-left-BtBOF9Lq.js","assets/chevron-right-CGCDgAI2.js","assets/circle-dashed-CyXO8CDm.js","assets/circle-x-D-yLk29D.js","assets/clipboard-list-BHNAGvx2.js","assets/download-CaP2I2UO.js","assets/guarulhos-BKaRvOp_.js","assets/list-checks-GdIZzYxt.js","assets/locate-fixed-DYu-tSEi.js","assets/log-in-CltNzeiJ.js","assets/main-Bn8X_nFv.js","assets/main-Cygm2Lno.css","assets/mapa-DuIUlMYg.js","assets/minus-Di60a_S3.js","assets/osasco-BZ8PGv4d.js","assets/pencil-Y9xzr_EB.js","assets/plus-W0dqyWb3.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-CoXfz_gZ.js","assets/search-ha5wHh5D.js","assets/send-YeTIoCdS.js","assets/shield-check-BW8Fqp_F.js","assets/table-2-DMSLz3Iv.js","assets/timoteo-ByKUklEF.js","assets/trash-2-dR4CxoLN.js","assets/upload-Ch44Zk5A.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
