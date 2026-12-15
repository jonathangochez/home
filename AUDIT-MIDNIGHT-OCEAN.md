# Rhythm FM — Auditoría y rediseño Midnight Ocean

Fecha: 2026-12-07
Rama de trabajo: `redesign/midnight-ocean`

## Alcance confirmado
Rediseño integral de Home, Live, On-Air, Contacto y About. La rama de trabajo debe permanecer separada de `main`; no publicar ni desplegar hasta validar el resultado.

## Repositorios encontrados y ramas creadas
- `jonathangochez/home` — `redesign/midnight-ocean`
- `jonathangochez/rhythmfm-about` — `redesign/midnight-ocean`
- `jonathangochez/rhythmfm-contacto` — `redesign/midnight-ocean`
- `jonathangochez/rhythmfm-nowplaying` — `redesign/midnight-ocean` (página On-Air / Now Playing)

El repositorio de Live / RFM TV no apareció entre los repositorios disponibles de la conexión GitHub. No se debe asumir que está cubierto: queda pendiente identificar y conectar su repositorio o confirmar dónde se publica.

## Hallazgos iniciales

### Identidad visual
- Home usa una base oscura violeta con acentos rosa/cian y estética synthwave de alto contraste.
- El header global utiliza gradientes rosa/neón, bordes redondeados y una navegación de cinco destinos más selector de idioma.
- On-Air mantiene una paleta seleccionable por estados (pink, green, vapor, chill) y estilos extensos embebidos en el HTML.
- La página de confirmación de Contacto conserva una estética propia con selector de moods (pink, green, vapor), distinta del resto.
- Las páginas comparten archivos de header y reproductor, pero sus contenidos y hojas de estilo no están completamente normalizados.

### Navegación y consistencia
- La navegación actual incluye Inicio, On-Air, RFM TV, Contacto, About y el selector de idioma.
- Dirección aprobada: navegación superior exacta **Inicio | Live | On-Air | Contacto**.
- Idioma, Sobre nosotros, redes sociales e información legal deben moverse al footer.
- Se observaron rutas no uniformes entre páginas: `/TV`, `/tv.mygochez.com/`, rutas locales y diferencias de mayúsculas en dominios. Deben normalizarse sin romper los destinos ya activos.
- El helper de header reconoce nombres de páginas antiguos (por ejemplo `rfm-tv.html`, `about.html`, `terms.html`) y debe adaptarse a la nueva navegación.

### Funcionalidad que debe preservarse
- Reproductor flotante global, controles y persistencia de estado.
- Catálogo de estaciones, incluidas Antena 1 Brasil y Metropolitana FM.
- Consulta de Now Playing mediante el Worker actual y actualización automática.
- Selección de idioma ES/EN/PT y traducciones existentes.
- Formulario de Contacto, reCAPTCHA, honeypot y flujo de confirmación.
- Enlaces sociales, legales y navegación entre subdominios.

### Riesgos / puntos de validación
- No reescribir el motor del reproductor ni el endpoint del Worker como parte de un cambio puramente visual.
- Revisar rutas absolutas/relativas y los recursos compartidos `assets/` en cada proyecto.
- Verificar especialmente el contexto de rutas del logo del reproductor en subdominios.
- Respetar accesibilidad, navegación por teclado, estados ARIA, responsive y `prefers-reduced-motion`.
- La animación del emblema RFM en el footer debe usar movimiento sutil ligado al scroll y degradarse a una versión estática cuando el usuario prefiera movimiento reducido.

## Dirección de diseño aprobada
**Midnight Ocean** — azul medianoche, azul petróleo, turquesa, crema vintage y plata. Sensación Miami/Vice City ochentera, nocturna y elegante, con neón moderado.

Footer: emblema RFM de inspiración retro, marco circular abierto/cortado, cubo RFM en plata/gris claro, lettering rojo retro “Rhythm FM” y “Latino” debajo. Movimiento parallax/scroll discreto.

