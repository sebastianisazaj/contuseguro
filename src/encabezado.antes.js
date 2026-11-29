/* ================= CONFIGURACIÓN DEL SITIO =================
   whatsapp:  número con código de país, sin signos ni espacios.
   agenda:    enlace de tu "Agenda de citas" de Google Calendar.
              Mientras esté vacío, "Agenda una asesoría" abre WhatsApp.
   tema:      'auto' sigue el modo del teléfono o computador del visitante;
              'claro' u 'oscuro' fijan cómo se ve la primera vez.
              El visitante siempre puede cambiarlo con el botón del sol y la luna.
   paginasConTema: clases del <body> donde existe el modo oscuro ('home' es la página de inicio). */
window.ContuSeguro = {
  whatsapp: '573015719459',
  agenda: '',
  tema: 'auto',
  paginasConTema: ['home']
};

/* Decide el modo antes de pintar la página, para que no parpadee. */
(function () {
  try {
    var site = window.ContuSeguro;
    var body = ' ' + (document.body ? document.body.className : '') + ' ';
    var allowed = false;
    for (var i = 0; i < site.paginasConTema.length; i++) {
      if (body.indexOf(' ' + site.paginasConTema[i] + ' ') !== -1) allowed = true;
    }
    if (!allowed) return;
    var saved = null;
    try { saved = window.localStorage.getItem('cs-tema'); } catch (err) { saved = null; }
    var dark;
    if (saved === 'oscuro' || saved === 'claro') dark = saved === 'oscuro';
    else if (site.tema === 'oscuro' || site.tema === 'claro') dark = site.tema === 'oscuro';
    else dark = !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-cs-theme', dark ? 'dark' : 'light');
  } catch (err) { /* sin tema: la página queda en modo claro */ }
})();
