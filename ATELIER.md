# BadmintonCard · Mon atelier

**[Jouer sur le site de test](https://badmintoncard-atelier.companionablesunflower16.chatgpt.site/)** · **[Télécharger les fichiers modifiables](https://github.com/fliiwyk/badminton-card-game/archive/refs/heads/atelier.zip)**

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
- **Avec GitHub.** Créer un fork personnel contenant la branche `atelier` ou aller chercher cette branche depuis le dépôt d’origine. Travailler dans une branche de sa copie puis proposer les changements par pull request vers `fliiwyk/badminton-card-game:atelier`. Les échanges sur ce dépôt sont publics. Aucun accès en écriture au dépôt d’origine n’est nécessaire.

## Pour la personne qui publie

- Vérifier le changement et les tests. Les contrôles GitHub sont en lecture seule et ne déploient rien.
- Pour une mise à jour de l’atelier, compiler la branche `atelier` avec `npm run atelier:verifier`. Publier uniquement dans le projet Sites **BadmintonCard · Atelier**. Garder son propre manifeste et sa liaison D1 `DB`. Le dossier `arena/hosted/dist` contient le client, le Worker et les migrations. Le fichier Wrangler est réservé aux essais locaux.
- Pour retenir une idée dans le jeu principal, reprendre uniquement les changements validés sur une branche issue de `main`, puis les faire relire. Éviter la fusion intégrale de l’atelier qui contient sa propre interface et ses branchements de test.
- Les deux sites et l’application Mac ont chacun leur propre publication. Un commit GitHub ne les met pas à jour.

Les règles sont dans [REGLES.md](REGLES.md), les repères visuels dans [DIRECTION-ARTISTIQUE.md](DIRECTION-ARTISTIQUE.md) et les instructions de travail dans [AGENTS.md](AGENTS.md).
