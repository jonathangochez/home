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
