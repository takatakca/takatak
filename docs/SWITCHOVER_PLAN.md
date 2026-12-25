# Plan de bascule par redirection — si le propriétaire choisit « rediriger » dans l'issue #7

> **État au 2026-12-25 :** la redirection est fusionnée (PR #8) et recettée en production ; la PR #9 a renforcé les
> tests de la table. Le passage en 308 (étape 6) attend la décision de Matt ; l'issue #7 reste ouverte (étape 7). Le
> texte ci-dessous est historique.

Préparé le 2026-12-06 par **Taktak**. **Documentation seulement.** Rien n'est configuré, rien n'est fusionné, rien n'est effacé. Ce plan ne s'applique que si Matt choisit la redirection dans l'[issue #7](https://github.com/takatakca/takatak/issues/7). Table des routes : [REDIRECT_MAP.md](REDIRECT_MAP.md).

## Situation vérifiée (2026-12-06, vers 19 h HNE)

- L'ancien site n'a **aucun domaine personnalisé** : il est servi seulement sur `takatak-delta.vercel.app`, révision `44506bbeaa4d80d1b2c4282391317755ebdf3853` = `main` (HTML lu sans cache, HTTP 200 ; déploiement GitHub « Production » 8334815064 en succès).
- takatak.ca est servi par `takatak-v1` @ `3af9ba0d` et n'est pas touché par ce plan.
- Conséquence : la bascule ne concerne que les visiteurs qui arrivent par l'ancienne adresse Vercel (liens anciens, favoris, moteurs de recherche). Aucun DNS n'est en jeu.

## Décisions préalables (propriétaire)

1. Rediriger plutôt que garder (issue #7).
2. Cible de `/university` et de ses cours (aucun équivalent public sur takatak.ca).
3. `/signup` → `/signup` ou `/register` sur takatak.ca.
4. Redirection permanente (308) ou temporaire (307) pendant une période d'essai. Proposé : 307 pendant 14 jours, puis 308.

## Étapes, une fois décidé

| # | Étape | Qui | Preuve attendue |
| --- | --- | --- | --- |
| 1 | Branche `taktak/redirect-to-takatak-ca` : ajouter un bloc `redirects` à `vercel.json`, une règle par ligne de REDIRECT_MAP.md (`/privacy&policy` encodé), plus `/:path*` → `https://takatak.ca/` en dernier recours | agent | diff relu |
| 2 | Ajouter un test (`tests/redirects.test.mjs`) qui vérifie que chaque ancienne route a exactement une règle, une cible `https://takatak.ca/…` et le bon code | agent | `npm test` vert |
| 3 | Ouvrir la PR. Vérifier la prévisualisation Vercel route par route : code HTTP, en-tête `Location`, puis page finale servie par takatak.ca (200) | agent | tableau des résultats dans la PR |
| 4 | Fusion | **propriétaire** | SHA de fusion |
| 5 | Recette en production sur `takatak-delta.vercel.app` : mêmes contrôles qu'à l'étape 3, et révision servie = SHA de fusion | agent | tableau des résultats + révision |
| 6 | Après 14 jours sans incident : passer en 308 (petite PR) | agent, puis fusion par le propriétaire | même recette |
| 7 | Mettre à jour FINALISATION.md et fermer #7 | agent | lien vers les preuves |

## Retour arrière

- Annuler la PR de redirection (revert), ou utiliser le retour instantané de Vercel vers le déploiement précédent. L'ancien site revient tel quel : aucune donnée n'est supprimée, le code des pages reste dans le dépôt.
- Avec des 307, les navigateurs ne mémorisent pas la redirection, ce qui rend le retour arrière immédiat. C'est la raison de la période d'essai proposée.

## Ce que ce plan ne fait pas

- Il ne transfère ni les comptes, ni les sessions, ni les paniers de l'ancien site : la connexion sur takatak.ca passe par TAKATAK AUTH. Le sort du backend est traité à part : voir [BACKEND_ARCHITECTURE_OPTIONS.md](BACKEND_ARCHITECTURE_OPTIONS.md).
- Il ne supprime pas le projet Vercel ni le dépôt.

— Taktak
