/* Lo que comparten la página de inicio y las páginas internas:
   reglas de los formularios, aparición al hacer scroll y botón "Volver". */
(function () {
  'use strict';

  var SITE = window.ContuSeguro || {};
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+([.][A-Za-z0-9-]+)*[.][A-Za-z]{2,}$/;

  function digits(value) {
    return String(value == null ? '' : value).replace(/[^0-9]/g, '');
  }
  function closest(target, selector) {
    return target && target.closest ? target.closest(selector) : null;
  }

  if (!window.ContuSeguroKit) {
    /* ================= Reglas y utilidades de los formularios ================= */
    window.ContuSeguroKit = {
      reduce: reduce,
      digits: digits,
      /* deja el teléfono en sus 10 dígitos (quita el 57 si lo pegaron con indicativo) */
      phone: function (value) {
        var d = digits(value);
        if (d.length > 10 && d.indexOf('57') === 0) d = d.slice(2);
        return d.slice(0, 10);
      },
      /* las reglas devuelven el mensaje de error, o '' si el dato está bien */
      phoneError: function (value) {
        var d = digits(value);
        if (!d) return 'Escribe tu número de contacto.';
        if (d.length < 10) return 'El número debe tener 10 dígitos. Llevas ' + d.length + '.';
        return /^(3[0-9]{9}|60[0-9]{8})$/.test(d) ? '' : 'Escribe un número colombiano válido. Ejemplo: 3001234567.';
      },
      emailError: function (value) {
        if (!value) return 'Escribe tu correo electrónico.';
        return EMAIL.test(value) ? '' : 'Revisa el correo. Ejemplo: nombre@correo.com.';
      },
      whatsappUrl: function (message) {
        return 'https://wa.me/' + String(SITE.whatsapp || '573015719459') + '?text=' + encodeURIComponent(message);
      }
    };

    /* ================= Botón "Volver" =================
       Si la persona llegó desde el inicio de este mismo sitio, regresa por el historial y queda
       en el punto donde iba. En cualquier otro caso sigue el enlace normal hacia el inicio. */
    var moved = false;
    window.addEventListener('hashchange', function () { moved = true; });
    var pagePath = function (pathname) {
      return String(pathname || '').replace(/index[.]html$/, '');
    };
    document.addEventListener('click', function (e) {
      var a = closest(e.target, 'a[data-cs-volver]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (moved || !document.referrer || window.history.length < 2) return;
      var from = document.createElement('a');
      from.href = document.referrer;
      if (from.host !== window.location.host || pagePath(from.pathname) !== pagePath(a.pathname)) return;
      e.preventDefault();
      window.history.back();
    });
  }

  /* ================= Cada página ================= */
  var views = document.querySelectorAll('.cs-view');
  for (var v = 0; v < views.length; v++) prepare(views[v]);

  function prepare(view) {
    if (view.getAttribute('data-cs-view')) return;
    view.setAttribute('data-cs-view', '1');
    hideThemeTitle(view);
    reveal(view);
  }

  /* En las páginas internas el título va dentro del diseño nuevo: se oculta el que pone el tema encima
     (los estilos ya lo hacen; esto cubre a los navegadores que aún no entienden ":has"). */
  function hideThemeTitle(view) {
    if (!view.classList.contains('cs-page')) return;
    var main = closest(view, 'main');
    var title = main ? main.querySelector('.wp-block-post-title') : null;
    if (title && !view.contains(title)) {
      var box = title.parentNode;
      (box && box !== main && box.children.length === 1 ? box : title).style.display = 'none';
    }
    var entry = closest(view, '.entry-content');
    if (entry) entry.style.marginBlockStart = '0';
  }

  /* Aparición al hacer scroll: los elementos .cs-reveal suben y aparecen al entrar en pantalla */
  function reveal(view) {
    if (!('IntersectionObserver' in window) || reduce) return;
    view.classList.add('cs-anim');
    var items = Array.prototype.slice.call(view.querySelectorAll('.cs-reveal'));
    /* los hermanos entran en cascada: cada uno espera un poco más que el anterior */
    items.forEach(function (el) {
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
    items.forEach(function (el) { observer.observe(el); });
    /* respaldo: si algo impide observar, lo que esté en pantalla queda visible */
    window.setTimeout(function () {
      Array.prototype.slice.call(view.querySelectorAll('.cs-reveal:not(.is-in)')).forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) { observer.unobserve(el); show(el); }
      });
    }, 1400);
  }
})();
