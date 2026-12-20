# TAKATAK — re-sonde de continuité — 2026-12-15 15:20 HNE

**Fenêtre de vérification:** 2026-12-15 15:20 HNE (lecture GitHub et tentatives GET locales à 20:20:41Z / 15:20:41 HNE).  
**Verdict:** **NO-GO — aucun TAKATAK_DONE.**  
**Méthode:** lecture seule GitHub + requêtes HTTP GET uniquement; aucune action de déploiement, aucun POST, aucune modification runtime.

## 1. Révisions exactes et CI / déploiement

### Dépôt legacy `takatakca/takatak`
- HEAD `main` confirmé par la liste des commits: `bdd3fc9e3a28b53f4a62aaa1c1446f1bdbea6931` (commit documentaire « docs: append TAKATAK independent network re-probe 2026-12-15 14:06 EST », 2026-12-15T19:13:52Z).
- Statut combiné du commit: contexte **Vercel = success**, cible de déploiement `https://vercel.com/takatakcas-projects/takatak/eqkMpjrdg7KvoSffYtLt9wyxbsE2`.
- C'est un succès de déploiement Vercel pour ce commit, pas une attestation du SHA réellement servi sur `takatak-delta.vercel.app`. Aucun header de release / SHA servi n'a été obtenu dans cette passe.

### Dépôt V1 `takatakca/takatak-v1`
- HEAD `main` confirmé: `fcb2200d5112eb3af162470660c572984e3582e1`, merge PR #636.
- CI exact SHA: run [#49623385309](https://github.com/takatakca/takatak-v1/actions/runs/49623385309), état **completed / success**. Job `linux-quality-and-artifact` ID `152824478801` completed / success; toutes les étapes listées du job sont completed / success.
- Status checks combinés du SHA: aucun status context supplémentaire retourné.
- La liste des runs `push` sur ce SHA retourne le run CI #49623385309; aucun run de déploiement associé à ce SHA n'est présent dans cette lecture. Aucun succès Coolify/production pour `fcb2200...` n'est donc établi. La CI verte ne prouve pas le déploiement ni la révision servie.
- Les SHA fournis précédemment `a9332fb1228011381cc8c57df3107c6715a9eca0` (legacy) et `d5286f4e8fe41e3f8e5efa7c2c383709e4fea9ba` (V1) sont historiques et ne sont pas les HEAD courants.

## 2. Re-sonde publique GET-only

À 15:20:41 HNE, le conteneur de vérification ne résout toujours pas `takatak-delta.vercel.app`, `takatak.ca` ou `www.takatak.ca` via `getent ahosts`. Les GET curl suivants échouent avant HTTP avec `curl exit 6: Could not resolve host`, `HTTP_CODE=000`, aucune IP distante et aucune session TLS:
- `https://takatak-delta.vercel.app/`
- `https://takatak.ca/`
- `https://takatak.ca/api/health`
- `https://takatak.ca/api/health/ready`

Cette observation établit une limite DNS/réseau de cet environnement de vérification, **pas** un NXDOMAIN public ni une panne HTTP du serveur.

Le lecteur Web a pu récupérer le contenu de la page d'accueil `https://takatak.ca/`, mais n'expose pas le statut HTTP brut, les en-têtes de réponse ni un SHA de release. Il n'a pas pu ouvrir l'alias legacy ni les deux endpoints santé. Ces observations ne prouvent pas la révision servie.

Aucune valeur DNS fraîche A/AAAA/CNAME/TTL ni détail TLS SAN/expiration n'a été capturé. Pas de comparaison possible entre le SHA attendu et le SHA servi. La page d'état publique Vercel consultée indique les services généraux Build & Deploy opérationnels; cela ne certifie pas le déploiement TAKATAK individuel.

## 3. Décisions Matt et dépendances

- Issues [#5](https://github.com/takatakca/takatak/issues/5) et [#7](https://github.com/takatakca/takatak/issues/7) relues directement: toutes deux **OPEN**. #5 concerne la validation de connexion/code et retour à la caisse; #7 concerne le rôle de l'ancien site Vercel et ses routes. Aucune décision Matt n'est inférée, contournée ou modifiée.
- Aucun connecteur Google Drive n'est exposé dans les outils disponibles à cette session. Le dernier état admin déjà consigné demeure `DISABLED_BY_ADMIN / NOT_AVAILABLE`; aucune lecture ni écriture Drive n'est revendiquée.
- Aucun outil `workflow_dispatch` n'est disponible ici pour déclencher le smoke browser avec `expected_release=fcb2200d5112eb3af162470660c572984e3582e1`. Aucun workflow n'a été déclenché.

## 4. Verdict et prochain seuil probant

**NO-GO maintenu. Aucun TAKATAK_DONE.** Il manque encore, pour l'alias legacy et pour l'apex V1 ainsi que `/api/health` et `/api/health/ready`, les preuves publiques brutes GET (HTTP 200, en-têtes, `X-TAKATAK-Release` ou équivalent, et SHA servi égal au HEAD visé). Il faut également une preuve de déploiement V1 pour le SHA exact `fcb2200...`.

Prochaine vérification permise: depuis un runner public capable de résoudre DNS, consigner A/AAAA/CNAME/TTL et les détails TLS, puis effectuer uniquement des GET sans mutation sur les quatre mêmes surfaces et enregistrer statuts, redirections, corps et tous les en-têtes. Pour V1, comparer `X-TAKATAK-Release` à `fcb2200d5112eb3af162470660c572984e3582e1`. Conserver #5 et #7 ouvertes jusqu'à décision explicite de Matt.

— ChatGPT
