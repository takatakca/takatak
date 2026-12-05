# Liste de finalisation — takatakca/takatak

**Date :** 2026-12-05 (vague 3). Première version : 2026-12-02.
**Signé :** Claude (Claude Code), agent mandaté par l'ordre permanent de Taktak (coordination, au nom du propriétaire)
**Base vérifiée :** `main` @ `5d7a650` (fusion de la PR [takatakca/takatak#1](https://github.com/takatakca/takatak/pull/1)). Vague 3 sur la branche `claude/happy-hamilton-6ojrf6`, repartie de ce `main`.
**Méthode :** sondes HTTP en direct ; API Vercel (révision servie) ; tests navigateur (Chromium) sur la production et sur l'export local ; comparaison pixel à pixel production ↔ build local ; build, lint et tests locaux.

## 1. État vivant (vérifié en direct le 2026-12-05)

| Élément | Constat |
| --- | --- |
| Production Vercel (`takatak`) | **En ligne et à jour.** Le déploiement `dpl_6xKyPnatxiKQtJfP6gwaWXVRuadc` (état READY, cible production) sert le commit **`5d7a650` = tête de `main`**. Statut GitHub de `main` : success. |
| Domaines servis | `takatak-delta.vercel.app`, `takatak-takatakcas-projects.vercel.app` et `takatak-git-main-takatakcas-projects.vercel.app` répondent HTTP 200, avec le titre « GROUPE TAKATAK — Digital Solutions. Real Results. ». |
| Contrôle navigateur (production) | `/`, `/hosting/`, `/domain/`, `/login/` et `/university/` : aucune erreur JavaScript, et le widget Upmind (`upm-dac`) est chargé. L'erreur « upm-dac has already been used » a disparu de la production. |
| `takatak.ca` | Toujours **servi par une autre base de code**. Le projet Vercel `takatak` n'a aucun domaine personnalisé. C'est une décision du propriétaire (§3). |
| Backend `takatak.onrender.com` | Sur l'offre gratuite de Render : il s'endort, puis répond 503 pendant 30 à 60 s au réveil. La connexion, l'inscription, l'OTP et le tableau de bord en dépendent. |

## 2. Fait et vérifié

### Vagues 1 et 2 (fusionnées dans `main` par la PR #1, en production depuis `5d7a650`)
- [x] **Déploiement débloqué :** Next 15.3.2 → 15.5.29, React 19.1.10 et les correctifs `npm audit` non cassants. — `624b658`
- [x] **Bug corrigé :** le script Upmind était chargé en double et provoquait une erreur JavaScript sur toutes les pages. Vérifié en production le 2026-12-05. — `3e6b050`
- [x] **Adresse du backend configurable** (`NEXT_PUBLIC_API_URL`, avec l'hôte Render actuel par défaut). Corrigé au passage : `e.preventDefault()` sur la page de connexion. — `a48a178`
- [x] **Marque (`BRAND.md`) :** titre, fond navy, Montserrat, widgets bleu et cyan ; « TACHYTECH » remplacé par « GROUPE TAKATAK ». — `1159b92`
- [x] **Skills TAKATAK, lot 1**, déposés dans `docs/taktak-skills/`.
- [x] **Tests** `npm test` ajoutés (il n'en existait aucun).

### Vague 3 (2026-12-05, branche `claude/happy-hamilton-6ojrf6`)
- [x] **Code mort retiré :** les anciennes versions laissées en commentaires dans `Navbar`, `Summary`, la page de confidentialité, `course-c` et l'accueil ; suppression de `Bottomhome.jsx`, commenté de bout en bout et importé nulle part. Toutes les empreintes des fichiers JavaScript sont inchangées. Seule différence : Tailwind ne génère plus les classes qu'il trouvait dans ces commentaires. — `79d9475`
- [x] **Lint : `next lint` (déprécié) remplacé par la CLI ESLint.** **Correction d'un constat antérieur :** l'ancien lint ignorait en silence les 40 composants `.jsx`, car ESLint 9 ne lit que les fichiers `.js`, `.mjs` et `.cjs` par défaut. Le « lint propre » rapporté aux vagues 1 et 2 ne portait donc pas sur ces fichiers. Couverture rétablie ; les 119 erreurs révélées sont corrigées sans changer le comportement :
  - guillemets échappés dans le JSX ;
  - composant `checkout` renommé en `Checkout` ;
  - lien `next/link` sur le logo de privacymanager ;
  - suppression de `LeadServices.jsx`, importé nulle part, qui rechargeait le script Upmind ;
  - suppression du script `export`, devenu caduc.

  — `7a421e9`
- [x] **Test de non-régression** `tests/lint.test.mjs` : il échoue si les `.jsx` sortent du lint ou si une erreur de lint apparaît. Vérifié : il échoue avec l'ancienne configuration.
- [x] **README** réécrit (projet, commandes, variable `NEXT_PUBLIC_API_URL`, déploiement, règles) à la place du modèle create-next-app.
- [x] **Preuve d'absence de régression :** 26 captures pleine page sur 26 (13 routes, ordinateur et mobile) identiques au pixel près à la production. **Tests : 20 sur 20. Lint : 0 erreur.** Restent 24 avertissements non bloquants : `<img>` au lieu de `next/image`, et deux dépendances de hooks sur la page OTP.

## 3. Restant

### Faisable par un agent (sans le propriétaire)
- [ ] Fusionner la vague 3 (PR à ouvrir depuis `claude/happy-hamilton-6ojrf6`), puis vérifier en direct la révision servie.
- [ ] Version française du site (`BRAND.md` : bilingue EN / FR canadien). Le site n'est qu'en anglais.
- [ ] Avertissements de lint : remplacer `<img>` par `next/image` en mode `unoptimized`, compatible avec l'export statique, et revoir les dépendances des hooks de la page OTP (risque de comportement, à tester).
- [ ] Une alerte reste ouverte : `postcss` embarqué dans Next (outil de build, sans effet à l'exécution). Le correctif exige Next 16 (version majeure) et sera à planifier, avec tests.

### Réservé au propriétaire (une ligne chacun)
- [ ] **Décision :** quel dépôt doit servir `takatak.ca` (ce dépôt, `takatak-v1`, ou un autre) ?
- [ ] **Paiement :** la revue de code automatique de Claude sur les PR est sautée, faute de crédits d'utilisation dans l'organisation.
- [ ] **Paiement :** passer le backend Render en offre payante si un réveil de 30 à 60 s est inacceptable pour la connexion client.

## 4. Blocages

- **Courriel de coordination :** la consigne de ce dépôt est « SMTP seulement », alors que le skill `envoi_courriel_taktak` décrit un envoi par l'API Gmail (`hatch_gws_cli`, absent de cette session). Aucun courriel n'a été envoyé ; la consigne est à trancher par Taktak.
- Le courriel OTP est envoyé par le backend, pas par ce dépôt. L'exigence « SMTP seulement, jamais Resend » est à vérifier dans le dépôt du backend.
- Aucun secret dans le code ni dans ces notes. Le blocage de la fusion (vague 2) est levé : la PR #1 a été fusionnée.
