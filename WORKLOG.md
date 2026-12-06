# Work log

Newest first, one line per piece of work. Rule: `AGENTS.md` › Work log rule.
Format: `YYYY-MM-DD | agent | branch → PR | status | what | next step`

- 2026-12-05 | Taktak | main → — | audit terminé, #5 bloquée / #7 décision propriétaire | État relu : PR ouvertes 0; main `00727df`; Vercel statique 15/15 HTTP 200 et CI 22/22 selon journal Drive; parcours authentifié non prouvé, backend Render échoue sur `querySrv ENOTFOUND` (MongoDB) | propriétaire : décider du rôle de l’ancien dépôt (#7); rétablir le backend selon l’architecture autorisée puis valider une vraie connexion (#5)
- 2026-12-05 | Codex | codex/login-timeout → PR #6 | PR #6 | Demande de code limitée à 65 secondes, erreur persistante et bouton de reprise | recette en production dans le journal Drive, authentification suivie dans #5
- 2026-12-05 | Codex | codex/postcss-build → PR #4 | done | PostCSS de Next aligné sur le lockfile du site et vérifié à la construction | suivre le déploiement et sa recette dans le journal Drive
- 2026-12-05 | Codex | codex/verification-production → PR #3 | done | Formulaire courriel corrigé, lint et tests obligatoires sur Vercel, révision Git intégrée au HTML | production 474dad4 vérifiée, voir les résultats dans le [journal Drive](https://docs.google.com/document/d/128tEsb1_73UhDhhNfW4HvcG18fXWir_9pO7nFC0eGDs/edit)
- 2026-12-05 | Claude (fil « Tableaux de bord TAKATAK premium sur tous les écrans ») | claude/project-thread-ecjhx0 → PR à venir | active : CI | Vague 3 de FINALISATION.md : code mort retiré, README, lint par la CLI ESLint, état en direct (takatak.ca = takatak-v1 @ 18d11b1) | fusion, puis décision du propriétaire sur la version française ou le retrait de ce site
- 2026-12-02 | claude (Taktak order, wave 2) | claude/happy-hamilton-6ojrf6 → PR #1 | blocked: merge refused by the agent session's permission check | Skills lot 1 filed, PR #1 green, API URL configurable, brand aligned, FINALISATION.md updated | approve/merge PR #1, then verify the served revision live
- 2026-12-02 | claude (Taktak order) | claude/happy-hamilton-6ojrf6 → PR #1 | done, in PR #1 | Live-state audit + FINALISATION.md; unblocked Vercel deploy (Next 15.5.29), fixed double Upmind script, added npm test | merge into main (owner approval), then FINALISATION.md §3
- 2026-10-08 | claude (owner setup) | default branch | done | Added the work log rule, this log and the stop reminder | every agent follows AGENTS.md › Work log rule
