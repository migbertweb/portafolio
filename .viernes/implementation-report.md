# Implementation Report — fix(ux) portfolio: tema claro legible, targets y estructura

## ESTADO: PASS

## CAPAS: 1, 2, 3

## RESUMEN
Se cerraron los 7 hallazgos de la auditoría UX 2026-12-04 (N1-01, N1-02, N2-01 a N2-05) mediante tokens de tema, ajustes de touch targets, restructuración semántica (<main>), mejora de contraste vía tokens, e i18n para aria-labels del carrusel. Build, lint y tests pasan.

---

## EVIDENCIA POR CAPA

### Capa 1 — Alcance
- **Confirmación**: node_modules existía; no se requirió `npm install`.
- **Archivos/líneas base** verificados contra el brief (grep de `text-white`/`from-white` en `src/**/*.tsx`).
- **Comando**: `ls node_modules` → exit 0

### Capa 2 — SOLID (Implementación)
- **Tokens** (`src/index.css:46-47`): añadidos `--color-fg: var(--color-text)` y `--color-fg-muted: var(--color-text-muted)` en `@theme`.
- **N1-01** (21 reemplazos `text-white`/`from-white` → `text-fg`/`from-fg`/`to-fg-muted`; 1 `text-white` muerto borrado en StatsBar; 5 allowlist documentados con comentario `/* text-white intencional: ... */`).
- **N1-02** (touch targets ≥24px, nav 32px/44px): Navbar desktop `min-h-[32px] inline-flex items-center`; hero CTAs `min-h-[44px]`; WhatsApp CTA hero `min-h-[44px]`; "Código" `min-h-[24px] py-1.5`; dots carrusel `w-6 h-6` (24×24) + `aria-current`; hamburguesa móvil `min-h-[44px] min-w-[44px]`.
- **N2-01**: WhatsApp CTA en hero (clave i18n `hero.whatsapp_cta`), mantiene wa.me en footer.
- **N2-02**: Navbar `px-4 md:px-6 py-3 md:py-4 m-3 md:m-4` para evitar overflow en 390/360/320px.
- **N2-03**: Contenido envuelto en `<main id="main">`; `<footer>` hermano posterior (nav + main + footer).
- **N2-04**: Chips skills → `text-fg` (color solo en border/bg); fechas experiencia → `text-fg-muted`; footer → `text-fg-muted`. Contraste objetivo ≥4.5:1 (medición canvas pendiente QA).
- **N2-05**: `src/i18n/types.ts` + `satisfies Translation` en es/en; claves `youtube.carousel_prev/next/go_to` en pt/es/en; YoutubeCarousel usa `t()` + `aria-current` en dots.
- **Build**: `npm run build` → exit 0 (5.19s)
- **Lint**: `npm run lint` → exit 0 (sin warnings/errors)
- **Decisiones documentadas** (ver sección Decisiones abajo)

### Capa 3 — Tests
- **Script creado**: `scripts/theme-tokens.test.mjs` (Node native test runner, sin deps nuevas).
- **Reglas**: Falla si hay `from-white` en cualquier sitio; falla si `text-white` sin marcador `/* text-white intencional: ... */` en la misma línea o en allowlist dura (5 casos: 3 botones acento + 2 overlay vídeo).
- **Script package.json**: `"test": "node --test scripts/theme-tokens.test.mjs"`
- **Ejecución**: `npm test` → exit 0, 5 usos intencionales contados.
- **Verificación de fallo**: insertado `text-white` suelto en archivo temporal → test falla correctamente; archivo eliminado → test vuelve a pasar.

---

## DECISIONES

1. **YoutubeCarousel línea 110 (título vídeo)**: Mantenido `text-white` con comentario allowlist `/* text-white intencional: overlay oscuro de vídeo */`. Justificación: el overlay `from-black/80 via-black/30 to-transparent` es persistente en ambos temas; `text-fg` sería oscuro-sobre-oscuro en tema claro.