## Próximos pasos
1. Localizar el proyecto de Live / RFM TV.
2. Normalizar header/footer y tokens visuales en los repositorios confirmados.
3. Aplicar la identidad Midnight Ocean por página sin eliminar contenido o comportamiento existente.
4. Auditar enlaces, recursos, formularios, traducciones y reproducción.
5. Ejecutar pruebas responsive y de regresión antes de preparar PRs.


## Estado de implementación — primera iteración

Se integró en los cuatro repositorios disponibles:
- Hoja `rfm-midnight-ocean.css` con tokens y overrides de identidad Midnight Ocean.
- Script `rfm-midnight-ocean.js` que normaliza la navegación a Inicio | Live | On-Air | Contacto, mueve idioma al footer, crea columnas de navegación/redes/legales y un emblema RFM con parallax sutil y soporte de movimiento reducido.
- Inclusión de los nuevos recursos en cada `index.html`.

La navegación del footer incluye About, redes sociales e información legal. Se conservan los scripts existentes de streaming, formulario, traducciones y Now Playing; no se reescribieron los endpoints ni la lista de emisoras.

### Validación de rama
Las cuatro ramas están por delante de `main`; la comparación reportó 7 commits en Home (incluye esta auditoría) y 6 commits en cada uno de los otros repositorios. No se creó PR ni se hizo merge/despliegue.

### Pendientes antes de considerar terminado
- Identificar el repositorio real de Live / RFM TV; no apareció en la lista de repositorios conectados.
- Pruebas visuales reales en navegador (desktop y móvil), navegación, idioma, formulario/reCAPTCHA, reproducción y metadatos.
- Revisión de rutas y recursos relativos en cada subdominio y ajuste fino de estilos heredados por página.
- Revisar el comportamiento del footer en la página de confirmación del formulario y páginas legales secundarias.

## Segunda etapa — revisión estática y correcciones

- Revisados los cuatro archivos `index.html` y las referencias a CSS/JS de la capa Midnight Ocean.
- Confirmada la presencia del reproductor flotante en los cuatro sitios; en Contacto también se conserva la carga de Google reCAPTCHA.
- El JavaScript compartido se mantiene idéntico en los cuatro repositorios.
- Corregidos los destinos legales del footer para reutilizar los subdominios que ya figuraban en el footer de On-Air: `terms.mygochez.com`, `privacy.mygochez.com`, `cookies.mygochez.com` y `copyright.mygochez.com`.
- Corregido el destino de TikTok para respetar la URL que ya aparecía en el contenido original de Home.
- Comparación GitHub: las ramas de rediseño están adelantadas respecto a `main` y no tienen commits por detrás. Home: 10 commits; About, Contacto y On-Air: 8 commits cada uno.
- No se hizo merge ni despliegue.

### QA todavía pendiente
- Prueba visual real en navegador (desktop y móvil).
- Prueba funcional de reproducción, cambio de emisora, metadata, controles, selector de idioma, formularios y reCAPTCHA.
- Validación de la URL canónica de Live y del repositorio correspondiente.
- Confirmar que las rutas legales y redes sociales abren las páginas oficiales esperadas.
- Revisar páginas secundarias como la confirmación de Contacto y páginas legales para decidir si deben compartir el mismo footer.

## Flujo de confirmación de Contacto — verificación de código

- Revisado el manejador `submitForm` de `rhythmfm-contacto/index.html`.
- El formulario valida reCAPTCHA v3 antes de enviar y hace POST JSON al Worker `mygochez-mailer`.
- Cuando el Worker devuelve una respuesta HTTP exitosa (`response.ok`), el navegador navega a `gracias.html` mediante una ruta relativa dentro del mismo subdominio.
- Las respuestas no exitosas y errores de red permanecen en el formulario y muestran un mensaje localizado; no redirigen a la página de éxito.
- La nueva `gracias.html` conserva la estructura de navegación, hoja de estilos, reproductor flotante y capa Midnight Ocean compartida; el contenido de confirmación ofrece español, inglés y portugués.
- No se envió un mensaje real durante esta revisión para evitar generar un correo de prueba ni activar una notificación real. La verificación realizada es estática, no una prueba end-to-end en producción.


