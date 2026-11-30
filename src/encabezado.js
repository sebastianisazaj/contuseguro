(function () {
  'use strict';

  /* La configuración (WhatsApp, agenda, tema) está al principio de este bloque, en window.ContuSeguro. */
  var SITE = window.ContuSeguro = window.ContuSeguro || {};
  if (!SITE.whatsapp) SITE.whatsapp = '573015719459';
  if (!SITE.agenda) SITE.agenda = '';

  var header = document.getElementById('cs-header');
  if (!header || header.getAttribute('data-cs-ready')) return;
  header.setAttribute('data-cs-ready', '1');

  var root = document.documentElement;
  var toggle = header.querySelector('.cs-header__toggle');
  var menu = document.getElementById('cs-menu');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* El contenedor del tema queda fijo arriba (respaldo para navegadores sin :has) */
  var host = header.closest ? header.closest('.wp-block-template-part') : null;
  if (host) host.classList.add('cs-header-host');

  function closest(target, selector) {
    return target && target.closest ? target.closest(selector) : null;
  }

  /* ---- Menú: abre con animación y espera a que termine la de salida antes de ocultarse ---- */
  var menuTimer = 0;
  function menuIsOpen() {
    return !!toggle && toggle.getAttribute('aria-expanded') === 'true';
  }
  function setMenu(open) {
    if (!menu || !toggle || open === menuIsOpen()) return;
    window.clearTimeout(menuTimer);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.classList.remove('is-closing');
    if (open) { menu.hidden = false; return; }
    if (reduce) { menu.hidden = true; return; }
    menu.classList.add('is-closing');
    menuTimer = window.setTimeout(function () {
      menu.hidden = true;
      menu.classList.remove('is-closing');
    }, 170);
  }
  if (toggle) {
    toggle.addEventListener('click', function () { setMenu(!menuIsOpen()); });
  }
  document.addEventListener('click', function (e) {
    if (menuIsOpen() && !header.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuIsOpen()) { setMenu(false); toggle.focus(); }
  });
  if (menu) {
    menu.addEventListener('click', function (e) { if (closest(e.target, 'a')) setMenu(false); });
  }
  window.addEventListener('resize', function () { if (window.innerWidth >= 1120) setMenu(false); });

  /* ---- Modo claro / oscuro ----
     El guion inicial solo pone data-cs-theme en las páginas que tienen modo oscuro. */
  var themeButtons = header.querySelectorAll('[data-cs-theme-toggle]');
  var themed = root.hasAttribute('data-cs-theme');
  function isDark() {
    return root.getAttribute('data-cs-theme') === 'dark';
  }
  function paintThemeButtons() {
    var dark = isDark();
    for (var i = 0; i < themeButtons.length; i++) {
      var button = themeButtons[i];
      if (button.getAttribute('role') === 'switch') button.setAttribute('aria-checked', dark ? 'true' : 'false');
      else button.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    }
  }
  function setTheme(dark, origin, remember) {
    if (!themed) return;
    var applied = false;
    function apply() {
      if (applied) return;
      applied = true;
      root.setAttribute('data-cs-theme', dark ? 'dark' : 'light');
      paintThemeButtons();
    }
    if (remember) {
      try { window.localStorage.setItem('cs-tema', dark ? 'oscuro' : 'claro'); } catch (err) { /* sin almacenamiento: vale solo para esta visita */ }
    }
    if (reduce || !document.startViewTransition) { apply(); return; }
    /* El modo nuevo se abre en círculo desde el botón que se tocó */
    var x = window.innerWidth / 2;
    var y = 0;
    if (origin) {
      var r = origin.getBoundingClientRect();
      x = r.left + r.width / 2;
      y = r.top + r.height / 2;
    }
    var dx = Math.max(x, window.innerWidth - x);
    var dy = Math.max(y, window.innerHeight - y);
    var radius = Math.ceil(Math.sqrt(dx * dx + dy * dy));
    var transition = document.startViewTransition(apply);
    /* Si el navegador no llega a correr la transición (por ejemplo, con la pestaña en segundo plano),
       el modo se aplica de todas formas. */
    window.setTimeout(apply, 350);
    transition.ready.then(function () {
      root.animate(
        { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 620, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(function () { /* transición omitida: el modo ya quedó aplicado */ });
  }
  if (!themed) {
    header.classList.add('cs-no-theme');
  } else {
    paintThemeButtons();
    header.addEventListener('click', function (e) {
      var button = closest(e.target, '[data-cs-theme-toggle]');
      if (button) setTheme(!isDark(), button, true);
    });
    /* Con tema 'auto' y sin elección guardada, sigue al sistema si cambia mientras la página está abierta */
    if (window.matchMedia && (!SITE.tema || SITE.tema === 'auto')) {
      var systemDark = window.matchMedia('(prefers-color-scheme: dark)');
      var followSystem = function (e) {
        var saved = null;
        try { saved = window.localStorage.getItem('cs-tema'); } catch (err) { saved = null; }
        if (!saved) setTheme(e.matches, null, false);
      };
      if (systemDark.addEventListener) systemDark.addEventListener('change', followSystem);
      else if (systemDark.addListener) systemDark.addListener(followSystem);
    }
  }

  /* ---- Enlaces a secciones: si la sección está en esta página, baja suave; si no, sigue el enlace ---- */
  document.addEventListener('click', function (e) {
    var a = closest(e.target, 'a[data-cs-go]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var target = document.getElementById(a.getAttribute('data-cs-go'));
    if (!target) return;
    e.preventDefault();
    setMenu(false);
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (window.history && history.replaceState) history.replaceState(null, '', '#' + target.id);
  });

  /* ---- "Agenda una asesoría": usa Google Calendar cuando hay enlace configurado ---- */
  function applyAgenda(a) {
    if (!SITE.agenda) return;
    a.setAttribute('href', SITE.agenda);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
  }
  document.addEventListener('click', function (e) {
    var a = closest(e.target, 'a[data-cs-agenda]');
    if (a) applyAgenda(a);
  }, true);

  /* ---- Sombra de la barra al bajar ---- */
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    header.classList.toggle('is-scrolled', y > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Al terminar de cargar: tema, agenda, año del pie, página y sección activas en la navegación ---- */
  function pagePath(pathname) {
    var path = String(pathname || '').replace(/index[.]html$/, '');
    return path.charAt(path.length - 1) === '/' ? path : path + '/';
  }
  function ready() {
    /* Una página que sigue con su contenido anterior se queda en modo claro aunque esté en la lista
       de páginas con modo oscuro: ese contenido no está preparado para el fondo oscuro. */
    if (themed && !document.querySelector('.cs-view, .cs-home')) {
      themed = false;
      root.removeAttribute('data-cs-theme');
      header.classList.add('cs-no-theme');
    }

    var links = document.querySelectorAll('a[data-cs-agenda]');
    for (var i = 0; i < links.length; i++) applyAgenda(links[i]);
    var years = document.querySelectorAll('[data-cs-year]');
    for (var j = 0; j < years.length; j++) years[j].textContent = String(new Date().getFullYear());

    /* Marca en la barra y en el menú la página en la que se está (Certificado UPME, Contacto) */
    var here = pagePath(window.location.pathname);
    var pageLinks = header.querySelectorAll('a[href]');
    for (var p = 0; p < pageLinks.length; p++) {
      var pageLink = pageLinks[p];
      if (pageLink.host !== window.location.host || pageLink.hash || pageLink.classList.contains('cs-logo')) continue;
      if (pagePath(pageLink.pathname) === here) pageLink.setAttribute('aria-current', 'page');
    }

    var navLinks = header.querySelectorAll('.cs-nav a[data-cs-go]');
    if (!('IntersectionObserver' in window) || !navLinks.length) return;
    var showing = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { showing[entry.target.id] = entry.isIntersecting; });
      for (var k = 0; k < navLinks.length; k++) {
        if (showing[navLinks[k].getAttribute('data-cs-go')]) navLinks[k].setAttribute('aria-current', 'true');
        else navLinks[k].removeAttribute('aria-current');
      }
    }, { rootMargin: '-35% 0px -55% 0px' });
    for (var n = 0; n < navLinks.length; n++) {
      var section = document.getElementById(navLinks[n].getAttribute('data-cs-go'));
      if (section) spy.observe(section);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
