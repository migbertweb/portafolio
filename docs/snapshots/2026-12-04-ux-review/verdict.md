# Veredicto — 2026-12-04 · portfolio · primera pasada

**Estado:** NO APTO PARA ENTREGA · **Capa 4 (`solid-dev-workflow`):** `FAIL`, no `DEGRADED` — los hallazgos Nivel 1 son reproducibles y bloquean.

## Por qué no es apto

El sitio **funciona bien en tema oscuro** y se rompe en **tema claro**, que es lo que ve cualquier visitante cuyo sistema operativo use esquema claro (el selector arranca en `system`). En ese estado:

- **100 de 119 nodos de texto** quedan por debajo de 4.5:1.
- Los **títulos de las tarjetas de proyecto son invisibles** (`#fff` sobre `rgba(255,255,255,0.7)`, 1.02:1): la tarjeta aparece sin nombre.
- El **`h1` y los 6 `h2`** usan un degradado recortado al texto que **arranca en blanco** → la primera palabra desaparece ("Migbert", "Projetos em Destaque", "Habilidades Técnicas").

Un portafolio cuya primera impresión en tema claro es "sitio vacío / sin terminar" no se entrega, aunque el build compile y la consola esté limpia.

## Hallazgos

| ID | Nivel | Qué es | Medición |
|---|---|---|---|
| N1-01 | Crítico | Tema claro: títulos y textos blancos sobre fondo claro | 100/119 nodos < 4.5:1; títulos de tarjeta 1.02:1 |
| N1-02 | Crítico | 17 objetivos táctiles < 24 px | nav 20 px, "WhatsApp →"/"Código" 20 px, dots de vídeo 12×12 |
| N2-01 | Fricción | Móvil: WhatsApp bajo el pliegue, página de 13 pantallas | `wa.me` a 1187 px de 844; contacto a 10153 px |
| N2-02 | Fricción | Botón de menú recortado en móvil | `x=376 + 24 = 400` con `innerWidth=390` |
| N2-03 | Fricción | Sin `<main>` (solo `nav` y `footer`) | `document.querySelector('main') === null` |
| N2-04 | Fricción | Chips 3.75:1, fechas 4.0:1, footer 4.09:1 | colores resueltos por canvas, alfa compuesto |
| N2-05 | Fricción | `aria-label` del carrusel en inglés con sitio en `pt-BR` | "Previous video", "Go to video N" |

## Lo verificado como correcto

Consola limpia (0 errores) · tema oscuro legible (6/116 nodos bajo 4.5:1) · foco de teclado visible en ambos temas (Tab real, no `.focus()`) · 2 `<img>` con `alt` · 0 controles sin nombre accesible · selector de tema cicla `system → light → dark` de verdad · `rel="noopener noreferrer"` · sin overflow horizontal · `lang="pt-BR"`.

## Para cerrar

1. **N1-01 primero**: reemplazar `text-white` por tokens de tema en títulos/métricas sobre `glass-panel`, y cambiar el degradado de `h1`/`h2` para que empiece en el color de texto del tema. Sin esto, nada más importa.
2. N1-02 (áreas táctiles) y N2-01/N2-02 (contacto en el primer viewport móvil, header sin recorte).
3. Re-ejecutar la sesión completa y repetir las mediciones: esperado **0 textos < 4.5:1 en claro**, **0 objetivos < 24 px**, `wa.me` con `top < 844`, `main` presente.
