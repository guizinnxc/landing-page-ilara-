/* Pré-formulário do FGTS: uma pergunta por etapa, com progresso, voltar e alterar.
   Sem este script, o formulário mostra todas as perguntas de uma vez (nada fica escondido).
   No envio: monta a mensagem com a campanha e as respostas, abre o WhatsApp da equipe, grava uma cópia
   na planilha (quando o endereço do Apps Script existe) e mostra a confirmação com as respostas. */

const config = window.FGTS_CONFIG || {};
const form = document.getElementById('pre-form');
const done = document.getElementById('pre-done');
const dl = (window.dataLayer = window.dataLayer || []);
const track = (event, data = {}) => dl.push({ event, ...data });

/* ------------------------------------------------ campanha de origem (UTM e gclid), guardada na sessão */
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'];
const origin = (() => {
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem('fgts_origem') || '{}'); } catch { /* sessão indisponível */ }
  const params = new URLSearchParams(location.search);
  const fresh = {};
  UTM_KEYS.forEach(k => { if (params.get(k)) fresh[k] = params.get(k).slice(0, 120); });
  const merged = Object.keys(fresh).length ? fresh : saved;
  try { sessionStorage.setItem('fgts_origem', JSON.stringify(merged)); } catch { /* sessão indisponível */ }
  return merged;
})();

/* ------------------------------------------------ cliques que abrem o WhatsApp */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href*="wa.me"], a[href*="whatsapp.com"]');
  if (a) track('whatsapp_click', { link_text: a.textContent.trim(), campanha: config.campanha || 'FGTS' });
});

