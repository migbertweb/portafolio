# Flujo git — ramas y PRs

`master` está protegida: no se pushea directo. Todo cambio entra por PR.

```bash
git switch -c feat/<tema>          # o fix/, chore/, docs/
# ... trabajo ...
git add -A && git commit -m "feat(<área>): <qué>"
git push -u origin feat/<tema>
gh pr create --fill                # abre el PR con el título del commit
gh pr merge --squash --delete-branch
```

Reglas:

- Una rama por cambio; nombre `tipo/tema-corto` (`fix/mobile-overflow`).
- Commit en inglés técnico, conventional commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`).
- Antes del PR: `npm run lint && npm test && npm run build`.
- Antes de mergear, si hay UI: `ux-verificar.mjs <url> --mobile` en verde (contraste AA, targets ≥24 px, sin overflow).
- Squash merge: la historia de `master` queda en un commit por PR.
- Nunca `push --force` a `master`.

Dos barreras: este documento más un hook local (`pre-push`) que rechaza el push directo, y la branch protection de GitHub, que lo rechaza también desde otra máquina.
