# BadmintonCard sur Mac

Le lanceur embarque un fichier HTML autonome dans une fenêtre WebKit en plein écran. Le jeu solo et la carrière fonctionnent hors ligne. Le bouton de jeu en ligne ouvre le site dans le navigateur par défaut.

## Construction locale

Sur le Mac de présentation, utiliser les outils de développement Apple avec Swift 5.9 ou plus récent. Depuis la racine du dépôt, passer en premier argument le fichier autonome produit par la construction Arena ou par `frontend/cinema/package_gift.py`. Choisir un dossier de sortie hors du dépôt.

```sh
tools/macos/build.sh "/chemin/jeu-autonome.html" "/chemin/sortie"
```

Le script fabrique `BadmintonCard.app` pour l’architecture du Mac utilisé, avec macOS 13 minimum et une signature locale. Il préserve les applications déjà présentes. Pour changer le texte ou la vidéo, reconstruire avec le nouvel HTML. Garder les fichiers personnels et l’application en dehors du dépôt.

## Présentation

Double-cliquer sur l’application dans le Finder. Utiliser **⌃⌘F** pour changer de mode d’affichage et **⌘Q** pour quitter. Chaque ouverture de la version cadeau commence par la dédicace. Le jeu conserve ses propres réglages et sa progression sur le Mac.
