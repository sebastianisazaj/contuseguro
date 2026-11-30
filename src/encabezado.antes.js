/* ================= CONFIGURACIÓN DEL SITIO =================
   whatsapp:  número con código de país, sin signos ni espacios.
   agenda:    enlace de tu "Agenda de citas" de Google Calendar.
              Mientras esté vacío, "Agenda una asesoría" abre WhatsApp.
   tema:      'auto' sigue el modo del teléfono o computador del visitante;
              'claro' u 'oscuro' fijan cómo se ve la primera vez.
              El visitante siempre puede cambiarlo con el botón del sol y la luna.
   paginasConTema: clases del <body> de las páginas que tienen modo oscuro: 'home' es la de inicio,
              'page-id-32' la de Certificado UPME y 'page-id-17' la de Contacto. Si una de ellas
              sigue con su contenido anterior, se queda en modo claro aunque esté en la lista. */
window.ContuSeguro = {
  whatsapp: '573015719459',
  agenda: '',
  tema: 'auto',
  paginasConTema: ['home', 'page-id-32', 'page-id-17']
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
