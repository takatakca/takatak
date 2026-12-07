# Issue #5 — options d'architecture du backend (aucune décision)

Préparé le 2026-12-06 par **Taktak** pour la décision de Matt. **Documentation seulement** : rien n'est configuré, fusionné ni effacé. Règle de la flotte : MongoDB interdit, PostgreSQL sur Coolify seulement.

## Ce qui est vérifié

| Élément | Constat | Source |
| --- | --- | --- |
| Appels de l'ancien site | Les 7 appels passent par `API_URL` = `NEXT_PUBLIC_API_URL`, sinon `https://takatak.onrender.com` | `src/app/context/AppContext.js` |
| Hôte Render actuel | En échec (`querySrv ENOTFOUND`, chaîne MongoDB) d'après le journal du 5 décembre ; non revérifié ici, car le réseau de la session ne joint pas cet hôte | WORKLOG du 2026-12-05 |
| Code de `takatakca/takatakbackend` sur `main` (`100fcd1`, 2026-12-06) | **Déjà PostgreSQL seul** : couche de données `pg` (PR #8), migration `db/001-initial.sql`, scripts d'import et d'audit (`audit:cutover`, `audit:sessions`, `audit:phones`, `check:archive`), OTP par SMTP seulement (PR #12), cible de déploiement documentée « PostgreSQL 16 dédié sur Coolify » | dépôt du backend, `docs/DEPLOYMENT.md`, `docs/FINALIZATION.md` |
| Déploiement de ce code | **Pas en ligne** : aucune ressource Coolify confirmée, aucune sauvegarde ni import d'archive autorisés, rotation de clé RSA à faire (`keys/private.pem` est dans le dépôt et doit être considérée comme compromise) | `docs/FINALIZATION.md` du backend, section B |
| Écart avec la règle « SMTP seulement » | `package.json` du backend déclare encore la dépendance `resend`, alors qu'aucun fichier JavaScript ne l'importe (vérifié par recherche) | dépôt du backend |
| TAKATAK AUTH | Identité canonique portée par takatak-v1 (issue V1 #141). takatak.ca la sert déjà en production (`/login`, contrôle GUARDIAN 0 échec) | takatak-v1, GUARDIAN 47715129661 |

## Options

### 1. Finir la bascule de `takatakbackend` vers PostgreSQL sur Coolify

L'ancien site garde son propre backend, avec le code PostgreSQL déjà prêt.

- Ce qu'il faut (propriétaire, liste du backend section B) : créer ou confirmer la ressource Coolify (service, URL, branche `main`) ; générer une nouvelle paire RSA hors de Git et la poser en variables ; sauvegarde PostgreSQL autorisée ; import et rapprochement des archives clients ; contrats fournisseurs (Upmind, Twilio, SMTP) vérifiés avec des comptes de test consentants.
- Ensuite (agent) : santé `/health/live`, `/health/ready`, `/health/version` = SHA de `main` ; parcours OTP → tableau de bord → rafraîchissement → déconnexion ; puis, sur décision, `NEXT_PUBLIC_API_URL` dans Vercel pointé vers l'URL Coolify.
- Pour : préserve le parcours actuel de l'ancien site (code, tableau de bord, Upmind) ; le code est prêt et testé (CI verte).
- Contre : maintient une **deuxième identité client** à côté de TAKATAK AUTH ; tâches propriétaire nombreuses (clé, sauvegarde, archives, fournisseurs) ; coût et surveillance d'un service de plus.

### 2. Confier la connexion à TAKATAK AUTH (takatak-v1) et retirer le backend de l'ancien site

Les boutons Connexion / Inscription / Tableau de bord de l'ancien site renvoient vers takatak.ca, ou l'ancien site est redirigé en entier ([SWITCHOVER_PLAN.md](SWITCHOVER_PLAN.md)).

- Ce qu'il faut (propriétaire) : décider #7 ; décider le sort des comptes de l'ancien backend (migration vers TAKATAK AUTH après rapprochement, ou archivage) ; ensuite seulement, retirer le service Render.
- Ensuite (agent) : PR de liens ou de redirection, recette route par route, puis activation de `TAKATAK_LEGACY_AUTH_RETIRED=true` dans le backend sur accord (TK-BE-003).
- Pour : **une seule identité** (TAKATAK AUTH), déjà servie et surveillée ; aucun nouveau service à exploiter ; aligné sur TK-BE-010 (identité canonique = projet Auth).
- Contre : les comptes existants de l'ancien backend doivent être rapprochés ou migrés avant le retrait ; les fonctions propres à l'ancien tableau de bord doivent exister sur takatak.ca, sinon elles sont perdues.

### 3. Garder Render et MongoDB — exclu

Contraire à la règle de la flotte (MongoDB interdit) ; l'hôte est d'ailleurs en échec.

## Lien avec l'issue #7

| Décision #7 | Option #5 la plus cohérente |
| --- | --- |
| Rediriger l'ancien site | Option 2 (l'ancien site n'a plus besoin de backend) |
| Garder l'ancien site en FR/EN | Option 1 ou 2 au choix ; l'option 2 évite une deuxième identité |

## Décisions pour Matt

- [ ] Option 1 (PostgreSQL sur Coolify) ou option 2 (TAKATAK AUTH)
- [ ] Sort des comptes de l'ancien backend : migration, archivage ou suppression après délai
- [ ] Retrait du service Render : quand, et après quelle preuve
- [ ] Nettoyage de la dépendance `resend` inutilisée dans le backend (PR d'agent, sur accord)

— Taktak
