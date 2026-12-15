# BadmintonCard · gymnase

Le gymnase est l’écran de jeu du mode solo. À l’ouverture, l’ordinateur sert et vous recevez à gauche. Les cartes de l’ordinateur restent face cachée en haut du terrain, les vôtres sont visibles en bas. La première main propose plusieurs retours possibles. Essayez **Lob / Amorti**, puis **Jouer · Amorti**. Le bouton de pause donne accès à la collection, à l’historique et aux formats en deux sets gagnants de 7, 15 ou 21 points.

Depuis le dossier `frontend`, lancer `npm ci` puis `npm run dev` pour développer. La commande `npm run offline` produit le fichier autonome `dist/offline/index.html`.

## Organisation

- `game.js` orchestre les tours, les commandes, les fenêtres et la mise en page. Le moteur de `../src/game/engine.ts` détermine les coups légaux, le score et les actions de l’ordinateur.
- `artwork.js` construit les rectos à partir du catalogue. `board.html`, `hall.svg`, `desk.svg` et `header.svg` composent le terrain et l’interface.
- `card-motion.js` positionne la main et anime la pose à gauche avant la frappe. Après le vol, les cartes de remplacement quittent la pioche et se retournent dans la main. Les cartes piochées par l’ordinateur restent face cachée. Les animations partagent le même chronomètre que le volant pour respecter la pause et la réduction des animations.
- `flight.js` place le volant et sa trace dans les six zones du court. `shuttle.js` affiche le modèle Blender à seize plumes en vue orthographique avec Three.js. Sans WebGL, le rendu transparent suit le même mouvement. En mode de réduction des animations, le volant est placé directement à l’arrivée.

Consulter les [repères artistiques](../../DIRECTION-ARTISTIQUE.md) avant toute modification visuelle.
