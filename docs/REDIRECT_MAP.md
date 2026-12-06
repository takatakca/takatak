# Correspondance des anciennes routes — préparation pour l'issue #7 (aucune décision)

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
