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
