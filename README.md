# BadmintonCard · Atelier

**Vous êtes sur la branche de test.** Suivre [le guide de modification avec une IA](ATELIER.md). Depuis le dossier `frontend`, utiliser `npm ci` puis `npm run atelier`.

[**Ouvrir la version de test**](https://badmintoncard-atelier.companionablesunflower16.chatgpt.site/) · [**Modifier le jeu avec une IA**](https://github.com/fliiwyk/badminton-card-game/blob/atelier/ATELIER.md) · [Règlement](REGLES.md)

## Choisir sa version

| Besoin | Où commencer |
| --- | --- |
| Retrouver la version stable d’Arena | [Branche main](https://github.com/fliiwyk/badminton-card-game/tree/main) |
| Tester une idée chez soi | [Télécharger l’atelier avec ses sources](https://github.com/fliiwyk/badminton-card-game/archive/refs/heads/atelier.zip) |
| Proposer une évolution | En tant que collaborateur, publier les essais validés sur [atelier](https://github.com/fliiwyk/badminton-card-game/tree/atelier) |
| Retrouver un ancien état | [Arena de référence](https://github.com/fliiwyk/badminton-card-game/tree/arena-reference) ou [premier prototype](https://github.com/fliiwyk/badminton-card-game/tree/archive/prototype) |

`main` est la référence commune. `atelier` sert aux essais. Les anciennes branches sont conservées pour leur historique. Après les contrôles, GitHub prépare le paquet de test sur `atelier-site`. GitHub Actions publie ensuite le client sur le site de test et vérifie la version visible. Seule la branche `atelier` du dépôt `fliiwyk/badminton-card-game` peut déclencher cette livraison. Les deux publications sont indépendantes et les salons de test sont séparés des matchs habituels.

## Jouer à Arena

[Jouer en ligne](https://badmintoncard-atelier.companionablesunflower16.chatgpt.site/#en-ligne) dans deux navigateurs. Chaque joueur choisit un pseudo. Créer un match privé pour inviter par lien ou par code, ou choisir Public pour ouvrir une place dans la liste des matchs.

[Arena](frontend/arena/README.md) reprend le moteur et les 53 cartes du gymnase. Le menu propose aussi un match libre contre l’ordinateur, une carrière en cinq étapes du tournoi de Pamiers au championnat du monde, un duel à deux sur le même appareil et trois défis guidés.

[Explorer la carte 3D](https://badmintoncard-atelier.companionablesunflower16.chatgpt.site/#monde) ou [visiter Pamiers en Ariège](https://badmintoncard-atelier.companionablesunflower16.chatgpt.site/#pamiers) pour lancer le premier tournoi. Les victoires débloquent les destinations suivantes.

Depuis le dossier `frontend`, exécuter `npm ci`, puis `npm run arena` pour ouvrir le serveur de développement. La commande `npm run arena:build` produit le fichier autonome `frontend/arena/dist/index.html`. Il suffit de l’ouvrir dans un navigateur. Les modes locaux fonctionnent hors connexion. Le bouton Jouer en ligne est masqué dans ce fichier autonome.

## Gymnase classique

Ce prototype permet de jouer en simple contre l’ordinateur, sans compte ni serveur de jeu. Le match reste en mémoire jusqu’à la fermeture ou l’actualisation de la page.

## Jouer

Ouvrir `BadmintonCard.html` dans un navigateur récent pour lancer un match en deux sets gagnants de 5 points contre l’ordinateur. Le fichier fonctionne hors ligne. WebGL 2 anime le volant en 3D. Si le navigateur ne peut pas créer le contexte graphique, un rendu transparent du volant suit la même trajectoire.

1. Un service long arrive au fond à droite. Survoler la quatrième carte, **Lob / Amorti** (page 19 du jeu imprimé). Les pointillés indiquent le retour vers le filet. Sélectionner la carte puis **Jouer · Amorti**.
2. Sur chaque carte, suivre les pointillés du pion de départ jusqu’au volant blanc. Le bleu correspond à un départ à gauche, le rouge à un départ à droite. Le terrain principal montre la même action vue de haut, après un quart de tour dans le sens horaire. Vous jouez à gauche de l’écran.
3. Une bordure dorée indique qu’au moins un coup est possible. Sur écran tactile, toucher une carte pour l’agrandir et voir ses options. Sans retour possible, piocher jusqu’à pouvoir répondre. Au premier blocage du set, le Let fait rejouer l’échange. Aux suivants, l’adversaire marque.
4. **Aide** présente les règles et le tableau des retours. Cliquer sur **Dernier coup** pour consulter les détails du coup et l’historique.
5. Ouvrir **Pause** pour accéder à la collection des 53 cartes dans l’ordre du PDF, jouer en un clic ou réduire les animations. **Nouvelle partie** propose les niveaux Débutant, Intermédiaire et Expert ainsi que les formats en 5, 8 ou 15 points par set.

Les touches 1 à 9 puis 0 correspondent à l’ordre des cartes. Échap ouvre la pause ou ferme la fenêtre active. La première main est préparée pour essayer **Slice + Point gagnant**. Sélectionner la cinquième carte, cocher **Ajouter « Point gagnant »**, puis choisir **Jouer · Slice gagnant**. On peut aussi sélectionner la sixième carte pour voir les coups auxquels l’associer. **Nouvelle partie** et **Rejouer** mélangent toute la main.

## Développer

Le projet a été vérifié avec Node.js 22 et npm 10 depuis le dossier cloné. Les chemins relatifs entre `frontend` et `backend/src` sont nécessaires à la compilation.

```sh
cd frontend
npm ci
npm run dev -- --host 127.0.0.1
```

| Commande depuis frontend | Résultat |
| --- | --- |
| `npm test` | Contrôle des 53 cartes, des coordonnées et du moteur, dont 100 matchs simulés en 15 points |
| `npm run build` | Version web dans `dist/`, à servir via HTTP |
| `npm run offline` | Fichier autonome `dist/offline/index.html`, à ouvrir par double-clic |

La commande de compilation web nettoie `dist/`. Pour obtenir les deux formats, exporter le fichier autonome en dernier. Les polices, les icônes et les modèles sont inclus dans le jeu. Les licences figurent dans les règles et dans `frontend/src/NOTICE.txt`.

## Origines du jeu et organisation

La base de travail est le commit `bf4e0de` de `main`. Il distribue les mains et évalue les cartes jouables. La branche distante `feature/claude-test` au commit `c9b7c29` décrit aussi les échanges, le score, la pioche et le passage du service. Son code a servi de référence pour le déroulement du match.

| Élément | Emplacement |
| --- | --- |
| 53 cartes physiques saisies dans le dépôt, dont 4 services, 41 techniques et 8 spéciales | [Catalogue TypeScript](backend/src/data/datas.ts) |
| Table des retours extraite de la classe TechnicalShot, partagée avec le prototype historique | [Retours](backend/src/data/replies.ts) |
| État du match, validation du coup et de la zone, pioche, score et adversaire local | [Moteur](frontend/src/game/engine.ts) |
| Noms, couleurs, catégories et textes d’effets | [Présentation des coups](frontend/src/game/labels.ts) |
| Ordre des 53 pages de cartes et conversion des six zones entre carte et terrain | [Pages](frontend/src/game/printed.ts) et [coordonnées](frontend/src/game/layout.ts) |
| Volant et caméra orthographique, terrain et trajectoires | [Three.js](frontend/gymnase/shuttle.js), [animation](frontend/gymnase/flight.js) et [terrain](frontend/gymnase/hall.svg) |
| Cartes, commandes, score et pioche | [Rectos](frontend/gymnase/artwork.js), [interface](frontend/gymnase/game.js) et [styles](frontend/gymnase/game.css) |
| Vérifications des retours, des points et de la conservation des 53 cartes | [Tests](frontend/tests/game.test.ts) |

Le serveur Express historique reste disponible pour référence. Le nouveau mode solo importe le catalogue et les retours directement, sans appeler l’ancienne route HTTP. L’adversaire choisit parmi ses cartes légales et conserve le Joker en dernier recours. Il n’inspecte pas la main humaine. Le gymnase classique reste local. Le duel en ligne se joue dans Arena.

## Règles du jeu

Les [règles de référence](REGLES.md) rassemblent les indications de la dernière carte du PDF (page 54) et les précisions confirmées par le créateur. Elles couvrent le service, les retours autorisés, la pioche, les cartes spéciales et le score.

**Point gagnant** accompagne un coup technique du même joueur. La combinaison se joue en un seul tour. Seul un **Challenge OUT** déjà en main permet de la contrer.

## Illustration et modèles

Le blason au volant est dessiné dans le [dos des cartes](frontend/gymnase/desk.svg). Les mini-terrains et leurs trajectoires sont dessinés en SVG à partir du catalogue. Le parquet reste vierge de tout marquage. Toutes les ressources nécessaires au jeu sont dans le dépôt.

Le script [equipment.py](tools/equipment.py) construit le volant, la raquette et le trophée dans Blender. Le volant comporte seize plumes, un bouchon arrondi et une jupe évasée. Le rapport longueur sur diamètre est d’environ 1,27. Les cartes utilisent un rendu orthographique du modèle. La version glTF est animée sur le terrain. Le jeu affiche uniquement le volant sur le terrain. Les anciens personnages et leur script de création sont conservés à titre d’archive.

Dans Arena, les trois cartes **Point gagnant** partagent un [trophée spécifique](tools/trophy.py). Son médaillon reprend le volant du logo. Le jeu charge le [rendu WebP transparent](frontend/arena/media/trophy.webp) produit par Blender.

Les fichiers Blender permettent de modifier directement les scènes. Pour reconstruire les modèles et les [rendus](frontend/src/assets/render) depuis les scripts, exécuter ces commandes à la racine du dépôt. Elles remplacent les rendus et enregistrent les scènes aux chemins indiqués après `--`.

```sh
/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup -P tools/equipment.py -- ../Equipement.blend
/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup -P tools/trophy.py -- --blend ../Point-gagnant.blend
```