if (form && done) {
  const steps = [...form.querySelectorAll('.pre-step')];
  const total = steps.length;
  const progress = form.querySelector('.pre-form__progress');
  const progressText = form.querySelector('#pre-progress-text');
  const bar = form.querySelector('.pre-form__bar > span');
  const back = form.querySelector('[data-pre-back]');
  const next = form.querySelector('[data-pre-next]');
  const submit = form.querySelector('[data-pre-submit]');
  const phone = form.querySelector('#f-whats');
  let current = 0;
  let started = false;
  let pointerAt = 0;

  const LABELS = {
    vinculo: 'Ainda trabalha na empresa',
    carteira: 'Carteira assinada',
    tempo: 'Tempo na empresa',
    extrato: 'Já consultou o extrato',
    situacao: 'Situação'
  };

  /* ---------- o WhatsApp do visitante: DDD e número, 10 ou 11 dígitos */
  const phoneDigits = () => {
    let d = (phone.value || '').replace(/\D/g, '');
    if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
    if (d.length > 11 && d.startsWith('0')) d = d.replace(/^0+/, '');
    return d;
  };
  const checkPhone = () => {
    const d = phoneDigits();
    const ok = (d.length === 10 || d.length === 11) && Number(d.slice(0, 2)) >= 11;
    phone.setCustomValidity(phone.value && !ok ? 'Escreva o DDD e o número, com 10 ou 11 dígitos.' : '');
    return ok;
  };
  const formatPhone = d => d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
    : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : phone.value;
  phone.addEventListener('input', checkPhone);
  phone.addEventListener('blur', () => { if (checkPhone()) phone.value = formatPhone(phoneDigits()); });

  /* ---------- uma etapa por vez */
  const errorOf = step => step.querySelector(':scope > .field__error');
  const stepValid = step => {
    const radios = step.querySelectorAll('input[type="radio"]');
    if (!radios.length) return true;
    const ok = [...radios].some(r => r.checked);
    const err = errorOf(step);
    radios.forEach(r => ok ? r.removeAttribute('aria-invalid') : r.setAttribute('aria-invalid', 'true'));
    if (err) err.hidden = ok;
    return ok;
  };

  /* the question that arrives slides in from the side it comes from (forward from the right, back from the left);
     the one that leaves goes at once, so a change never waits on motion */
  const arrive = (el, name) => {
    el.classList.remove('is-arriving', 'is-arriving-back');
    void el.offsetWidth;
    el.classList.add(name);
    el.addEventListener('animationend', () => el.classList.remove(name), { once: true });
  };
  const show = (i, focus = true) => {
    const from = current;
    current = Math.max(0, Math.min(total - 1, i));
    steps.forEach((s, k) => { s.hidden = k !== current; });
    if (focus && from !== current) arrive(steps[current], current > from ? 'is-arriving' : 'is-arriving-back');
    back.hidden = current === 0;
    next.hidden = current === total - 1;
    submit.hidden = current !== total - 1;
    progressText.textContent = `Etapa ${current + 1} de ${total}`;
    bar.style.transform = `scaleX(${(current + 1) / total})`;
    if (!focus) return;
    const step = steps[current];
    const top = form.getBoundingClientRect().top;
    if (top < 56 || top > innerHeight * 0.6) form.scrollIntoView({ block: 'start' });
    step.focus({ preventScroll: true });
  };

  const goNext = () => {
    const step = steps[current];
    if (!stepValid(step)) {
      const first = step.querySelector('input');
      if (first) first.focus();
      return;
    }
    track('fgts_form_step', { step: current + 1, step_name: step.querySelector('input')?.name || 'contato' });
    show(current + 1);
  };

  /* ---------- liga o modo em etapas */
  form.classList.add('is-stepped');
  progress.hidden = false;

  /* the multiple-choice questions share one height, the tallest of them, so Voltar and Continuar never jump
     between steps (they stay under the thumb); the contact step may grow, once, at the end */
  const choiceSteps = steps.filter(s => s.querySelector('input[type="radio"]'));
  const sizeSteps = () => {
    form.style.removeProperty('--pre-step-h');
    let max = 0;
    choiceSteps.forEach(s => { const was = s.hidden; s.hidden = false; max = Math.max(max, s.offsetHeight); s.hidden = was; });
    if (max) form.style.setProperty('--pre-step-h', max + 'px');
  };
  let resizeTimer = 0;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(sizeSteps, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizeSteps);
  steps.forEach(s => s.setAttribute('tabindex', '-1'));
  show(0, false);
  sizeSteps();

  back.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', goNext);

  form.addEventListener('change', e => {
    if (!started) { started = true; track('fgts_form_start', { campanha: config.campanha || 'FGTS' }); }
    const input = e.target;
    if (input.type !== 'radio') return;
    stepValid(steps[current]);
    // com o dedo ou o mouse, uma escolha já leva à próxima pergunta; pelo teclado, o visitante usa Continuar
    if (Date.now() - pointerAt < 800 && current < total - 1) setTimeout(goNext, 220);
  });
  form.addEventListener('pointerup', e => { if (e.target.closest('.pre-opt')) pointerAt = Date.now(); });

  /* ---------- o envio: antes do system.js, para que uma etapa intermediária nunca valide o formulário inteiro */
  const buildMessage = data => {
    const lines = [
      'Olá, equipe da Dra. Ilara Neves. Vim pela página do FGTS e respondi o pré-atendimento.',
      '',
      `*Campanha:* ${config.campanha || 'FGTS'}`
    ];
    Object.entries(LABELS).forEach(([k, label]) => lines.push(`*${label}:* ${data.get(k) || '-'}`));
    lines.push('', `*Nome:* ${data.get('nome').trim()}`, `*WhatsApp:* ${formatPhone(phoneDigits())}`);
    const o = [origin.utm_source, origin.utm_medium, origin.utm_campaign].filter(Boolean).join(' / ');
    if (o) lines.push(`*Origem:* ${o}`);
    return lines.join('\n');
  };

  const waUrl = text => {
    const number = String(config.whatsapp || '').replace(/\D/g, '');
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  };

  const record = (data, message) => {
    const url = String(config.sheetsEndpoint || '');
    if (!/^https:\/\/script\.google\.com\//.test(url)) return;
    const row = {
      data: new Date().toISOString(),
      campanha: config.campanha || 'FGTS',
      ...Object.fromEntries(Object.keys(LABELS).map(k => [k, data.get(k) || ''])),
      nome: data.get('nome').trim(),
      whatsapp: formatPhone(phoneDigits()),
      ...origin,
      pagina: location.origin + location.pathname,
      mensagem: message
    };
    const body = JSON.stringify(row);
    const sent = navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: 'text/plain;charset=utf-8' }));
    if (!sent) fetch(url, { method: 'POST', mode: 'no-cors', body, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, keepalive: true }).catch(() => {});
  };

  const showDone = (data, url) => {
    const summary = done.querySelector('[data-pre-summary]');
    summary.replaceChildren();
    Object.entries(LABELS).forEach(([k, label]) => {
      const dt = document.createElement('dt'); dt.textContent = label;
      const dd = document.createElement('dd'); dd.textContent = data.get(k) || '-';
      summary.append(dt, dd);
    });
    const dtN = document.createElement('dt'); dtN.textContent = 'Nome';
    const ddN = document.createElement('dd'); ddN.textContent = data.get('nome').trim();
    summary.append(dtN, ddN);
    done.querySelector('[data-pre-wa]').href = url;
    form.hidden = true;
    done.hidden = false;
    arrive(done, 'is-arriving');
    done.focus();
  };

  /* Every answer in: the browser itself sends the form to the WhatsApp in a new tab (a GET to wa.me with only the
     message: the other fields are disabled for that one moment, so they stay out of the address). An answer
     missing before the last step: the next question instead, and system.js never sees a half-filled form. */
  document.addEventListener('submit', e => {
    if (e.target !== form) return;
    checkPhone();
    if (!form.checkValidity()) {
      if (current < total - 1) { e.preventDefault(); e.stopImmediatePropagation(); goNext(); }
      return;   // the last step: system.js shows each error under its field
    }
    const data = new FormData(form);
    const message = buildMessage(data);
    const url = waUrl(message);
    form.action = url.split('?')[0];
    form.elements.text.value = message;
    const others = [...form.elements].filter(el => el.name && el.name !== 'text' && !el.disabled);
    others.forEach(el => { el.disabled = true; });
    track('fgts_form_complete', { campanha: config.campanha || 'FGTS', situacao: data.get('situacao') });
    track('generate_lead', { campanha: config.campanha || 'FGTS' });
    track('whatsapp_click', { link_text: 'Enviar pelo WhatsApp', campanha: config.campanha || 'FGTS' });
    record(data, message);
    setTimeout(() => { others.forEach(el => { el.disabled = false; }); showDone(data, url); }, 0);
  }, true);

  done.querySelector('[data-pre-edit]').addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    show(0);
  });
}

/* the phone action bar steps aside while the pre-atendimento is on screen (audit 13/12): the visitor is
   already doing what the bar offers, and the 64px go back to the form */
(function () {
  var bar = document.querySelector('body > nav.actionbar');
  var secao = document.getElementById('pre-atendimento');
  if (!bar || !secao || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (es) {
    var dentro = es[es.length - 1].isIntersecting;
    document.documentElement.classList.toggle('sem-barra', dentro);
    bar.inert = dentro || bar.dataset.bar === 'hidden';
  }, { rootMargin: '0px 0px -30% 0px' }).observe(secao);
})();
