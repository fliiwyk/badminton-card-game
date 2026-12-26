# Publier BadmintonCard

| Branche | Effet d’un changement |
| --- | --- |
| [atelier](https://github.com/fliiwyk/badminton-card-game/tree/atelier) | Publie les essais sur [l’Atelier](https://badmintoncard-atelier.thomas1298.workers.dev/) avec ses propres salons. |
| [main](https://github.com/fliiwyk/badminton-card-game/tree/main) | Prépare la prochaine version officielle et lance les tests. Le site en ligne reste inchangé. |
| [production](https://github.com/fliiwyk/badminton-card-game/tree/production) | Après fusion par le propriétaire, Cloudflare Pages teste puis publie [le jeu officiel](https://badmintoncard.pages.dev/) et son serveur de duels. |

## Valider une version

1. Reprendre sur `main` uniquement les changements retenus. Conserver les réglages et l’interface de test sur `atelier`.
2. Ouvrir la [comparaison de main vers production](https://github.com/fliiwyk/badminton-card-game/compare/production...main). Vérifier que la destination **base** est `production` et que **compare** indique `main`. Utiliser la demande déjà ouverte ou sélectionner **Create pull request**.
3. Lire les changements dans **Files changed** et vérifier la dernière révision. Si un nouvel envoi arrive pendant la relecture, relire la différence. Attendre la réussite du contrôle **jeu**.
4. Une fois les contrôles verts, GitHub peut encore afficher **Merging is blocked**. Si le seul motif est **Cannot update this protected ref.**, le compte `fliiwyk` dispose de la case **Merge without waiting for requirements to be met (bypass rules)**. Cette case correspond à l’autorisation du propriétaire sur la branche protégée. Ne pas la cocher si un test échoue, reste en cours ou si un autre blocage apparaît.
5. Pour publier la version relue, cocher cette case puis choisir **Merge pull request** et **Confirm merge**. Privilégier la fusion avec commit de fusion pour que GitHub puisse comparer les prochaines versions. Pour reporter, laisser la demande ouverte ou la fermer sans fusionner.
6. Attendre le [contrôle de production](https://github.com/fliiwyk/badminton-card-game/actions/workflows/verifier.yml?query=branch%3Aproduction). Il compare la [révision en ligne](https://badmintoncard.pages.dev/version.json) à celle de `production`, vérifie les ressources et interroge la liste des salons sans créer de partie.

La [règle GitHub](https://github.com/fliiwyk/badminton-card-game/settings/rules/30573824) limite les mises à jour de `production` au compte `fliiwyk` via une demande de fusion. La fusion elle-même vaut validation. Les aperçus Pages des autres branches sont désactivés.

## Avant et après la première publication

Le projet Pages attend la première fusion. La tentative de configuration initiale s’est arrêtée sur la vérification du script absent dans la révision de départ. [Arena sur Sites](https://badmintoncard-arena.companionablesunflower16.chatgpt.site/) reste disponible. Chaque adresse possède ses propres sauvegardes locales et ses propres salons. Terminer un match en cours à son adresse de départ.

## Vérification technique

Avec Node 22 à jour, lancer `npm ci` puis `npm run release:check` dans `frontend`. Cette commande teste le jeu et prépare un paquet temporaire sans accès au compte Cloudflare.

Pages exécute `npm run release:pages` depuis `frontend` sur `production`. Le résultat dans `arena/pages/dist` contient les fichiers publics, le serveur `_worker.js` et la révision. Seules les routes `/api/*` appellent le serveur. La liaison `DB` de production pointe vers D1 `badmintoncard-production`. Aucune clé de déploiement ne se trouve dans le dépôt.

Les migrations initiales ont été appliquées sur une base vide. Pour modifier la structure, tester la migration sur une copie locale et en vérifier la compatibilité avec la version encore active. Prévoir une sauvegarde et une procédure de restauration avant d’appliquer la migration à la bonne base. Actualiser ensuite l’empreinte SQL de `frontend/release/pages.mjs`. Une publication normale n’exécute aucune migration.

## En cas de problème

Si la compilation échoue, consulter le journal Pages et corriger sur `main`. Si seul le contrôle public échoue, vérifier d’abord la révision en ligne. Pour annuler un changement publié, créer un commit d’annulation sur `main`, puis refaire la validation vers `production`. Ce retour arrière concerne le code, la base reste inchangée.
