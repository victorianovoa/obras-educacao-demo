// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-1makzi4';
const ARQUIVOS = ["./","assets/Acessibilidade-C8sotnOW.js","assets/Ajuda-DfV_r_Ge.js","assets/Alertas-Dou_mpT6.js","assets/BarraDupla-CqlE1YbY.js","assets/Calendario-DK2sUz0r.js","assets/Campo-B-iQbN7D.js","assets/Captacao-DHoXCmUM.js","assets/Carteira-C6hbZCHB.js","assets/Configuracoes-BbC47mQl.js","assets/Entrar-D6nkC_FF.js","assets/Escolas-Ct72XpVz.js","assets/Financeiro-CddQY3nR.js","assets/Formularios-Dm__NT-w.js","assets/FotoObra-COg3_mlh.js","assets/Fundeb-tcEXRV_x.js","assets/GraficoEvolucao-7hMv95gD.js","assets/GraficoMensal-BxBtD56u.js","assets/Importar-B73yi7Jo.js","assets/Inicio-CT7cHwCI.js","assets/Mapa-CEqL-VLA.js","assets/NovaTarefa-BtHLeojd.js","assets/Obra-DAF6J-wx.js","assets/Painel-3-Z0JLN4.js","assets/PainelInicio-DsP9WVgw.js","assets/Prestacao-Bv6Sptf1.js","assets/Privacidade-BD7_ETND.js","assets/Programas-P158nq73.js","assets/Publico-22rIv54V.js","assets/Rede-BlM4obYG.js","assets/Relatorios-c83QAaAd.js","assets/Tabela-p3V2abJQ.js","assets/arrow-down-right-DprZkAFd.js","assets/arrow-right-5DKVLTfC.js","assets/arrow-up-right-CEKvXghV.js","assets/calendar-clock-B-Pb8wiQ.js","assets/camera-Bj4TxkBL.js","assets/chart-column-BK9P2vAY.js","assets/check-check-T7kKcFzH.js","assets/check-vCLnjSXq.js","assets/chevron-left-Bw5VvFTV.js","assets/chevron-right-xXjiJpo0.js","assets/circle-dashed-D4leLLNs.js","assets/circle-x-CBtyLQjb.js","assets/clipboard-list-BQn8VUrb.js","assets/download-CKOuc8aK.js","assets/guarulhos-k5V3UtJX.js","assets/list-checks-Daric9fE.js","assets/locate-fixed-C8GSQ7Y0.js","assets/log-in-BEpjCpZ9.js","assets/main-Cygm2Lno.css","assets/main-t36nscIC.js","assets/mapa-DuIUlMYg.js","assets/minus-CzebE0Nd.js","assets/osasco-K_Jp6FCA.js","assets/pencil-CK61waKr.js","assets/plus-B7LqOQ7-.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-BKNGa0lc.js","assets/search-bDtwdH-L.js","assets/send-C3cNgMnC.js","assets/shield-check-CET0HGM1.js","assets/table-2-CENvp8DU.js","assets/timoteo-BmF639rj.js","assets/trash-2-5PUgpxCa.js","assets/upload-BXIDSn-O.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
