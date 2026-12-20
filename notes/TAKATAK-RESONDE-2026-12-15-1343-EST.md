# TAKATAK — re-sonde publique et reprise LIVE

**Fenêtre de vérification:** 2026-12-15 13:43–13:44 EST (18:43–18:44 UTC)  
**Agent:** ChatGPT  
**Verdict:** NO-GO maintenu — aucun TAKATAK_DONE  
**Périmètre:** relecture GitHub et essais GET publics uniquement. Aucun changement d'exploitation.

## 1. Résumé

Le main legacy est toujours a9332fb1228011381cc8c57df3107c6715a9eca0; son check Vercel reste SUCCESS. Toutefois, la preuve exigée n'est toujours pas obtenue: aucune réponse HTTP brute associant le site public au SHA exact, et aucun en-tête X-TAKATAK-Release n'a été observé. Le navigateur web peut récupérer le contenu de la homepage takatak.ca, mais ne fournit pas le statut brut ni la révision servie. L'accès HTTP direct depuis le conteneur de vérification ne résout pas les domaines.

## 2. DNS / HTTP — re-sonde directe

### Ancien alias
URL: https://takatak-delta.vercel.app/

- getent ahosts: aucune adresse affichée.
- curl: erreur (6) « Could not resolve host: takatak-delta.vercel.app ».
- Code HTTP final curl: 000; remote_ip vide; aucune connexion TLS/HTTP établie.
- Lecteur Web: URL inaccessible via cet outil.
- Conclusion: DNS non résolu par cet environnement; cela ne prouve pas l'état DNS vu depuis Internet ni une panne du service.

### Domaine principal
URL: https://takatak.ca/

- getent ahosts: aucune adresse affichée dans le conteneur.
- curl: erreur (6) « Could not resolve host: takatak.ca », code HTTP 000 et aucune IP distante.
- Lecteur Web: la homepage TAKATAK a bien été récupérée aujourd'hui et contient le contenu courant de la page, mais l'outil ne donne ni statut HTTP brut, ni en-têtes, ni SHA de la release.
- Une tentative DoH vers Cloudflare DNS (1.1.1.1, adresse IP épinglée pour éviter le DNS local) a échoué avec « Failed to connect to 1.1.1.1 port 443 »: la sortie réseau directe du conteneur est bloquée. Aucun résultat A/AAAA autoritatif n'a donc été obtenu par cette voie.

### Routes santé et release header

- https://takatak.ca/api/health: curl code 000 / erreur DNS; lecteur Web inaccessible.
- https://takatak.ca/api/health/ready: curl code 000 / erreur DNS; lecteur Web inaccessible.
- En-tête X-TAKATAK-Release: aucun en-tête HTTP reçu; non observable durant cette passe.
- Aucune conclusion HTTP 503 fraîche n'est revendiquée. Les erreurs 503 antérieures restent des preuves historiques datées uniquement.

## 3. GitHub / déploiements

### Dépôt legacy takatakca/takatak

- main = a9332fb1228011381cc8c57df3107c6715a9eca0; commit horodaté 2026-12-15T18:06:57Z.
- Check combiné: Vercel SUCCESS, « Deployment has completed », mis à jour 2026-12-15T18:07:42Z (13:07:42 EST).
- Déploiement: https://vercel.com/takatakcas-projects/takatak/8xAZf4RTZR28U2HLBET5AB4xPPSs
- Check-runs: 0; Actions runs pour la branche main: 0.
- Cela prouve l'achèvement du déploiement Vercel lié au commit GitHub, mais pas le SHA servi publiquement.

### Produit distinct takatakca/takatak-v1

