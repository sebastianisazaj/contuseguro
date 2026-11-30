# ContuSeguro · rediseño del sitio

**Vista previa en línea:** https://sebastianisazaj.github.io/contuseguro/

- Inicio: https://sebastianisazaj.github.io/contuseguro/
- Certificado UPME: https://sebastianisazaj.github.io/contuseguro/certificado-upme/
- Contacto: https://sebastianisazaj.github.io/contuseguro/contacto/

Es una demostración del rediseño, no el sitio publicado (que sigue en contuseguro.com). Los botones de WhatsApp de la vista previa escriben al número real.

## Qué hay en esta carpeta

| Archivo | Para qué sirve |
| --- | --- |
| `vista-previa.html` | Ábrelo con doble clic para ver el resultado. No se sube al sitio. |
| `index.html`, `certificado-upme/`, `contacto/` | Las páginas de la vista previa; son las que muestra el enlace de arriba. |
| `wordpress/1-encabezado.html` | Barra superior (va en la parte de plantilla "Cabecera / Header"). |
| `wordpress/2-inicio.html` | Contenido de la página de inicio. |
| `wordpress/3-pie-de-pagina.html` | Pie (va en la parte de plantilla "Pie de página / Footer"). |
| `wordpress/4-certificado-upme.html` | Contenido de la página "Certificado UPME". |
| `wordpress/5-contacto.html` | Contenido de la página "Contacto". |
| `src/` y `build.mjs` | Código fuente. `node build.mjs` vuelve a generar todo lo anterior (requiere Node 18 o superior). |

## Cómo ponerlo en WordPress

1. **Encabezado.** Apariencia → Editor → Patrones → Partes de plantilla → Cabecera (Header). Borra los bloques que tiene, agrega un bloque "HTML personalizado", pega **todo** el contenido de `wordpress/1-encabezado.html` y guarda.
2. **Pie de página.** Igual, en la parte "Pie de página (Footer)", con `wordpress/3-pie-de-pagina.html`.
3. **Inicio.** Páginas → la página de inicio → Editar. En el bloque "HTML personalizado" reemplaza todo lo que hay por el contenido de `wordpress/2-inicio.html` y pulsa Actualizar.
4. **Certificado UPME.** Páginas → "Certificado UPME" → Editar. Borra los bloques del contenido, agrega un solo bloque "HTML personalizado", pega `wordpress/4-certificado-upme.html` y pulsa Actualizar.
5. **Contacto.** Lo mismo en la página "Contacto", con `wordpress/5-contacto.html`.
6. Vacía la caché (LiteSpeed Cache → Purgar todo) y revisa el sitio en el teléfono y en el computador.

Cada pieza funciona por separado, así que puedes ir de a una. Si algo no te convence, cada editor guarda revisiones y puedes volver a la versión anterior.

En las páginas 4 y 5 el título va dentro del diseño nuevo; el título grande que el tema pone encima se oculta solo, no hay que tocar la plantilla.

## Botón "Volver al inicio"

Está arriba en "Certificado UPME" y en "Contacto". Si la persona llegó desde el inicio, la devuelve al punto exacto donde iba; si entró directo a la página (por un enlace o desde Google), la lleva al inicio.

## Conectar "Agenda una asesoría" con Google Calendar

1. En Google Calendar crea una "Agenda de citas" y copia el enlace de la página de reservas.
2. En `wordpress/1-encabezado.html` busca `agenda: ''` y pega el enlace entre las comillas.

Mientras esté vacío, todos los botones "Agenda una asesoría" abren WhatsApp con un mensaje ya escrito.

## Modo claro y modo oscuro

El botón del sol y la luna está en la barra superior (en el teléfono, dentro del menú, como interruptor "Modo oscuro"). La elección del visitante se recuerda en su navegador y vale para las tres páginas.

La configuración está al principio de `wordpress/1-encabezado.html`, junto al WhatsApp y la agenda:

- `tema: 'auto'` sigue el modo del teléfono o computador del visitante. Con `'claro'` u `'oscuro'` fijas cómo se ve la primera vez.
- `paginasConTema: ['home', 'page-id-32', 'page-id-17']` indica qué páginas tienen modo oscuro: inicio, Certificado UPME y Contacto. Si pegas el encabezado antes que el contenido nuevo de una de ellas, esa página se queda en modo claro hasta que lo tenga, para que su diseño anterior no quede sobre fondo oscuro.

## Animaciones

Todas usan las mismas curvas y tiempos (variables `--cs-ease`, `--cs-spring`, `--cs-t1` a `--cs-t3` en `src/base.css`). Si el visitante tiene activado "reducir movimiento" en su sistema, la página se muestra sin animaciones.

## Para tener en cuenta

- El sitio tiene cuatro parches viejos (`cts-form-fix`, `cts-insurance-flows`, `cts-menu-fix-script`, `cts-pyme-choice-script`). Con el código nuevo ya no hacen nada y se pueden quitar cuando quieras.
- El formulario de "Certificado UPME" pide lo mismo que el actual (tipo de vehículo, marca, modelo y año, teléfono, correo y autorización) y envía todo en el mensaje de WhatsApp.
- "Contacto" en la barra superior ahora abre la página de contacto; los datos de contacto siguen también en el pie de todas las páginas.
- La foto del hero pesa cerca de 2 MB. Conviene subir una versión optimizada (WebP) para que cargue rápido en el teléfono.
- Íconos: Tabler Icons (licencia MIT).

## Cómo está organizado el código

| En `src/` | Qué contiene |
| --- | --- |
| `base.css` | Colores de los dos modos, botones, cristal, íconos y animaciones base. Va en todos los fragmentos. |
| `comun.css`, `comun.js` | Lo que comparten las tres páginas: fondo, secciones, entradas, reglas de teléfono y correo, botón "Volver". |
| `formulario.css` | Campos, opciones y pantalla final de los formularios (inicio y Certificado UPME). |
| `interna.css` | Encabezado de página y botón "Volver" de las páginas internas. |
| `encabezado.*`, `inicio.*`, `pie.*`, `upme.*`, `contacto.*` | Lo propio de cada fragmento. |
| `icons.mjs` | Los íconos; cada fragmento lleva solo los que usa. |
