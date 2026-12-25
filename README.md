# GROUPE TAKATAK — ancien site public (Next.js, export statique)

Ce dépôt contient l'ancien site public de TAKATAK, déployé sur Vercel (`takatak-delta.vercel.app`).
**Le domaine `takatak.ca` n'est pas servi par ce dépôt** : il est servi par
[`takatakca/takatak-v1`](https://github.com/takatakca/takatak-v1) (Coolify).

## État au 2026-12-25

- Depuis le 2026-12-06 (PR #8), le déploiement Vercel **redirige toutes les adresses** vers `takatak.ca` (307
  temporaire) : règles dans `vercel.json`, table et recette dans `docs/REDIRECT_MAP.md`. Les pages de ce dépôt sont
  encore exportées, mais ne sont plus servies.
- Une fusion sur `main` déploie en production (Vercel) ; la construction lance `npm run lint && npm test`.
- Reste à décider par Matt : issues #7 (sort de l'ancien site, passage à 308, `/university`, `/signup`) et #5
  (connexion et comptes de l'ancien backend).

## Démarrer

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint     # ESLint (CLI, configuration plate eslint.config.mjs)
npm test         # build statique puis tests node --test (tests/*.test.mjs)
```

- Export statique (`output: 'export'` dans `next.config.mjs`) : `npm run build` produit `out/`.
- Adresse du backend : variable `NEXT_PUBLIC_API_URL` (par défaut l'ancien hôte Render ; son sort est suivi dans l'issue #5).
- Marque : `BRAND.md`. Règles des agents : `AGENTS.md`, `WORKLOG.md`, `docs/taktak-skills/`.
