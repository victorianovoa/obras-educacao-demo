// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-2gh8nc';
const ARQUIVOS = ["./","assets/Acessibilidade-kwG3mRLo.js","assets/Ajuda-B8wT89kc.js","assets/Alertas-mIIfnOSJ.js","assets/BarraDupla-DyxIDjME.js","assets/Calendario-D8ZFW6Ut.js","assets/Campo-DqPxfzo8.js","assets/Captacao-CruxuWsQ.js","assets/Carteira-oxsBeUEF.js","assets/Configuracoes-BSsBy7Yu.js","assets/Entrar-icCbNIWN.js","assets/Escolas-1Eb98cll.js","assets/Financeiro-Dza7Ha55.js","assets/Formularios-BMD4cPc5.js","assets/FotoObra-DEbI_LIn.js","assets/Fundeb-Bd6rIM_4.js","assets/GraficoEvolucao-LOqUF_5_.js","assets/GraficoMensal-BPTd-6wa.js","assets/Importar-BNm9t69h.js","assets/Inicio-Db4MNAKT.js","assets/Mapa-ek-erXy6.js","assets/NovaTarefa-CRY8X4mt.js","assets/Obra-D_3vUvTk.js","assets/Painel-BMYS_Uwu.js","assets/PainelInicio-DVFG0xuM.js","assets/Prestacao-BpOiJmxa.js","assets/Privacidade-BLcEcECQ.js","assets/Programas-DNKbsXwh.js","assets/Publico-jUc0E9s-.js","assets/Rede-mfIt_5lC.js","assets/Relatorios-DzOOx-7c.js","assets/Tabela-BSyAq3Kl.js","assets/arrow-down-right-Cr4fvjmU.js","assets/arrow-right-CfZ8aoFF.js","assets/arrow-up-right-T5he4QEx.js","assets/calendar-clock-3vyAzPDw.js","assets/camera-CoEoJ-Ae.js","assets/chart-column-dqfLTVAf.js","assets/check-BDJjZTKz.js","assets/check-check-BtDd-dCj.js","assets/chevron-left-0s-I5_43.js","assets/chevron-right-CyzEChft.js","assets/circle-dashed-BYJGB2UB.js","assets/circle-x-Dqmb1DZq.js","assets/clipboard-list-CVhkGCYO.js","assets/download-DEA298HN.js","assets/guarulhos-Bpi5yk8q.js","assets/list-checks-D5jzmGuf.js","assets/locate-fixed-BQgTpo6r.js","assets/log-in-DEwdu2zy.js","assets/main-ChXN0IO1.js","assets/main-Cygm2Lno.css","assets/mapa-DuIUlMYg.js","assets/minus-DAcyYaJq.js","assets/osasco-DvvXW3E0.js","assets/pencil-CJIufbc2.js","assets/plus-xFj6oW8G.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-CrGwC6EZ.js","assets/search-DJzZDUSv.js","assets/send-oFi00N6F.js","assets/shield-check-OYjNaCb1.js","assets/table-2-B9dlbSQh.js","assets/timoteo-BcNsREva.js","assets/trash-2-DbMcrr0U.js","assets/upload-CYnC9h-D.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
