# TAK Project — core completeness audit — 2026-12-14

Signed: ChatGPT
Repository: https://github.com/takatakca/takatak
Branch: agent/tak-project-core-tests-20261214
Base main: 582116ec14ef4cf6eb9dc5e95046cd7df9984b69

## Scope and separation

This workstream is the legacy public-site repository `takatakca/takatak`, not TAK Auth and not the canonical `takatakca/takatak-v1` application. The README identifies this repository as the former static-export site deployed to Vercel aliases; `takatak.ca` itself is served by `takatakca/takatak-v1`.

No product choice is inferred. Issue #7 still leaves the owner choice open: retain the old bilingual site and complete FR/EN functional acceptance, or retire it through redirects. Issue #5 still leaves the backend/authentication architecture and historical-account disposition open. This branch changes neither redirect destinations nor backend configuration.

## Fresh GitHub / Vercel state

- Repository default branch: `main`.
- Main head at start of this pass: `582116ec14ef4cf6eb9dc5e95046cd7df9984b69` (2026-12-11 commit: ninth green 18-route probe and owner gates).
- Open pull requests at start: 0.
- Main's latest Vercel production deployment: `dpl_3cZ5KuzqWutaxR1p9J6SzANhjJZw`, state `READY`, target `production`, branch `main`, exact commit `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`, created 2026-12-11 23:02:12 UTC. This is deployment metadata, not a fresh HTTP route receipt.
- Historical route evidence: workflow #48674800251 attempt 9, job 150368294095, 2026-12-11 23:01 UTC, recorded 18/18 first hops as HTTP 307 with exact Location and 18/18 final destinations as HTTP 200 across five runner regions. This does not validate authenticated OTP, checkout, dashboard, or owner approval of the redirect policy.
- A fresh public browser GET could not be obtained in this pass: the web reader returned an internal access error for both the legacy alias and the current production deployment URL. Do not interpret that tool error as an origin outage.
- The repository's last recorded public route matrix is therefore historical (2026-12-11), not refreshed evidence for 2026-12-14.

## Independent core/test work completed in this branch

1. Claimed this workstream in `WORKLOG.md` before changes.
2. Strengthened `tests/redirects.test.mjs` to assert the full current specific mapping table (exact source, exact destination, unique rule, temporary status), verify that every documented non-root route is matched by its specific rule before the catch-all, and verify root/unknown paths use only the final catch-all.
3. Preserved the current 307 trial behavior and all destinations exactly as found in `vercel.json`. No product decision has been made on 307 versus 308, `/signup`, or `/university`.
4. No runtime source, environment, database, DNS, Vercel project setting, backend, account, or customer data changed.

## Validation status

- Source readback: PASS. The corrected test file was fetched again from the work branch after the wildcard-precedence adjustment. A deterministic Node check of the route matcher passed 28 explicit route/slash variants plus 3 root/unknown catch-all paths. This is a focused matcher check, not the full npm suite.
- Local `npm ci`, lint and tests: NOT RUN. The execution environment could not resolve `github.com` (`Could not resolve host: github.com`), so a local clone could not be obtained.
- Vercel preview attempt 1: deployment `dpl_GEmq12Hx8vPPPzmcGJS35y1zBxuG`, commit `afce30e21a3723cdb20be9efc42269534b8bec00`, ended `ERROR`; Next build generated 19/19 static pages, but tests reported 56 pass / 1 fail because the test expected `/university(/?)` to win while the existing earlier `/university/:path*` wildcard matches the base path first. This was a test expectation issue, not a production route failure. The expectation was corrected without changing `vercel.json` or redirect behavior. Vercel preview attempt 2: deployment `dpl_BGtU4vPDWufo5B6r16RYRfudZ6QE`, corrected commit `a321cb83d155d6828e1dd0ae1149a2bb676fd60b`, preview URL `https://takatak-h19s5p6jx-takatakcas-projects.vercel.app`; at last read it remained `QUEUED`, with no corrected build/test result yet. Therefore the test change is not yet CI-verified.
- Production deployment was not triggered or changed.

## Exact remaining blockers

- Issue #7 — owner decision required: keep the legacy site bilingual and complete the French/English acceptance (Basic Domain Search/Transfer and privacy/contact links), or confirm retirement by redirect. If redirecting, confirm `/signup` target, `/university/*` destination, and temporary 307 versus permanent 308.
- Issue #5 — owner decision required: choose the existing PostgreSQL/Coolify backend path or the TAKATAK AUTH path, and specify the disposition/migration/archival of historical accounts. The former Render/MongoDB path is obsolete and MongoDB is excluded by fleet policy.
- Authenticated journey remains unverified: authorized test-account OTP request/receipt/acceptance, return to requested checkout, and dashboard.
- Current route matrix needs a fresh external GET receipt after the current production release; the last recorded 18/18 pass is dated 2026-12-11.
- A matching dated Google Doc was created and read back: https://docs.google.com/document/d/1cSQtuWpo_SW18MkDfCstJrAyHgPHGDd-5_WFIi6cyOU/edit. It records the same source, PR, test and owner-gate status.

## Safety

No email, SMS, external message, purchase, payment, reset, disconnect, DNS change, production deployment, merge, or production data mutation occurred.

Next: allow the queued preview build to complete; inspect its build logs and exact test result; then request owner review of the draft PR. Do not merge or change production redirect behavior until issues #5/#7 are decided.

— ChatGPT


## Fresh public-route verification — 2026-12-14 01:56–01:57 EST

This section supersedes the earlier preview status in this file.

### Preview/test result
- Corrected preview dpl_BGtU4vPDWufo5B6r16RYRfudZ6QE on commit a321cb83d155d6828e1dd0ae1149a2bb676fd60b reached READY.
- Exact suite result: 57 tests, 57 passed, 0 failed, 0 skipped, 0 cancelled.
- Later docs-only preview dpl_7ibq6Fnz6msSsGaEkpHheggEVMKv on commit 402c1a06fc581542fd59251e077ec720e8ba5845 also reached READY with 57/57 PASS, fail=0, skipped=0, cancelled=0.
- No production deployment was triggered.

### Fresh public-route probe
Because the local runtime could not resolve takatak-delta.vercel.app and the public web reader also could not access that alias, the existing isolated GitHub Actions probe was used instead of repeating the same local network failure.

- Probe branch: probe/legacy-alias-live-20261210.
- Trigger commit: 8c3c281fb934f5041928da52758f8e0ec96532a5.
- Workflow run: 49231073978 (Legacy alias live HTTP probe).
- Job: 151454912980, Ubuntu 26.04.1, GitHub hosted compute in AWS us-west-2.
- Runner execution: 2026-12-14 06:56:48–06:56:49 UTC = 01:56:48–01:56:49 EST.
- Workflow conclusion: FAILURE, caused by final target availability.
- All 18/18 configured legacy routes advanced past the first-hop checks, which require HTTP 307 plus the exact expected Location. There were no FAIL first-hop or FAIL Location lines.
- All 18/18 then failed only after following the redirect, with HTTP 503 on https://takatak.ca/....
- The log line for every route is of the form: first 307 <expected-location> => HTTP 503.

