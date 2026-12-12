// Endereço da API (o App da Web publicado no Apps Script da planilha "Falta de Estoque").
// Se um dia você criar uma implantação nova no Apps Script, troque só esta linha.
window.ESTOQUE_API = 'https://script.google.com/macros/s/AKfycbxoOYtwsNUZ4V6-yUWShgpnIFCgp6QrUMxecdN1vLwA9LABBrTVq8Y2-jDKPFIvmO8E5w/exec';

// Chamada à API: POST com JSON em texto (sem login do Google, funciona com várias contas no celular).
window.api = async function (acao, dados) {
  let r;
  try {
    r = await fetch(window.ESTOQUE_API, {
      method: 'POST',
      body: JSON.stringify(Object.assign({ acao: acao }, dados || {})),
    });
  } catch (e) {
    throw new Error('Sem conexão com a internet. Tente de novo.');
  }
  let j;
  try { j = await r.json(); } catch (e) { throw new Error('O servidor não respondeu direito. Tente de novo.'); }
  if (!j.ok) throw new Error(j.erro || 'Erro desconhecido.');
  return j.dados;
};

window.memoria = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
  del: k => { try { localStorage.removeItem(k); } catch (e) {} },
};
window.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
