# Publicar a landing page do FGTS

## Como gerar a versão de publicação

```
node build.mjs
```

O comando monta `dist/` só com o que a página usa:
- o CSS do kit juntado num único arquivo;
- as fontes hospedadas junto com a página, sem Google Fonts;
- CSS e JS minificados.

É a pasta `dist/` que vai para a hospedagem. Rode de novo sempre que mudar algum arquivo da página.

Última medição da `dist/` (Lighthouse, celular, servidor local, 11/12/2026):
- desempenho 90 a 98;
- LCP 2,0 a 2,1 s;
- CLS 0;
- acessibilidade 96;
- SEO 100.

## Antes de publicar (depende do escritório)

- [ ] Número de inscrição na OAB, cidade e estado no rodapé (`index.html`, comentário "Identificação profissional").
- [ ] Aprovação da Dra. Ilara para os textos jurídicos, as perguntas e o aviso de privacidade (`privacidade.html`: retenção de 12 meses, base legal e controlador).
- [ ] Logo em SVG no lugar dos PNGs recortados do JPG (`img/logo-ilara-cobre.png`, `img/logo-ilara-creme.png`).
- [ ] (Opcional) Mais fotos reais da Dra. Ilara, do escritório ou do atendimento. Hoje a página só usa o retrato do hero; as fotos de banco saíram.
- [ ] Endereço do Google Apps Script em `js/fgts-config.js` → `sheetsEndpoint` (código e instruções em `apps-script/Codigo.gs`).
- [ ] Decisão sobre o banner de consentimento de cookies (LGPD). Hoje o Consent Mode começa negado.

## Já configurado

- WhatsApp da equipe: `js/fgts-config.js` → `whatsapp: '5521970253199'`.
- Eventos para o GTM: `fgts_form_start`, `fgts_form_step`, `fgts_form_complete`, `generate_lead`, `whatsapp_click`.

## Depois de publicar

- [ ] Hospedagem com HTTPS, compressão e cache longo para `img/`, `fonts/`, `css/`, `js/` e `assets/` (Netlify, Vercel ou Cloudflare Pages fazem isso por padrão).
- [ ] Domínio: preencher o `<link rel="canonical">` comentado no `<head>` das três páginas.
- [ ] GTM: colocar o ID em `js/fgts-config.js` → `gtmId` e configurar GA4 e conversões do Google Ads a partir dos eventos acima.
- [ ] Medir de novo o Lighthouse na URL publicada.
- [ ] Testar num celular de verdade, em 4G: o envio abre o WhatsApp da equipe com a mensagem pronta? O campo de WhatsApp abre o teclado numérico?
- [ ] Testar um link de anúncio com `?utm_source=google&utm_campaign=...` e conferir a linha "Origem" na mensagem.
