// Gerado no build (vite.config.ts). Não edite.
const CACHE = 'obras-13wihe4';
const ARQUIVOS = ["./","assets/Acessibilidade-BN66SWg1.js","assets/Ajuda-CUSswWQf.js","assets/Alertas-D4gOgSBe.js","assets/BarraDupla-DFGB7gTt.js","assets/Calendario-QH45mI1x.js","assets/Campo-DujsWmoA.js","assets/Captacao-BftKGpxv.js","assets/Carteira-CbiaVZVL.js","assets/Configuracoes-CmTLtZZR.js","assets/Entrar-C-633rnV.js","assets/Escolas-BZDOzBrz.js","assets/Financeiro-Dld7cCdq.js","assets/Formularios-DLDx_2AC.js","assets/FotoObra-DoBY31ti.js","assets/Fundeb-BO_atYaR.js","assets/GraficoEvolucao-5IIs1klY.js","assets/GraficoMensal-DTk3sRUo.js","assets/Importar-DikfOVWZ.js","assets/Inicio-Cia3kY85.js","assets/Mapa-BHuPd-Cj.js","assets/NovaTarefa-Bkk9EIgP.js","assets/Obra-Lq7HLG5S.js","assets/Painel-BH7ETpJE.js","assets/PainelInicio-BDVAD3XX.js","assets/Prestacao-Bf1BKHYk.js","assets/Privacidade-C8kPCQGY.js","assets/Programas-h9376M7I.js","assets/Publico-BVNy0DZd.js","assets/Rede-0INw6DEp.js","assets/Relatorios-YgLMkG1T.js","assets/Tabela-BNjLtxmn.js","assets/arrow-down-right-DYUyRI4Q.js","assets/arrow-right-CPHkPrP4.js","assets/arrow-up-right-IkAgwjF6.js","assets/calendar-clock-DyCwyg2W.js","assets/camera-DU7SRT8c.js","assets/chart-column-CIWPEaqk.js","assets/check-CO5XIQE_.js","assets/check-check-Zq8TnFvf.js","assets/chevron-left-CsV_pu1v.js","assets/chevron-right-D6iox2b-.js","assets/circle-dashed-Cxr3VuvR.js","assets/circle-x-BvAqkh4e.js","assets/clipboard-list-D7RgmMZf.js","assets/download-Fed7WuVq.js","assets/guarulhos-BsIUN8RD.js","assets/list-checks-syO7vDNE.js","assets/locate-fixed-DInORQPw.js","assets/log-in-R2senTRf.js","assets/main-CrqRYKWx.js","assets/main-Cygm2Lno.css","assets/mapa-DuIUlMYg.js","assets/minus-BnG8Ernd.js","assets/osasco-ChI3HloE.js","assets/pencil-BmNT7a6I.js","assets/plus-Dx_LS1JM.js","assets/react-CmurP--9.js","assets/roboto-cyrillic-ext-wght-normal-BCp_3N7R.woff2","assets/roboto-cyrillic-wght-normal-fOt7epNf.woff2","assets/roboto-greek-ext-wght-normal-Bgw4czJT.woff2","assets/roboto-greek-wght-normal-DlT9XTxE.woff2","assets/roboto-latin-ext-wght-normal-DYIxWhlt.woff2","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-math-wght-normal-4a3xuzGk.woff2","assets/roboto-symbols-wght-normal-B7iHSfaG.woff2","assets/roboto-vietnamese-wght-normal-_f1XEJpo.woff2","assets/save-kHgbw7wz.js","assets/search-lrO2Vg-a.js","assets/send-NNDTE6v4.js","assets/shield-check-FxSg_QuG.js","assets/table-2-B0Z26Fhl.js","assets/timoteo-DNAvVC8r.js","assets/trash-2-d7u3jHqi.js","assets/upload-BTBuT8gN.js","campo.html","campo.webmanifest","icone.svg","index.html","manifest.webmanifest"];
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
