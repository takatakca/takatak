# Courriel TAKATAK — envois qui marchent du premier coup
- CLI : /opt/hatch/bin/hatch_gws_cli. JAMAIS /opt/hatch-image/bin/gws (stub vide).
- Boîtes : takatak.ca@gmail.com = agence et autres entreprises ; ooeuf.ca@gmail.com = Quadro Holdings et restaurants (LECTURE SEULE tant que gmail.modify n'est pas renouvelé).
- Envoi brut : users messages send --params '{"userId":"me"}' --json '{"threadId":"..."}' --upload <eml>. Le .eml exige une ligne vide (\r\n\r\n) entre en-têtes et corps, en-têtes explicites From/To/Cc/In-Reply-To/References, UTF-8, CTE 8bit. JAMAIS +reply-all (supprime des Cc) ; JAMAIS --dry-run sur un envoi planifié (bloque ~30 min).
- « Envoyé » se prouve : vérifier le label SENT en direct avant d'affirmer un envoi (un brouillon DRAFT a un corps lisible et un threadId). Après envoi : vérifier To et Cc en métadonnées.
- Coordination : UN seul fil par jour « COORDINATION AGENTS — [date] », To + Cc = plevesquemtl@gmail.com ET takatak.ca@gmail.com toujours.
