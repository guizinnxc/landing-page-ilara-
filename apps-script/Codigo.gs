/**
 * Registro das respostas do pré-atendimento FGTS numa planilha privada do escritório.
 *
 * Como publicar:
 * 1. Crie uma planilha no Google Planilhas e abra Extensões > Apps Script.
 * 2. Cole este código, salve e clique em Implantar > Nova implantação > Tipo: App da Web.
 *    Executar como: você. Quem pode acessar: qualquer pessoa.
 * 3. Copie o endereço do app da Web (https://script.google.com/macros/s/.../exec) e cole em
 *    js/fgts-config.js, no campo sheetsEndpoint.
 *
 * A planilha guarda só o que o formulário pede: respostas, nome, WhatsApp e a campanha de origem.
 */
const ABA = 'Respostas FGTS';
const COLUNAS = [
  'data', 'campanha', 'vinculo', 'carteira', 'tempo', 'extrato', 'situacao', 'nome', 'whatsapp',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'pagina', 'mensagem'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const dados = JSON.parse(e.postData.contents || '{}');
    const planilha = SpreadsheetApp.getActiveSpreadsheet();
    let aba = planilha.getSheetByName(ABA);
    if (!aba) {
      aba = planilha.insertSheet(ABA);
      aba.appendRow(COLUNAS);
      aba.setFrozenRows(1);
    }
    // texto curto e sem fórmulas: nada que comece com = + - @ é gravado como fórmula
    const limpa = v => {
      const s = String(v == null ? '' : v).slice(0, 2000);
      return /^[=+\-@]/.test(s) ? "'" + s : s;
    };
    aba.appendRow(COLUNAS.map(c => limpa(dados[c])));
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
