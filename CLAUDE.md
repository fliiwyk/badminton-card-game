# BadmintonCard · Atelier

Lis AGENTS.md et ATELIER.md. Travaille par défaut en local. Garde les modifications existantes et lance le jeu avec `npm run atelier` dans frontend.

Pour publier sur le site de test, attendre une demande explicite du collaborateur.

1. Confirmer que le dossier est un clone de `fliiwyk/badminton-card-game` et que la branche courante est `atelier`. Sur une archive ZIP, préserver le dossier et préparer un clone séparé. Sur un fork, proposer une demande de fusion vers atelier.
2. Actualiser les références distantes, vérifier les éventuels changements d’un autre collaborateur et ne rien écraser. Montrer les fichiers concernés. Exclure les données personnelles, les identifiants, les réglages d’hébergement et les fichiers compilés.
3. Depuis `frontend`, exécuter `npm run atelier:verifier`. Si une vérification échoue, arrêter et expliquer la cause.
4. Valider uniquement les fichiers approuvés puis envoyer le commit sur `origin atelier` avec le compte du collaborateur. Ne jamais forcer un envoi ou écrire dans `main` ou `atelier-site`.
5. Après le push, Cloudflare publie le jeu et les duels ensemble. Vérifier GitHub Actions et https://badmintoncard-atelier.thomas1298.workers.dev/atelier-version.json après déploiement. Comparer `source` au résultat de `git rev-parse HEAD` et vérifier `server` égal à `current`. Donner le lien https://badmintoncard-atelier.thomas1298.workers.dev/ au joueur. Aucun jeton ni accès Cloudflare à demander pour un changement de règles. Signaler séparément toute migration SQL nécessaire.
