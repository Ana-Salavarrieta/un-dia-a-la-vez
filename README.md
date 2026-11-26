# Un día a la vez · Fanpage y mockup del canal

Fanpage del cortometraje **Un día a la vez** (ficción, 3:43, drama social, Asunción), realizado para el Taller de Producción Audiovisual de Diseño Industrial, FADA, 2° periodo 2026.

**Guion:** Ana Salavarrieta · **Producción:** Analía García · **Dirección:** Julieta Stark · **Edición:** Elín González

## Páginas

- `index.html`: fanpage. Incluye portada con el póster, ficha técnica, escena por escena (con viñetas del storyboard), la cuenta @jukysinfiltro, personajes, equipo, bitácora, storyboard completo, líneas de ayuda y un muro de apoyo.
- `canal.html`: mockup del canal de video del corto, con banner, perfil y pestañas de Inicio, Videos, Shorts, Comunidad y Acerca de.

La estructura de la fanpage (portada con llamados a la acción, lista de fechas, bloque promocional, carrusel de logos, integrantes, noticias, suscripción y pie) toma como referencia el sitio de Arrested Development.

## Cómo verlo

Abre `index.html` en el navegador. No necesita instalación.

Para publicarla: **Settings → Pages → Branch: `main` / `(root)` → Save**.

## Notas

- El botón **Ver el corto** abre el video desde Google Drive. Funciona mientras el archivo siga compartido con cualquier persona que tenga el enlace. Para cambiarlo, edita `DRIVE_ID` en `assets/js/main.js`.
- El muro de apoyo guarda los mensajes solo en el navegador de quien los escribe.
- Los videos marcados como **Próximamente** en el canal son ideas para el mockup.
- Tipografías incluidas: Sora y Patrick Hand (SIL OFL 1.1) y Permanent Marker (Apache 2.0). Las licencias están en `assets/fonts/`.

## Estructura

```
index.html        fanpage
canal.html        mockup del canal
assets/css/       base.css (colores y tipografías), fanpage.css, canal.css
assets/js/main.js menú, reproductor, storyboard, muro y pestañas
assets/img/       póster, miniatura, banner, avatar y viñetas del storyboard
assets/fonts/     tipografías locales
```
