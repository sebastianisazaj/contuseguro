(function () {
  'use strict';

  var root = document.getElementById('cs-home');
  if (!root || root.getAttribute('data-cs-ready')) return;
  root.setAttribute('data-cs-ready', '1');

  /* ================= Configuración ================= */
  var SITE = window.ContuSeguro || {};
  var WHATSAPP = String(SITE.whatsapp || '573015719459');
  var NL = String.fromCharCode(10);

  /* ================= Datos ================= */
  var CAR_BRANDS = {"Chevrolet":["Spark","Spark GT","Onix","Joy","Tracker","Captiva","Colorado","D-Max","Tahoe","Traverse"],"Renault":["Kwid","Logan","Sandero","Stepway","Duster","Captur","Oroch","Koleos","Megane","Clio"],"Mazda":["Mazda 2","Mazda 3","CX-3","CX-30","CX-5","CX-9","BT-50"],"Toyota":["Yaris","Corolla","Camry","Raize","Rush","RAV4","Fortuner","Hilux","Land Cruiser"],"Kia":["Picanto","Rio","Cerato","Seltos","Sportage","Sorento","Carnival","Stonic"],"Nissan":["March","Versa","Sentra","Kicks","Qashqai","X-Trail","Frontier","NP300"],"Volkswagen":["Gol","Polo","Virtus","Jetta","T-Cross","Taos","Tiguan","Amarok"],"Ford":["Fiesta","Focus","EcoSport","Escape","Bronco","Ranger","Explorer","F-150"],"Hyundai":["i10","Grand i10","Accent","Elantra","Venue","Creta","Tucson","Santa Fe"],"Suzuki":["Alto","Swift","Baleno","Celerio","Vitara","S-Cross","Jimny"],"Honda":["City","Civic","HR-V","CR-V","WR-V"],"BMW":["Serie 1","Serie 2","Serie 3","Serie 5","X1","X3","X5","X6"],"Mercedes-Benz":["Clase A","Clase C","Clase E","GLA","GLC","GLE","Sprinter"],"Audi":["A1","A3","A4","A6","Q2","Q3","Q5","Q7"],"JAC":["JS2","JS3","JS4","J7","T8","T9"],"Jeep":["Renegade","Compass","Cherokee","Grand Cherokee","Wrangler"],"Mitsubishi":["ASX","Outlander","Montero","L200"],"Peugeot":["208","301","2008","3008","5008"],"Fiat":["Mobi","Argo","Cronos","Pulse","Strada","Toro"],"Chery":["Tiggo 2","Tiggo 4","Tiggo 7","Tiggo 8"],"MG":["MG 3","ZS","HS","RX5"],"Volvo":["S60","S90","XC40","XC60","XC90"]};
  var MOTO_BRANDS = {"AKT":["NKD 125","Dynamic Pro","TT 125","TTR 125","CR4","Special 110","Jet 125","Evo R3"],"Bajaj":["Boxer CT 100","Boxer CT 125","Pulsar NS 125","Pulsar NS 160","Pulsar NS 200","Dominar 250","Dominar 400","Discover 125"],"Yamaha":["BWS","Crypton","FZ 2.0","FZ 25","MT-03","MT-07","NMAX","XMAX","XTZ 125","XJ6"],"Honda":["CB 125","CB 190","XR 150","XRE 300","Africa Twin","CBR 500"],"Suzuki":["GN 125","GSX","Gixxer","V-Strom","DR 650"],"KTM":["Duke 200","Duke 390","RC 200","Adventure 390"],"Royal Enfield":["Classic 350","Himalayan","Meteor 350","Interceptor 650","Continental GT"],"TVS":["Apache 160","Apache 200","Raider","NTorq","Sport"],"Hero":["Eco Deluxe","Hunk","Xpulse","Dash","Splendor"],"Kawasaki":["Ninja 400","Ninja 650","Z 400","Z 900","Versys 650"],"BMW":["G 310 R","G 310 GS","F 750 GS","F 850 GS","R 1250 GS"],"Triumph":["Speed 400","Trident 660","Tiger Sport","Tiger 900"],"Victory":["One","Bomber","MRX","Life"]};
  var CITIES = {"Amazonas":["Leticia","Puerto Nariño"],"Antioquia":["Medellín","Bello","Envigado","Itagüí","Rionegro","Apartadó","Turbo","Sabaneta"],"Arauca":["Arauca","Saravena","Tame"],"Atlántico":["Barranquilla","Soledad","Malambo","Baranoa","Sabanalarga"],"Bogotá D.C.":["Bogotá"],"Bolívar":["Cartagena","Magangué","Turbaco","Arjona","El Carmen de Bolívar"],"Boyacá":["Tunja","Duitama","Sogamoso","Chiquinquirá","Paipa"],"Caldas":["Manizales","La Dorada","Chinchiná","Villamaría"],"Caquetá":["Florencia","San Vicente del Caguán","El Doncello"],"Casanare":["Yopal","Aguazul","Villanueva","Tauramena"],"Cauca":["Popayán","Santander de Quilichao","Puerto Tejada","Guapi"],"Cesar":["Valledupar","Aguachica","Bosconia","Codazzi"],"Chocó":["Quibdó","Istmina","Tadó","Nuquí"],"Córdoba":["Montería","Cereté","Lorica","Sahagún","Tierralta"],"Cundinamarca":["Soacha","Chía","Zipaquirá","Fusagasugá","Girardot","Facatativá","Mosquera","Madrid","Cajicá"],"Guainía":["Inírida"],"Guaviare":["San José del Guaviare","Calamar","El Retorno"],"Huila":["Neiva","Pitalito","Garzón","La Plata"],"La Guajira":["Riohacha","Maicao","Uribia","Fonseca"],"Magdalena":["Santa Marta","Ciénaga","Fundación","El Banco"],"Meta":["Villavicencio","Acacías","Granada","Puerto López"],"Nariño":["Pasto","Tumaco","Ipiales","Túquerres","La Unión"],"Norte de Santander":["Cúcuta","Ocaña","Villa del Rosario","Pamplona","Los Patios"],"Putumayo":["Mocoa","Puerto Asís","Orito","Valle del Guamuez"],"Quindío":["Armenia","Calarcá","Montenegro","La Tebaida"],"Risaralda":["Pereira","Dosquebradas","Santa Rosa de Cabal","La Virginia"],"San Andrés y Providencia":["San Andrés","Providencia"],"Santander":["Bucaramanga","Floridablanca","Girón","Barrancabermeja","San Gil","Piedecuesta"],"Sucre":["Sincelejo","Corozal","Tolú","Sampués"],"Tolima":["Ibagué","Espinal","Melgar","Honda","Mariquita"],"Valle del Cauca":["Cali","Palmira","Buenaventura","Tuluá","Buga","Jamundí","Cartago","Yumbo"],"Vaupés":["Mitú"],"Vichada":["Puerto Carreño"]};

  /* flow: qué datos se piden en el paso 2 ('' = pasa directo a contacto) */
  var TYPES = {
    carro: { title: 'Seguro de carro', text: 'Tu vehículo, siempre protegido', cta: 'Cotizar seguro de carro', icon: 'car', flow: 'vehiculo', datos: 'Datos del vehículo', phrase: 'para tu carro' },
    moto: { title: 'Seguro de moto', text: 'Libertad sobre ruedas', cta: 'Cotizar seguro de moto', icon: 'motorbike', flow: 'vehiculo', datos: 'Datos de la moto', phrase: 'para tu moto' },
    hogar: { title: 'Seguro de hogar', text: 'Tu espacio, en buenas manos', cta: 'Cotizar seguro de hogar', icon: 'home', flow: 'hogar', datos: 'Datos del inmueble', phrase: 'para tu hogar' },
    salud: { title: 'Seguro de salud', text: 'Bienestar para ti y tu familia', cta: 'Cotizar seguro de salud', icon: 'heartbeat', flow: '', datos: '', phrase: 'para tu salud' },
    vida: { title: 'Seguro de vida', text: 'Hoy y siempre, con vos', cta: 'Cotizar seguro de vida', icon: 'users', flow: '', datos: '', phrase: 'para tu vida' },
    pyme: { title: 'Seguro para PYME', text: 'Tu negocio, siempre respaldado', cta: 'Cotizar seguro para PYME', icon: 'store', flow: 'pyme', datos: 'Datos de tu PYME', phrase: 'para tu negocio' }
  };

  /* ================= Utilidades ================= */
  var collator = (window.Intl && Intl.Collator) ? new Intl.Collator('es', { numeric: true, sensitivity: 'base' }) : null;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function all(selector, ctx) {
    return Array.prototype.slice.call((ctx || root).querySelectorAll(selector));
  }
  function closest(target, selector) {
    return target && target.closest ? target.closest(selector) : null;
  }
  function icon(name) {
    return '<svg class="cs-i cs-i--' + name + '" aria-hidden="true" focusable="false"><use href="#cs-i-' + name + '"></use></svg>';
  }
  /* vuelve a lanzar una animación de CSS quitando y poniendo su clase */
  function replay(el, name) {
    if (!el) return;
    el.classList.remove(name);
    void el.offsetWidth;
    el.classList.add(name);
  }
  /* saca un panel con su animación de salida y lo retira del documento al terminar */
  function fadeOut(node) {
    var gone = false;
    function remove() {
      if (gone) return;
      gone = true;
      if (node.parentNode) node.parentNode.removeChild(node);
    }
    if (reduce) { remove(); return; }
    node.classList.add('is-closing');
    node.addEventListener('animationend', remove);
    window.setTimeout(remove, 320);
  }
  /* minúsculas y sin tildes, para buscar y comparar */
  function fold(value) {
    var s = String(value == null ? '' : value).toLowerCase();
    if (s.normalize) s = s.normalize('NFD');
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var code = s.charCodeAt(i);
      if (code < 768 || code > 879) out += s.charAt(i);
    }
    return out;
  }
  function digits(value) {
    return String(value == null ? '' : value).replace(/[^0-9]/g, '');
  }
  function money(value) {
    var d = digits(value);
    return d ? Number(d).toLocaleString('es-CO') : '';
  }
  function sorted(list) {
    var copy = list.slice();
    return collator ? copy.sort(collator.compare) : copy.sort();
  }
  function setIfChanged(input, value) {
    if (input.value !== value) input.value = value;
  }

  /* ================= Lista desplegable propia ================= */
  var selects = {};
  var openSelect = null;
  var sheetQuery = window.matchMedia('(max-width: 640px)');

  function lockScroll(on) {
    document.documentElement.style.overflow = on ? 'hidden' : '';
  }

  function Select(el) {
    var self = this;
    this.el = el;
    this.name = el.getAttribute('data-name');
    this.placeholder = el.getAttribute('data-placeholder') || 'Selecciona una opción';
    this.searchable = el.hasAttribute('data-searchable');
    this.custom = el.hasAttribute('data-custom');
    this.field = closest(el, '.cs-field');
    this.labelEl = this.field.querySelector('.cs-label');
    this.listId = 'cs-list-' + this.name;
    this.items = [];
    this.visible = [];
    this.value = '';
    this.active = -1;
    this.count = 0;
    this.pop = null;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cs-select__btn';
    btn.id = 'cs-c-' + this.name;
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-labelledby', this.labelEl.id + ' cs-v-' + this.name);
    btn.setAttribute('aria-describedby', 'cs-m-' + this.name);
    btn.innerHTML = '<span class="cs-select__value is-placeholder" id="cs-v-' + this.name + '"></span>' + icon('chevron-down');
    el.appendChild(btn);
    this.btn = btn;
    this.valueEl = btn.firstChild;
    this.valueEl.textContent = this.placeholder;

    btn.addEventListener('click', function () {
      if (self.pop) self.close(true); else self.open();
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); self.open(); }
    });
    this.labelEl.addEventListener('click', function () { btn.focus(); });
  }

  Select.prototype.setOptions = function (list, placeholder) {
    this.items = list.slice();
    if (placeholder) this.placeholder = placeholder;
    this.setValue('', true);
  };

  Select.prototype.setValue = function (value, silent) {
    this.value = value || '';
    this.valueEl.textContent = this.value || this.placeholder;
    this.valueEl.classList.toggle('is-placeholder', !this.value);
    if (this.value) replay(this.valueEl, 'is-set'); else this.valueEl.classList.remove('is-set');
    if (!silent) onSelectChange(this.name, this.value);
  };

  Select.prototype.setDisabled = function (disabled) {
    this.btn.disabled = !!disabled;
    if (disabled && this.pop) this.close(false);
  };

  Select.prototype.open = function () {
    if (this.btn.disabled || this.pop) return;
    if (openSelect) openSelect.close(false);
    openSelect = this;

    var self = this;
    var sheet = sheetQuery.matches;
    var label = this.labelEl.textContent;
    var html = '';
    if (sheet) html += '<div class="cs-pop__head"><span class="cs-pop__title"></span><button type="button" class="cs-pop__close" aria-label="Cerrar">' + icon('x') + '</button></div>';
    if (this.searchable) html += '<div class="cs-pop__search">' + icon('search') + '<input class="cs-pop__input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></div>';
    html += '<ul class="cs-pop__list" role="listbox" tabindex="-1"></ul>';
    if (this.custom) html += '<p class="cs-pop__hint">¿No aparece en la lista? Escríbelo en el buscador.</p>';

    var pop = document.createElement('div');
    pop.className = 'cs cs-pop' + (sheet ? ' is-sheet' : '');
    pop.innerHTML = html;
    this.pop = pop;
    this.sheet = sheet;
    this.list = pop.querySelector('.cs-pop__list');
    this.list.id = this.listId;
    this.list.setAttribute('aria-label', label);
    this.search = pop.querySelector('.cs-pop__input');

    if (sheet) {
      pop.querySelector('.cs-pop__title').textContent = label;
      pop.querySelector('.cs-pop__close').addEventListener('click', function () { self.close(true); });
      this.backdrop = document.createElement('div');
      this.backdrop.className = 'cs cs-backdrop';
      this.backdrop.addEventListener('click', function () { self.close(true); });
      document.body.appendChild(this.backdrop);
      lockScroll(true);
    }
    if (this.search) {
      this.search.placeholder = this.custom ? 'Busca o escribe…' : 'Buscar…';
      this.search.setAttribute('aria-label', 'Buscar en ' + label);
      this.search.setAttribute('role', 'combobox');
      this.search.setAttribute('aria-expanded', 'true');
      this.search.setAttribute('aria-controls', this.listId);
      this.search.setAttribute('aria-autocomplete', 'list');
      this.search.addEventListener('input', function () { self.render(self.search.value); self.place(); });
    }
    this.list.addEventListener('click', function (e) {
      var option = closest(e.target, '.cs-pop__opt');
      if (option) self.choose(Number(option.getAttribute('data-i')));
    });
    this.list.addEventListener('mousemove', function (e) {
      var option = closest(e.target, '.cs-pop__opt');
      if (option) self.setActive(Number(option.getAttribute('data-i')), true);
    });
    pop.addEventListener('keydown', function (e) { self.onKey(e); });

    document.body.appendChild(pop);
    this.btn.setAttribute('aria-expanded', 'true');
    this.btn.setAttribute('aria-controls', this.listId);
    this.render('');
    this.place();

    var touch = window.matchMedia('(hover: none)').matches;
    if (this.search && !touch) this.search.focus({ preventScroll: true });
    else this.list.focus({ preventScroll: true });
  };

  Select.prototype.render = function (query) {
    var self = this;
    var typed = String(query || '').trim();
    var needle = fold(typed);
    var exact = false;
    this.visible = this.items.filter(function (item) {
      var folded = fold(item);
      if (folded === needle) exact = true;
      return !needle || folded.indexOf(needle) !== -1;
    });
    this.customValue = (this.custom && typed && !exact) ? typed : '';
    this.count = this.visible.length + (this.customValue ? 1 : 0);

    this.list.textContent = '';
    var frag = document.createDocumentFragment();
    this.visible.forEach(function (item, i) { frag.appendChild(self.option(item, i, false)); });
    if (this.customValue) frag.appendChild(this.option(this.customValue, this.visible.length, true));
    if (!this.count) {
      var empty = document.createElement('li');
      empty.className = 'cs-pop__empty';
      empty.setAttribute('role', 'presentation');
      empty.textContent = this.custom ? 'Escríbelo en el buscador para usarlo.' : 'Sin resultados.';
      frag.appendChild(empty);
    }
    this.list.appendChild(frag);

    this.active = -1;
    var current = this.visible.indexOf(this.value);
    if (current !== -1) this.setActive(current);
    else if (this.count && (needle || !this.sheet)) this.setActive(0);
    else this.setActive(-1);
  };

  Select.prototype.option = function (text, i, isCustom) {
    var li = document.createElement('li');
    li.className = 'cs-pop__opt' + (isCustom ? ' is-custom' : '');
    li.id = this.listId + '-' + i;
    li.setAttribute('role', 'option');
    li.setAttribute('data-i', String(i));
    li.setAttribute('aria-selected', (!isCustom && text === this.value) ? 'true' : 'false');
    var span = document.createElement('span');
    span.textContent = isCustom ? 'Usar «' + text + '»' : text;
    li.appendChild(span);
    li.insertAdjacentHTML('beforeend', icon('check'));
    return li;
  };

  Select.prototype.setActive = function (i, fromPointer) {
    if (!this.list) return;
    var options = this.list.querySelectorAll('.cs-pop__opt');
    var owner = this.search || this.list;
    if (this.active > -1 && options[this.active]) options[this.active].classList.remove('is-active');
    this.active = i;
    var el = i > -1 ? options[i] : null;
    if (!el) { owner.removeAttribute('aria-activedescendant'); return; }
    el.classList.add('is-active');
    owner.setAttribute('aria-activedescendant', el.id);
    if (!fromPointer) {
      var top = el.offsetTop;
      var bottom = top + el.offsetHeight;
      if (top < this.list.scrollTop) this.list.scrollTop = top;
      else if (bottom > this.list.scrollTop + this.list.clientHeight) this.list.scrollTop = bottom - this.list.clientHeight;
    }
  };

  Select.prototype.onKey = function (e) {
    if (!this.pop) return;
    var key = e.key;
    var n = this.count;
    if (key === 'Escape') { e.preventDefault(); e.stopPropagation(); this.close(true); return; }
    if (key === 'Tab') { this.close(true); return; }
    if (key === 'ArrowDown') { e.preventDefault(); if (n) this.setActive((this.active + 1) % n); return; }
    if (key === 'ArrowUp') { e.preventDefault(); if (n) this.setActive((this.active - 1 + n) % n); return; }
    if (key === 'Enter') { e.preventDefault(); if (this.active > -1) this.choose(this.active); return; }
    if (this.search) return;
    if (key === ' ') { e.preventDefault(); if (this.active > -1) this.choose(this.active); return; }
    if (key === 'Home') { e.preventDefault(); if (n) this.setActive(0); return; }
    if (key === 'End') { e.preventDefault(); if (n) this.setActive(n - 1); return; }
    if (key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      var now = Date.now();
      this.buffer = (now - (this.bufferAt || 0) > 700 ? '' : (this.buffer || '')) + fold(key);
      this.bufferAt = now;
      for (var i = 0; i < this.visible.length; i++) {
        if (fold(this.visible[i]).indexOf(this.buffer) === 0) { this.setActive(i); break; }
      }
    }
  };

  Select.prototype.choose = function (i) {
    if (!this.pop) return;
    var value = i < this.visible.length ? this.visible[i] : this.customValue;
    if (!value) return;
    this.close(true);
    this.setValue(value);
  };

  Select.prototype.place = function () {
    var pop = this.pop;
    if (!pop) return;
    if (this.sheet) {
      var vv = window.visualViewport;
      if (vv) {
        pop.style.bottom = Math.max(0, window.innerHeight - vv.height - vv.offsetTop) + 'px';
        pop.style.maxHeight = Math.round(Math.min(620, vv.height * 0.86)) + 'px';
      }
      return;
    }
    var r = this.btn.getBoundingClientRect();
    var vw = document.documentElement.clientWidth;
    var vh = window.innerHeight;
    var below = vh - r.bottom - 14;
    var above = r.top - 14;
    var up = below < 230 && above > below;
    var width = Math.max(r.width, 230);
    pop.style.width = width + 'px';
    pop.style.left = Math.max(8, Math.min(r.left, vw - width - 8)) + 'px';
    pop.style.maxHeight = Math.max(150, Math.min(340, up ? above : below)) + 'px';
    pop.classList.toggle('is-up', up);
    if (up) { pop.style.top = 'auto'; pop.style.bottom = (vh - r.top + 6) + 'px'; }
    else { pop.style.bottom = 'auto'; pop.style.top = (r.bottom + 6) + 'px'; }
  };

  Select.prototype.close = function (refocus) {
    if (!this.pop) return;
    fadeOut(this.pop);
    this.pop = null;
    this.list = null;
    this.search = null;
    if (this.backdrop) {
      fadeOut(this.backdrop);
      this.backdrop = null;
      lockScroll(false);
    }
    this.btn.setAttribute('aria-expanded', 'false');
    this.btn.removeAttribute('aria-controls');
    if (openSelect === this) openSelect = null;
    if (refocus) this.btn.focus({ preventScroll: true });
  };

  document.addEventListener('pointerdown', function (e) {
    if (!openSelect || openSelect.sheet) return;
    if (openSelect.pop.contains(e.target) || openSelect.btn.contains(e.target)) return;
    openSelect.close(false);
  }, true);
  window.addEventListener('scroll', function (e) {
    if (openSelect && !openSelect.sheet && !(e.target && e.target.nodeType === 1 && openSelect.pop.contains(e.target))) openSelect.place();
  }, true);
  window.addEventListener('resize', function () {
    if (!openSelect) return;
    if (sheetQuery.matches !== openSelect.sheet) openSelect.close(false); else openSelect.place();
  });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', function () { if (openSelect && openSelect.sheet) openSelect.place(); });
    window.visualViewport.addEventListener('scroll', function () { if (openSelect && openSelect.sheet) openSelect.place(); });
  }

  /* ================= Cotizador ================= */
  var state = { tipo: '', step: 'tipo' };
  var section = document.getElementById('cotizador');
  var wizard = document.getElementById('cs-wizard');
  var statusEl = document.getElementById('cs-status');
  var consent = document.getElementById('cs-consent');
  var consentBox = document.getElementById('cs-consent-box');
  var sendLink = document.getElementById('cs-send');
  var reopenLink = document.getElementById('cs-reopen');
  var stepItems = all('.cs-steps__item', wizard);
  var panelsWrap = document.getElementById('cs-panels');
  var STEP_ORDER = ['tipo', 'datos', 'contacto', 'listo'];
  var resizeTurn = 0;
  var panels = {};
  all('[data-panel]', wizard).forEach(function (panel) { panels[panel.getAttribute('data-panel')] = panel; });

  all('[data-cs-select]', wizard).forEach(function (el) {
    var select = new Select(el);
    selects[select.name] = select;
  });

  function field(name) {
    return wizard.querySelector('[data-field="' + name + '"]');
  }
  function control(name) {
    if (selects[name]) return selects[name].btn;
    var f = field(name);
    return f ? f.querySelector('.cs-input, input[type="radio"]') : null;
  }
  function getValue(name) {
    if (selects[name]) return selects[name].value;
    var f = field(name);
    if (!f) return '';
    if (f.querySelector('input[type="radio"]')) {
      var checked = f.querySelector('input[type="radio"]:checked');
      return checked ? checked.value : '';
    }
    var input = f.querySelector('.cs-input');
    return input ? input.value.trim() : '';
  }
  function setStatus(text) {
    statusEl.textContent = text || '';
  }

  /* ---- Reglas de validación: devuelven el mensaje de error o '' ---- */
  var EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+([.][A-Za-z0-9-]+)*[.][A-Za-z]{2,}$/;
  function required(message) {
    return function (value) { return value ? '' : message; };
  }
  function amount(message) {
    return function (value) { return Number(digits(value)) > 0 ? '' : message; };
  }
  var RULES = {
    marca: required('Selecciona la marca.'),
    modelo: required('Selecciona el modelo.'),
    anio: required('Selecciona el año del modelo.'),
    placa: function (value) {
      if (!value) return 'Escribe la placa.';
      if (state.tipo === 'moto') return /^[A-Z]{3}[0-9]{2}[A-Z]?$/.test(value) ? '' : 'La placa de moto tiene 3 letras, 2 números y 1 letra. Ejemplo: ABC12D.';
      return /^[A-Z]{3}[0-9]{3}$/.test(value) ? '' : 'La placa tiene 3 letras y 3 números. Ejemplo: ABC123.';
    },
    departamento: required('Selecciona el departamento.'),
    ciudad: required('Selecciona la ciudad o municipio.'),
    cedula: function (value) {
      var d = digits(value);
      return d.length >= 6 && d.length <= 10 ? '' : 'Escribe una cédula válida, solo números.';
    },
    direccion: function (value) { return value.length >= 5 ? '' : 'Escribe la dirección completa del inmueble.'; },
    valor: amount('Escribe el valor asegurado en pesos.'),
    local: required('Elige una opción.'),
    reconstruccion: amount('Escribe el costo aproximado de reconstrucción.'),
    mercancia: required('Elige una opción.'),
    mercanciaOtro: amount('Escribe el valor del inventario.'),
    piso: required('Elige una opción.'),
    nombre: function (value) { return fold(value).replace(/[^a-z]/g, '').length >= 3 ? '' : 'Escribe tu nombre completo.'; },
    telefono: function (value) {
      var d = digits(value);
      if (!d) return 'Escribe tu número de contacto.';
      if (d.length < 10) return 'El número debe tener 10 dígitos. Llevas ' + d.length + '.';
      return /^(3[0-9]{9}|60[0-9]{8})$/.test(d) ? '' : 'Escribe un número colombiano válido. Ejemplo: 3001234567.';
    },
    correo: function (value) {
      if (!value) return 'Escribe tu correo electrónico.';
      return EMAIL.test(value) ? '' : 'Revisa el correo. Ejemplo: nombre@correo.com.';
    }
  };
  var CONTACT = ['nombre', 'telefono', 'correo'];

  function datosFields() {
    var flow = TYPES[state.tipo] ? TYPES[state.tipo].flow : '';
    if (flow === 'vehiculo') return ['marca', 'modelo', 'anio', 'placa', 'departamento', 'ciudad'];
    if (flow === 'hogar') return ['cedula', 'valor', 'direccion', 'departamento', 'ciudad'];
    if (flow === 'pyme') {
      var list = ['local'];
      if (getValue('local') === 'Propio') list.push('reconstruccion');
      list.push('mercancia');
      if (getValue('mercancia') === 'Otro valor') list.push('mercanciaOtro');
      list.push('piso');
      return list;
    }
    return [];
  }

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
    var message = RULES[name] ? RULES[name](getValue(name)) : '';
    showError(name, message);
    return !message;
  }
  function shake(el) {
    if (!el) return;
    replay(el, 'is-shake');
    window.setTimeout(function () { el.classList.remove('is-shake'); }, 450);
  }
  function validateAll(names) {
    var firstBad = '';
    names.forEach(function (name) {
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
  function clearErrors(scope) {
    all('.cs-field', scope).forEach(function (f) {
      f.classList.remove('is-invalid', 'is-valid');
      f.removeAttribute('data-touched');
      var msg = f.querySelector('.cs-msg');
      if (msg) msg.textContent = '';
    });
    all('[aria-invalid]', scope).forEach(function (el) { el.removeAttribute('aria-invalid'); });
  }

  /* ---- Pasos ---- */
  function stepsFor() {
    var type = TYPES[state.tipo];
    return !type || type.flow ? ['tipo', 'datos', 'contacto'] : ['tipo', 'contacto'];
  }
  function renderStepper() {
    var steps = stepsFor();
    var index = state.step === 'listo' ? steps.length : steps.indexOf(state.step);
    stepItems.forEach(function (item) {
      var i = steps.indexOf(item.getAttribute('data-step'));
      item.hidden = i === -1;
      if (i === -1) return;
      item.classList.toggle('is-done', i < index);
      item.classList.toggle('is-current', i === index);
      item.querySelector('.cs-steps__num').textContent = String(i + 1);
      if (i === index) item.setAttribute('aria-current', 'step'); else item.removeAttribute('aria-current');
    });
  }
  function headerOffset() {
    var bar = document.querySelector('.cs-header');
    return bar ? bar.getBoundingClientRect().height : 0;
  }
  function scrollToEl(el) {
    var top = window.pageYOffset + el.getBoundingClientRect().top - headerOffset() - 4;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
  }
  /* El panel nuevo entra desde el lado hacia donde se avanza y la tarjeta ajusta su altura con suavidad */
  function animateStep(from, step, before) {
    if (reduce || !panelsWrap) return;
    var panel = panels[step];
    var forward = STEP_ORDER.indexOf(step) >= STEP_ORDER.indexOf(from);
    panel.classList.remove('is-fwd', 'is-back');
    void panel.offsetWidth;
    panel.classList.add(forward ? 'is-fwd' : 'is-back');
    var after = panelsWrap.offsetHeight;
    if (!panelsWrap.animate || Math.abs(after - before) < 3) return;
    var turn = ++resizeTurn;
    var release = function () { if (turn === resizeTurn) panelsWrap.style.overflow = ''; };
    panelsWrap.style.overflow = 'hidden';
    var resize = panelsWrap.animate([{ height: before + 'px' }, { height: after + 'px' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
    resize.onfinish = resize.oncancel = release;
    window.setTimeout(release, 600);
  }
  function go(step, keepPlace) {
    var from = state.step;
    var before = panelsWrap ? panelsWrap.offsetHeight : 0;
    state.step = step;
    Object.keys(panels).forEach(function (key) { panels[key].hidden = key !== step; });
    renderStepper();
    setStatus('');
    if (from !== step) animateStep(from, step, before);
    if (keepPlace) return;
    var target = panels[step].querySelector('[data-focus]');
    if (target) target.focus({ preventScroll: true });
    var rect = wizard.getBoundingClientRect();
    if (rect.top < headerOffset() || rect.top > window.innerHeight * 0.55) scrollToEl(wizard);
  }

  /* ---- Tipo de seguro ---- */
  var quickIcon = document.getElementById('cs-quick-icon');
  var quickSvg = document.getElementById('cs-quick-svg');
  var quickInfo = document.getElementById('cs-quick-info');
  var headline = document.getElementById('cs-hl');
  var quickTitle = document.getElementById('cs-quick-title');
  var quickText = document.getElementById('cs-quick-text');
  var quickCta = document.getElementById('cs-quick-cta');

  function renderTipo() {
    var type = TYPES[state.tipo];
    all('input[name="cs-tipo"]', wizard).forEach(function (radio) { radio.checked = radio.value === state.tipo; });
    all('[data-cs-pick]').forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-cs-pick') === state.tipo ? 'true' : 'false');
    });
    var iconName = type ? type.icon : 'clock';
    var changed = quickIcon.getAttribute('href') !== '#cs-i-' + iconName;
    quickIcon.setAttribute('href', '#cs-i-' + iconName);
    if (quickSvg) quickSvg.setAttribute('class', 'cs-i cs-i--' + iconName);
    quickTitle.textContent = type ? type.title : 'Cotiza tu seguro en minutos';
    quickText.textContent = type ? type.text : 'Elige una opción y te guiamos paso a paso.';
    quickCta.textContent = type ? type.cta : 'Comenzar cotización';
    if (changed) {
      replay(quickInfo, 'is-swap');
      /* el titular cambia su frase final: "ideal para ti" pasa a "ideal para tu moto", etc. */
      if (headline) { headline.textContent = type ? type.phrase : 'para ti'; replay(headline, 'is-swap'); }
    }
    if (!type) return;
    all('[data-sum-icon]', wizard).forEach(function (use) { use.setAttribute('href', '#cs-i-' + type.icon); });
    all('[data-sum-svg]', wizard).forEach(function (svg) { svg.setAttribute('class', 'cs-i cs-i--' + type.icon); });
    all('[data-sum-title]', wizard).forEach(function (el) { el.textContent = type.title; });
    all('[data-sum-text]', wizard).forEach(function (el) { el.textContent = type.text; });
    var datosTitle = wizard.querySelector('[data-datos-title]');
    if (datosTitle) datosTitle.textContent = type.datos;
  }

  function prepareFlow() {
    var type = TYPES[state.tipo];
    var flow = type ? type.flow : '';
    all('[data-flow]', wizard).forEach(function (block) {
      block.hidden = block.getAttribute('data-flow').split(' ').indexOf(flow) === -1;
    });
    if (flow === 'vehiculo') {
      var moto = state.tipo === 'moto';
      selects.marca.setOptions(sorted(Object.keys(moto ? MOTO_BRANDS : CAR_BRANDS)), moto ? 'Selecciona una marca de moto' : 'Selecciona una marca de carro');
      selects.modelo.setOptions([], 'Primero selecciona la marca');
      selects.modelo.setDisabled(true);
      var placa = document.getElementById('cs-c-placa');
      placa.value = '';
      placa.placeholder = moto ? 'ABC12D' : 'ABC123';
      document.getElementById('cs-h-placa').textContent = moto ? '3 letras, 2 números y 1 letra.' : '3 letras y 3 números.';
    }
    clearErrors(panels.datos);
  }

  function setTipo(tipo) {
    if (!TYPES[tipo]) return;
    var changed = state.tipo !== tipo;
    state.tipo = tipo;
    renderTipo();
    if (changed) prepareFlow();
    if (state.step === 'listo') go('tipo', true);
    else if (changed && state.step !== 'tipo') go(stepsFor()[1], true);
    else renderStepper();
  }

  function next() {
    if (state.step === 'tipo') {
      if (!state.tipo) {
        setStatus('Elige un tipo de seguro para continuar.');
        var first = wizard.querySelector('input[name="cs-tipo"]');
        if (first) first.focus();
        return;
      }
      go(stepsFor()[1]);
    } else if (state.step === 'datos') {
      if (validateAll(datosFields())) go('contacto');
      else setStatus('Revisa los campos marcados para continuar.');
    } else if (state.step === 'contacto') {
      sendLink.click();
    }
  }
  function back() {
    var steps = stepsFor();
    var i = steps.indexOf(state.step);
    go(steps[Math.max(0, i - 1)]);
  }
  /* Desde el hero, las tarjetas o "Cotiza ahora": baja al cotizador y, si ya hay tipo elegido, abre el paso siguiente */
  function startQuote() {
    if (state.step === 'listo') go('tipo', true);
    if (state.tipo && state.step === 'tipo') go(stepsFor()[1], true);
    scrollToEl(section);
  }
  function restart() {
    state.tipo = '';
    all('.cs-input', wizard).forEach(function (input) { input.value = ''; });
    all('input[type="radio"], input[type="checkbox"]', wizard).forEach(function (input) { input.checked = false; });
    all('[data-when]', wizard).forEach(function (el) { el.hidden = true; });
    selects.departamento.setValue('', true);
    selects.ciudad.setOptions([], 'Primero el departamento');
    selects.ciudad.setDisabled(true);
    selects.anio.setValue('', true);
    consentBox.classList.remove('is-invalid');
    clearErrors(wizard);
    renderTipo();
    go('tipo');
  }

  /* ---- Listas dependientes ---- */
  function onSelectChange(name, value) {
    if (name === 'marca') {
      var brands = state.tipo === 'moto' ? MOTO_BRANDS : CAR_BRANDS;
      var models = brands[value] ? sorted(brands[value]) : [];
      selects.modelo.setOptions(models, !value ? 'Primero selecciona la marca' : (models.length ? 'Selecciona un modelo' : 'Escribe el modelo'));
      selects.modelo.setDisabled(!value);
      showError('modelo', '');
    }
    if (name === 'departamento') {
      var cities = CITIES[value] ? sorted(CITIES[value]) : [];
      selects.ciudad.setOptions(cities, value ? 'Selecciona la ciudad o municipio' : 'Primero el departamento');
      selects.ciudad.setDisabled(!value);
      showError('ciudad', '');
    }
    if (value) showError(name, '');
  }

  var year = new Date().getFullYear();
  var years = [];
  for (var y = year + 1; y > year - 30; y--) years.push(String(y));
  selects.anio.setOptions(years);
  selects.departamento.setOptions(sorted(Object.keys(CITIES)));
  selects.ciudad.setDisabled(true);
  selects.modelo.setDisabled(true);

  /* ---- Entradas: limpiar y validar mientras se escribe ---- */
  wizard.addEventListener('beforeinput', function (e) {
    if (!closest(e.target, '[data-digits]') || !e.data) return;
    if (e.inputType === 'insertFromPaste' || e.inputType === 'insertFromDrop') return;
    if (/[^0-9]/.test(e.data)) e.preventDefault();
  });
  wizard.addEventListener('input', function (e) {
    var input = e.target;
    var f = closest(input, '[data-field]');
    if (!f || !input.classList.contains('cs-input')) return;
    var name = f.getAttribute('data-field');
    if (name === 'placa') {
      setIfChanged(input, input.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6));
    } else if (name === 'telefono') {
      var phone = digits(input.value);
      if (phone.length > 10 && phone.indexOf('57') === 0) phone = phone.slice(2);
      setIfChanged(input, phone.slice(0, 10));
    } else if (name === 'cedula') {
      setIfChanged(input, digits(input.value).slice(0, 10));
    } else if (f.hasAttribute('data-money')) {
      setIfChanged(input, money(digits(input.value).slice(0, 13)));
    }
    if (f.classList.contains('is-invalid') || f.hasAttribute('data-touched')) validate(name);
    markValid(name);
    setStatus('');
  });
  wizard.addEventListener('focusout', function (e) {
    var input = e.target;
    var f = closest(input, '[data-field]');
    if (!f || !input.classList || !input.classList.contains('cs-input') || !input.value) return;
    var name = f.getAttribute('data-field');
    if (name === 'correo') setIfChanged(input, input.value.trim().toLowerCase());
    f.setAttribute('data-touched', '1');
    validate(name);
    markValid(name);
  });
  wizard.addEventListener('change', function (e) {
    var input = e.target;
    if (input.name === 'cs-tipo') { setTipo(input.value); setStatus(''); return; }
    if (input === consent) { consentBox.classList.toggle('is-invalid', false); setStatus(''); return; }
    var f = closest(input, '[data-field]');
    if (!f || input.type !== 'radio') return;
    var name = f.getAttribute('data-field');
    showError(name, '');
    all('[data-when]', wizard).forEach(function (el) {
      var rule = el.getAttribute('data-when').split('=');
      if (rule[0] !== name) return;
      el.hidden = getValue(name) !== rule[1];
      if (el.hidden) { var hiddenInput = el.querySelector('.cs-input'); if (hiddenInput) hiddenInput.value = ''; showError(el.getAttribute('data-field'), ''); }
    });
    setStatus('');
  });

  /* ---- Navegación del cotizador ---- */
  wizard.addEventListener('submit', function (e) { e.preventDefault(); next(); });
  wizard.addEventListener('click', function (e) {
    var tile = closest(e.target, 'input[name="cs-tipo"]');
    /* clic o toque real sobre un tipo: avanza solo (con teclado se usa "Continuar") */
    if (tile && e.detail > 0 && state.step === 'tipo') { setTipo(tile.value); go(stepsFor()[1]); return; }
    if (closest(e.target, '[data-cs-back]')) { back(); return; }
    if (closest(e.target, '[data-cs-change]')) { go('tipo'); return; }
    if (closest(e.target, '[data-cs-restart]')) { restart(); return; }
  });

  /* ---- Mensaje de WhatsApp con todos los datos ---- */
  function buildMessage() {
    var type = TYPES[state.tipo];
    var lines = ['Hola, quiero cotizar un ' + type.title.charAt(0).toLowerCase() + type.title.slice(1) + '.', ''];
    function add(label, value) { if (value) lines.push('• ' + label + ': ' + value); }
    if (type.flow === 'vehiculo') {
      lines.push(state.tipo === 'moto' ? '*Datos de la moto*' : '*Datos del vehículo*');
      add('Marca', getValue('marca'));
      add('Modelo', getValue('modelo'));
      add('Año', getValue('anio'));
      add('Placa', getValue('placa'));
      add('Ciudad', getValue('ciudad') + ', ' + getValue('departamento'));
      lines.push('');
    } else if (type.flow === 'hogar') {
      lines.push('*Datos del inmueble*');
      add('Cédula', getValue('cedula'));
      add('Dirección', getValue('direccion'));
      add('Valor asegurado', '$ ' + getValue('valor'));
      add('Ciudad', getValue('ciudad') + ', ' + getValue('departamento'));
      lines.push('');
    } else if (type.flow === 'pyme') {
      lines.push('*Datos del negocio*');
      add('Local', getValue('local'));
      if (getValue('local') === 'Propio') add('Costo de reconstrucción', '$ ' + getValue('reconstruccion'));
      add('Valor de la mercancía', getValue('mercancia') === 'Otro valor' ? '$ ' + getValue('mercanciaOtro') : getValue('mercancia'));
      add('Primer piso', getValue('piso'));
      lines.push('');
    }
    lines.push('*Datos de contacto*');
    add('Nombre', getValue('nombre'));
    add('Celular', '+57 ' + getValue('telefono'));
    add('Correo', getValue('correo'));
    lines.push('');
    lines.push('Autorizo el tratamiento de mis datos personales (Ley 1581 de 2012).');
    return lines.join(NL);
  }
  function whatsappUrl(message) {
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(message);
  }

  sendLink.addEventListener('click', function (e) {
    var dataOk = validateAll(datosFields());
    if (!dataOk) { e.preventDefault(); go('datos'); validateAll(datosFields()); setStatus('Faltan datos por completar.'); return; }
    var contactOk = validateAll(CONTACT);
    consentBox.classList.toggle('is-invalid', !consent.checked);
    if (!contactOk) { e.preventDefault(); setStatus('Revisa los campos marcados.'); return; }
    if (!consent.checked) { e.preventDefault(); setStatus('Para continuar, autoriza el tratamiento de tus datos.'); consent.focus(); return; }
    var url = whatsappUrl(buildMessage());
    sendLink.setAttribute('href', url);
    reopenLink.setAttribute('href', url);
    window.setTimeout(function () { go('listo'); }, 350);
  });

  /* ---- Accesos desde el resto de la página ---- */
  document.addEventListener('click', function (e) {
    var chip = closest(e.target, '[data-cs-pick]');
    if (chip) { setTipo(chip.getAttribute('data-cs-pick')); return; }
    var link = closest(e.target, '[data-cs-tipo], [data-cs-start]');
    if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (link.hasAttribute('data-cs-tipo')) setTipo(link.getAttribute('data-cs-tipo'));
    startQuote();
  });

  /* ---- Llegar con el tipo ya elegido: /?tipo=carro#cotizador ---- */
  try {
    var wanted = new URLSearchParams(window.location.search).get('tipo');
    if (wanted && TYPES[wanted]) { setTipo(wanted); go(stepsFor()[1], true); }
  } catch (err) { /* navegador sin URLSearchParams: se ignora */ }

  renderTipo();
  renderStepper();

  /* ================= Aparición al hacer scroll ================= */
  var chat = document.getElementById('cs-chat');
  if ('IntersectionObserver' in window && !reduce) {
    root.classList.add('cs-anim');
    var revealItems = all('.cs-reveal');
    /* los hermanos entran en cascada: cada uno espera un poco más que el anterior */
    revealItems.forEach(function (el) {
      var order = 0;
      var prev = el.previousElementSibling;
      while (prev) {
        if (prev.classList.contains('cs-reveal')) order++;
        prev = prev.previousElementSibling;
      }
      if (order) el.style.setProperty('--d', (Math.min(order, 6) * 80) + 'ms');
    });
    var show = function (el) {
      el.classList.add('is-in');
      /* terminada la entrada se quitan las clases, para que no estorben a los efectos de cursor */
      window.setTimeout(function () {
        el.classList.remove('cs-reveal', 'is-in');
        el.style.removeProperty('--d');
      }, 1500);
    };
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        /* espera solo lo que aún está más abajo; lo que ya quedó arriba se muestra de una vez */
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        observer.unobserve(entry.target);
        show(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealItems.forEach(function (el) { observer.observe(el); });
    /* respaldo: si algo impide observar, lo que esté en pantalla queda visible */
    window.setTimeout(function () {
      all('.cs-reveal:not(.is-in)').forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) { observer.unobserve(el); show(el); }
      });
    }, 1400);

    /* Opiniones: cada mensaje muestra "escribiendo…" y luego aparece, uno tras otro */
    if (chat) {
      var rows = all('.cs-chat__row', chat);
      var play = function (i) {
        if (i >= rows.length) return;
        rows[i].classList.add('is-typing');
        window.setTimeout(function () {
          rows[i].classList.remove('is-typing');
          rows[i].classList.add('is-shown');
          window.setTimeout(function () { play(i + 1); }, 380);
        }, 850);
      };
      chat.classList.add('is-seq');
      var chatObserver = new IntersectionObserver(function (entries) {
        var entry = entries[0];
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        chatObserver.disconnect();
        if (entry.isIntersecting) play(0);
        else rows.forEach(function (row) { row.classList.add('is-shown'); });
      }, { threshold: 0.25 });
      chatObserver.observe(chat);
    }
  }
})();
