# Alpaka Wasi · Proyecto final de Desarrollo Web I

Sitio de 7 páginas para la empresa ficticia Alpaka Wasi (prendas de alpaca, Puno). HTML5, CSS3 (variables, Flexbox, Grid), Tailwind CSS, JavaScript sin frameworks y datos en JSON.

## Cómo ejecutarlo
El catálogo usa `fetch`, así que debe abrirse con un servidor local (extensión Live Server de VS Code o `python -m http.server`) o desde GitHub Pages.

## Estructura
`index, nosotros, catalogo, galeria, testimonios, faq, contacto` (.html) · `css/styles.css` · `js/` (logica, main, catalogo, validacion) · `data/productos.json` · `sitemap.xml` · `robots.txt`

## Funcionalidad propia (R17)
Lista de favoritos (localStorage, validada al leer) y guía de tallas (`AW.sugerirTalla`, función pura).

## Declaración de uso de IA
Esta base del proyecto (código, descripciones de los 12 productos, textos e ilustraciones) fue generada con Claude (Anthropic). El equipo debe revisarla, probarla y completar aquí qué verificó y qué corrigió. Testimonios y datos son ficticios.

## Pendiente del equipo
Reemplazar las ilustraciones por fotos propias o con licencia si el equipo lo desea (ya están en WebP con `srcset` y carga diferida), reportes de Lighthouse y WAVE/axe, URL real en `sitemap.xml`, despliegue, ramas y pull requests.
