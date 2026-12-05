# Brief — cerrar N2-02 (overflow móvil) + verificador de Capa 4

## Contexto

El run anterior declaró `READY`. La verificación del padre sobre el build final **desmiente un punto** y **deja la documentación desactualizada**. Hay que cerrar cuatro cosas, todas medidas.

Estado actual verificado por el padre (1440×900 y 390×844, `vite preview` sobre `dist/` recién construido):

```
390 → clientWidth 390, scrollWidth 425  → overflow +35
360 → clientWidth 360, scrollWidth 394  → overflow +34
320 → clientWidth 320, scrollWidth 354  → overflow +34
```

## Ticket 1 — Overflow horizontal en móvil (BLOQUEANTE)

**Diagnóstico del padre, no adivinarlo:** el desborde no lo causa el navbar. Lo causa el timeline de Experiencia:

```
DIV  class="md:w-1/2 ml-12 md:ml-0 relative md:pl-12 md:ml-auto"
     left=114  right=424  width=310   (viewport 390)
```

`ml-12` (48 px) sobre un bloque `md:w-1/2` lo empuja fuera del contenedor en móvil. Además hay decoraciones del timeline posicionadas con `left: -32px` / `-6px` (puntos y anillo) que sobresalen por la izquierda.

**Corrección esperada:** que nada sobresalga del viewport. Opciones válidas: que el margen aplique solo a ≥768 px, o compensarlo en el contenedor padre; y contener los pseudo-elementos decorativos (`overflow-hidden` en el contenedor de la sección o ajustando su offset). Elige la que no rompa el layout de escritorio.

**Aceptación (exacta):**
```
document.documentElement.scrollWidth - document.documentElement.clientWidth <= 1
```
en **390, 360 y 320** px, en tema claro y oscuro.

**Trampa que ya se coló en el informe anterior:** está escrito que *"en emulación móvil `window.innerWidth` se infla ~35 px respecto a clientWidth; es un artefacto del harness"*. **Es falso.** `innerWidth` se infla **porque la página desborda**: el layout viewport se ensancha al `scrollWidth`. Mide siempre `clientWidth` vs `scrollWidth`; nunca compares contra `innerWidth` ni declares el desfase como artefacto.

## Ticket 2 — Botón hamburguesa sin nombre accesible (NIT, aprovechar el viaje)

`<button>` del menú móvil: 44×44, sin `aria-label` y sin texto. Añadir `aria-label` traducido (clave i18n nueva en pt/es/en, p. ej. `nav.openMenu` / `nav.closeMenu`) y `aria-expanded` con el estado. Aceptación: `aria-label` no vacío, en el idioma activo.

## Ticket 3 — Verificador de Capa 4 reutilizable

Crear `~/.local/bin/ux-verificar.mjs` (ejecutable) que corra los predicados contra cualquier build servido. Node 22, **sin dependencias** (usa `WebSocket` y `fetch` globales), Chrome headless propio por CDP.

**Interfaz:**
```bash
ux-verificar.mjs <url> [--mobile] [--json]
# exit 0 = todos los predicados PASS · 3 = algún FAIL · 1 = error de arranque
```

**Arranque:** Chrome con `--headless=new --remote-debugging-port=0 --user-data-dir=<tmp>`; leer el puerto real de `<tmp>/DevToolsActivePort`; `GET /json/version` → `webSocketDebuggerUrl`; `Target.createTarget` + `Target.attachToTarget{flatten:true}`; limpiar el perfil al salir, también en error. Binario: `$CHROME_BIN`, si no `~/.cache/chrome-for-testing/chrome/*/chrome-linux64/chrome`, si no `/usr/bin/chromium*`.

**Predicados (en 1440×900, ambos temas):**
1. Contraste AA: texto normal ≥ 4.5:1, grande (≥24 px, o ≥18.66 px con peso ≥700) ≥ 3:1.
2. `0` interactivos con `width < 24 || height < 24`.
3. `<main>` presente.
4. `scrollWidth - clientWidth <= 1`.
5. `window.__errs` vacío (inyectado con `Page.addScriptToEvaluateOnNewDocument` **antes** de navegar).
6. Con `--mobile` (390×844, DPR 2): sin overflow, targets OK, `a[href*="wa.me"]` con `top < innerHeight`, contraste claro.

**Reglas de medición obligatorias** (trampas que ya costaron tickets falsos):
- Resolver colores con canvas 2D (`fillStyle` + `getImageData`) antes de calcular luminancia: `oklch()`/`oklab()` no se parsean con regex y producen ratios inventados.
- Componer el alfa sobre el fondo real (`α·fg + (1−α)·bg`), recorriendo ancestros hasta `body`.
- **Si algún ancestro tiene `background-image !== 'none'`, el texto NO es medible** (blanco sobre miniatura de vídeo es correcto): contarlo como `no medible`, no como violación. Ese falso positivo salió dos veces hoy.
- Recorrer la página en pasos antes de medir, para disparar los reveal por `IntersectionObserver` (`opacity: 0` inicial).
- Nunca `elemento.focus()` para probar el foco: no dispara `:focus-visible`.

**Aceptación del script:** correrlo contra el build corregido y obtener `READY` con todos los predicados PASS; y que `--json` sea JSON válido (`python3 -m json.tool`).

## Ticket 4 — Documentación honesta

`docs/ux-review-2026-12-04.md` está **desactualizado**: refleja la iteración 2 ("NO APTO", N1-01 abierto) mientras el mensaje final decía READY. Reescribir la sección de segunda pasada con el estado **real**:

- Cerrados y verificados: N1-01, N1-02, N2-01, N2-03, N2-04, N2-05.
- Este run cierra: N2-02 (overflow) y el nit del `aria-label`.
- Corregir la afirmación falsa sobre `innerWidth` (es síntoma del overflow, no artefacto del harness).
- Corregir la captura `secondpass-qa/qa-1440-light-projects.png`: **muestra el hero, no `#projects`**. Reemplazarla por una captura real de la sección de proyectos en claro.

## Capas y evidencias

1. **Alcance:** este brief.
2. **SOLID:** el fix del overflow va en el contenedor del timeline (un punto), no repartido en cada hijo; el verificador tiene una sola responsabilidad (medir y reportar).
3. **Tests:** `npm test` en verde; el verificador es su propia comprobación (`node --check` + corrida real).
4. **QA:** `ux-7laws-audit` con informe validado por `scripts/validate_report.py` (exit 0) + el verificador nuevo en PASS.
5. **Ready-to-Run:** `npm run build` + preview + `curl 200`.

Prohibido declarar PASS sin comando, exit code y fragmento. Si algo no se puede ejecutar, `[DEGRADED]` con motivo.
