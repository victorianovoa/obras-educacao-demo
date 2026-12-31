// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-1vlpgnd';
const ARQUIVOS = ["./","assets/Acessibilidade-C8FPspMl.js","assets/Ajuda-DziBBIyp.js","assets/Alertas-DHYQHv5s.js","assets/BarraDupla-DavQYWee.js","assets/Calendario-CpYNnaUC.js","assets/Campo-DQzhQhqn.js","assets/Captacao-WSt2_UsO.js","assets/Carteira-B855Qx91.js","assets/Configuracoes--PXpfzWw.js","assets/Entrar-BZoH_XpO.js","assets/Escolas-c1gjR8ke.js","assets/Financeiro-DphN0FsE.js","assets/Formularios-CW3Sz7za.js","assets/FotoObra-z-HuxEdu.js","assets/Fundeb-CAGMM1QH.js","assets/GraficoEvolucao-CfXGq1F2.js","assets/GraficoMensal-CUqTASqf.js","assets/Importar-DSw41GeD.js","assets/Inicio-B3x2rjHd.js","assets/Mapa-ChpxRG83.js","assets/NovaTarefa-CkgZWIcW.js","assets/Obra-C0z1nvHP.js","assets/Painel-1nPSljNH.js","assets/PainelInicio-BRnkWiCU.js","assets/Prestacao-B2P0Qemf.js","assets/Privacidade-g2xNlLZC.js","assets/Programas-Cdzaw8DI.js","assets/Publico-BAb_S04Y.js","assets/Rede-D3qjW8gK.js","assets/Relatorios-CAFJL8H_.js","assets/Tabela-CMlUcyIJ.js","assets/arrow-down-right-BuYe-8Ow.js","assets/arrow-right-DjhCZMjt.js","assets/arrow-up-right-B6Wvf3CL.js","assets/calendar-clock-DsMqaX86.js","assets/camera-BVJKIK3H.js","assets/chart-column-CnpwmPO_.js","assets/check-D0QD6avp.js","assets/check-check-jdv_gd6v.js","assets/chevron-left-RsC7eSF-.js","assets/chevron-right-NmcNIbF-.js","assets/circle-dashed-CJcJW2CX.js","assets/circle-x-JkOytq35.js","assets/clipboard-list-gnDeqNNC.js","assets/download-Km9E9xIe.js","assets/guarulhos-B00D7m7b.js","assets/list-checks-DzhlWpyU.js","assets/locate-fixed-D2xwRq5Q.js","assets/log-in-DRylQZBw.js","assets/main-C5Vxgzgk.js","assets/main-Cygm2Lno.css","assets/mapa-DuIUlMYg.js","assets/minus-DFha9ydU.js","assets/osasco-BlY2T6rV.js","assets/pencil-DPxt-vAL.js","assets/plus-B0QrE5Ux.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-BbELvedj.js","assets/search-CMR2pCgE.js","assets/send-DgTW8PJO.js","assets/shield-check-CTC2akY0.js","assets/table-2-DeXuCtIw.js","assets/timoteo-DGi4l6oH.js","assets/trash-2-BJ6c0fFT.js","assets/upload-7JVGJSTY.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