### Interpretation
- Legacy redirect mapping: verified 18/18 for current 307 + Location behavior.
- Final public target availability: 0/18 HTTP 200; 18/18 HTTP 503 on takatak.ca.
- This does not approve owner-gated product choices for /signup, /university/*, or 307 versus 308.
- Authenticated OTP → checkout → dashboard remains unverified.
- PR #9 remains OPEN / DRAFT / unmerged. Keep it draft; do not merge or change production redirect policy while downstream takatak.ca is unavailable.

— ChatGPT


## Continuité / vérifications additionnelles — 2026-12-14, 02 h 04 HNE

- `main` reste `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; statut Vercel SUCCESS ne prouve pas la réponse HTTP de la destination. PR #9 reste OPEN / DRAFT / non fusionnée.
- Sonde publique la plus récente : run #49231073978, job 151454912980, 18/18 premières réponses HTTP 307 avec Location exact; après suivi, 18/18 réponses HTTP 503 sur `takatak.ca`. Le domaine cible est servi par `takatak-v1` selon le README de ce dépôt, donc la panne finale est hors du périmètre de code de cette PR.
- Une revue du test a trouvé que la règle `/privacy%26policy(/?)` était présente dans la table attendue, mais que le matcher de première règle n'exerçait pas les deux formes du chemin encodé. Les cas `/privacy%26policy` et `/privacy%26policy/` ont été ajoutés à la liste de routes et à la liste des assertions de règle spécifique. Le Preview généré par le commit de suivi devra confirmer la suite complète.
- Le connecteur Google Drive / Docs a été recherché à nouveau : `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Aucune synchronisation Drive dans cette session. L'URL Google Docs référencée plus haut n'a pas été relue dans ce passage.
- #5 et #7 restent des décisions de Matt; parcours authentifié OTP → checkout → dashboard non réalisé.
- Aucun changement runtime, `vercel.json`, production, DNS, backend, V1, compte, secret, achat, paiement ou courriel.

— ChatGPT


## Résultat final du Preview de code — 2026-12-14, 02 h 06 HNE

- PR #9 reste OPEN / DRAFT / non fusionnée; code/test head `802dbaf24dfefa2c85b08389410ba363c55fee7a`, base main `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`.
- Vercel Preview `8QxG8R3hXZBE5guNsoCagqCLsFhX` SUCCESS à 07:05:08 UTC. `vercel.json` exécute `npm run lint && npm test`, et le script `npm test` fait `next build && node --test tests/*.test.mjs`. Le comptage des tests à ce head donne 59 (19 + 3 + 37).
- Couverture matcher indépendante : 31/31 routes et variantes de barre oblique, plus 3/3 cas de repli.
- Sonde publique #49231073978 : les 18 premières réponses HTTP 307 et leurs Location exactes passent; les 18 destinations finales répondent HTTP 503 sur `takatak.ca`. La disponibilité du domaine est distincte du succès de build/Preview.
- Le connecteur Google Drive/Docs reste `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; aucune sync ou relecture Google Docs dans ce passage.
- Aucun code runtime, `vercel.json`, production, DNS ou dépôt V1/backend modifié.

— ChatGPT


## Passe superviseur — demande 02:05 EST, exécution 02:15–02:16 EST

### État PR et previews exact-SHA
- PR #9 reste **OPEN / DRAFT / mergeable / unmerged**; base main `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`.
- Le head `0465eb836390a63f0dd7de8bc668faf880157568` a été revalidé : Preview `dpl_9ww6VbX58gMreDyJjNgDpA4WY5QW` READY, **57/57 PASS**, 0 fail, 0 skipped, 0 cancelled.
- Le head intermédiaire `abcbb3387f8ff57add7e11fffcfd206b051fe073` a aussi été revalidé : Preview `dpl_6UckdJanh1FK63GhmKYQJfn56LfN` READY, **59/59 PASS**, 0 fail, 0 skipped, 0 cancelled.
- Le code/test head courant de cette passe `f88178a581a433397f0303cb1aefa5d8cfcc6635` : Preview `dpl_DQNXFkU5Y23vc2JGgL5uqWUZDsrK` READY; build `bld_iapge7pbn`; build Next.js compilé, 19/19 pages statiques générées; sortie Node test exacte `# tests 60`, `# pass 60`, `# fail 0`, `# skipped 0`, `# cancelled 0`.
- Commande du projet : `npm run lint && npm test`; `npm test` lance `next build && node --test tests/*.test.mjs`.

### Écart core indépendant corrigé hors production
- Constat : les tests précédents validaient l'existence et la destination de chaque mapping documenté, l'unicité/position finale du catch-all et la priorité des routes exercées, mais ne verrouillaient pas explicitement l'ensemble ordonné des sources. Une règle supplémentaire non documentée, sans correspondance avec les routes exercées, pouvait donc passer inaperçue.
- Correction limitée à `tests/redirects.test.mjs` : ajout du test `redirect table contains only the approved specific rules in order before the catch-all`, qui compare la liste complète des sources de `vercel.json` à `expectedMappings` puis au catch-all final `/(.*)`.
- Preuve : test ajouté dans le commit `f88178a581a433397f0303cb1aefa5d8cfcc6635`; preview exact-SHA READY avec 60/60 PASS. Aucun changement à `vercel.json`, au runtime, au backend ou à la production.

### Une seule sonde publique fraîche
- Trigger commit sur la branche isolée `probe/legacy-alias-live-20261210`: `a0fd3ebd143e72a13d751d14bda203d981c04266`.
- Workflow run `49233575819`, job `151462994233`, tentative 1; runner Ubuntu 26.04.1 sur Azure `eastus2`.
- Fenêtre d'exécution : 2026-12-14 07:15:01–07:15:02 UTC = 02:15:01–02:15:02 EST.
- 18/18 premiers sauts : HTTP 307 et `Location` exact attendu. Aucun message `FAIL first-hop transport`, `FAIL first-hop` ou `FAIL Location`; chaque ligne de résultat final indique le 307 et le `Location` attendu.
- 18/18 destinations suivies : HTTP 503 sur `https://takatak.ca/...`; fin de log exacte : `Routes checked: 18; failed: 18`. Le workflow est FAILURE uniquement sur la condition finale HTTP 200.
- Conclusion : la couche de redirection legacy est conforme 18/18; la disponibilité aval de `takatak.ca` reste en 503. Aucune seconde sonde ne sera lancée dans cette passe.

### Notes et limites
- Le journal Google Drive « TAK Project — core completeness audit — 2026-12-14 » (document `1cSQtuWpo_SW18MkDfCstJrAyHgPHGDd-5_WFIi6cyOU`) a été relu et mis à jour dans cette passe; l'accès Docs a donc fonctionné. Les anciennes notes `DISABLED_BY_ADMIN` reflétaient un état antérieur et ne décrivent pas la capacité de lecture/écriture observée ici.
- Le README confirme que `takatak.ca` est servi par le dépôt séparé `takatakca/takatak-v1`; le 503 aval reste hors du périmètre de cette PR de tests.
- Décisions propriétaire #5/#7 toujours ouvertes; parcours authentifié OTP → checkout → dashboard non certifié.
- PR #9 demeure draft/non fusionnée. Aucun merge, déploiement production, DNS, backend/base de données, reset, achat, paiement, courriel ou déconnexion.

### Prochaine action
Conserver la PR en brouillon. Ne pas répéter la sonde publique tant que `takatak.ca` retourne HTTP 503. Reprendre la certification finale seulement après preuve de rétablissement du service aval; traiter #5/#7 et l'OTP E2E dans leurs périmètres distincts.

— ChatGPT


## Cycle 1 — terminology correction — 2026-12-14 03:04 EST

The PR's regression test now describes the full redirect-source inventory as the documented specific rules, not “approved” rules. Issue #7 has no owner decision yet; this is a test assertion about the current vercel.json contents and rule order, not an approval of the site-retirement or redirect policy. Only wording in tests/redirects.test.mjs changed in this cycle. All destinations, the temporary 307 setting, runtime, production and DNS remain untouched. The pre-cycle PR HEAD Vercel check was SUCCESS with the reported 60/60 tests; the new commit's exact-SHA Preview must be rechecked before this cycle is considered validated.

— ChatGPT


## Cycle 2 — public probe evidence reconciliation — 2026-12-14 03:06 EST

Fresh log readback from existing GET-only GitHub Actions runs; no new public probe was launched:

- Run 49233575819 / job 151462994233 is completed FAILURE because all 18 followed destinations on takatak.ca returned HTTP 503. The logs show 18 final-target failure records; no emitted first-hop failure or Location mismatch record was found. Each first hop passed HTTP 307 plus its exact expected Location.
- Run 49237595787 / job 151476110801 is completed SUCCESS: 5/5 query passthrough cases passed, including `/hosting/`, `/login/?next=%2Fcheckout`, encoded privacy, a university course, and an unknown route. This probe intentionally stopped at the first hop and does not prove destination availability.
- Therefore the old alias's current redirect mapping/query preservation are verified, while current destination service availability is blocked at the separate `takatakca/takatak-v1` target. The older 2026-12-11 18/18 final HTTP 200 result remains historical only.
- `main` remains `582116ec14ef4cf6eb9dc5e95046cd7df9984b69` with Vercel SUCCESS; this deployment metadata is not a new public HTTP receipt. PR #9 remains OPEN / DRAFT / unmerged.
- No change to production, DNS, V1/backend, redirect config, application runtime, accounts, payment, order, reset or email. Do not repeat a followed-target probe until V1 recovery is evidenced independently.

— ChatGPT


## Cycle 3 — owner gates and Google Drive blocker — 2026-12-14 03:08 EST

- Issues #5 and #7 were re-read and remain OPEN; their latest owner comments are dated 2026-12-14 02:49 EST and record no decision. #5 needs an architecture choice (PostgreSQL/Coolify vs TAKATAK AUTH), a disposition for historical accounts, and an explicitly authorized test account/environment for OTP → requested checkout → dashboard. #7 needs a choice between preserving the bilingual old site or retiring it, and if retiring it, explicit confirmation of `/signup/*`, `/university/*`, and 307 vs 308.
- `takatak.ca` returned HTTP 503 after all 18 correct alias first hops on the latest followed-route probe. README says the domain is served by the separate `takatakca/takatak-v1`; its owner must restore it before final-target verification is retried. This repository cannot remediate the downstream service.
- Google Drive plugin availability was freshly searched: `status=DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Exact blocker: administrator has disabled Google Drive and installation is unavailable. No Drive synchronization occurred in this cycle. Historical notes describing prior Drive access are not current proof of access.
- Next steps: Matt records #5/#7 decisions in their respective issues; V1 owner restores takatak.ca; administrator re-enables Drive; only then the separated OTP E2E and final 18-route HTTP 200 certification can proceed under the stated authorizations.
- PR #9 remains OPEN / DRAFT / unmerged. No email, payment, order, reset, secret, DNS, runtime, V1, backend, database, or production change.

— ChatGPT


## Cycle 4 — 2026-12-14, 03 h 24 HNE (ChatGPT)

- Relecture exacte du HEAD PR 93b4848f5982e6ba168b5862146f60fbc0a83d0c et de main 582116ec14ef4cf6eb9dc5e95046cd7df9984b69. Vercel sur le SHA de main et sur le SHA de la PR est SUCCESS. Les appels GitHub Actions n’ont retourné aucun workflow push sur main ni pull_request/push sur le HEAD PR; Vercel est l’unique check exact observé.
- Vérification indépendante de la table de redirection de la branche : 14 règles (13 spécifiques, catch-all /(.*) en dernier); 30/30 variantes des 15 routes avec/sans slash se résolvent sur une règle spécifique avant catch-all; la racine et la route inconnue aboutissent au catch-all final. Commande build déclarée npm run lint && npm test.
- Contrôle documentaire seulement : aucune modification de vercel.json, destinations, 307 ou source runtime. PR #9 demeure OPEN / DRAFT / non fusionnée. Pas de nouveau probe aval tant que le dernier résultat est 18/18 HTTP 503 sur takatak.ca.

— ChatGPT


## Cycle 5 — 2026-12-14, 03 h 28 HNE (ChatGPT)

- PR #9 demeure OPEN / DRAFT / non fusionnée. La liste paginée GitHub des fichiers modifiés reste exactement : WORKLOG.md, docs/HANDOFF_STATUS_TASK_QUEUE.md, docs/TAK-PROJECT-CORE-AUDIT-2026-12-14.md, tests/redirects.test.mjs. Aucun fichier runtime, vercel.json, dépendance, configuration de déploiement ou secret ne figure dans le diff.
- Logs relus du probe complet #49233575819 / job 151462994233 : 18/18 lignes FAIL final HTTP 503 sur takatak.ca; ces lignes donnent le 307 initial et la Location, sans sortie FAIL first-hop ni FAIL Location (respectivement 0 et 0 lignes de sortie effectives). La cause de l'échec du run est la cible finale.
- Logs relus du probe query-only #49237595787 / job 151476110801 : SUCCESS, 2026-12-14T07:44:27.5519084Z [36;1mecho "Query passthrough checked: 5/5; failed: 0"[0m. Les cinq cas query-only contrôlent seulement le 307 + Location et ne sollicitent pas la réponse finale de takatak.ca.
- Action limitée à la documentation et à la séparation des preuves; aucune route/config/runtime/DNS/prod/V1/backend modifiée. Ne pas répéter le probe final tant que takatak.ca est observé HTTP 503.

— ChatGPT


## Cycle 6 — 2026-12-14, 03 h 32 HNE (ChatGPT)

- Issue #5 relue : OPEN, dernière activité propriétaire 2026-12-14T07:49:47Z; Matt doit choisir Coolify/PostgreSQL ou TAKATAK AUTH, le sort des comptes historiques, et autoriser compte/environnement test pour OTP → checkout → dashboard. Aucun test exécuté.
- Issue #7 relue : OPEN, dernière activité propriétaire 2026-12-14T07:49:45Z; Matt doit choisir ancien site FR/EN ou retrait par redirection, puis confirmer les destinations signup/university et 307 vs 308 si option B.
- Recherche plugin Google Drive : status DISABLED_BY_ADMIN; installation_policy NOT_AVAILABLE; installed false. Administrateur requis pour réactiver/autoriser; aucune synchro possible, aucune donnée Drive modifiée.
- Dernier état de la cible publique demeure 18/18 HTTP 503 au suivi final après premiers sauts corrects. La cible est servie par takatakca/takatak-v1, hors périmètre de ce dépôt; aucun nouvel appel final lancé.
- Les notes ont été publiées ensemble et relues; PR #9 reste OPEN / DRAFT / non fusionnée; Preview à suivre sur le nouveau SHA.

— ChatGPT


## Cycle 7 — 2026-12-14, 03 h 41 HNE (ChatGPT)

### Validation exacte du HEAD et étape LIVE suivante
- PR #9 relue : OPEN / DRAFT / mergeable / non fusionnée; HEAD `3b269674017c95a8296168d511ed3e96fa3c4311`, base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; compare = 21 ahead / 0 behind; 4 fichiers seulement : WORKLOG.md, HANDOFF_STATUS_TASK_QUEUE.md, TAK-PROJECT-CORE-AUDIT-2026-12-14.md et tests/redirects.test.mjs.
- Vercel Preview exact-HEAD : deployment `dpl_nLtRHRgaFddzj5HkDFjbxzHh8cNE`, URL `https://takatak-8uiopmfn6-takatakcas-projects.vercel.app`, alias de branche `https://takatak-git-agent-tak-project-core-t-27ffa0-takatakcas-projects.vercel.app`, target preview, état READY, commit SHA exact `3b269674017c95a8296168d511ed3e96fa3c4311`, projet Next.js `takatak`. Vercel build logs relus : `npm run lint && npm test`; Next.js 15.5.29; 19/19 pages statiques; 60 tests, 60 pass, 0 fail, 0 skipped, 0 cancelled; build completed / deployment completed. Aucun workflow GitHub Actions pull_request associé au SHA.
- Contrôle HTTP indépendant de `https://takatak.ca/` via lecteur web : erreur interne de l'outil, sans réponse HTTP observable. Cette erreur n'est pas interprétée comme un statut 503 ni comme une récupération. Aucun suivi de route aval ni nouvelle matrice finale n'a été lancé.
- Dernière preuve réseau exploitable reste run `49233575819` / job `151462994233`: 18/18 premiers sauts 307 + Location exacte, puis 18/18 destinations HTTP 503; query-only `49237595787` / job `151476110801`: SUCCESS 5/5. Ne pas répéter les suivis aval tant que le propriétaire de `takatakca/takatak-v1` n'a pas fourni une preuve indépendante de rétablissement de `takatak.ca`.

### État exact des blocages
- **Matt / issue #7** : décision explicite requise entre conserver le site autonome FR/EN (avec recette bilingue et correction des actions/liens incomplets) ou retirer l'ancien site par redirection. Si retrait : confirmer `/signup/* → /register`, `/university/* → /` et 307 temporaire vs 308 permanent. Aucun choix n'est présumé.
- **Propriétaire du service takatak-v1** : rétablir `takatak.ca` et fournir une preuve de disponibilité avant la certification finale 18/18 HTTP 200, contenu/destination, absence de boucle et SHA servi. Ce service est hors du dépôt et hors des écritures de cette PR.
- **Issue #5** : architecture PostgreSQL/Coolify vs TAKATAK AUTH, disposition des comptes historiques et compte/environnement test OTP→checkout→dashboard restent des gates distincts; aucun test authentifié n'est lancé dans ce chantier.
- **Google Drive** : le statut du répertoire de plugins avait indiqué DISABLED_BY_ADMIN, mais les actions directes Google Docs sont utilisables dans cette session : lecture du document canonique réussie. Le journal Drive sera synchronisé séparément après ce commit.

### Action et limites
- Mise à jour documentaire seulement sur la branche PR existante; aucun runtime, `vercel.json`, destination, code 307, DNS, backend/V1, base, secret ou réglage Vercel modifié.
- PR #9 reste brouillon/non fusionnée; aucun déploiement production, courriel/envoi externe, achat/paiement, reset ou déconnexion.

— ChatGPT

---



## Cycle 9 — 2026-12-14 04:50 EST — shadowed university rule cleanup

### Fresh checkpoint and independent code/test review
- Re-read PR #9, latest PR discussion, issues #5/#7, WORKLOG top, shared TAKATAK skills index, redirect audit/handoff, `vercel.json`, `tests/redirects.test.mjs`, `docs/REDIRECT_MAP.md` and the canonical Drive journal. PR remained OPEN / DRAFT / unmerged at HEAD `763789ba05d629c91ee98103f7640f693bc48095`; 22 ahead / 0 behind before this change; owner decisions #5/#7 remain absent.
- Found a redundant/shadowed route: `/university/:path*` is a zero-or-more wildcard and already covers `/university`, `/university/`, and nested paths. The later `/university(/?)` rule had the same destination but could never be the first match. Official Vercel configuration describes `:path*` as a wildcard; Next.js path-pattern docs define `*` as zero-or-more. Sources: https://vercel.com/docs/project-configuration/vercel-json and https://nextjs.org/docs/app/api-reference/file-conventions/proxy.
- A local deterministic check of the existing test matcher confirmed the first match for bare prefix, trailing slash, and nested paths is always `/university/:path*`; the separate base rule is unreachable. This is a test/config hygiene issue, not an owner policy choice: no destination, status, query handling, or product route intent changes.

### Change made on PR branch
- Removed only the redundant `/university(/?)` entry from `vercel.json`; kept `/university/:path*` before catch-all, with unchanged destination `https://takatak.ca/` and `permanent:false` (307).
- Strengthened `tests/redirects.test.mjs`: exact source inventory now rejects the shadowed duplicate; explicit regression test covers `/university`, `/university/`, a course path and a deeper nested course path; added the deep path to the general route matrix.
- No change to any other redirect, query semantics, runtime app code, dependency, DNS, V1/Coolify/backend or production setting. PR remains draft/unmerged; only a Preview will be allowed.
- Existing external evidence remains separate: previous GET-only probe passed 18/18 first-hop 307 + exact Location, then all 18 final targets were HTTP 503; query-only run passed 5/5. A new direct curl attempt to the Vercel Preview could not resolve DNS in the execution container, so no new HTTP result is claimed. This did not stop local/code/test work.

### Next checks
- Vercel exact-HEAD Preview must finish; read logs for lint, build, full tests and route count.
- If successful, re-read the exact HEAD and PR diff, run a no-follow live request through an available independent runner if one exists, and retry target verification only after an independently observed recovery signal. Keep #7 owner choices explicit and unchanged.

— ChatGPT

---



## Cycle 10 — 2026-12-14 04:54 EST — Preview rejection corrected

- The first Cycle 9 commit `d38e2ed0636454c524fa3b17f3b2ac1e33f38506` was rejected by Vercel before build: deployment `dpl_k86Y3eGdGuzow6o1UJtkdFdxxQHB` state ERROR, message `Invalid vercel.json file provided`. Inspection found an extra opening brace left before the catch-all when removing the duplicate rule. No tests were run by that rejected deployment and no production environment was touched.
- Corrected the JSON structure and parsed it before publishing this checkpoint. It now contains 13 rules total: 12 specific rules plus the final catch-all; `/university(/?)` is absent and `/university/:path*` remains, with the exact same target `https://takatak.ca/` and `permanent:false`. All other rules remain unchanged.
- The regression test introduced in Cycle 9 remains: bare `/university`, slash variant, course path, and deep nested course path must resolve to the single wildcard rule; exact rule inventory rejects a shadowed duplicate.
- New correction is documentation/config-only in this repository; Vercel Preview will be re-created on the corrected exact SHA. No merge, production deployment, DNS, Coolify/V1/backend/database write, email, purchase, reset or logout.

— ChatGPT

---



## Cycle 11 — 2026-12-14 05:00 EST — exact Preview + fresh GET-only live reruns

### Code, configuration and Preview
- PR #9 current code/config HEAD `729ede32a361ffef9f2a042ae52f2ae0c4786fb6`; PR OPEN / DRAFT / mergeable / unmerged. Compare before this note: 24 ahead / 0 behind; five files in diff.
- The corrected Vercel Preview for exact SHA `729ede32a361ffef9f2a042ae52f2ae0c4786fb6` is READY: deployment `dpl_RZ9qH1TB2JFGVeJCGxPnPQ2dz8eN`, URL https://takatak-420b80f21-takatakcas-projects.vercel.app, target preview, exact commit SHA verified.
- Logs: `npm run lint && npm test`; ESLint passed; Next.js 15.5.29 compiled; 19/19 static pages; `# tests 63`, `# pass 63`, `# fail 0`, `# skipped 0`, `# cancelled 0`; Build Completed and Deployment completed.
- The config is valid JSON with 12 specific redirects + one final catch-all. The only university rule is `/university/:path*`; removed the shadowed duplicate `/university(/?)` without changing the target `https://takatak.ca/` or temporary 307. Regression test 61 asserts bare prefix, slash, course, and deep nested paths all select the wildcard; the general route matrix includes the deeper path.
- A prior interim commit `d38e2ed` had been rejected before build with `Invalid vercel.json file provided` due to an extra brace. This was corrected in `729ede3`, JSON parsed successfully, and the corrected exact-SHA Preview is READY. The rejected commit never deployed to production.

### Fresh direct GET-only production-alias probes
- Re-ran the existing read-only workflow job `151462994233` (run `49233575819`, attempt 2); new job `151550124808`; completed FAILURE because the final target failed, not because of the legacy redirect. At `2026-12-14T09:57:13Z`, 18/18 routes passed the initial HTTP 307 + exact Location assertions (zero actual first-hop/Location failure lines); 18/18 followed destinations then returned HTTP 503 on `takatak.ca`, one redirect each. The run checks root, hosting, domain, checkout, login, signup, OTP, dashboard, invoices, both privacy encodings, privacy manager, university and three courses, and unknown path.
- Re-ran the existing query-only workflow job `151476110801` (run `49237595787`, attempt 2); new job `151551473130`; SUCCESS. Logs show 5/5 first-hop 307 + exact query-preserving Location for hosting, login/next, encoded privacy, university course and unknown path, timestamp `2026-12-14T09:59:28Z`.
- Direct access to the PR Preview from the execution container could not resolve its hostname (DNS resolution failure); web reader also returned internal error for both Preview and `takatak.ca`. No HTTP status is claimed from those two attempts. The GitHub-hosted runner provides the fresh direct first-hop and destination evidence above; the Preview itself is verified by Vercel state and build logs.

### Remaining gates and boundaries
- Target status is still HTTP 503 on the fresh runner attempt; therefore no 18-route final HTTP 200/content/revision certification and no 100% LIVE completion claim.
- Matt / issue #7 still must choose the old bilingual site vs retirement by redirect, and explicitly confirm `/signup/* → /register`, `/university/* → /`, and 307 vs 308. No choice inferred.
- The separate `takatakca/takatak-v1` owner must restore `takatak.ca`; continue independent tests and documentation rather than touching that service.
- No merge, production deployment, DNS, V1/Coolify/backend/database mutation, external email/send, purchase, reset or logout.

— ChatGPT

---



## Cycle 12 — 2026-12-14 06:08 EST — independent redirect safety and case-fold coverage

### Fresh blocker check
- Re-ran the existing GET-only production alias job `151550124808` (run `49233575819`, attempt 3); new job `151592955724` completed FAILURE at `2026-12-14T11:07:52Z`: all 18/18 final destinations still returned HTTP 503 at `takatak.ca`; zero actual first-hop/Location failure lines. `/university/` and all three university course routes still returned the expected initial 307 to `https://takatak.ca/`.
- Issue #7 remains OPEN; latest owner comment is still the 02:49 EST A/B reconciliation, no owner choice since. No decision is inferred.

### Independent work completed in PR branch
- Added a strict destination-origin regression: every configured destination must parse as HTTPS with exact origin `https://takatak.ca`, and must not contain credentials, query or fragment. This guards against an accidentally widened/open redirect target.
- Corrected the local matcher to model Vercel's documented default `caseSensitive:false` behavior (case-insensitive path matching) and added uppercase route regressions for login, hosting, encoded privacy and a deeply nested university course.
- This is tests-only; `vercel.json`, runtime routes, destinations, 307/308 policy, DNS, production and external services remain unchanged.
- Official Vercel `vercel.json` documentation: `caseSensitive` defaults to false; `permanent:false` is 307; redirect patterns are processed in array order. https://vercel.com/docs/project-configuration/vercel-json.
- Expected full package test count is 65 (previous exact Preview: 63/63); two named regression tests were added to the redirect test file. New exact-HEAD Preview must pass lint/build/65 tests before any claim.

### Gates
- Exact blocker: `takatak.ca` returns HTTP 503 on 18/18 final destinations; the separate `takatakca/takatak-v1` owner must restore it.
- Exact owner gate: Matt must decide issue #7 (keep the old bilingual site or retire it; if redirect, confirm signup/university mappings and 307 vs 308).
- Issue #5 remains separate and unchanged; no backend/auth/OTP work is taken here.

No merge, production deploy, DNS, V1/Coolify/backend/database write, email/external send, purchase, reset or logout.

— ChatGPT

---



## Cycle 13 — 2026-12-14 06:13 EST — correct case-sensitivity model from live evidence

- The added read-only case probe (run `49273103522`, job `151596166955`) showed that uppercase `/LOGIN/`, `/HOSTING` and `/PRIVACY%26POLICY/` receive 307 to the catch-all root, not the lowercase specific destinations. Uppercase university also receives root, but its destination is identical to the catch-all, so that result cannot identify which rule matched.
- Correction to Cycle 12: the `caseSensitive:false` row seen in Vercel docs is under the **Bulk redirect field definition** (lines 1084–1089), not the standard `redirects` object definition (lines 980–988). It must not be applied as a default to this ordinary `vercel.json.redirects` array. Source: https://vercel.com/docs/project-configuration/vercel-json.
- Corrected the PR's local matcher back to case-sensitive and changed the uppercase regression to assert the observed catch-all behavior. The strict exact HTTPS origin test remains. This is tests-only; no redirect configuration, target, production behavior, or owner decision was changed.
- Previous exact-HEAD Preview `dpl_CjaGceVNZb29SbWtmhuvr7HtM4di` for `6b6ec6c` had lint/build success and 65/65 tests, but it contained the incorrect case-insensitive expectation. The corrected HEAD requires a fresh exact-SHA Preview before acceptance.
- The same live job still showed 18/18 first hops correct (no first-hop/Location failures) and 18/18 final destinations HTTP 503 on `takatak.ca`.
- Matt's issue #7 remains OPEN with no new owner decision; no A/B choice or 307/308 change is inferred.

No merge, production deployment, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---



## Cycle 14 — 2026-12-14 06:18 EST — corrected matcher, exact Preview and latest live evidence

### Exact-HEAD Preview
- Code/test HEAD `6b050eebb53a1db8cb2dc0e9beca5b843b170bc9` has exact-HEAD Preview `dpl_9afPvCeeFKfsRAerzjQKv41HvYC6`, READY: https://takatak-qq66srygf-takatakcas-projects.vercel.app.
- Logs: ESLint passed, Next.js 15.5.29 compiled, 19/19 static pages, `# tests 65`, `# pass 65`, `# fail 0`, `# skipped 0`, `# cancelled 0`, deployment completed.
- Two added regression checks: all redirect destinations parse as HTTPS with exact origin `https://takatak.ca` and no credentials/query/fragment; uppercase variants are modeled as case-sensitive fall-through to the final catch-all. The matcher intentionally remains case-sensitive, based on direct observed standard-redirect behavior. `vercel.json` remains unchanged by these tests.

### Direct GET-only production-alias probe
- Run `49273791082`, job `151598548906`, completed FAILURE only because final targets are down. The 18 original routes passed first-hop HTTP 307 + exact Location (zero first-hop/Location failures); all 18 followed destinations returned HTTP 503 at `takatak.ca`.
- Four additional uppercase checks passed 4/4: `/LOGIN/`, `/HOSTING`, `/PRIVACY%26POLICY/`, `/UNIVERSITY/COURSE-A/INTRO/PART-1` each return HTTP 307 to `https://takatak.ca/` (catch-all behavior).
- The prior run `49273103522` had the same status with three of four uppercase checks failing against an incorrect specific-route expectation. The workflow expectations were corrected and the subsequent run `49273791082` verifies the observed catch-all behavior.
- Separate query-only run `49237595787` remains SUCCESS 5/5 for query passthrough.

### Exact Preview HTTP access gate
- The GitHub-hosted runner attempted seven direct GET-only requests against the exact Preview URL. Each returned HTTP 302 to `https://vercel.com/sso-api?...`; the Preview is protected by Vercel SSO. The workflow records this as `SKIP`, not a redirect result, and did not use a bypass credential. Therefore Preview route-by-route HTTP behavior is not independently certified.
- Official docs separate the standard redirect object definition from the bulk-redirect field definition; the documented `caseSensitive` field appears in the latter. It was incorrect to apply that field's default to the ordinary `redirects` array. https://vercel.com/docs/project-configuration/vercel-json.

### Exact remaining blockers
- **Service owner:** `takatak.ca` still returns HTTP 503 for all 18 final destinations. The separate `takatakca/takatak-v1` owner must restore the destination service before 18/18 final HTTP 200/content/loop/served-SHA certification.
- **Matt / issue #7:** no A/B decision is recorded; must decide keep old bilingual site vs retire by redirect and confirm signup/university mappings and 307 vs 308. No choice inferred.
- **Preview access:** Vercel SSO blocks unauthenticated HTTP checks; no bypass or account change attempted.
- Issue #5 remains separate; no backend/auth/OTP work was taken.

No merge, production deploy, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---


## Cycle 16 — 2026-12-14 06:20 EST — extended live query preservation edge matrix

### Exact PR Preview / PR state
- PR #9 remains OPEN / DRAFT / mergeable / unmerged; exact current HEAD before this docs-only note: `f32882ae1d2788ee4a2096728cff304352402e7e`; base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`.
- Exact-HEAD Vercel Preview `dpl_2b7HbFf1uYT5m2BsqFi9jKNi3Av6` is READY for `f32882ae1d2788ee4a2096728cff304352402e7e`: ESLint passed, Next.js 15.5.29 compiled, 19/19 static pages, 65/65 tests, zero failures/skips/cancellations, deployment completed.
- Preview route HTTP requests remain gated by Vercel SSO: unauthenticated GETs returned 302 to `vercel.com/sso-api`; recorded as SKIP, no bypass credential used.

### Independent live query-string checks
- Extended the separate read-only workflow `.github/workflows/legacy-alias-query-probe.yml` on branch `probe/legacy-alias-query-20261214`, commit `19288d09c87ec523828c42ac2c73537945facac2`.
- Run `49274350645`, job `151600486156`, completed SUCCESS. Eleven first-hop GET-only checks all returned HTTP 307 and the expected Location (11/11, zero mismatches). The test does not follow the unavailable final destinations.
- Coverage: baseline hosting/login/privacy/university/unknown routes; missing trailing slash; repeated query keys and their order; empty and valueless fields; nested percent-encoded reserved delimiters; repeated values on university and catch-all routes.
- Observed canonicalization: `q=two+words` is emitted in Location as `q=two%20words`; a literal plus encoded as `%2B` remains `%2B`. The expected assertion explicitly records this normalization. The preceding attempt `49274238538` correctly exposed the raw-byte difference; it was not counted as a pass.
- No runtime/config/destination change. Query probe is isolated workflow-only.

### Live alias and remaining gates
- Latest route probe `49273791082` / job `151598548906`: 18/18 original first hops 307 + exact Location; 18/18 final destinations HTTP 503 at `takatak.ca`; uppercase fallback checks 4/4 to the catch-all root.
- Exact blocker: separate `takatakca/takatak-v1` owner must restore `takatak.ca` before 18/18 final HTTP 200/content/loop/served-SHA certification.
- Exact owner gate: Matt must decide issue #7 (keep old bilingual site or retire by redirect) and explicitly confirm signup/university mapping plus 307 vs 308. No choice inferred.
- Preview SSO gate remains; no auth bypass or settings change attempted. Issue #5 remains separate.

No merge, production deployment, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---



## Cycle 17 — 2026-12-14 06:25 EST — malformed-path and redirect-origin security probe

### Exact-HEAD Preview / PR state
- PR #9 remains OPEN / DRAFT / mergeable / unmerged. Parent HEAD before this docs-only update: `b3f733347b190724acbc57a237d02f04adb5d748`; base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`.
- Exact-HEAD Vercel Preview for `b3f733347b190724acbc57a237d02f04adb5d748`: deployment `dpl_7pAxoHpp2bvoEkbJKB8ofvB4E4YP`, READY. Logs: ESLint passed, Next.js 15.5.29 compiled, 19/19 static pages, 65/65 tests, zero fail/skip/cancel. This docs-only note will create a new exact-HEAD Preview.
- Preview route HTTP checks remain blocked by Vercel SSO (302 to `vercel.com/sso-api`); no bypass attempted.

### Independent malformed-path / open-redirect probe
- New isolated workflow branch `probe/legacy-alias-path-hardening-20261214`, final workflow commit `420490f1fb7632fccf8ba9f2dc78b71b11fdaa09`.
- Run `49275160952`, job `151603293563`, completed SUCCESS. Ten unusual-path GETs were tested without following redirects; zero off-origin or ambiguous redirect locations.
- Three dot-segment variants (`/../login/`, `/%2e%2e/login/`, `/%2E%2E/login/`) returned HTTP 400 with no redirect.
- Encoded slash/backslash, nested encoding, encoded scheme delimiters, and traversal-like paths redirected to the fixed primary origin `https://takatak.ca/`.
- Protocol-relative-looking path `//evil.example/path` received HTTP 308 with root-relative Location `/evil.example/path`; that is same-origin when resolved by the browser, not an external `//evil.example` Location. The initial assertion was too strict because it rejected all relative Location values; it failed safely, was corrected to accept a single-root-slash relative path while still rejecting `//host` and non-primary absolute origins, then the full 10/10 run passed. No external redirect observed.
- This is a read-only first-hop check against the legacy Vercel alias; no target redirect was followed.

### Query preservation and remaining gates
- Query edge workflow run `49274350645` / job `151600486156`: 11/11 first-hop 307 + expected Location. Duplicate keys/order, empty and valueless fields, no trailing slash, nested encoded delimiters and university/catch-all paths checked. `+` space canonicalizes to `%20`; literal plus `%2B` remains `%2B`.
- Latest full alias probe `49273791082` / job `151598548906`: 18/18 first hops 307 + exact Location; 18/18 final destinations HTTP 503; uppercase fallback 4/4. No new downstream availability claim.
- Exact blocker: separate `takatakca/takatak-v1` owner must restore `takatak.ca` before final 18/18 HTTP 200/content/loop/served-SHA certification.
- Owner gate: Matt must decide issue #7 (keep old bilingual site or retire by redirect), confirm signup/university mapping and 307 vs 308. No decision inferred.
- No merge, production deployment, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---



## Cycle 18 — 2026-12-14 06:27 EST — cross-repository legacy route compatibility audit

### Sources and confidence
- Read-only current `takatakca/takatak-v1` main: `d807861abd15748d081d37f6f33cae568382ae65`; recursive App Router tree was complete (`truncated=false`). Read-only legacy app source: `takatakca/takatak` main `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`.
- This is source-level route existence/flow evidence only; `takatak.ca` still returns HTTP 503 on the latest 18 final destinations, so no V1 route was certified live.

### Route compatibility findings (no changes made)
| Legacy path | Current redirect target | V1 source finding | Assessment |
|---|---|---|---|
| `/hosting`, `/domain`, `/checkout`, `/login` | same path | Corresponding public App Router pages exist | Source route exists |
| `/signup` | `/signup/` | V1 `/signup` calls `redirect("/register")`; the six-line redirect does not forward `searchParams`. V1 `/register` accepts and sanitizes `next`. | Extra hop; `next` query can be dropped. Direct `/register/` mapping is a candidate only; owner approval required. |
| `/otp` | `/login/` | V1 has a dedicated `/otp` email-code entry page. Legacy `/signup` and `/login` both route users to `/otp` after requesting a code. | Current mapping bypasses the code-entry route; candidate target `/otp/` requires owner approval and runtime verification. |
| `/dashboard` | `/dashboard/` | V1 dashboard exists; dashboard layout redirects unauthenticated users to `/login`. | Source route exists, authenticated gate expected. |
| `/invoices` | `/dashboard/invoices/` | V1 route exists and calls `requireWorkspacePermission("manage_settings", "/dashboard/invoices")`. | Source route exists but requires workspace permission. |
| `/privacy&policy` | `/privacy/` | V1 privacy policy page exists with canonical `/privacy`. | Source route exists. |
| `/privacymanager` | `/privacy-manager/` | V1 privacy-manager page exists with canonical `/privacy-manager`. | Source route exists. |
| `/university/*` | `/` | Legacy `/university` is a ProtectedRoute area (Activities, Calendar, Summary, Waitlist, Documents, Transactions, Profile); course-a has an exam landing page. V1 has no public `/university` route. V1 `/dashboard/academy` is a different learning-hub page under authenticated dashboard; it depends on `TAKATAK_ACADEMY_URL` for its external link. | No equivalent public destination found; homepage fallback loses route intent. Requires owner/product decision. |

### Exact files inspected
- Legacy: `src/app/otp/page.jsx`, `src/app/signup/page.jsx`, `src/app/login/page.jsx`, `src/app/university/page.jsx`, `src/app/university/course-a/page.jsx`.
- V1: `src/app/(website)/signup/page.tsx`, `src/app/(website)/register/page.tsx`, `src/app/(website)/otp/page.tsx`, `src/app/dashboard/layout.tsx`, `src/app/dashboard/invoices/page.tsx`, `src/app/dashboard/academy/page.tsx`, `src/app/privacy/page.tsx`, `src/app/(website)/privacy-manager/page.tsx`, plus `next.config.ts` and `vercel.json`.
- V1 `vercel.json` contains cron definitions only; the relevant host redirects are in `next.config.ts` and are scoped to `review.takatak.ca`.

### Owner gate / next action
- Matt must decide issue #7: keep the bilingual legacy site or retire it; if retiring, explicitly approve signup and OTP remapping, university fallback/target, and 307 vs 308. No route mapping was changed.
- Separate V1 owner must restore `takatak.ca` (18/18 final HTTP 503) before live route/content/loop/served-SHA certification.
- Preview HTTP route checks remain gated by Vercel SSO 302; no bypass attempted.
- No merge, production deployment, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---



## Cycle 19 — 2026-12-14 06:30 EST — legacy login return parameter contract

### Fresh evidence
- PR #9 parent HEAD at this audit: `c58d310f722e90c451db94f61f1e2e7ba853bd69`, base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; OPEN / DRAFT / mergeable / unmerged, 31 ahead / 0 behind, five changed files.
- Exact-HEAD Vercel Preview `dpl_CzY2vU1yKWkhdayFpi5suDqbyu3e` READY on `c58d310...`; ESLint/build passed, Next.js 15.5.29, 19/19 static pages, 65/65 tests, zero fail/skip/cancel; deployment completed.
- Extended isolated GET-only query workflow branch `probe/legacy-alias-query-20261214`. Commit `e188f3d5d3d6be2bd26dbd5c907d8acac9d4aaab`, run `49275823389`, job `151605616965`: **12/12** first-hop HTTP 307 + exact expected Location, without following the downstream destination. Added the exact old-flow query `/login/?redirect=%2Fcheckout%2F`; observed Location is `https://takatak.ca/login/?redirect=%2Fcheckout%2F`. Corrected the workflow summary count from 11/11 to 12/12 and reran successfully.
- Latest confirmed downstream availability evidence is still 18/18 final destinations HTTP 503 on `takatak.ca`; no new follow-through probe was made. Exact Preview HTTP requests remain protected by Vercel SSO (302); no bypass attempted.

### Cross-origin login return contract (source audit, read-only)
- Legacy `ProtectedRoute.jsx` stores `redirectAfterLogin` in sessionStorage and sends `/login?redirect=<pathname>`; legacy `otp/page.jsx` reads the `redirect` query or that sessionStorage value after OTP. Legacy `login/page.jsx` itself pushes `/otp` without forwarding the query; the legacy sessionStorage key carries the path within the old origin.
- After the 307, the browser is on a different origin (`takatak.ca`), so the old Vercel origin's sessionStorage is not shared with V1. The exact `redirect` query is preserved by the 12/12 live first-hop probe, but V1's `EmailGoogleAuthForm` reads only `searchParams.get("next")` and sanitizes that value; V1 `OtpForm` and `/auth/callback` likewise use only `next`. With `redirect` but no `next`, V1's sanitizer fallback is `/dashboard`. Therefore the old `redirect=/checkout/` return intent is not carried into the V1 OTP/OAuth flow by the current source contract.
- V1 `/checkout` is now public for domain/hosting plans; sign-in is gated only for marketplace package-order submission. This differs from the legacy `/checkout` page, which is wrapped in `ProtectedRoute`. The desired migrated behavior needs an owner/product decision rather than silently restoring the old auth gate.
- Safe candidate, **not applied**: either teach V1 login to accept `redirect` as a legacy alias for `next` only after passing it through `sanitizeNextPath`, or approve a mapping/flow change that uses the V1 `next` contract. Do not accept absolute or protocol-relative destinations. V1 is a separate owner-controlled repository and was not modified.

### Exact source references
- Legacy `ProtectedRoute`: https://github.com/takatakca/takatak/blob/582116ec14ef4cf6eb9dc5e95046cd7df9984b69/src/app/components/ProtectedRoute.jsx
- Legacy login / OTP / checkout: https://github.com/takatakca/takatak/blob/582116ec14ef4cf6eb9dc5e95046cd7df9984b69/src/app/login/page.jsx ; https://github.com/takatakca/takatak/blob/582116ec14ef4cf6eb9dc5e95046cd7df9984b69/src/app/otp/page.jsx ; https://github.com/takatakca/takatak/blob/582116ec14ef4cf6eb9dc5e95046cd7df9984b69/src/app/checkout/page.jsx
- V1 login contract / sanitizer / OTP / callback / checkout: https://github.com/takatakca/takatak-v1/blob/d807861abd15748d081d37f6f33cae568382ae65/src/components/auth/email-google-auth-form.tsx ; https://github.com/takatakca/takatak-v1/blob/d807861abd15748d081d37f6f33cae568382ae65/src/lib/security/safe-redirect.ts ; https://github.com/takatakca/takatak-v1/blob/d807861abd15748d081d37f6f33cae568382ae65/src/components/auth/otp-form.tsx ; https://github.com/takatakca/takatak-v1/blob/d807861abd15748d081d37f6f33cae568382ae65/src/app/auth/callback/route.ts ; https://github.com/takatakca/takatak-v1/blob/d807861abd15748d081d37f6f33cae568382ae65/src/app/(website)/checkout/page.tsx

### Blockers / safety
- Matt / issue #7: decide retain the bilingual legacy site or retire it; if retiring, approve signup/OTP/university targets and 307 vs 308. No route config changed.
- Matt / issue #5: choose auth/backend architecture, historical-account disposition, and authorize a test account/environment for OTP → checkout → dashboard. No auth request or E2E attempt made.
- Separate V1 service owner: restore `takatak.ca` before final 18/18 HTTP 200/content/loop/served-SHA certification.
- No V1/backend/Coolify/database write, no DNS/config/runtime change, no merge or production deploy, no email/external send, no purchase/payment, no reset or logout.


## Cycle 20 — 2026-12-14 06:32 EST — Option A legacy-site action/link readiness audit

### Exact-HEAD Preview / PR state
- PR #9 remains OPEN / DRAFT / mergeable / unmerged. Parent HEAD: `4512b189756aec3eaab071f468a9efb2dcad56cc`; base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`.
- Previous exact-HEAD Preview `dpl_CzY2vU1yKWkhdayFpi5suDqbyu3e` READY on `c58d310f722e90c451db94f61f1e2e7ba853bd69`: ESLint passed, Next.js 15.5.29 compiled, 19/19 static pages, 65/65 tests, zero fail/skip/cancel. Current docs HEAD `4512b189756aec3eaab071f468a9efb2dcad56cc` has exact-HEAD Preview `dpl_8ZE9qYhU7pon9HUuy1c47gbYri2Q` QUEUED; not claimed as built.

### Legacy Option A source audit (read-only)
- Legacy repository main: `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; no source file changed.
- `src/app/components/home/Homechoose.jsx`: 10 `<button>` elements, zero `onClick` attributes, zero `href` attributes, zero forms and zero anchors. Basic Domain Search/Transfer (lines 350–355), Pro Bundle Choose Pro/Details (384–389), and Portfolio Manager Talk to Sales/Compare (418–423) are rendered as inert buttons.
- `src/app/privacymanager/page.jsx`: 76 active literal `href="#"` anchors. Rights/contact sections include placeholders for access, correction, consent withdrawal, portability, objection, de-indexing, privacy contact and rights-exercise form.
- `src/app/privacy&policy/page.jsx`: eight active `href="#"` service cards (Today's Deals, Domain, Web Hosting, Mobile Apps, WordPress Hosting, SSL, website build, CRM/dashboard); one legal mailto link. Commented-out duplicate markup excluded from the count.
- Target V1 `src/components/website/privacy/PrivacyManagerView.tsx` at `d807861abd15748d081d37f6f33cae568382ae65` has internal links to `/dashboard/profile` and `/dashboard/notifications`, plus support mailto links; it describes rights but instructs users to request them by email rather than supplying dedicated self-service forms. Source-level comparison only; runtime is unavailable.
- Option A therefore has at least 10 inert CTAs and 84 active placeholder anchors across the three legacy components above. No action/navigation behavior was added.

### Owner / service gates
- Matt must decide whether to retain the bilingual legacy site or retire it. If retaining, the 10 inert buttons and 84 placeholders need an owner-approved action/link specification and FR/EN end-to-end verification before release.
- If retiring, the signup/OTP/university mapping and cross-origin login-return contract in Cycles 18–19 still need explicit owner approval.
- Separate `takatakca/takatak-v1` owner must restore `takatak.ca`: latest full alias probe `49273791082` still recorded 18/18 final destinations HTTP 503; first-hop mappings 18/18 correct and uppercase fallback 4/4.
- Preview HTTP route checks remain blocked by Vercel SSO 302; no bypass attempted.
- No merge, production deployment, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---



## Cycle 21 — 2026-12-14 06:34 EST — exact legacy redirect query canonicalization

### Exact current PR / Preview
- PR #9 current parent HEAD `6709526426b2f6f13aa107ff1728001cef6292f1`, base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; OPEN / DRAFT / mergeable / unmerged, 35 ahead / 0 behind, five files.
- Exact-HEAD Preview `dpl_DLvtdr16g3nRekVXabxvgKmfAg8r` READY on `6709526...`; ESLint and Next.js 15.5.29 build passed, 19/19 static pages, 65/65 tests, zero failures/skips/cancellations, deployment completed; combined Vercel status SUCCESS.

### Exact old login-return query — GET only
- Isolated workflow branch `probe/legacy-alias-query-20261214`, final commit `92540ec9a77df559b7c6e865d36de97da17aec8b`, run `49276683598`, job `151608551144`: **13/13** first-hop HTTP 307 + expected Location, zero mismatches; no downstream target followed.
- Both encoded `/login/?redirect=%2Fcheckout%2F` and the exact raw legacy form `/login/?redirect=/checkout/` passed. Vercel canonicalizes raw slashes in the query value to `%2F`, so the raw request's Location is `https://takatak.ca/login/?redirect=%2Fcheckout%2F`. The initial byte-for-byte raw-slash expectation failed; the assertion was corrected to this observed canonical form, and the final full 13/13 run passed.
- This proves the alias's first-hop preserves the semantic `redirect=/checkout/` value. It does not prove V1 consumes it or that the destination is available. The Cycle 19 source finding remains: V1 login/OTP/callback consume `next`, not `redirect`; V1 fallback is `/dashboard`; legacy sessionStorage does not cross the origin boundary. No V1 source or route mapping changed.

### Remaining owner/service gates
- Matt / issue #7: choose keep bilingual legacy site or retire; approve signup/OTP/university destinations and 307 vs 308. If retaining, Cycle 20 found 10 inert buttons and 84 active placeholder anchors needing an owner-approved action/link spec and FR/EN E2E.
- Matt / issue #5: choose auth/backend architecture, historical-account disposition and authorize an OTP → checkout → dashboard test account/environment. No OTP request or auth E2E run.
- Separate V1 service owner: restore `takatak.ca`; latest followed-route probe still showed 18/18 final HTTP 503. Exact Preview HTTP checks remain gated by Vercel SSO 302.
- No merge, production deployment, DNS, V1/backend/Coolify/database mutation, email/external send, purchase/payment, reset or logout.


## Cycle 22 — 2026-12-14 06:35 EST — fresh live alias availability recheck

### Exact PR / Preview state
- PR #9 remains OPEN / DRAFT / mergeable / unmerged. Parent HEAD `1bbc72d60f8f53a90f3e7491161fdf6cfab6292a`; base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; 38 ahead / 0 behind; five changed files.
- Exact-HEAD Preview for `6709526426b2f6f13aa107ff1728001cef6292f1` was READY: ESLint/Next.js 15.5.29 pass, 19/19 static pages, 65/65 tests, zero fail/skip/cancel. New current docs HEAD `1bbc72d60f8f53a90f3e7491161fdf6cfab6292a` Preview `dpl_4ZwnJM3GqAA79MKW2xYsryxwcdXK` is QUEUED at note time.

### Fresh live route evidence
- Updated isolated GET-only workflow to target the exact Preview `https://takatak-1b7g251tz-takatakcas-projects.vercel.app`; workflow commit `0e16febc8f9e50160a10e723a35ba6f9ba0522e3`.
- Run `49276828334`, job `151609047952`, completed FAILURE solely because final destinations are unavailable:
  - 18/18 original paths returned first-hop HTTP 307 with exact expected Location.
  - 18/18 final targets returned HTTP 503 on `takatak.ca`.
  - Uppercase fallback checks: 4/4 passed (307 to root).
  - Exact Preview route checks: SKIP because Vercel SSO returned HTTP 302; no bypass credentials used.
- No final target returned HTTP 200; content, loop and served-SHA certification remain impossible until the downstream service is restored.

### Other checks / owner decisions
- Latest query matrix in Cycle 21: 13/13 exact first-hop HTTP 307 + expected Location, including raw `redirect=/checkout/` canonicalized by Vercel to `redirect=%2Fcheckout%2F`; V1 consumes `next`, not legacy `redirect`.
- Malformed-path/open-redirect matrix: 10/10 same-origin/no-ambiguous redirects. Option A static source audit: 10 inert buttons and 84 active placeholder anchors; no actions implemented.
- Matt must decide issue #7 (retain bilingual legacy site or retire; approve signup/OTP/university mapping and 307 vs 308). Issue #5 separately blocks auth/OTP E2E until architecture, historical-account disposition and test account/environment are approved.
- Separate `takatakca/takatak-v1` owner must restore `takatak.ca`; no action in this repository can repair that independent service.
- No merge, production deployment, DNS, V1/Coolify/backend/database mutation, email/external send, purchase, reset or logout.

— ChatGPT

---



## Cycle 23 — 2026-12-14 06:37 EST — functional destination comparison for domain / hosting CTAs

### Read-only source evidence
- Legacy main `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; V1 main `d807861abd15748d081d37f6f33cae568382ae65`. No source files changed in either repository.
- Legacy `src/app/domain/page.jsx` has a live link to `/checkout`, but its Upmind domain-search widget is commented out; the page's FAQ claims a smart search tool but does not provide an active search form. The legacy domain route is therefore informational + protected checkout, not a working search tool.
- V1 `src/app/(website)/domain/page.tsx` renders `CategorySalesPage(categoryKey="domains")`. Its primary CTA opens `DomainSearchDialog` → `DomainSearchOverlay`, which submits a domain search and navigates to the live availability/price search on `/checkout`; it shows a managed request fallback if the live registration layer is unavailable. This is a source-level candidate for the legacy Search CTA if Matt chooses migration/retirement.
- V1 domain category's secondary CTA currently points to `/marketplace/post-project`; pricing lists a transfer tier, but the audited category page/overlay does not establish a dedicated transfer-in workflow. Do not map legacy Transfer to an assumed route.
- Legacy `src/app/hosting/page.jsx` has an active `/checkout` link and an inert “Let’s have a chat” button (no handler). V1 `/hosting` uses the same category sales component; its secondary CTA uses the shared `CtaButton` chat action which calls `openLiveChat`. Candidate for the legacy chat CTA only if the owner approves the mapping.

### Exact PR / live state
- PR #9 parent HEAD `b17ec629af914806c12afe9ae8cad639ac52542f`, base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; OPEN / DRAFT / mergeable / unmerged, 39 ahead / 0 behind, five files.
- Exact-HEAD Vercel Preview `dpl_EPJbqBVgUcrugy9wFCueHmVjFutx` READY: ESLint/Next.js 15.5.29 passed, 19/19 static pages, 65/65 tests, zero fail/skip/cancel; combined status SUCCESS.
- Fresh live route run `49276828334` / job `151609047952`: 18/18 first-hop 307 + exact Location, 18/18 final destinations HTTP 503, uppercase fallback 4/4. Exact Preview HTTP requests were SKIP because Vercel SSO returned 302; no bypass used.
- Query matrix `49276683598`: 13/13 first-hop checks; raw `redirect=/checkout/` canonicalized to `redirect=%2Fcheckout%2F`. Malformed-path origin checks remain 10/10. No downstream destination was certified.

### Owner gate / safety
- Matt / issue #7 must choose keep the bilingual site or retire it; if keeping, approve the Search/Transfer/chat destinations and the 10 inert homepage buttons + 84 privacy placeholders; if retiring, approve redirect targets and 307 vs 308. No mapping inferred.
- Matt / issue #5 still owns auth architecture, historical-account disposition and test-account/E2E authorization.
- Separate V1 owner must restore `takatak.ca` before final 18/18 HTTP 200/content/loop/served-SHA certification.
- No merge, production deployment, DNS, V1/backend/Coolify/database mutation, email/external send, purchase/payment, reset or logout.


## Cycle 24 — 2026-12-14 06:39 EST — correction: V1 transfer request route exists

### Correction to Cycle 23
- V1 does have a dedicated public route `/transfert`: `src/app/(website)/transfert/page.tsx` renders `LegacyTransferRequestForm` in French and English. The form supports website only, domain only, or both; collects provider/contact/declared renewal date/email preference; validates consent; and submits to the existing `POST /api/public/website-requests` Lead Inbox intake.
- This is a **request for a managed transfer**, not an automatic registrar/site transfer: the page says no automatic changes and no payment; the form does not collect passwords, EPP codes or bank details, and it does not call registrar/DNS or create checkout. The candidate mapping for the legacy Transfer CTA is therefore `/transfert`, subject to Matt's approval—not `/marketplace/post-project`.
- Runtime caveat: V1's own `docs/00-LEGACY-HOST-TRANSFER-TRANSITION.md` says live Lead Inbox receipt is not confirmed; the last documented production audit on 2026-11-20 had `POST /api/public/website-requests` returning `503 not_enabled`. No request was submitted in this pass; no email or Lead Inbox notification was triggered. Current live intake remains unverified.
- Revised assessment: legacy /domain Search can map to V1 /domain's DomainSearchOverlay if approved; legacy Transfer can map to V1 /transfert request intake if approved and only after live Lead Inbox availability is independently proven. Neither route is changed in this PR.

### Exact PR / safety state
- PR #9 current HEAD at this correction: `bb2f478356abcc08fe6c960a1c77d8e9e99091ba`, OPEN / DRAFT / mergeable / unmerged. Exact Preview `dpl_J9H7aXw4EGRcdCPpUSzkR8QjZPp7` is BUILDING; parent `b17ec62` Preview was READY with 65/65.
- Matt / issue #7 still must choose A/B and approve the Search/Transfer/chat mapping or redirect set and 307/308. V1 service owner still must restore `takatak.ca` (latest 18/18 final HTTP 503); Vercel SSO still blocks unauthenticated Preview HTTP.
- No code change in V1 or legacy runtime, no form submission, no email, no payment, no registrar/DNS operation, no merge, production deployment, reset or logout.


## Cycle 25 — 2026-12-14 06:40 EST — final live probe + corrected CTA destination inventory

### Fresh live evidence
- GET-only run `49277319054`, job `151610752895`, tested the exact READY Preview parent `b17ec629af914806c12afe9ae8cad639ac52542f`: 18/18 legacy routes returned first-hop HTTP 307 + exact expected Location; 18/18 final destinations returned HTTP 503 on `takatak.ca`; uppercase fallback 4/4 passed. Exact Preview HTTP route checks were skipped because Vercel SSO returned HTTP 302; no bypass attempted. No route reached HTTP 200.
- Query/login-return matrix `49276683598`: 13/13; malformed-path origin matrix: 10/10. No further downstream probe until the separate target service is restored.

### Corrected destination inventory (read-only V1 source)
- Legacy Search candidate: V1 `/domain` → `CategorySalesPage` → `DomainSearchDialog/DomainSearchOverlay`, which launches availability/price search on `/checkout` and has a managed-request fallback.
- Legacy Transfer candidate: V1 public bilingual `/transfert` → `LegacyTransferRequestForm`; supports website/domain/both and posts a request to `POST /api/public/website-requests`. It is a request intake only, not an automatic registrar/site transfer; page/form explicitly state no payment and no DNS/registrar change. Do not confuse it with the V1 domain pricing tier or Marketplace CTA.
- Runtime caveat: V1 `docs/00-LEGACY-HOST-TRANSFER-TRANSITION.md` says live Lead Inbox receipt is not confirmed; last documented production audit (2026-11-20) recorded `503 not_enabled`. The workflow `Managed transfer intake (read-only quote)` is active and a source QA script exists, but no current-main run was surfaced in the commit workflow list; no form was submitted. No email/notification triggered.
- Legacy Hosting chat candidate: legacy `/hosting` button has no handler; V1 `/hosting` secondary CTA calls `openLiveChat`. Candidate only, no mapping applied.
- Correction to Cycle 23: a dedicated V1 `/transfert` request route **does** exist. Its live intake is not certified, and it does not perform the transfer automatically. Candidate mapping still requires Matt's approval.

### Exact PR / owner gates
- PR #9 HEAD at note time `9645f180e425b5e77bfb26fc6ad42b761a675695`, base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; OPEN / DRAFT / mergeable / unmerged, 45 ahead / 0 behind, five files. Exact Preview `dpl_8TNGL5FfAyQVec9DrJC6Y4ucnJNS` was BUILDING at note time; parent `b17ec62` Preview READY with 65/65.
- Matt / issue #7: choose keep bilingual site or retire it; approve Search → /domain, Transfer → /transfert, chat → V1 live chat (or alternatives), plus signup/OTP/university mapping and 307 vs 308. No choice inferred.
- Matt / issue #5: auth architecture, historical-account disposition and authorized OTP → checkout → dashboard test account/environment. Separate V1 owner: restore `takatak.ca` before 18/18 final HTTP 200/content/loop/served-SHA certification.
- No merge, production deployment, DNS, V1/backend/Coolify/database mutation, form submission, email/external send, purchase/payment, reset or logout.


## Cycle 26 — 2026-12-14 06:42 EST — correction transfert V1 + sonde Preview courante

- Correction du Cycle 23 : V1 a une route publique bilingue `/transfert` avec `LegacyTransferRequestForm`, pour site/domaine/les deux. Elle soumet une demande à `POST /api/public/website-requests`; elle ne réalise pas un transfert automatique, ne change pas DNS/registrar et ne prend aucun paiement. C'est la cible candidate du bouton legacy Transfer si Matt approuve.
- Le Lead Inbox live n'est pas certifié : `docs/00-LEGACY-HOST-TRANSFER-TRANSITION.md` indique que le dernier audit de production (2026-11-20) avait `503 not_enabled`. Le workflow QA et le script existent, mais aucun run main actuel n'a été trouvé dans la liste de runs du commit V1 `d807861...`. Aucun formulaire soumis, aucun lead créé, aucune notification/courriel.
- Correction owner-facing publiée à issue #7 : https://github.com/takatakca/takatak/issues/7#issuecomment-7697561951.
- Sonde du Preview exact parent `bb2f478...`: run `49277731121` / job `151612208407`; 18/18 premiers sauts HTTP 307 + Location exacte, 18/18 destinations finales HTTP 503, uppercase fallback 4/4; vérifications HTTP Preview SKIP car SSO 302. Sonde précédente sur `b17ec62`: run `49277319054` / job `151610752895`, mêmes résultats.
- PR #9 HEAD au checkpoint `64f5465e0c1e3ef1af7e92f852ca2704f609ee70`, base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; OPEN / DRAFT / mergeable / unmerged, 48 ahead / 0 behind, cinq fichiers. Preview exact `dpl_BQX9s5QZiYH5fQRdYgSrTwNqFLRU` en file d'attente; parent `9645f18` READY avec 65/65 tests.
- Candidats sous approbation Matt #7 : Search → V1 `/domain`; Transfer → V1 `/transfert` (demande seulement, Lead Inbox live à prouver); chat Hosting → V1 `openLiveChat`. Matt #5 garde les décisions auth/compte E2E. Propriétaire V1 doit rétablir `takatak.ca` avant certification finale.
- Aucun merge, déploiement production, DNS, mutation V1/backend/Coolify/base, formulaire, courriel/envoi externe, achat/paiement, reset ou déconnexion.


## Cycle 27 — 2026-12-14 06:45 EST — /transfert catch-all behavior verified

### Exact current PR / Preview
- PR #9 HEAD `d73e22367c030ce5d3bdc6d357b11c794d004c28`, base `582116ec14ef4cf6eb9dc5e95046cd7df9984b69`; OPEN / DRAFT / mergeable / unmerged, 51 ahead / 0 behind, five files.
- Exact-HEAD Vercel Preview `dpl_987i7xb77a9nXZbNRFDdhnaxzPuJ` READY. Logs: ESLint/build passed, Next.js 15.5.29, 19/19 static pages, 65/65 tests, zero fail/skip/cancel; combined status Vercel SUCCESS.

### Exact legacy alias behavior for transfer path
- Current branch `vercel.json` has 13 redirects, no explicit source/destination containing `transfert`; final catch-all is `/(.*) → https://takatak.ca/` (temporary 307). Main also has no explicit `transfert` rule.
- Isolated first-hop workflow branch `probe/legacy-alias-query-20261214`, commit `11d2995a95b50d2378c3b938faf6ca85c317c443`, run `49278477095`, job `151614798512`: **15/15** HTTP 307 + exact expected Location, zero mismatches. New checks prove both `/transfert` and `/transfert/` currently go to `https://takatak.ca/`, not `/transfert`.
- Therefore, if Matt chooses Option A and wants the legacy Transfer button to open the V1 request form, a relative `/transfert` link on the old alias is wrong. Use an absolute `https://takatak.ca/transfert` link or approve an explicit Vercel redirect rule; no such mapping was added.

### Related evidence / blockers
- V1 `/transfert` exists as a public bilingual request-only form for site/domain/both; no automatic transfer/payment/DNS/registrar action. Live Lead Inbox intake remains unverified (last documented production audit 2026-11-20: 503 not_enabled); no form submitted.
- Query/login-return matrix now 15/15, including encoded/raw `redirect=/checkout/`, slash canonicalization and the two transfer paths. Malformed-path origin checks 10/10.
- Latest full live route run `49277731121` / job `151612208407`: 18/18 first-hop 307 + exact Location, 18/18 final destinations HTTP 503, uppercase fallback 4/4; exact Preview HTTP checks skipped due Vercel SSO 302. No final HTTP 200.
- Matt / issue #7: choose A/B and approve Search/Transfer/chat mappings or redirects, plus signup/OTP/university and 307/308. Matt / issue #5: auth architecture, historical accounts, authorized E2E account. V1 service owner: restore `takatak.ca`.
- No merge, production deployment, DNS, V1/backend/Coolify/database mutation, form submission, email/external send, purchase/payment, reset or logout.


## Cycle 32–33 — 2026-12-14 07:02 EST — expanded live matrix, V1 origin observation and homepage CTA inventory

### Redirect verification — exact current alias
- Expanded isolated query workflow branch `probe/legacy-alias-query-20261214`, commit `3fc9bc386727b73e14d01d0c3a04495c68a649ed`, run `49281071317`, job `151623765551`: **28/28** first-hop HTTP 307 + exact Location assertions passed. The added cases cover all remaining explicit routes, deep university paths, repeated/encoded values, and external-looking `next`/`redirect` query values. Values remain opaque query parameters on the fixed `takatak.ca` origin.
- Expanded full live route probe branch `probe/legacy-alias-live-20261210`, commit `8797fc689d12fd53838686b17ee086e02c8840e1`, run `49281236900`, job `151624319091`: **36/36** tested paths returned first-hop HTTP 307 with the expected exact Location, including slashless/slash forms, `/transfert`, deep university paths and unknown paths. All **36/36** final destinations returned HTTP 503 at `takatak.ca`; uppercase fallback **4/4** passed; exact Preview HTTP checks were skipped due Vercel SSO HTTP 302 (no bypass attempted). Job failure is exclusively final-target availability.
- The 18 added route forms confirm that slashless paths are also handled as expected. `/transfert` and `/transfert/` remain catch-all to V1 root; no unapproved mapping was introduced.

### Independent V1 production health observation
- GET-only production observation run `49281241040`, job `151624332015`, and fresh run `49281329749`, job `151624625661`: both `GET /api/health` and `GET /api/health/ready` return HTTP 503; `X-TAKATAK-Release` is missing/unattested. Response is Coolify's 503 page identifying the application health check as failing / no available server.
- V1 main remains `d807861abd15748d081d37f6f33cae568382ae65`. Production deploy and artifact-validation workflow runs `49281142928` and `49281143005` were SKIPPED, so no live release SHA is proven. A separate V1 live-readiness branch and an auth-next redirect-matrix branch are active; neither was modified. V1 PR #515 is closed draft; no production deployment was attempted.

### Independent legacy CTA inventory — no owner decisions inferred
- Legacy homepage chain is `src/app/page.js → Homebar → Homechoose`; layout mounts `ClientNavbar → Navbar`. `LeadServices` and `Bottomhome` are commented out.
- `Homechoose.jsx` contains 10 active JSX button definitions (excluding the commented “Explore pricing” button), rendering **20 button instances** across hero, six Marketplace cards and Domain/Pro/Portfolio cards. None has an `onClick`, `href`, form action or navigation behavior.
- Navbar: Domain/Hosting are links; the other category options only select a search type. Generic non-Domain submit only logs to console; Domain uses the Upmind widget. “Today's Deals” is inert despite public V1 `/deals`; Cart is static.
- Public V1 candidates: Get Started → `/register`; Explore Marketplace → `/marketplace`; Domain Search → `/domain`; Hosting → `/hosting`; Mobile Apps → `/services/mobile-apps`; Local Listings → `/services/local-listings`; Deals → `/deals`.
- Partial/non-equivalent: Social Platform → `/services/social-media` (V1 availability `early`); VoIP → `/services/voip` (explicitly `planned`); Lead Finder → `/services/lead-generation` is FLEXS business lead generation, not a local-provider finder. `/marketplace/search` searches packages and `/freelancers` is a recruitment form.
- No V1 public service equivalent found for Dating, Cuba Travel or Property Management. Pro Bundle has no public one-to-one page (`/pricing` is generic; `ALL_IN_BUNDLE` is in an authenticated growth-pricing area). Portfolio Manager has no public one-to-one page (public `/seo` is a product sales page; actual `/dashboard/seo/portfolio` is access-gated).
- Transfer candidate remains absolute `https://takatak.ca/transfert` only; it is a managed request, not an automatic registrar transfer, and Lead Inbox live receipt is unverified. Relative `/transfert` on legacy alias still catches to V1 root.
- These are candidates for a possible Option A retention only. No code or destination mapping changed.

### Owner / server blockers and safety
- Separate V1 service owner must restore `takatak.ca` and produce a healthy exact served release SHA before final content/loop/SHA certification.
- Matt / issue #7 still controls Option A/B and ambiguous CTA/route destinations; issue #5 controls auth architecture, historical-account disposition and authorized OTP test account/environment.
- GitHub evidence: [PR #9 Cycle 32–33](https://github.com/takatakca/takatak/pull/9#issuecomment-7698115813), [issue #7 CTA inventory](https://github.com/takatakca/takatak/issues/7#issuecomment-7698114121), [issue #5 live blocker](https://github.com/takatakca/takatak/issues/5#issuecomment-7698114981).
- No merge, production deploy, DNS, V1/backend/Coolify/database mutation, form submission, email/external send, purchase/payment, reset or logout.

— ChatGPT

---



## Cycle 34 — 2026-12-14 07:04 EST — current-HEAD Vercel quota blocker

- Current PR #9 HEAD `9e84de710ab385ea4ee2973d5c05935e6b25d340`, OPEN / DRAFT / mergeable / unmerged, 56 ahead / 0 behind. This docs-only commit does not change redirect code or tests.
- Vercel combined status for `9e84de7` is FAILURE with target URL indicating `build-rate-limit`; no deployment was created for this SHA. No paid upgrade or repeated deploy attempt was made.
- Parent code HEAD `f5dd235894c468e6677fc1c0ec796f863a88429e` remains independently verified by exact Preview `dpl_DKiURqgvdb9L6v1YYvWxMygzV3mj`: READY, Next.js 15.5.29, 19/19 static pages, **66/66 tests**, zero fail/skip/cancel.
- Live route state unchanged: query matrix 28/28; 36/36 first-hop redirects correct, 36/36 final targets HTTP 503, uppercase 4/4; V1 `/api/health` and `/api/health/ready` HTTP 503 with missing `X-TAKATAK-Release`.
- GitHub note: https://github.com/takatakca/takatak/pull/9#issuecomment-7698176377
- This is a Vercel build quota blocker on a documentation-only follow-up, not a code/test regression. No upgrade/purchase, merge, production deployment, DNS/V1/backend/Coolify/database mutation, email, form, reset or logout.

— ChatGPT

---



## Cycle 35 — 2026-12-14 07:06 EST — DNS/TLS, Coolify 503 and independent auth matrix

### Root-cause narrowing (GET-only / no configuration access)
- Read-only V1 health run `49281329749` / job `151624625661`: `/api/health` and `/api/health/ready` both HTTP 503, text/html, no `X-TAKATAK-Release`. Body is Coolify's generic page: “This site is not available at the moment”; it lists domain/resource configuration or DNS, stopped/deploying/crashed app, and failing health check as possible causes. This is not V1's JSON readiness response.
- DNS/TLS run `49281562890` / job `151625428955`: A `31.220.96.134` matches the current V1 runbook's documented Coolify host; AAAA `2605:a144:2362:1936::1`. Certificate CN `takatak.ca`, Let's Encrypt YR1, valid 2026-10-16 through 2027-01-14. IPv4 requests reached `31.220.96.134` and returned the Coolify placeholder 503.
- IPv6 status is **unverified**, not failed: follow-up `49281840119` / job `151626397255` shows the GitHub runner itself has no IPv6 route (`RTNETLINK answers: Network is unreachable`); its `curl -6` exit 7 cannot assess the server's AAAA listener. No DNS changes.
- Existing scheduled run `49271294221` / job `151589935559` failed at `POST /api/cron/scheduler-claim` with HTTP 503 and exited before processing the scheduled routes. We did not manually trigger the scheduler.
- Coolify production deploy run `49280735641` was SKIPPED; no deployment request was sent. Owner/operator access is required to inspect the Coolify resource's domain attachment, app state/deployment logs, container health and DB/Supabase runtime configuration. No such access or change attempted.

### Independent auth-return work
- V1 draft PR [#618](https://github.com/takatakca/takatak-v1/pull/618), branch `test/auth-next-redirect-matrix-20261214`, head `f92798e3204c799eab4a5e213ac89923d4b969bd`: test-only same-origin `next` sanitizer matrix added to `scripts/auth-frontend-tests.ts` (safe paths, absolute/protocol-relative URLs, encoded slash/backslash, CRLF/NUL, malformed percent escapes, embedded schemes, login/register switch behavior and local fallback). No runtime auth code changed.
- CI run `49280779979`: Authentication tests step SUCCESS; 137/147 steps complete, webpack build active at last poll; overall CI still IN_PROGRESS. No OTP request, test account, email or external auth action.

### PR #9 / Vercel quota
- Current PR #9 HEAD `345c96f9e20528efb65cc1fbc462e641c47dad29`, OPEN / DRAFT / mergeable / unmerged. Its prior Cycle 34 records the Vercel free daily deployment cap: new docs-only HEAD could not get a Preview; no retry, paid upgrade or purchase. Code-bearing parent `f5dd235` Preview remains READY with 19/19 pages and 66/66 tests.
- GitHub live evidence: [Coolify 503 observation](https://github.com/takatakca/takatak-v1/actions/runs/49281329749), [DNS/TLS observation](https://github.com/takatakca/takatak-v1/actions/runs/49281562890), [IPv6 route qualification](https://github.com/takatakca/takatak-v1/actions/runs/49281840119), [scheduler failure](https://github.com/takatakca/takatak-v1/actions/runs/49271294221), [V1 auth test PR](https://github.com/takatakca/takatak-v1/pull/618).
- No merge, production deployment, DNS/Coolify/V1/backend/database mutation, form submission, email/external send, purchase/payment, reset or logout.


## Cycle 35 — 2026-12-14 07:09 EST — exact-head GitHub CI verification

- Added `.github/workflows/redirect-regression.yml` on PR branch `agent/tak-project-core-tests-20261214`, source HEAD `f2bddcb3b15a5630a582952209c5fe8e94f41986`. Workflow has read-only `contents: read`, Node 22, locked `npm ci`, ESLint and `npm test` (Next.js static export + Node regression suite); no secrets or deployment step.
- Exact branch push run `49282609169`, job `151629034421`: SUCCESS; Next.js 15.5.29 compiled, 19/19 static pages generated, export 2/2, **66/66 tests**, zero fail/cancel/skip. The source-SHA assertion passed with `VERCEL_GIT_COMMIT_SHA=f2bddcb3b15a5630a582952209c5fe8e94f41986`.
- PR merge-validation run `49282620202`, job `151629070891`: SUCCESS; same 66/66 result and build.
- This provides independent exact-HEAD code/build/test proof despite Vercel's current `build-rate-limit` status and no Preview deployment for newer docs-only commits. No paid upgrade attempted.
- Live production blocker unchanged: 36/36 first-hop redirects correct, 36/36 final destinations HTTP 503; V1 health/readiness HTTP 503, no release SHA.
- PR comment: https://github.com/takatakca/takatak/pull/9#issuecomment-7698309233
- PR #9 remains OPEN / DRAFT / unmerged. No production, DNS, V1/backend/Coolify/database mutation, email/external send, purchase/payment, form submission, reset or logout.

— ChatGPT

---



## Cycle 36 — 2026-12-14 07:10 EST — V1 auth test suite complete + exact-head redirect CI green

### Legacy redirect PR
- PR #9 current HEAD `e488816e73c642d8e4ff258ca336fc3e389084ea`, OPEN / DRAFT / mergeable / unmerged, 62 commits ahead of main. Difference from the code/test-validated commit `f2bddcb3b15a5630a582952209c5fe8e94f41986` is documentation-only (WORKLOG, audit, handoff).
- The independent `.github/workflows/redirect-regression.yml` ran on exact tested commit `f2bddcb`: PR run [49282620202](https://github.com/takatakca/takatak/actions/runs/49282620202) and push run [49282609169](https://github.com/takatakca/takatak/actions/runs/49282609169) both SUCCESS. ESLint passed; static export 19/19 pages, export 2/2; **66/66 regression tests passed, 0 failed**; source-SHA assertion passed.
- Vercel daily free deployment cap still prevents a Preview for later docs-only HEADs; no paid upgrade/retry. Code-bearing parent `f5dd235` exact Preview remains READY 66/66.

### Independent V1 auth-return workstream complete
- V1 PR [#618](https://github.com/takatakca/takatak-v1/pull/618) is READY FOR REVIEW, OPEN / unmerged, head `f92798e3204c799eab4a5e213ac89923d4b969bd`, one test file only.
- Full V1 CI [49280779979](https://github.com/takatakca/takatak-v1/actions/runs/49280779979) SUCCESS, **148/148 steps**. Auth sanitizer matrix reports **23/23 PASS** (safe local paths, hostile external/encoded inputs, login/register switch rejection, custom local fallback). No runtime auth code changed.
- This independent engineering/test task is complete and ready for human review; OTP → checkout/dashboard E2E remains blocked by live Coolify 503 and the separate auth/test-account decision.

### Live production state / safety
- Last GET-only probes still show V1 /api/health and /api/health/ready HTTP 503 Coolify HTML with no release SHA; A record 31.220.96.134 matches the runbook and TLS is valid; IPv6 remains unverified because the GitHub runner has no IPv6 route. Scheduler claim failed HTTP 503 before scheduled work; Coolify deploy workflow skipped.
- No merge, production deployment, DNS/Coolify/V1/backend/database mutation, scheduler rerun, form submission, email/external send, purchase/payment, reset or logout.

— ChatGPT


## Cycle 39 — 2026-12-14 08:07 EST — exact-HEAD Preview READY; fresh GET-only rerun queued

### Canonical state and code validation
- Re-read the canonical GitHub notes (WORKLOG.md, this audit, and docs/HANDOFF_STATUS_TASK_QUEUE.md) and the canonical Google Drive journal before continuing.
- PR [#9](https://github.com/takatakca/takatak/pull/9) remains OPEN / DRAFT / mergeable / unmerged on agent/tak-project-core-tests-20261214; checkpoint HEAD 6806d35b79bdf2092072942c7bb1821079fccc09.
- Compare from code/test-validated commit f2bddcb3b15a5630a582952209c5fe8e94f41986 to this HEAD: 5 commits ahead / 0 behind, and only three documentation files changed (WORKLOG.md, docs/HANDOFF_STATUS_TASK_QUEUE.md, docs/TAK-PROJECT-CORE-AUDIT-2026-12-14.md). No redirect code, tests, or runtime configuration changed.
- Exact-HEAD GitHub Actions [run 49289100490](https://github.com/takatakca/takatak/actions/runs/49289100490), job 151651522732: SUCCESS; ESLint and static export/build passed; 66/66 regression tests passed, 0 failed / skipped / cancelled.
- Vercel exact-HEAD Preview deployment [dpl_6cE9ALSt69jFmJRjsKizYWUEmaYN](https://vercel.com/takatakcas-projects/takatak/6cE9ALSt69jFmJRjsKizYWUEmaYN) is READY, URL https://takatak-fic77oyr8-takatakcas-projects.vercel.app, exact commit 6806d35b79bdf2092072942c7bb1821079fccc09. This supersedes the earlier note that the newer docs-only HEAD had no Preview due to the free daily deployment cap; the cap is not currently blocking this exact SHA.
- Unauthenticated HTTP reading of the exact current Preview URL was not accessible through the available web reader; this is not an HTTP status. No SSO/protection bypass or account change was attempted. The existing probe workflow's Preview leg still references an older deployment URL, so it does not certify this current Preview.

### Fresh live probe and production result
- The latest completed public GET-only matrix remains run [49281236900](https://github.com/takatakca/takatak/actions/runs/49281236900), attempt 2, job 151650395433, at 07:42 EST: 36/36 first hops HTTP 307 with exact expected Location; uppercase fallback 4/4 PASS; all 36/36 followed destinations HTTP 503 at takatak.ca.
- One rerun of that existing read-only job was requested at 08:07 EST. Run 49281236900 attempt 3 / job 151665874787 is QUEUED at the latest check; no new live result is claimed.
- Inspected workflow .github/workflows/legacy-alias-live-probe.yml on branch probe/legacy-alias-live-20261210, blob a3abdbab1deccc494c937d165f275adaf93ed075: permissions contents: read; only curl GET requests against the alias, followed targets, uppercase fallbacks and a Preview URL; no secrets, forms, deployment, or mutation step.
- Latest separate V1 health evidence remains GET-only run [49281329749](https://github.com/takatakca/takatak-v1/actions/runs/49281329749): /api/health and /api/health/ready both HTTP 503 Coolify HTML, no X-TAKATAK-Release. DNS/TLS run [49281562890](https://github.com/takatakca/takatak-v1/actions/runs/49281562890) recorded A 31.220.96.134 matching the V1 runbook and a Let's Encrypt certificate valid through 2027-01-14; IPv6 remains unverified from the runner. No DNS change.
- The available web reader also could not access https://takatak.ca/api/health or /api/health/ready; that tool response is not a new HTTP result and does not replace the GitHub runner evidence.

### Remaining blockers and next action
- V1/Coolify service owner: inspect the resource-domain attachment, application/container state and deployment logs, health-check configuration, and runtime DB/Supabase configuration; restore a healthy V1 release and expose an attested served SHA. The generic Coolify page does not prove which underlying cause is responsible.
- Matt / issue #7: decide whether to retain the bilingual legacy site or retire it by redirects; if redirecting, approve ambiguous signup/OTP/university destinations and temporary 307 vs permanent 308. No choice or CTA mapping is inferred.
- Matt / issue #5: decide auth architecture and historical-account disposition, and authorize a test account/environment before OTP → checkout → dashboard E2E. This separate decision gate remains open.
- Independent homepage CTA inventory is complete and documented; the separate V1 auth sanitizer test PR #618 is already complete and was not duplicated or modified.
- Next safe step: inspect attempt 3 only after job 151665874787 leaves QUEUED; once the V1 owner restores a healthy release, rerun the 36-route GET-only matrix and require HTTP 200, correct final content, no redirect loops, and an attested served SHA.
- No merge, production deployment, DNS/Coolify/V1/backend/database mutation, form submission, email or external message, purchase/payment, reset, logout, or account change.

## Cycle 40 — 2026-12-14 08:13 EST — correction to Preview attribution / current live queue

### Corrected deployment identity
- PR #9 checkpoint before this note-only correction: `4952e95c71cc80a67c56785bf90ed2a2707448ac`, OPEN / DRAFT / mergeable / unmerged. No runtime source or redirect/test changes were made in the intervening notes commits.
- **Correction:** Vercel deployment [dpl_6cE9ALSt69jFmJRjsKizYWUEmaYN](https://vercel.com/takatakcas-projects/takatak/6cE9ALSt69jFmJRjsKizYWUEmaYN) belongs to commit `15502932da8bad1b2c39de6e94807231c6af09eb`, not `6806d35`. The deployment API returns source SHA `15502932...`, branch `agent/tak-project-core-tests-20261214`, state READY, target=null (Preview). Its build log confirms `npm run lint && npm test`, Next.js 15.5.29, 19/19 static pages and export 2/2.
- A Vercel branch-filtered deployment listing after 2026-12-14 13:10 UTC returned no deployments for `6806d35` or `4952e95c71cc80a67c56785bf90ed2a2707448ac`. Exact-current-HEAD Preview is therefore NOT established; only the parent SHA `15502932` Preview is READY. The earlier Cycle 39 sentence attributing dpl_6cE9 to `6806d35` is superseded by this correction.
- PR merge-validation run [49289100490](https://github.com/takatakca/takatak/actions/runs/49289100490), job `151651522732`, passed 66/66 on the PR merge ref before the subsequent documentation-only commits. There is no separate push workflow run for those docs-only commits.

### Current live queue
- Latest completed live alias probe: [49281236900](https://github.com/takatakca/takatak/actions/runs/49281236900), attempt 2 / job `151650395433`: 36/36 first-hop HTTP 307 with exact Location, 36/36 final HTTP 503, uppercase fallback 4/4 PASS.
- One read-only attempt 3 was already queued by the preceding cycle: job `151665874787` is still QUEUED at this check. No new result is claimed; no duplicate rerun was launched.
- V1 health remains GET-only run [49281329749](https://github.com/takatakca/takatak-v1/actions/runs/49281329749): both health endpoints HTTP 503 Coolify HTML, no `X-TAKATAK-Release`. Root cause remains unproven; V1/Coolify owner must inspect resource-domain attachment, app/container state, health-check and runtime logs.
- Matt #7 and #5 remain owner gates. No decision is present in the latest issue comments.

### Safety / next action
No merge, production deploy, DNS/Coolify/V1/backend/database mutation, form, email/external send, purchase/payment, reset, logout, account change or SSO bypass. Inspect queued job `151665874787` only after it completes; after V1 recovery, require 36/36 final HTTP 200, correct content, no loops and attested served SHA. Keep PR #9 DRAFT/unmerged pending Matt's decisions.

— ChatGPT


## Cycle 41 — 2026-12-14 08:16 EST — latest live attempt and V1 health-check dependency

### Redirect project: newest measured result
- PR #9 checkpoint before this documentation-only update: `7b13b161a2df0357f59ddc92391da79708c7bc70`, OPEN / DRAFT / mergeable / unmerged. No redirect code, tests or runtime configuration changed.
- Latest live alias attempt 3, run [49281236900](https://github.com/takatakca/takatak/actions/runs/49281236900), job `151665874787`, COMPLETED FAILURE. Runtime log confirms 36/36 first-hop HTTP 307 with exact Location, zero first-hop/Location mismatches, 36/36 final-target HTTP 503, and uppercase fallback 4/4 PASS. The failures are exclusively final-target status.
- Vercel Preview [dpl_6cE9ALSt69jFmJRjsKizYWUEmaYN](https://vercel.com/takatakcas-projects/takatak/6cE9ALSt69jFmJRjsKizYWUEmaYN) is READY for parent SHA `15502932da8bad1b2c39de6e94807231c6af09eb`, target=null. The branch-filtered deployment listing after 13:10 UTC returned no Preview for later docs-only commits `6806d35`, `4952e95` or `7b13b16`; exact current-HEAD Preview is not established. SSO 302 blocks Preview route checks.
- PR merge-validation run [49289100490](https://github.com/takatakca/takatak/actions/runs/49289100490), job `151651522732`, passed 66/66 on the PR merge ref before subsequent docs-only commits. No separate push workflow run exists for the later docs-only commits.

### Related V1/Coolify dependency — source evidence, not a proven root cause
- Current V1 main is `74b314a9d75b6689cd91802dc37adf5af0a834c5`. Read-only source readback: `scripts/container-healthcheck.cjs` still calls `/api/health/ready`; the route returns HTTP 503 unless PostgreSQL and Supabase checks are `ok`. This creates a plausible liveness/readiness coupling that could make a live container unhealthy during dependency outage, but the generic public Coolify 503 does not prove this is the actual cause.
- Existing V1 PR [#603](https://github.com/takatakca/takatak-v1/pull/603) is OPEN / DRAFT / unmerged, head `94fd9708d7a874cf43d8dc637e2b945a38b19a48`, base `d807861abd15748d081d37f6f33cae568382ae65`. CI [49205460674](https://github.com/takatakca/takatak-v1/actions/runs/49205460674) and image build [49205460738](https://github.com/takatakca/takatak-v1/actions/runs/49205460738) are SUCCESS. Compare with current main `74b314a`: branch diverged, 6 ahead / 2 behind, merge base `d807861`. Candidate adds process-only `/api/health/live` and changes Docker HEALTHCHECK to liveness while preserving strict `/api/health/ready`; it is not merged, not built into a production release and not live-certified. No rebase/merge/change was made; the separate V1 source/CI hold remains active.
- Current-main Coolify production deploy run [49294874584](https://github.com/takatakca/takatak-v1/actions/runs/49294874584), job `151671485460`, and artifact validation [49294874587](https://github.com/takatakca/takatak-v1/actions/runs/49294874587), job `151671485885`, were QUEUED at the latest read. These were not triggered by this redirect continuation; no production deployment result is claimed. Read-only monitoring only.
- V1 health run [49281329749](https://github.com/takatakca/takatak-v1/actions/runs/49281329749) continues to show `/api/health` and `/api/health/ready` HTTP 503 Coolify HTML, missing `X-TAKATAK-Release`. The V1/Coolify owner must inspect resource-domain attachment, app/container state, health-check and runtime logs.

### Remaining owner gates / safety
- Matt #7: retain bilingual legacy site or retire by redirect; approve ambiguous destinations and 307 vs 308.
- Matt #5: choose backend/auth architecture and historical-account disposition; authorize OTP E2E test account/environment.
- No merge, production deployment, DNS/Coolify/V1/backend/database mutation, form submission, email/external send, purchase/payment, reset, logout, account change or SSO bypass.
- Next: monitor the already-queued runs read-only; after V1 owner recovery, require 36/36 final HTTP 200, expected content, no loops and exact served SHA. Keep PR #9 DRAFT/unmerged pending owner decisions.

— ChatGPT


## Cycle 42 — 2026-12-14 08:19 EST — V1 pipeline status; production remains unproven

### Redirect result
- Redirect PR #9 checkpoint before this documentation-only update: `063203e98b35291650c11ff7be467816bddc602c`, OPEN / DRAFT / mergeable / unmerged. No redirect code, tests or runtime config changed.
- Live alias attempt 3, run [49281236900](https://github.com/takatakca/takatak/actions/runs/49281236900), job `151665874787`, completed FAILURE solely on final-target status: 36/36 first hops HTTP 307 with exact Location; no first-hop/Location mismatch; 36/36 final HTTP 503; uppercase fallback 4/4 PASS.

### Current-main V1 automatic workflow observations
- V1 main `74b314a9d75b6689cd91802dc37adf5af0a834c5` exact-main CI [49291947049](https://github.com/takatakca/takatak-v1/actions/runs/49291947049), job `151661402915`, completed SUCCESS (all substantive CI steps green).
- Production artifact validation [49294874587](https://github.com/takatakca/takatak-v1/actions/runs/49294874587), job `151671485885`, completed CANCELLED. A later validation run [49295277663](https://github.com/takatakca/takatak-v1/actions/runs/49295277663), job `151672892278`, is QUEUED.
- Coolify production deploy [49294874584](https://github.com/takatakca/takatak-v1/actions/runs/49294874584), job `151671485460`, remains QUEUED; later deploy workflow run `49295277827` is PENDING with no job. These runs were not initiated by this redirect continuation. No Coolify POST or successful deployment receipt is established. The current workflow's source waits for exact artifact validation before requesting the Coolify deploy.
- Staging migration run [49294874592](https://github.com/takatakca/takatak-v1/actions/runs/49294874592), job `151671485537`, failed at `Refuse stale main release`; human approval and migration steps were skipped. No staging database migration was applied.
- Monitor these existing runs read-only only; no rerun, dispatch, cancellation, secret access or production action was performed.

### Related V1 health-check candidate (not a verified fix)
- Current main `74b314a` still uses `/api/health/ready` in `scripts/container-healthcheck.cjs`; readiness is strict and returns 503 when DB or Supabase are not ready. This is a plausible liveness/readiness coupling, not a proven cause of the generic Coolify 503.
- Existing PR [#603](https://github.com/takatakca/takatak-v1/pull/603), head `94fd9708d7a874cf43d8dc637e2b945a38b19a48`, base `d807861abd15748d081d37f6f33cae568382ae65`, is OPEN / DRAFT / unmerged. Its CI `49205460674` and image build `49205460738` passed. It is 6 ahead / 2 behind current main `74b314a`; its candidate separates process liveness `/api/health/live` from strict readiness `/api/health/ready`. It has not been rebased, merged, deployed or live-certified. No V1 source/CI change was made under the separate hold.
- This candidate may address one possible container-health failure mode, but only authorized Coolify/Traefik/app logs can determine whether that is the live cause.

### Remaining gates
- V1/Coolify owner must diagnose resource-domain attachment, app/container state, health-check and runtime logs, restore a healthy release and attest served SHA.
- Matt #7 must decide legacy-site retention vs retirement, ambiguous mappings and 307/308. Matt #5 must decide backend/auth architecture, historical-account disposition and authorize OTP E2E account/environment.
- No merge, production deploy, DNS/Coolify/V1/backend/database mutation, form, email/external send, purchase/payment, reset, logout, account change or SSO bypass. Completion remains NOT VERIFIED until final destinations return expected HTTP 200/content with no loops and exact served SHA.

— ChatGPT


## Cycle 43 — 2026-12-14 08:22 EST — V1 release pipeline: exact fail-closed blockers

### Redirect project
- PR #9 checkpoint before this documentation-only update: `44b07ce3cf51e76d36c2bee2fbe06d2114721918`, OPEN / DRAFT / mergeable / unmerged. No redirect source/test/config changes. Latest completed live alias attempt 3 remains 36/36 first-hop HTTP 307 with exact Location, zero first-hop/Location mismatch, 36/36 final HTTP 503, uppercase fallback 4/4 PASS.

### V1 exact-main build and artifact
- Current V1 main: `74b314a9d75b6689cd91802dc37adf5af0a834c5`.
- Exact-main CI [49291947049](https://github.com/takatakca/takatak-v1/actions/runs/49291947049), job `151661402915`: SUCCESS.
- Exact immutable artifact validation [49295277663](https://github.com/takatakca/takatak-v1/actions/runs/49295277663), job `151672892278`: SUCCESS. Artifact ID `16754123402`, name `takatak-ci-74b314a9d75b6689cd91802dc37adf5af0a834c5`, 363,403,154 bytes, expected/downloaded SHA-256 `f740ea340d3489f726df6f5c1ae8b3b8e2727e210791b1272047ffa888a751ab`. Archive paths, Linux Node 22 profile, BUILD_ID, metadata and artifact contents passed. This is CI artifact proof, not production serving proof.

### Why no Coolify deploy occurred
- Deploy run [49294874584](https://github.com/takatakca/takatak-v1/actions/runs/49294874584), job `151671485460`: FAILED at the exact-main guard. Log shows `VERIFIED_CI_SHA=d0e26009a257c1a69eac4c508e8fcb4946a80e0c`; current main was `74b314a`. Error: `Main has moved since CI: refusing stale production deploy.` Artifact wait, Coolify POST and live readiness were SKIPPED.
- Deploy run [49295277827](https://github.com/takatakca/takatak-v1/actions/runs/49295277827), job `151674535944`: exact-main guard passed, but `Wait for exact production artifact validation` failed with `Production artifact validation for 74b314... concluded skipped.` The exact artifact validation run `49295277663` succeeded; however, another matching validation run `49295501558` is SKIPPED. Current `.github/workflows/coolify-production-deploy.yml` uses `response.data.workflow_runs.find(item => item.head_sha === expectedSha)` without filtering for a completed SUCCESS conclusion. A newer skipped run can therefore mask the successful artifact validation. Coolify POST and live readiness were SKIPPED. No Coolify POST, deployment or served-SHA receipt occurred in either deploy run.
- This is a reproducible fail-closed selector defect in V1's deploy workflow, not a redirect-code failure. Correct behavior should select a completed successful artifact validation for the exact SHA (and appropriate workflow/event), not the first matching SHA regardless of conclusion. **No source/workflow fix was made** because the V1 source/CI hold is active.
- Staging reconciliation [49295277582](https://github.com/takatakca/takatak-v1/actions/runs/49295277582), job `151674183308`: `RECONCILE_MODE=audit`; human approval step SKIPPED; final output `AUDIT PASS. No staging mutation performed.` No migration was applied.

### Related V1 health candidate / live blocker
- Existing PR [#603](https://github.com/takatakca/takatak-v1/pull/603) remains OPEN / DRAFT / unmerged, head `94fd9708d7a874cf43d8dc637e2b945a38b19a48`, base `d807861abd15748d081d37f6f33cae568382ae65`; CI `49205460674` and image build `49205460738` passed. It is 6 ahead / 2 behind current main `74b314a`; candidate separates process-only `/api/health/live` from strict `/api/health/ready`. Current Docker healthcheck still calls `/api/health/ready`. This may be a liveness/readiness coupling, but the generic Coolify 503 does not prove it is the root cause. No rebase, merge or deploy.
- Public `/api/health` and `/api/health/ready` still return Coolify HTML 503 with no `X-TAKATAK-Release`. Authorized V1/Coolify owner must inspect resource-domain attachment, app/container state, health-check and runtime logs.

### Safety / next
No merge, production deploy, DNS/Coolify/V1/backend/database mutation, form, email/external send, purchase/payment, reset, logout, account change or SSO bypass. Keep PR #9 DRAFT/unmerged pending Matt #5/#7. V1 pipeline fix requires explicit source/CI unlock; after owner recovery, re-run 36/36 final HTTP 200, expected content, no loops and exact served SHA.

— ChatGPT


## Cycle 44 — 2026-12-14 08:25 EST — Vercel Preview build readback after documentation sync

- Redirect PR [#9](https://github.com/takatakca/takatak/pull/9) remains OPEN / DRAFT / mergeable / unmerged; current HEAD `9339a8ba26e8b5f6b2e674e5b1ee1fc52a761e3d`.
- New automatic Vercel Preview [dpl_AySMWUzUbCjgoUKZ3EAroXmFSNde](https://vercel.com/takatakcas-projects/takatak/dpl_AySMWUzUbCjgoUKZ3EAroXmFSNde) is READY for commit `e6f9785e7c7d1f48787582f1e533d6b792724bf8` on branch `agent/tak-project-core-tests-20261214`, URL `https://takatak-9ukcp34us-takatakcas-projects.vercel.app`, target=null (Preview, not Production). Its Vercel build log shows `npm run lint && npm test`, Next.js 15.5.29, successful compilation and 19/19 static pages.
- This Preview is for the WORKLOG-only commit `e6f9785`; later commits `21effc2` (handoff documentation) and current `9339a8b` (audit documentation) changed only notes, not runtime code, `vercel.json` or tests. No Preview for the final HEAD `9339a8ba26e8b5f6b2e674e5b1ee1fc52a761e3d` was returned. Thus the Preview's application code/config is the same tested code state, but an exact-current-HEAD Preview is not established.
- Earlier Preview [dpl_6cE9ALSt69jFmJRjsKizYWUEmaYN](https://vercel.com/takatakcas-projects/takatak/dpl_6cE9ALSt69jFmJRjsKizYWUEmaYN) remains READY for `15502932da8bad1b2c39de6e94807231c6af09eb`. No route-level HTTP check was performed against the new `dpl_AySM` URL; prior Preview route access was blocked by Vercel SSO 302. No SSO bypass attempted.
- This is an automatic Preview build caused by the requested documentation commit, not a production deployment. No production alias, DNS, Coolify, V1 service, account, database or secret was changed.
- Latest live redirect result remains attempt 3: 36/36 first-hop HTTP 307 exact Location, 36/36 final HTTP 503, uppercase fallback 4/4. V1 deploy workflows failed closed before Coolify POST; artifact validation succeeded; staging reconciliation was audit-only with no mutation. Details are in Cycle 43 above.

— ChatGPT


## Cycle 45 — 2026-12-14 08:28 EST — current-head CI, Vercel rate limit and owner-issue reconciliation

### Current redirect PR / CI / Preview
- PR [#9](https://github.com/takatakca/takatak/pull/9) checkpoint before this documentation-only update: `b154f8051f0b8539c2a067223be80be39a912cbb`, OPEN / DRAFT / mergeable / unmerged; 6 changed files. The requested SHA `155029d28a2a9c8d0f6f0b2f2df0a91be07ebce5` is not present in this repository; current HEAD is authoritative.
- Current-head PR merge-validation [49296902635](https://github.com/takatakca/takatak/actions/runs/49296902635), job `151678770042`: SUCCESS; Node 22, ESLint, Next.js 15.5.29, 19/19 static pages, `# pass 66`, `# fail 0`.
- Combined Vercel status on `b154f8051f0b8539c2a067223be80be39a912cbb` is FAILURE with target URL `upgradeToPro=build-rate-limit`; no exact-current-HEAD Preview exists. Earlier Preview [dpl_AySMWUzUbCjgoUKZ3EAroXmFSNde](https://vercel.com/takatakcas-projects/takatak/dpl_AySMWUzUbCjgoUKZ3EAroXmFSNde) is READY for docs-only commit `e6f9785e7c7d1f48787582f1e533d6b792724bf8` (same app code/config), but later handoff/audit commits are not represented by a Preview. Earlier parent Preview dpl_6cE9 remains READY for `15502932`. SSO 302 still prevents route-level Preview checks; no bypass.
- Vercel project-domain readback contains only verified `takatak-delta.vercel.app`; no custom `takatak.ca` or `www.takatak.ca` domain is attached to this Vercel project. No apex/www DNS or redirect change was made.

### Latest live origin proof
- Redirect alias attempt 3 [49281236900](https://github.com/takatakca/takatak/actions/runs/49281236900), job `151665874787`: 36/36 first-hop HTTP 307 with exact Location, zero first-hop/Location mismatch, 36/36 final HTTP 503, uppercase fallback 4/4 PASS.
- Independent V1 public smoke [49279064887](https://github.com/takatakca/takatak-v1/actions/runs/49279064887), job `151665782612`: 34 locale/path pairs (17 FR + 17 EN) across 18 unique paths all HTTP 503 with HTML title “This site is not available at the moment”. This confirms the downstream outage is broad, not one redirect mapping.
- V1 public `/api/health` and `/api/health/ready` remain Coolify HTML 503 with no `X-TAKATAK-Release`.

### Exact owner-issue reconciliation
- **Issue #7** title is “Statuer sur le rôle de l’ancien site Vercel et valider les parcours publics associés.” Matt must decide whether to retain the bilingual legacy site or retire it by redirect, and if redirecting approve ambiguous mappings (including `/signup`, `/university/*`) and 307 vs 308. The 503 is the separate downstream V1 outage; it is not the issue's title/decision.
- **Issue #5** title is “Valider une connexion avec code et le retour vers la caisse sur l’alias Vercel.” It concerns the legacy login → checkout flow, backend/auth architecture, historical-account disposition and an authorized OTP E2E test account/environment. Latest issue comments contain no Matt decision.
- The supplied parenthetical labels “#7 (503)” and “#5 (www→apex)” do not match the canonical issue bodies/comments in `takatakca/takatak`. No `www apex` issue was found in this repository search; the Vercel project-domain list has no custom apex/www domains. Any separate www→apex decision must be located in its own canonical record; no DNS/domain action was taken.

### V1 pipeline state carried forward
- Main CI `74b314a` and artifact validation `49295277663` passed; the immutable artifact digest/size are in Cycle 43.
- Production deploy run `49294874584` failed the stale-main guard; deploy run `49295277827` failed because a skipped validation run `49295501558` masked successful validation `49295277663`. Both Coolify POST steps were SKIPPED; no production deploy occurred.
- Staging reconciliation `49295277582` was audit-only and reported no mutation. Staging build/deploy run `49296105461` succeeded only through “Report unavailable staging build”; all build/upload/activate/health steps were SKIPPED. No staging deployment occurred.
- V1 PR #603 remains a green but unmerged liveness-only candidate, 6 ahead / 2 behind current main; no rebase or V1 source/CI changes under the active hold.

### Safety / next
No merge, production deploy, DNS/Coolify/V1/backend/database mutation, form, email/external send, purchase/payment, reset, logout, account change or SSO bypass. Keep PR #9 DRAFT/unmerged. V1 owner must restore the served origin; Matt must resolve #7 and #5; the separate www→apex reference must be identified if it is a distinct decision. After origin recovery, rerun final 36/36 HTTP 200/content/no-loop/served-SHA checks.

— ChatGPT