## QA adicional — navegación del reproductor (2026-12-07)
- Revisión estática detectó que el botón “Abrir On-Air” del reproductor usaba la ruta relativa `on-air.html`.
- Desde páginas alojadas en subdominios distintos, esa ruta podía abrir una página inexistente dentro del subdominio actual.
- Se cambió el destino a `https://radio.mygochez.com/` en `rfm-floating-player.js` de los cuatro repositorios: `home`, `rhythmfm-about`, `rhythmfm-contacto` y `rhythmfm-nowplaying`, todos en `redesign/midnight-ocean`.
- No se alteró la selección de emisoras, reproducción, volumen ni consulta de metadata.
- Pendiente: validar en navegador desde cada subdominio que el botón abre el destino canónico y que el reproductor sigue funcionando.


## Footer — emblema circular RFM y alineación (2026-12-07)
- Se reemplazaron las reglas CSS acumuladas de intentos anteriores por un único bloque de footer para evitar conflictos de cascada.
- El emblema original `assets/rfm-logo.png` queda dentro de un círculo con borde gris, alineado hacia la izquierda y parcialmente recortado por la línea inferior del footer.
- La imagen usa escala de grises y `mix-blend-mode:multiply` para integrar visualmente su fondo claro con Midnight Ocean; el archivo PNG original no se modificó.
- El copyright y la frase institucional se movieron al lado derecho del área del emblema y se alinearon verticalmente con una regla superior.
- La clase `is-visible` ahora se activa y desactiva con IntersectionObserver, permitiendo entrada al bajar y salida al subir.
- Cambios aplicados a Home, About, Contacto y On-Air en `redesign/midnight-ocean`.
- Pendiente: revisión visual en los cuatro previews y, si el fondo claro del PNG aún produce halo, preparar un recurso PNG/SVG con transparencia real.
- No se modificó `main`, no hubo merge ni despliegue a producción.

## Tercera etapa — ajustes Luxury Radio (2026-12-14)

- Confirmada y normalizada la navegación superior en los sitios: Inicio → Home, Live → `https://mygochez.com/live`, On-Air → `https://radio.mygochez.com/`, Contacto → `https://contacto.mygochez.com/`.
- Corregida la navegación de `gracias.html`: orden estándar, etiquetas `data-rfm-nav`, destino canónico de Live y firma `LUXURY STYLE`.
- Restaurados los colores originales del logo del footer en los cuatro repositorios; eliminados los filtros de escala de grises y la mezcla multiply.
- Home: refinada la programación visible como “RFM Classics” en ES/EN/PT, retiradas las referencias visibles a “After Dark” y “neón”, y centrados los tres indicadores de portada.
- Home: se mantiene la fotografía vintage de radio en el hero y la ilustración de streaming premium en la sección destacada; se oculta el estilo heredado de Discman.
- Live: la ruta `/live` conserva su rewrite y la página deja de presentarse como 404; ahora funciona como landing audiovisual de RFM con acceso al canal oficial de YouTube.
- On-Air: integrada la sección informativa inferior mediante un divisor horizontal completo y tarjetas coherentes con la paleta Luxury.
- Actualizados los parámetros de caché de CSS/JS en las páginas modificadas.
- Los cambios se realizaron únicamente en `redesign/luxury-radio`; no se modificó `main`, no se abrió PR, no se hizo merge ni se desplegó.

### Validación pendiente
- QA visual real en navegador, desktop y móvil.
- Comprobar los enlaces y la traducción ES/EN/PT en producción/previews.
- Probar reproducción, selección de emisoras y metadatos en On-Air.
- Verificar el formulario y reCAPTCHA de Contacto, incluyendo la página de confirmación.
