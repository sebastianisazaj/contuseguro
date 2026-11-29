# ContuSeguro · rediseño de la página de inicio

**Vista previa en línea:** https://sebastianisazaj.github.io/contuseguro/

Es una demostración del rediseño, no el sitio publicado (que sigue en contuseguro.com). Los botones de WhatsApp de la vista previa escriben al número real.

## Qué hay en esta carpeta

| Archivo | Para qué sirve |
| --- | --- |
| `vista-previa.html` | Ábrelo con doble clic para ver el resultado. No se sube al sitio. |
| `index.html` | La misma vista previa; es la que muestra el enlace de arriba. |
| `wordpress/1-encabezado.html` | Barra superior nueva (va en la parte de plantilla "Cabecera / Header"). |
| `wordpress/2-inicio.html` | Contenido de la página de inicio (va en su bloque "HTML personalizado"). |
| `wordpress/3-pie-de-pagina.html` | Pie nuevo (va en la parte de plantilla "Pie de página / Footer"). |
| `src/` y `build.mjs` | Código fuente. `node build.mjs` vuelve a generar los archivos de arriba (requiere Node 18 o superior). |

## Cómo ponerlo en WordPress

1. **Encabezado.** Apariencia → Editor → Patrones → Partes de plantilla → Cabecera (Header). Borra los bloques que tiene, agrega un bloque "HTML personalizado", pega **todo** el contenido de `wordpress/1-encabezado.html` y guarda.
2. **Pie de página.** Igual, en la parte "Pie de página (Footer)", con `wordpress/3-pie-de-pagina.html`.
3. **Inicio.** Páginas → la página de inicio → Editar. En el bloque "HTML personalizado" reemplaza todo lo que hay por el contenido de `wordpress/2-inicio.html` y pulsa Actualizar.
4. Vacía la caché (LiteSpeed Cache → Purgar todo) y revisa el sitio en el teléfono y en el computador.

Los tres pasos son independientes. Si algo no te convence, cada editor guarda revisiones y puedes volver a la versión anterior.

## Conectar "Agenda una asesoría" con Google Calendar

1. En Google Calendar crea una "Agenda de citas" y copia el enlace de la página de reservas.
2. En `wordpress/1-encabezado.html` busca `agenda: ''` y pega el enlace entre las comillas.

Mientras esté vacío, todos los botones "Agenda una asesoría" abren WhatsApp con un mensaje ya escrito.

## Modo claro y modo oscuro

El botón del sol y la luna está en la barra superior (en el teléfono, dentro del menú, como interruptor "Modo oscuro"). La elección del visitante se recuerda en su navegador.

La configuración está al principio de `wordpress/1-encabezado.html`, junto al WhatsApp y la agenda:

- `tema: 'auto'` sigue el modo del teléfono o computador del visitante. Con `'claro'` u `'oscuro'` fijas cómo se ve la primera vez.
- `paginasConTema: ['home']` indica en qué páginas existe el modo oscuro. Hoy es solo la de inicio, porque "Certificado UPME" y "Contacto" todavía tienen su diseño anterior y no se leerían bien sobre fondo oscuro. En esas páginas el botón no aparece.

## Animaciones

Todas usan las mismas curvas y tiempos (variables `--cs-ease`, `--cs-spring`, `--cs-t1` a `--cs-t3` en `src/base.css`). Si el visitante tiene activado "reducir movimiento" en su sistema, la página se muestra sin animaciones.

## Para tener en cuenta

- El sitio tiene cuatro parches viejos (`cts-form-fix`, `cts-insurance-flows`, `cts-menu-fix-script`, `cts-pyme-choice-script`). Con el código nuevo ya no hacen nada y se pueden quitar cuando quieras.
- Las páginas "Certificado UPME" y "Contacto" reciben el encabezado y el pie nuevos, pero su contenido sigue con el diseño anterior.
- La foto del hero pesa cerca de 2 MB. Conviene subir una versión optimizada (WebP) para que cargue rápido en el teléfono.
- Íconos: Tabler Icons (licencia MIT).
