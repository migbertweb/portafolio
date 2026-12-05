# Snapshots — auditoría UX 2026-12-04 · portfolio

Build de producción recompilado desde `HEAD c9ca806` (`npm run build`, exit 0) y servido con `vite preview` en `http://localhost:4174`.
Método: `ux-7laws-audit` v3.1.2 — panel de 3 testers no técnicos, 7 leyes UX, medición DOM y revisión visual de cada captura.

| Archivo | Viewport | Tema | Qué muestra |
|---|---|---|---|
| `1440-light-top.png` | 1440×900 | claro | Hero: `h1` con degradado que arranca en blanco → "Migbert" se pierde |
| `1440-dark-top.png` | 1440×900 | oscuro | Hero correcto: aquí el degradado blanco sí funciona |
| `1440-light-projects.png` | 1440×900 | claro | **Hallazgo N1-01**: títulos de tarjeta en `#fff` sobre tarjeta `#fff` al 70% → tarjetas sin título |
| `1440-light-skills.png` | 1440×900 | claro | Chips en 12 px: legibles a medias; el `h2` con degradado blanco se pierde |
| `1440-dark-skills.png` | 1440×900 | oscuro | Los mismos chips en oscuro: 3.75:1 (bajo AA) |
| `390-light-top.png` | 390×844 | claro | Móvil: WhatsApp fuera del pliegue y botón de menú recortado en el borde |
| `390-dark-top.png` | 390×844 | oscuro | Móvil en oscuro: legible, mismos problemas de tamaño/posición |

Informe: `docs/ux-review-2026-12-04.md`. Veredicto: `verdict.md`.
