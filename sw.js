// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-13s47j6';
const ARQUIVOS = ["./","assets/Acessibilidade-CxmZzizZ.js","assets/Ajuda-BkmB62LG.js","assets/Alertas-QlV-jW2D.js","assets/BarraDupla-D6fHdYCR.js","assets/Calendario-6uapyAmq.js","assets/Campo-kaUhoAZf.js","assets/Captacao-FSJClXE3.js","assets/Carteira-DEx-BPzm.js","assets/Configuracoes-BmBMg3Re.js","assets/Entrar-B7Vpq4Vd.js","assets/Escolas-BNDNVT54.js","assets/Financeiro-Bhlg1hdF.js","assets/Formularios-Bnh2s0uV.js","assets/FotoObra--WBRh6KM.js","assets/Fundeb-BpMARaXb.js","assets/GraficoEvolucao-BATYtkCe.js","assets/GraficoMensal-C_7zryKv.js","assets/Importar-h7dfG8zW.js","assets/Inicio-Cq7RtKgI.js","assets/Mapa-BUl2q72i.js","assets/NovaTarefa-T5CZF-6Y.js","assets/Obra-DgWCtkIG.js","assets/Painel-7rV7SbX1.js","assets/PainelInicio-N_6ubUAh.js","assets/Prestacao-mFJvBY93.js","assets/Privacidade-CkrYW8pl.js","assets/Programas-DmMt9HbE.js","assets/Publico-DnEOfceP.js","assets/Rede-iwZOAfAE.js","assets/Relatorios-sEVoGCKR.js","assets/Tabela-D9JnWqPF.js","assets/arrow-down-right-Bhgqxt1V.js","assets/arrow-right-Dh0WeikR.js","assets/arrow-up-right-mJdwijTQ.js","assets/calendar-clock-ClK2q6ZX.js","assets/camera-DoG3VYek.js","assets/chart-column-DwiDmsZm.js","assets/check-_CXCi0OR.js","assets/check-check-Bi8EyrmI.js","assets/chevron-left-CwGwOchv.js","assets/chevron-right-Igabkodt.js","assets/circle-dashed-BbmnjwqF.js","assets/circle-x-Bf6iQdJG.js","assets/clipboard-list-BZ_j0xl9.js","assets/download-DldtOKht.js","assets/guarulhos-CbSYcHTt.js","assets/list-checks-CmJstJPP.js","assets/locate-fixed-CH2SWM80.js","assets/log-in-Dnk5pOTQ.js","assets/main-C7JFrpwn.js","assets/main-Cygm2Lno.css","assets/mapa-DuIUlMYg.js","assets/minus-D8kvbgMS.js","assets/osasco-CHu5Swri.js","assets/pencil-C5mXmNqK.js","assets/plus-x2bavulx.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-BJhmdQX2.js","assets/search-BIxsxbZ0.js","assets/send-DqsmJyQh.js","assets/shield-check-CcZHTWvu.js","assets/table-2-BvSLaRvi.js","assets/timoteo-CfE2NeVT.js","assets/trash-2-v3qvZ9iN.js","assets/upload-Dqc3OAHP.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
