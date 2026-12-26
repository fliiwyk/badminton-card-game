# BadmintonCard · Mon atelier

**[Jouer sur le site de test](https://badmintoncard-atelier.thomas1298.workers.dev/)** · **[Télécharger les fichiers modifiables](https://github.com/fliiwyk/badminton-card-game/archive/refs/heads/atelier.zip)**

## Essayer une idée avec mon IA

1. Décompresser le ZIP dans un nouveau dossier. Garder le ZIP de départ pour retrouver l’original.
2. Ouvrir le dossier qui contient ce guide dans un assistant capable de modifier des fichiers et de lancer le jeu. Aucun compte GitHub ni accès à l’hébergement ne sont nécessaires.
3. Copier la consigne ci-dessous. Elle est aussi disponible via **Modifier ma copie** dans le menu du site de test.

> Je souhaite essayer une modification dans ma copie de BadmintonCard. Lis ATELIER.md et AGENTS.md. Travaille uniquement dans ce dossier. Conserve une copie de départ et mes changements précédents. Vérifie que le jeu démarre, puis demande-moi quelle idée je veux essayer. Après mes indications, applique seulement la modification demandée. Lance les tests et ouvre l’atelier local pour que je puisse jouer. Explique-moi comment revenir en arrière. Ne publie rien et ne modifie aucun dépôt distant.

Pour commencer simplement, essayer « Dans le menu, remplace Jouer en solo par Match solo. Garde tous les autres textes. » Une fois le résultat vérifié, demander « Annule uniquement ce changement de titre. »

Les modifications locales apparaissent dans le navigateur à l’adresse de l’atelier local. Le site de test public ne change pas quand on travaille chez soi. Les sauvegardes locales, celles du site de test et celles du jeu principal sont séparées.

## Lancer le jeu

Avec une version à jour de [Node.js 22](https://nodejs.org/) et npm, depuis le dossier qui contient ce guide, exécuter les commandes suivantes. La première installation utilise Internet.

```sh
cd frontend
npm ci
npm run atelier
```

L’atelier s’ouvre sur [127.0.0.1:5187](http://127.0.0.1:5187/). Garder le terminal ouvert. Pour fermer le serveur, appuyer sur **Ctrl+C**. Les prochaines fois, relancer seulement `npm run atelier` dans `frontend`. Le message de Node sur SQLite expérimental est normal.

Pour essayer un duel, ouvrir deux onglets indépendants, créer une partie privée et entrer son code dans le second onglet. Ces salons existent uniquement sur cet ordinateur, jusqu’à l’arrêt du serveur. Pour jouer à distance, utiliser le site de test public. Tous les visiteurs qui ont le lien peuvent le consulter.

## Vérifier et partager

Dans un second terminal ouvert dans `frontend`, lancer `npm run atelier:verifier`. Cette commande teste le jeu, construit la page autonome et le serveur, puis contrôle la séparation avec le site principal.

- **Envoyer une partie jouable.** Transmettre le fichier `frontend/arena/dist/index.html` après validation. Il se lance par double-clic. Il permet le solo, la carrière, le duel local et les entraînements.
- **Partager des changements de code sans GitHub.** Demander à l’IA de préparer une archive des fichiers modifiés, avec leurs chemins et un résumé. Ne pas inclure les préférences, les secrets ou les fichiers personnels.
- **Avec GitHub.** Pour un collaborateur ayant accepté l’invitation, utiliser directement la branche [atelier du projet](https://github.com/fliiwyk/badminton-card-game/tree/atelier). Un envoi sur cette branche publie les changements sur le site de test après les contrôles. Les fichiers envoyés sont publics.

## Publier avec mon IA

Dans un dossier de travail vide, demander à l’IA de cloner la branche `atelier` du dépôt `https://github.com/fliiwyk/badminton-card-game.git`. Si une copie existe déjà, lui demander de vérifier son origine et de préserver ses changements. Tester d’abord le jeu en local.

Pour publier, dire à l’IA ce qui suit.

> Vérifie ce que nous avons changé sur la branche atelier du dépôt fliiwyk/badminton-card-game. Montre-moi les fichiers à envoyer et vérifie que personne n’a envoyé d’autres modifications entre-temps. Lance npm run atelier:verifier depuis frontend. Publie uniquement les changements approuvés sur atelier. Contrôle les résultats des tests et la version réellement en ligne. Ne touche jamais à main ni à atelier-site.

Un collaborateur peut envoyer directement ses modifications. Sans droit d’écriture, proposer une demande de fusion depuis sa propre copie vers la branche `atelier`. Une proposition non fusionnée et une modification locale laissent le site intact.

## Quand la mise à jour est-elle visible ?

Après chaque envoi sur `atelier`, Cloudflare lance les tests, puis publie le jeu et le serveur des duels ensemble sur le [nouvel Atelier](https://badmintoncard-atelier.thomas1298.workers.dev/). Il suffit d’avoir accès à GitHub. L’ancienne adresse en `chatgpt.site` ne reçoit plus ces mises à jour. Pour jouer ensemble, ouvrez tous les deux le nouveau lien et créez un nouveau salon. Les sauvegardes locales restent liées à leur adresse d’origine.

[GitHub Actions](https://github.com/fliiwyk/badminton-card-game/actions/workflows/verifier.yml?query=branch%3Aatelier) teste le jeu, archive la version compilée dans `atelier-site` et contrôle le site public. Attendre la fin de la vérification, puis actualiser le jeu. Dans la [version en ligne](https://badmintoncard-atelier.thomas1298.workers.dev/atelier-version.json), `source` doit correspondre au dernier commit sur `atelier` et `server` doit indiquer `current`.

Si la compilation Cloudflare échoue, la version précédente reste jouable. Si seul le contrôle public échoue, vérifier la révision en ligne avant de relancer. Les modifications de la structure de la base nécessitent une migration distincte. Un changement de règle ordinaire ne demande aucune manipulation sur Cloudflare.

Pour revenir en arrière, demander à l’IA d’annuler le changement dans un nouveau commit sur `atelier`. Ne jamais forcer un envoi. Pour reprendre une idée dans le jeu principal, préparer une proposition distincte avec les seuls changements retenus.

Les règles sont dans [REGLES.md](REGLES.md), les repères visuels dans [DIRECTION-ARTISTIQUE.md](DIRECTION-ARTISTIQUE.md) et les instructions de travail dans [AGENTS.md](AGENTS.md).
