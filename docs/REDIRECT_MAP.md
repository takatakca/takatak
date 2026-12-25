# Correspondance des anciennes routes — préparation pour l'issue #7 (aucune décision)

> **État au 2026-12-25 :** la redirection est en production depuis le 2026-12-06 (PR #8, `865c78fc`), toujours en 307.
> Le texte ci-dessous est conservé comme historique. Le passage à 308 et les choix provisoires restent à Matt (#7).

Préparé le 2026-12-06 par **Taktak**. Ce document sert seulement si le propriétaire choisit, dans l'[issue #7](https://github.com/takatakca/takatak/issues/7), de **rediriger** l'ancien site vers takatak.ca. Si le site reste autonome, il ne sert à rien. Rien n'est configuré : aucune redirection, aucun changement DNS, aucun changement Vercel.

## Base vérifiée

- Ancien site (ce dépôt) : `takatak-delta.vercel.app` sert la révision `f1ed56628595df6e72f8112de70c9fb93058e6b4`, soit `main` (lu dans le HTML le 2026-12-06 vers 19 h HNE ; statut 200 ; `lang="en"`).
- takatak.ca est servi par `takatakca/takatak-v1` à la révision `3af9ba0dcae871c604a559246eda3a4d006af60b` (en-tête `X-TAKATAK-Release`, contrôle GUARDIAN 47715129661 du 2026-12-06 à 23 h 15 UTC).
- La colonne « Cible » est vérifiée **dans le code source de takatak-v1 à la révision servie**. Aucun contrôle HTTP n'a été fait route par route : ces contrôles font partie de la recette, après la décision.

## Table proposée

| Ancienne route (ce dépôt) | Cible proposée sur takatak.ca | Présente dans takatak-v1 @ 3af9ba0d | Note |
| --- | --- | --- | --- |
| `/` | `/` | oui (`src/app/(website)/page.tsx`) | |
| `/hosting` | `/hosting` | oui | |
| `/domain` | `/domain` | oui | |
| `/checkout` | `/checkout` | oui | Le panier de l'ancien site ne se transmet pas : redirection sans état |
| `/login` | `/login` | oui | Connexion TAKATAK AUTH (pas le backend Render de l'ancien site) |
| `/signup` | `/signup` | oui | `/register` existe aussi ; à choisir |
| `/otp` | `/login` | `/otp` existe aussi | Un code reçu de l'ancien backend n'est pas valide sur takatak.ca : renvoyer vers la connexion |
| `/dashboard` | `/dashboard` | oui | Exige une session takatak.ca |
| `/invoices` | `/dashboard/invoices` | oui | Exige une session takatak.ca |
| `/privacy&policy` | `/privacy` | oui | Le `&` dans le chemin doit être encodé dans la règle (`/privacy%26policy`) |
| `/privacymanager` | `/privacy-manager` | oui | |
| `/university` et `/university/course-a`, `-b`, `-c` | `/` ou à définir | non (seulement `/dashboard/academy`, réservé aux comptes) | Aucune page publique équivalente : décision de contenu requise |

## Recette à faire après la décision (si redirection)

1. Pour chaque ligne : code HTTP (301 ou 308 prévu), destination finale et page servie par takatak.ca.
2. Vérifier qu'aucune boucle n'existe et que les paramètres de requête utiles sont conservés.
3. Mettre à jour FINALISATION.md avec les preuves, puis fermer #7.

— Taktak

## Recette en production — 2026-12-06, vers 20 h 50 HNE (Taktak)

La PR #8 a été fusionnée par le compte `takatakca` (`865c78fc`, 19 h 42 HNE) ; déploiement GitHub « Production » 8335471977 en succès. Chaque ancienne adresse a été lue sans cache. **Destination finale vérifiée** pour chacune ; le code intermédiaire (307 attendu, `permanent: false` dans `vercel.json`) n'est pas visible avec l'outil utilisé, qui suit les redirections.

| Ancienne adresse (takatak-delta.vercel.app) | Destination finale observée | HTTP final | Conforme |
| --- | --- | --- | --- |
| `/` | `https://takatak.ca/` | 200 | oui |
| `/hosting/` et `/hosting` | `https://takatak.ca/hosting` | 200 | oui |
| `/domain/` | `https://takatak.ca/domain` | 200 | oui |
| `/checkout/` | `https://takatak.ca/checkout` | 200 | oui |
| `/login/` | `https://takatak.ca/login` | 200 | oui |
| `/signup/` | `https://takatak.ca/register` | 200 | oui ; takatak.ca redirige lui-même `/signup` vers `/register` |
| `/otp/` | `https://takatak.ca/login` | 200 | oui |
| `/dashboard/` | `https://takatak.ca/login?next=%2Fdashboard` | 200 | oui (connexion exigée) |
| `/invoices/` | `https://takatak.ca/login?next=%2Fdashboard%2Finvoices` | 200 | oui (connexion exigée) |
| `/privacy&policy/` et `/privacy%26policy/` | `https://takatak.ca/privacy` | 200 | oui |
| `/privacymanager/` | `https://takatak.ca/privacy-manager` | 200 | oui |
| `/university` et `/university/course-b/` | `https://takatak.ca/` | 200 | oui (choix provisoire) |
| adresse inconnue (`/route-inexistante-test/`) | `https://takatak.ca/` | 200 | oui (règle générale) |

Constat annexe : takatak.ca retire la barre finale (`/hosting/` devient `/hosting`). Comme la redirection reste temporaire (307), on peut revenir en arrière instantanément.

Reste à faire, dans l'ordre :
1. Matt confirme la décision #7 et les trois choix provisoires (`/university`, `/signup`, passage de 307 à 308).
2. Le code 307 est vérifié avec un client qui ne suit pas les redirections, avant toute PR de passage en 308.
