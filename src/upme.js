(function () {
  'use strict';

  var root = document.getElementById('cs-upme');
  if (!root || root.getAttribute('data-cs-ready')) return;
  root.setAttribute('data-cs-ready', '1');

  /* Reglas de teléfono y correo, y enlace de WhatsApp: las define comun.js para todas las páginas */
  var KIT = window.ContuSeguroKit;
  var NL = String.fromCharCode(10);

  var form = document.getElementById('solicitud');
  var panelsWrap = document.getElementById('cs-upme-panels');
  var panels = { form: form.querySelector('[data-panel="form"]'), listo: form.querySelector('[data-panel="listo"]') };
  var statusEl = document.getElementById('cs-upme-status');
  var consent = document.getElementById('cs-u-consent');
  var consentBox = document.getElementById('cs-u-consent-box');
  var sendLink = document.getElementById('cs-upme-send');
  var reopenLink = document.getElementById('cs-upme-reopen');
  var hint = document.getElementById('cs-upme-hint');
  var tag = document.getElementById('cs-upme-tag');
  var tagSvg = document.getElementById('cs-upme-tag-svg');
  var tagIcon = document.getElementById('cs-upme-tag-icon');
  var tagText = document.getElementById('cs-upme-tag-text');
  var hintText = document.getElementById('cs-upme-hint-text');
  var current = 'form';
  var resizeTurn = 0;

  /* Qué se le responde a la persona según el tipo de vehículo que elige */
  var TYPES = {
    'Eléctrico': { tag: 'ok', label: 'Aplica', icon: 'circle-check', text: 'Es el escenario con mayor probabilidad de cumplir los criterios.' },
    'Híbrido enchufable': { tag: 'warn', label: 'Verificar', icon: 'search', text: 'La elegibilidad se revisa con la información técnica y los listados vigentes.' },
    'Híbrido convencional': { tag: 'warn', label: 'Verificar', icon: 'search', text: 'Hay que validar que cumpla las condiciones técnicas aplicables.' },
    'Otro': { tag: '', label: 'Lo revisamos', icon: 'headset', text: 'Cuéntanos qué vehículo tienes y revisamos tu caso.' }
  };

  /* ================= Utilidades ================= */
  function all(selector) {
    return Array.prototype.slice.call(form.querySelectorAll(selector));
  }
  function closest(target, selector) {
    return target && target.closest ? target.closest(selector) : null;
  }
  /* vuelve a lanzar una animación de CSS quitando y poniendo su clase */
  function replay(el, name) {
    el.classList.remove(name);
    void el.offsetWidth;
    el.classList.add(name);
  }
  function setIfChanged(input, value) {
    if (input.value !== value) input.value = value;
  }
  function setStatus(text) {
    statusEl.textContent = text || '';
  }
  function field(name) {
    return form.querySelector('[data-field="' + name + '"]');
  }
  function control(name) {
    var f = field(name);
    return f ? f.querySelector('.cs-input, input[type="radio"]') : null;
  }
  function getValue(name) {
    var f = field(name);
    if (!f) return '';
    if (name === 'tipo') {
      var checked = f.querySelector('input[type="radio"]:checked');
      return checked ? checked.value : '';
    }
    var input = f.querySelector('.cs-input');
    return input ? input.value.trim() : '';
  }

  /* ================= Validación: cada regla devuelve el mensaje de error o '' ================= */
  var RULES = {
    tipo: function (value) { return value ? '' : 'Elige el tipo de vehículo.'; },
    vehiculo: function (value) { return value.length >= 3 ? '' : 'Escribe la marca, el modelo y el año.'; },
    telefono: KIT.phoneError,
    correo: KIT.emailError
  };
  var FIELDS = ['tipo', 'vehiculo', 'telefono', 'correo'];

  function showError(name, message) {
    var f = field(name);
    if (!f) return;
    var c = control(name);
    var msg = f.querySelector('.cs-msg');
    f.classList.toggle('is-invalid', !!message);
    if (message) f.classList.remove('is-valid');
    if (msg) msg.textContent = message || '';
    if (c) { if (message) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid'); }
  }
  function validate(name) {
    var message = RULES[name](getValue(name));
    showError(name, message);
    return !message;
  }
  function shake(el) {
    replay(el, 'is-shake');
    window.setTimeout(function () { el.classList.remove('is-shake'); }, 450);
  }
  function validateAll() {
    var firstBad = '';
    FIELDS.forEach(function (name) {
      if (validate(name)) return;
      if (!firstBad) firstBad = name;
      shake(field(name));
    });
    if (firstBad) { var c = control(firstBad); if (c) c.focus(); }
    return !firstBad;
  }
  function markValid(name) {
    var f = field(name);
    if (!f || !f.querySelector('.cs-control__ok')) return;
    f.classList.toggle('is-valid', !!getValue(name) && !RULES[name](getValue(name)));
  }

  /* ================= Tipo de vehículo ================= */
  function renderHint(animate) {
    var type = TYPES[getValue('tipo')];
    hint.hidden = !type;
    if (!type) return;
    tag.className = 'cs-tag' + (type.tag ? ' cs-tag--' + type.tag : '');
    tagIcon.setAttribute('href', '#cs-i-' + type.icon);
    tagSvg.setAttribute('class', 'cs-i cs-i--' + type.icon);
    tagText.textContent = type.label;
    hintText.textContent = type.text;
    if (animate) replay(hint, 'is-swap');
  }
  function pick(value) {
    var chosen = null;
    all('input[name="cs-upme-tipo"]').forEach(function (radio) {
      radio.checked = radio.value === value;
      if (radio.checked) chosen = radio;
    });
    showError('tipo', '');
    renderHint(true);
    return chosen;
  }

  /* ================= Cambio entre el formulario y la pantalla final ================= */
  function headerOffset() {
    var bar = document.querySelector('.cs-header');
    return bar ? bar.getBoundingClientRect().height : 0;
  }
  function scrollToForm() {
    var top = window.pageYOffset + form.getBoundingClientRect().top - headerOffset() - 4;
    window.scrollTo({ top: Math.max(0, top), behavior: KIT.reduce ? 'auto' : 'smooth' });
  }
  /* El panel nuevo aparece y la tarjeta ajusta su altura con suavidad */
  function show(name) {
    if (name === current) return;
    var before = panelsWrap.offsetHeight;
    current = name;
    Object.keys(panels).forEach(function (key) { panels[key].hidden = key !== name; });
    setStatus('');
    var rect = form.getBoundingClientRect();
    if (rect.top < headerOffset() || rect.top > window.innerHeight * 0.55) scrollToForm();
    if (KIT.reduce) return;
    replay(panels[name], 'is-swap');
    var after = panelsWrap.offsetHeight;
    if (!panelsWrap.animate || Math.abs(after - before) < 3) return;
    var turn = ++resizeTurn;
    var release = function () { if (turn === resizeTurn) panelsWrap.style.overflow = ''; };
    panelsWrap.style.overflow = 'hidden';
    var resize = panelsWrap.animate([{ height: before + 'px' }, { height: after + 'px' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
    resize.onfinish = resize.oncancel = release;
    window.setTimeout(release, 600);
  }
  function restart() {
    all('.cs-input').forEach(function (input) { input.value = ''; });
    all('input[type="radio"], input[type="checkbox"]').forEach(function (input) { input.checked = false; });
    all('.cs-field').forEach(function (f) {
      f.classList.remove('is-invalid', 'is-valid');
      f.removeAttribute('data-touched');
      var msg = f.querySelector('.cs-msg');
      if (msg) msg.textContent = '';
    });
    all('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
    consentBox.classList.remove('is-invalid');
    renderHint(false);
    show('form');
  }

  /* ================= Entradas: limpiar y validar mientras se escribe ================= */
  form.addEventListener('beforeinput', function (e) {
    if (!closest(e.target, '[data-digits]') || !e.data) return;
    if (e.inputType === 'insertFromPaste' || e.inputType === 'insertFromDrop') return;
    if (/[^0-9]/.test(e.data)) e.preventDefault();
  });
  form.addEventListener('input', function (e) {
    var input = e.target;
    var f = closest(input, '[data-field]');
    if (!f || !input.classList.contains('cs-input')) return;
    var name = f.getAttribute('data-field');
    if (name === 'telefono') setIfChanged(input, KIT.phone(input.value));
    if (f.classList.contains('is-invalid') || f.hasAttribute('data-touched')) validate(name);
    markValid(name);
    setStatus('');
  });
  form.addEventListener('focusout', function (e) {
    var input = e.target;
    var f = closest(input, '[data-field]');
    if (!f || !input.classList || !input.classList.contains('cs-input') || !input.value) return;
    var name = f.getAttribute('data-field');
    if (name === 'correo') setIfChanged(input, input.value.trim().toLowerCase());
    f.setAttribute('data-touched', '1');
    validate(name);
    markValid(name);
  });
  form.addEventListener('change', function (e) {
    var input = e.target;
    if (input.name === 'cs-upme-tipo') { showError('tipo', ''); renderHint(true); setStatus(''); return; }
    if (input === consent) { consentBox.classList.remove('is-invalid'); setStatus(''); }
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); sendLink.click(); });
  form.addEventListener('click', function (e) {
    if (closest(e.target, '[data-cs-restart]')) restart();
  });

  /* ================= Mensaje de WhatsApp con todos los datos ================= */
  function buildMessage() {
    return [
      'Hola, busco realizar el trámite ante la UPME de mi vehículo.',
      '',
      '*Datos del vehículo*',
      '• Tipo de vehículo: ' + getValue('tipo'),
      '• Vehículo: ' + getValue('vehiculo'),
      '',
      '*Datos de contacto*',
      '• Teléfono: +57 ' + getValue('telefono'),
      '• Correo: ' + getValue('correo'),
      '',
      'Autorizo el tratamiento de mis datos personales (Ley 1581 de 2012 y Decreto 1074 de 2015).'
    ].join(NL);
  }

  sendLink.addEventListener('click', function (e) {
    var dataOk = validateAll();
    consentBox.classList.toggle('is-invalid', !consent.checked);
    if (!dataOk) { e.preventDefault(); setStatus('Revisa los campos marcados.'); return; }
    if (!consent.checked) { e.preventDefault(); setStatus('La autorización es obligatoria para continuar.'); consent.focus(); return; }
    var url = KIT.whatsappUrl(buildMessage());
    sendLink.setAttribute('href', url);
    reopenLink.setAttribute('href', url);
    window.setTimeout(function () {
      show('listo');
      document.getElementById('cs-upme-done-title').focus({ preventScroll: true });
    }, 350);
  });

  /* ================= Desde las tarjetas: deja elegido el tipo y sube al formulario ================= */
  document.addEventListener('click', function (e) {
    var link = closest(e.target, '[data-cs-upme]');
    if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    show('form');
    var radio = pick(link.getAttribute('data-cs-upme'));
    scrollToForm();
    if (radio) radio.focus({ preventScroll: true });
  });
})();
