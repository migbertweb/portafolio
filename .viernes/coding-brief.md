# Brief de coding — fix(ux) portfolio: tema claro legible, targets y estructura

## Objetivo

Cerrar los hallazgos Nivel 1 y Nivel 2 de la auditoría UX del 2026-12-04 en `portfolio` (Vite + React 19 + Tailwind v4, build estático). El sitio **se ve bien en tema oscuro y se rompe en tema claro**, que es el estado por defecto de la mayoría de visitantes (`prefers-color-scheme: light`).

Informe de origen (leerlo antes de tocar código): `docs/ux-review-2026-12-04.md`
Capturas de evidencia: `docs/snapshots/2026-12-04-ux-review/`

## Stack y comandos

- React 19 + TypeScript + Vite + Tailwind v4 (`@theme` en `src/index.css`, tokens de tema en `:root` y `@media (prefers-color-scheme: light)`).
- `npm install` → `npm run build` (`tsc -b && vite build`) · `npm run lint` (eslint) · `npx vite preview` (sirve `dist/`).
- **No hay test runner**: añadir uno mínimo con el runner nativo de Node (`node --test`), sin dependencias nuevas.

## Alcance (7 tickets, todos medibles)

### N1-01 — Tema claro: texto blanco sobre fondo claro (BLOQUEANTE)
Causa raíz, no síntoma: los componentes usan `text-white` y `from-white` **hardcodeados** en vez de los tokens de tema que ya existen (`--color-text`, `--color-text-muted`, `--color-glass`).

Archivos y líneas verificadas:

| Archivo | Línea | Qué hay |
|---|---|---|
| `src/components/Section.tsx` | 27 | `bg-gradient-to-r from-white to-gray-500` en **todos** los `h2` |
| `src/App.tsx` | 133 | `h1` con el mismo `from-white to-gray-500` |
| `src/components/FeaturedProjects.tsx` | 53, 89 | `text-white` / `hover:text-white` (título y "Código") |
| `src/components/GitHubRepos.tsx` | 90 | `text-white` en título de repo |
| `src/components/OtherExperience.tsx` | 47 | `text-white` en rol |
| `src/App.tsx` | 256, 315 | `text-white` en rol de experiencia y título de categoría de skills |
| `src/components/StatsBar.tsx` | 29 | `text-white` **junto a** `bg-clip-text text-transparent` (contradicción: el color nunca aplica, el degradado sí) |
| `src/components/YoutubeCarousel.tsx` | 110 | `text-white` en título de vídeo |
| `src/App.tsx` | 373, 382, 389 | iconos sociales `text-white` sobre `glass-panel` |

**Solución esperada:** exponer el token en `@theme` (`--color-fg: var(--color-text)`, `--color-fg-muted: var(--color-text-muted)`) y reemplazar en los sitios de arriba `text-white → text-fg`, `hover:text-white → hover:text-fg`, y los degradados de titular `from-white to-gray-500 → from-[var(--color-text)] to-[var(--color-text-muted)]`.

**NO tocar** `text-white` sobre fondos de acento sólidos/degradados de botón (`bg-gradient-to-r from-neon-blue to-neon-purple`) ni los iconos de play sobre vídeo: ahí el blanco es correcto. Dejar esos casos con un comentario `/* text-white intencional: fondo de acento */` o fuera del allowlist del test.

**Aceptación:** en tema claro, ningún nodo de texto con ratio < 4.5:1 salvo decorativos; los títulos de tarjeta de proyecto y los `h2` legibles en captura.

### N1-02 — Objetivos táctiles < 24 px
- `src/components/Navbar.tsx`: los 6 botones de nav miden **20 px** de alto → `min-height: 32px` + `inline-flex items-center`.
- `src/App.tsx` (~377 y siguientes): "WhatsApp →" y "Código" con `padding-block: 6px`.
- `src/components/YoutubeCarousel.tsx` (línea ~154): dots `12×12` → área **24×24** con el punto visual interno de 8–10 px, `aria-current` en el activo.

**Aceptación:** 0 elementos interactivos con `width < 24 || height < 24`.

### N2-01 — Móvil: WhatsApp bajo el pliegue
`docH` de 10997 px; primer `wa.me` a **1187 px** (viewport 844). Añadir el `wa.me` al bloque de CTAs del hero en `src/App.tsx` (junto a "Baixar CV"), manteniendo el del pie.
**Aceptación:** en 390×844, `a[href*="wa.me"]` con `top < 844`.

### N2-02 — Botón de menú recortado en móvil
`navbar` en `src/components/Navbar.tsx:39` con `px-6 m-4`: en 390 px el botón queda en `x=376..400` (10 px fuera). Ajustar padding/margen lateral en móvil para que nada sobresalga.
**Aceptación:** todo `button` dentro del navbar cumple `right <= innerWidth` a 390, 360 y 320 px.

### N2-03 — Falta `<main>`
Envolver las secciones de contenido en `<main id="main">` en `src/App.tsx`, dejando `nav` y `footer` como landmarks propios.
**Aceptación:** `document.querySelector('main')` no nulo.

### N2-04 — Contraste de chips, fechas y footer
Chips de skills **3.75:1**, fechas de experiencia **4.0:1**, footer **4.09:1**. Subir el tono del texto (no el fondo) hasta ≥ 4.5:1 en ambos temas, componiendo alfa sobre el fondo real.
**Aceptación:** ratio ≥ 4.5:1 medido con colores resueltos por canvas (los `oklch()` no se pueden parsear con regex).

### N2-05 — `aria-label` en inglés
`src/components/YoutubeCarousel.tsx:130,138,154`: "Previous video", "Next video", "Go to video N" → claves i18n en `src/i18n/locales/{pt,es,en}.ts`, con paridad de claves.
**Aceptación:** los tres labels salen en el idioma activo y `npm run build` pasa (el tipado de i18n lo verifica).

## Capas `solid-dev-workflow` (obligatorias)

1. **Alcance:** este brief; confirmar archivos reales antes de editar.
2. **SOLID:** el arreglo de tema va en tokens, no en condicionales por componente; `Section.tsx` es el único punto que genera los `h2`.
3. **Tests:** añadir `scripts/theme-tokens.test.mjs` ejecutable con `node --test scripts/` y script `"test": "node --test scripts/"` en `package.json`. El test **falla** si aparece `text-white` o `from-white` en `src/**/*.tsx` fuera del allowlist de botones/iconos de acento. Sin dependencias nuevas.
4. **QA adversaria:** cargar `ux-7laws-audit` y ejecutar la auditoría sobre el build nuevo; el informe debe pasar `python3 <skill>/scripts/validate_report.py --report <informe>` con exit 0. Como mínimo re-verificar las 6 mediciones de aceptación de este brief.
5. **Ready-to-Run:** `npm run build` + `npx vite preview` + `curl -s -o /dev/null -w "%{http_code}"` == 200 sobre el artefacto.

## Reglas

- No refactorizar de más: no renombrar componentes, no migrar a otra librería de estilos, no tocar `dist/` a mano.
- No cambiar el diseño visual en tema oscuro: el objetivo es que el claro funcione, no rediseñar.
- Prohibido declarar PASS sin comando + exit code + fragmento.
- Al terminar, dejar actualizado `docs/ux-review-2026-12-04.md` con una sección "Segunda pasada" y las mediciones antes/después.
