# Liste de finalisation — takatakca/takatak

**Date :** 2026-12-02
**Signé :** Claude (Claude Code), agent mandaté par l'ordre permanent de Taktak (coordination, au nom du propriétaire)
**Base vérifiée :** `main` @ `8fa20d1`. Corrections sur la branche `claude/happy-hamilton-6ojrf6` @ `3e6b050`.
**Méthode :** sondes HTTP en direct, journaux de build Vercel, build et lint locaux, tests navigateur (Chromium) sur l'export statique.

## 1. État vivant (vérifié le 2026-12-02)

| Élément | Constat |
| --- | --- |
| `takatak.ca` | En ligne (HTTP 200), mais **servi par une autre base de code** : titre « TAKATAK — Sites web, hébergement et marketing à Montréal », routes `/register`, `/marketplace`, `/takbot`, `/services/voip`… qu'on ne trouve pas dans ce dépôt. Le projet Vercel `takatak` (lié à ce dépôt) n'a **aucun domaine personnalisé**, seulement `takatak-*.vercel.app`. |
| Déploiement production de `main` | **En échec depuis le 2026-10-08** (`f41b942`, `8fa20d1`). Le build réussit, puis Vercel refuse la publication : « Vulnerable version of Next.js detected » (Next 15.3.2). Les commits `efa4961` à `2727bcc` (sept.–nov. 2025 : nav, section Upmind, tableau de bord, paiement, page d'accueil) n'ont **jamais été déployés**. |
| `takatak-delta.vercel.app` | Sert un ancien build de ce dépôt (titre « Takatak website », sept. 2025). |
| Backend `takatak.onrender.com` | Existe, sur l'offre gratuite de Render : il s'endort et répond 503 pendant 30 à 60 s au réveil. La connexion, l'inscription, l'OTP et le tableau de bord en dépendent. |
| Build et lint locaux | OK (19 pages statiques, aucune erreur ESLint). |
| Tests | Aucun test n'existait avant ce travail. |

## 2. Fait et vérifié (branche `claude/happy-hamilton-6ojrf6`)

- [x] **Déblocage du déploiement :** Next 15.3.2 → 15.5.29, React 19.1.0 → 19.1.10, `eslint-config-next` 15.5.29. Les correctifs `npm audit` non cassants sont appliqués (axios, form-data, follow-redirects, lodash, nanoid…). **Vercel : le déploiement de `3e6b050` réussit.** — commit `624b658`
- [x] **Bug corrigé :** le script Upmind DAC était chargé deux fois (`layout.js` + `Navbar.jsx`), ce qui provoquait l'erreur JavaScript « upm-dac has already been used » sur toutes les pages. Ce bug était dans `main` depuis `20304d1`. Vérifié dans Chromium : 8 pages sans erreur, et le widget de domaine s'affiche toujours. — commit `3e6b050`
- [x] **Tests :** ajout de `npm test` (build, puis 15 tests : garde de version Next, et chaque route exportée est présente). Tous passent.
- [x] Ce document, et la ligne correspondante dans `WORKLOG.md`.

## 3. Restant

### Faisable par un agent (sans le propriétaire)
- [ ] Fusionner `claude/happy-hamilton-6ojrf6` dans `main` (PR) → la production Vercel se republie avec les 5 commits jamais déployés.
- [ ] Remplacer les 7 URL `https://takatak.onrender.com` codées en dur par une variable `NEXT_PUBLIC_API_URL` (non secrète).
- [ ] Aligner sur `BRAND.md` : titre et description du site (« Takatak website » → nom et slogan officiels), fond navy `#060D1F` au lieu du dégradé `blue-900→700`, typo Montserrat, versions FR/EN.
- [ ] Nettoyer le code mort (gros blocs commentés dans `page.js` et `Navbar.jsx`) et remplacer le README par défaut de create-next-app.
- [ ] `next lint` est déprécié : migrer vers la CLI ESLint.
- [ ] Une alerte reste ouverte : `postcss` embarqué dans Next (outil de build, sans effet à l'exécution). Le correctif exige Next 16 (version majeure) et sera à planifier, avec tests.

### Réservé au propriétaire (une ligne chacun)
- [ ] **Décision :** quel dépôt doit servir `takatak.ca` (ce dépôt, `takatak-v1`, ou un autre) ? Tant que ce n'est pas tranché, ce dépôt n'est pas « en ligne » sur le domaine principal.
- [ ] **Paiement :** passer le backend Render en offre payante si les temps de réveil (30–60 s) sont inacceptables pour la connexion client.
- [ ] **Accès :** approuver la fusion dans `main` (aucune poussée directe sur `main` sans autorisation).

## 4. Blocages

- Le domaine principal ne pointe pas vers ce dépôt. C'est une décision du propriétaire (voir ci-dessus).
- Le courriel (OTP, `resend-code`) est envoyé par le backend, pas par ce dépôt. L'exigence « SMTP seulement, jamais Resend » est donc à vérifier dans le dépôt du backend.
- Aucun secret n'a été trouvé dans le code de ce dépôt (recherche de clés, jetons et mots de passe).
