/* Configuração da landing page do FGTS. Preencha antes de publicar.
   - whatsapp: o número da equipe só com dígitos, com o 55 e o DDD (ex.: 55 + DDD + número).
   - gtmId: o ID do contêiner do Google Tag Manager (GTM-XXXXXXX). O GA4 e as conversões do Google Ads
     são configurados dentro do GTM, a partir dos eventos que esta página envia ao dataLayer:
       fgts_form_start     a primeira resposta do pré-formulário
       fgts_form_step      cada etapa concluída (step, step_name)
       fgts_form_complete  envio concluído (também envia generate_lead, evento recomendado do GA4)
       whatsapp_click      clique em qualquer link ou botão que abre o WhatsApp
   - sheetsEndpoint: o endereço do Google Apps Script publicado como app da Web (ver apps-script/Codigo.gs).
   - campanha: o nome que identifica esta página na mensagem do WhatsApp e na planilha. */
window.FGTS_CONFIG = {
  whatsapp: '5521970253199',
  gtmId: '',
  sheetsEndpoint: '',
  campanha: 'FGTS'
};

(function loadGtm(id) {
  if (!/^GTM-[A-Z0-9]+$/.test(id)) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
  document.head.appendChild(s);
})(window.FGTS_CONFIG.gtmId);
