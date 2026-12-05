# GROUPE TAKATAK — ancien site public (Next.js, export statique)

Ce dépôt contient l'ancien site public de TAKATAK, publié sur Vercel (`takatak-*.vercel.app`).
**Le domaine `takatak.ca` n'est pas servi par ce dépôt** : il est servi par
[`takatakca/takatak-v1`](https://github.com/takatakca/takatak-v1) (Coolify). Voir `FINALISATION.md`.

## Démarrer

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint     # ESLint (CLI, configuration plate eslint.config.mjs)
npm test         # build statique puis tests node --test (tests/*.test.mjs)
```

- Export statique (`output: 'export'` dans `next.config.mjs`) : `npm run build` produit `out/`.
- Adresse du backend : variable `NEXT_PUBLIC_API_URL` (par défaut l'hôte Render actuel).
- Marque : `BRAND.md`. Règles des agents : `AGENTS.md`, `WORKLOG.md`, `docs/taktak-skills/`.