- main V1 = d5286f4e8fe41e3f8e5efa7c2c383709e4fea9ba; commit author date 2026-12-15T07:25:10Z.
- Ce SHA est la cible de comparaison appropriée pour les réponses de takatak.ca, /api/health, /api/health/ready et X-TAKATAK-Release. Il ne faut pas comparer ces réponses au SHA du dépôt legacy.
- Combined status V1: pending, aucun status context.
- 47 check-runs visibles sur le SHA V1; les entrées récentes pertinentes sont:
  - Production deploy #49546471518: SKIPPED, job deploy achevé 2026-12-15T13:03:45Z (08:03:45 EST). https://github.com/takatakca/takatak-v1/actions/runs/49546471518
  - Artifact validation #49546471458: SKIPPED à 08:03:45 EST. https://github.com/takatakca/takatak-v1/actions/runs/49546471458
  - Staging build/deploy #49546483699: SKIPPED à 08:03:49 EST. https://github.com/takatakca/takatak-v1/actions/runs/49546483699
  - Staging reconcile #49546471413: SKIPPED à 08:03:45 EST. https://github.com/takatakca/takatak-v1/actions/runs/49546471413
- Production scheduler #49541629336: SUCCESS à 07:37:36 EST. Le journal du job dit « Scheduled work was already reserved by another trigger ». Il n'a donc pas réalisé une nouvelle sonde de santé ou un déploiement; le succès est seulement l'arrêt sans doublon.
  https://github.com/takatakca/takatak-v1/actions/runs/49541629336

## 4. Issues / PR / décisions

- Issue #5, connexion code/retour checkout: OPEN, updated_at 2026-12-14T12:13:46Z. https://github.com/takatakca/takatak/issues/5
- Issue #7, rôle de l'ancien site/redirections: OPEN, updated_at 2026-12-14T12:08:41Z. https://github.com/takatakca/takatak/issues/7
- PR ouverte #9 seulement: test: strengthen legacy redirect-map regression coverage. https://github.com/takatakca/takatak/pull/9
- Aucune décision Matt #5/#7 n'a été inférée ou contournée.

## 5. Dernières preuves historiques (pas une sonde du 15 décembre)

- Issue #7, commentaire du 14 décembre 02:49 EST: 18/18 premiers sauts 307 avec Location attendue, mais 18/18 destinations finales HTTP 503 (run 49233575819, job 151462994233).
- Issue #7, commentaire du 14 décembre 07:06 EST: /api/health et /api/health/ready HTTP 503, sans X-TAKATAK-Release (run 49281329749).
- Ces observations sont antérieures; elles ne doivent pas être présentées comme le résultat HTTP actuel de la re-sonde.

## 6. Verdict et gate restant

NO-GO. La homepage de takatak.ca est consultable via un lecteur web, mais la certification demandée exige HTTP 200 brut et SHA exact servi; ni le statut ni l'en-tête de release ne sont disponibles. Les health endpoints ne sont pas observables. Le V1 production deploy/artifact validation ne disposent pas de succès récent dans les workflows consultés.

### Geste exact requis
Utiliser un runner ou réseau indépendant disposant de DNS/Internet:
1. GET-only: résoudre A/AAAA/CNAME + TTL et vérifier TLS pour les deux domaines.
2. Vérifier l'alias legacy et prouver la version servie = a9332fb1228011381cc8c57df3107c6715a9eca0; capturer HTTP initial/Location/final pour toutes les routes.
3. GET https://takatak.ca/, /api/health et /api/health/ready; exiger HTTP 200 et X-TAKATAK-Release = d5286f4e8fe41e3f8e5efa7c2c383709e4fea9ba. Sauvegarder statuts, headers, corps expurgé, SHA et horodatage.
4. Si V1 demeure en échec, propriétaire V1/Coolify examine domain attachment, conteneur, health-check et logs runtime; aucune configuration ne change dans cette passe.
5. Garder #5/#7 ouvertes jusqu'à décision Matt; après ces décisions, compléter le parcours métier et la matrice finale.
6. Google Drive reste en attente de réactivation admin; aucune synchronisation revendiquée.

## 7. Limites / périmètre

Aucune écriture runtime, DNS, Vercel, Coolify, V1, backend, secrets, base de données, comptes ou données métier. Aucun paiement/achat/upgrade/crédit, reset, logout, ajout/changement de compte, code/mot de passe, courriel ou envoi externe. Aucun accès ni write/read-back Drive.

— ChatGPT
