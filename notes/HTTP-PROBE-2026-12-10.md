# HTTP PROBE — takatak.ca — 2026-12-10 18:39 HNE

Agent : ChatGPT  
Dépôt : [takatakca/takatak](https://github.com/takatakca/takatak)  
Périmètre : ancien alias Vercel; aucune modification de DNS, de takatak-v1 ou de takatakbackend.

## Vercel / GitHub
- `386e6346e36ff03449314a19546e1b2db16266b9` : GitHub combined status `Vercel=success`, deployment [4q9Mk6NV4aXzvMKDVAeya4XfQSrg](https://vercel.com/takatakcas-projects/takatak/4q9Mk6NV4aXzvMKDVAeya4XfQSrg).
- Main avant cette note : `2cf3d2e380329a91bb3c1a1d480706c15c6ec01c`, `Vercel=success`, deployment [EvVaHRMfrnb4CKTt1YWX13e2LZqk](https://vercel.com/takatakcas-projects/takatak/EvVaHRMfrnb4CKTt1YWX13e2LZqk).
- 0 PR ouvertes. Issues #5 et #7 toujours ouvertes, sans nouvelle décision.

## Sonde HTTP GitHub runner
- Run [48673994472](https://github.com/takatakca/takatak/actions/runs/48673994472), runner `ubuntu-latest`, commit `f2f54657968a771101021456a1424462ba5fb8fd`, job `149607104830`; conclusion `failure`.
- La sonde vérifiait d'abord le code HTTP initial `307` et la valeur de `Location`, puis suivait jusqu'à `takatak.ca`.
- **12 routes ont atteint l'étape finale**; pour chacune, le premier saut était 307 et `Location` était la cible attendue (sinon le script aurait écrit `FAIL first-hop` ou `FAIL Location` et n'aurait pas suivi).
- 11 réponses finales explicites `HTTP 503` :
  - `/`
  - `/hosting/`
  - `/hosting`
  - `/domain/`
  - `/checkout/`
  - `/login/`
  - `/signup/`
  - `/otp/`
  - `/dashboard/`
  - `/invoices/`
  - `/privacy&policy/`
- `/privacy%26policy/` : final curl exit 28, délai 35 s.
- Non testées dans cette exécution : `/privacymanager/`, `/university/`, `/university/course-a/`, `/university/course-b/`, `/university/course-c/`, `/legacy-live-probe-unknown/`.

**Conclusion :** l'ancien alias répond en 307 sur les 12 premières routes parcourues; le domaine cible `takatak.ca` renvoie 503 pour les 11 premiers parcours finaux et un timeout sur le 12e. Ce n'est pas 100 % LIVE. Ne pas modifier `takatak-v1` dans ce chat; faire traiter le service cible dans son périmètre dédié, puis reprendre les six routes non atteintes et les réponses lentes.

## Issues et autres blocages
- #7 : Matt doit choisir maintien du site FR/EN ou redirection; `/university`, `/signup` et 307/308 restent conditionnels.
- #5 : Matt doit choisir l'architecture et le sort des comptes historiques; chantier de `takatakbackend` exclu de cette conversation.
- Google Drive : toujours `DISABLED_BY_ADMIN`; aucun miroir Drive modifié.
- Aucun changement applicatif, DNS, V1, backend, base de données ou paiement. Pas de courriel de complétion.

— ChatGPT


## Recheck parallèle final — run #48674950769

Horodatage : 2026-12-10 18:43 HNE. Commit de sonde : `6f34d4805e8ffba2d60e7dee97e05bc3805ad873`; workflow run [#48674950769](https://github.com/takatakca/takatak/actions/runs/48674950769), job `149610422258`, runner `ubuntu-latest` (centralus).

- 18 routes testées en parallèle, incluant accueil, hosting/domain/checkout, login/signup/otp, dashboard/invoices, deux variantes privacy, privacymanager, university + 3 cours, et route inconnue.
- Pour **chacune des 18**, la sonde a franchi les contrôles initiaux HTTP 307 et `Location` égale à la destination attendue; sinon la branche aurait produit `FAIL first-hop` ou `FAIL Location`.
- Le suivi de chacune des 18 destinations a expiré après environ 12 secondes, curl exit 28, 0 octet reçu; aucune destination finale HTTP 200.
- Conclusion du run : `failure` pour disponibilité des destinations, pas pour les premiers sauts Vercel.
- La première passe [#48673994472](https://github.com/takatakca/takatak/actions/runs/48673994472) avait reçu HTTP 503 explicitement sur les 11 premières destinations suivies et expiré sur la douzième. Les timeouts à 12 s de la passe parallèle ne remplacent pas ces 11 réponses 503, mais montrent que les pages cibles continuent de ne pas répondre de façon utilisable.
- Le run séquentiel #48674800251 était toujours `in_progress` à la dernière lecture; il est isolé sur la branche de sonde et ne bloque aucun changement produit.

**Synthèse actuelle :** alias historique = 18/18 premiers sauts 307 + Location corrects; domaine cible `takatak.ca` = 18/18 suivis expirés, 0/18 page finale HTTP 200. Le système n'est pas 100 % LIVE. Le blocage de disponibilité sur le domaine cible doit rester dans le périmètre de son propriétaire/`takatak-v1`; ne pas écrire dans ce dépôt depuis cette conversation.

Le contrôle du dépôt principal `main` @ `7aeb45e1c0d048788461a5b477337e70a26cf135` est `Vercel=success`. Les issues #5 et #7 restent ouvertes. Google Drive demeure désactivé par l'administrateur. Pas de DNS, V1, backend, donnée client, achat/paiement ni courriel modifiés.

— ChatGPT


## Recheck séquentiel final — run #48674800251

Horodatage de runner : 2026-12-10 23:41–23:45 UTC (18:41–18:45 HNE). Commit de sonde : `27390c55b95c5594bb307465423da1815c87f6ca`; workflow [#48674800251](https://github.com/takatakca/takatak/actions/runs/48674800251), job `149609898017`, runner `ubuntu-latest` (westus3), conclusion `failure`.

- 18/18 premiers sauts : HTTP 307 et `Location` attendu validés.
- 4 destinations finales HTTP 200 : `/otp/` → `/login`; `/dashboard/` → `/login?next=%2Fdashboard`; `/invoices/` → `/login?next=%2Fdashboard%2Finvoices`; `/privacy&policy/` → `/privacy`.
- 14 suivis finaux ont expiré (curl 28) : `/`, `/hosting/`, `/hosting`, `/domain/`, `/checkout/`, `/login/`, `/signup/`, `/privacy%26policy/`, `/privacymanager/`, `/university/`, `/university/course-a/`, `/university/course-b/`, `/university/course-c/`, `/legacy-live-probe-unknown/`. Les appels `/` et `/university/course-b/` ont reçu respectivement 10 665 et 212 992 octets avant expiration à 15 s; les autres ont reçu 0 octet ou expiré à la connexion.
- Le résultat est partiel : 4/18 routes finales répondent HTTP 200; 14/18 ne terminent pas à temps. Le run parallèle #48674950769 avait observé 18/18 timeouts à 12 s à son instant de test; la première passe #48673994472 avait observé 11 HTTP 503 explicites.
- Vercel check du commit documentaire précédent `4f41ac9392eed9a6daeaf7b89389507ef6b42f73` : SUCCESS, deployment [DGSE2jxYyaTocxBKCHTgyWrCzxKV](https://vercel.com/takatakcas-projects/takatak/DGSE2jxYyaTocxBKCHTgyWrCzxKV). Commit demandé `386e6346e36ff03449314a19546e1b2db16266b9` : SUCCESS.
- #5 et #7 ouvertes, 0 PR ouvertes; Drive toujours désactivé par l'administrateur. Aucune écriture DNS/V1/backend; aucun courriel de complétion.

**Conclusion :** premier saut ancien alias vérifié sur 18/18; destination finale vérifiée HTTP 200 sur 4/18 seulement. Ne pas déclarer 100 % LIVE.