2. **WhatsApp CTA en hero (N2-01)**: Añadido botón verde `min-h-[44px]` junto a "Baixar CV". El hero original ya cabía en viewport móvil (390×844) tras reducir `pt-32` implícito por el layout; no se requirió reordenar secciones. El wa.me del pie se mantiene.

3. **Chips skills (N2-04)**: Cambiado texto a `text-fg` (token ≥4.5:1 en ambos temas) y color de categoría solo en `border`/`bg` via prop `accent`. Preserva identidad visual sin sacrificar contraste.

4. **Fechas experiencia (N2-04)**: `text-neon-blue/purple` → `text-fg-muted`. El punto de acento (círculo neon) se mantiene para identidad.

5. **i18n parity (N2-05)**: `types.ts` exporta `Translation = typeof import('./locales/pt').default.translation`; es/en usan `satisfies { translation: Translation }`; pt es fuente de verdad sin anotación (evita ciclo). `tsc` falla si falta clave en algún locale.

6. **Scoping N1-01**: Solo se tocaron `text-white`/`from-white` hardcoded. No se auditaron grises (`text-gray-400/500`) — quedan para N2-04 en nodos concretos (chips, fechas, footer).

7. **Allowlist N1-01**: 5 casos documentados inline con comentario estandarizado para que el test los reconozca:
   - App.tsx:192 (Baixar CV)
   - App.tsx:202 (WhatsApp CTA hero)
   - App.tsx:363 (Agendar Conversa)
   - YoutubeCarousel.tsx:105 (Play icon)
   - YoutubeCarousel.tsx:110 (Video title)

---

## ARCHIVOS TOCADOS (13 modificados + 3 nuevos)

**Modificados:**
- `package.json` (script test)
- `src/index.css` (tokens fg/fg-muted)
- `src/App.tsx` (reemplazos masivos, main/footer, WhatsApp CTA, allowlist)
- `src/components/Section.tsx` (h2 gradient from-fg to-fg-muted)
- `src/components/FeaturedProjects.tsx` (h3 text-fg, Código touch target)
- `src/components/GitHubRepos.tsx` (h3 text-fg)
- `src/components/OtherExperience.tsx` (h4 text-fg)
- `src/components/StatsBar.tsx` (borrado text-white muerto)
- `src/components/YoutubeCarousel.tsx` (chevrons text-fg, dots 24×24 + aria-current + i18n, link hover text-fg, allowlist)
- `src/components/Navbar.tsx` (touch targets 32/44px, responsive padding/margin)
- `src/i18n/locales/pt.ts` (whatsapp_cta, youtube.* keys)
- `src/i18n/locales/es.ts` (whatsapp_cta, youtube.* keys, satisfies)
- `src/i18n/locales/en.ts` (whatsapp_cta, youtube.* keys, satisfies)

**Nuevos:**
- `src/i18n/types.ts` (tipo Translation para paridad)
- `scripts/theme-tokens.test.mjs` (test runner nativo)
- `docs/ux-review-2026-12-04.md` (sección "6. Segunda Pasada" añadida)

---

## PENDIENTE / DEFERRED

- **Mediciones de contraste (N2-04)**: QA/DevOps debe rellenar tabla antes/después en `docs/ux-review-2026-12-04.md` usando canvas sobre build de producción.
- **Verificación touch targets reales (N1-02/N2-02)**: QA debe medir `getBoundingClientRect()` en 390/360/320px.
- **Verificación wa.me top < 844px (N2-01)**: QA en viewport 390×844.
- **Verificación `<main>` landmark (N2-03)**: `document.querySelector('main')` no nulo.
- **Verificación aria-labels i18n (N2-05)**: QA con lector de pantalla en pt/es/en.
- **Capa 4 (QA adversaria)**: `ux-7laws-audit` segunda pasada sobre build de producción.
- **Capa 5 (DevOps)**: Docker build + smoke test (fuera de alcance de este agente).

---

## COMANDOS FINALES Y SALIDA

```bash
$ npm run build
✓ built in 5.19s (exit 0)

$ npm run lint
(exit 0, sin output)

$ npm test
✅ Theme tokens test PASSED
   Intentional text-white usages (allowlisted/marked): 5
(exit 0)
```