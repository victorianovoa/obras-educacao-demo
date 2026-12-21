// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-j7s7k8';
const ARQUIVOS = ["./","assets/Acessibilidade-DHiKwG0_.js","assets/Ajuda-BzlYI3YJ.js","assets/Alertas-BLgiolr8.js","assets/BarraDupla-BZMO__2q.js","assets/Calendario-_Eh5lUdd.js","assets/Campo--iBO-Mv-.js","assets/Captacao-BW9aQLv5.js","assets/Carteira-yh-IWcV7.js","assets/Configuracoes-MJC2Z_MA.js","assets/Entrar-BfmtAuTm.js","assets/Escolas-ypEh9uuS.js","assets/Financeiro-BEvo5wo4.js","assets/Formularios-ZzHi_UBN.js","assets/FotoObra-DIrFSl33.js","assets/Fundeb-BAfncZ8t.js","assets/GraficoEvolucao-WTzt2o6f.js","assets/GraficoMensal-DmHltIj9.js","assets/Importar-CG8r3rUC.js","assets/Inicio-M_lzf8ge.js","assets/Mapa-O6SuSlwl.js","assets/NovaTarefa-D2Ee55uL.js","assets/Obra-DAzGEFnc.js","assets/Painel-DIubjbTt.js","assets/PainelInicio-DCJOAd5w.js","assets/Prestacao-B9Eadwd0.js","assets/Privacidade-FMUFi52g.js","assets/Programas-B2uHxUDn.js","assets/Publico-D_WvrwqZ.js","assets/Rede-EvKWX-n3.js","assets/Relatorios-BGn2eqLu.js","assets/Tabela-zi9LyfCQ.js","assets/arrow-down-right-BaziT6kr.js","assets/arrow-right-B5b_Kn-u.js","assets/arrow-up-right-CoT6is-D.js","assets/calendar-clock-BhmjCBEp.js","assets/camera-DhaDArgu.js","assets/chart-column-CdxfJkzk.js","assets/check-CzTm-wMB.js","assets/check-check-VL5VCF6_.js","assets/chevron-left-B-R6XRrN.js","assets/chevron-right-1OuVyYV2.js","assets/circle-dashed-Ckbr-lEm.js","assets/circle-x-tnqmwC8V.js","assets/clipboard-list-BAgrsKkj.js","assets/download-BlsuWu27.js","assets/guarulhos-CYsjobX7.js","assets/list-checks-CXMX51aK.js","assets/locate-fixed-Ch52yW9R.js","assets/log-in-CuvOdJm8.js","assets/main-BtQizAaj.js","assets/main-Cygm2Lno.css","assets/mapa-DuIUlMYg.js","assets/minus-BaijqLCF.js","assets/osasco-D-TlbKzL.js","assets/pencil--Tz5g9sc.js","assets/plus-zKdQWRnI.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-CiMwoxOw.js","assets/search-Cdq3a6bu.js","assets/send-aIbMAQYE.js","assets/shield-check-4odSDBg-.js","assets/table-2-DIEnv5f-.js","assets/timoteo-jy1bVzVN.js","assets/trash-2-BCLUU2X8.js","assets/upload-CwWiHZda.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
