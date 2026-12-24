# BadmintonCard

- Le jeu moderne est dans `frontend/arena`. Ne pas confondre avec l’ancien prototype lancé par `npm run dev`.
- Pour expérimenter, partir de la branche `atelier` ou de son archive. Si le dossier courant est une copie de référence, proposer une copie de travail séparée. Ne jamais pousser vers le dépôt d’origine, publier un site ou changer les accès sans demande explicite.
- Suivre [le guide de l’atelier](https://github.com/fliiwyk/badminton-card-game/blob/atelier/ATELIER.md). Une copie ZIP peut rester sans dépôt Git. Travailler localement, sans compte ni secret.
- Pour toute intervention sur la présentation du jeu, lire [DIRECTION-ARTISTIQUE.md](DIRECTION-ARTISTIQUE.md) avant de modifier les fichiers. Le terrain vu du dessus sans personnages, les deux trajectoires des cartes physiques et le déplacement du volant sont les repères prioritaires du créateur.
- Avant de modifier une règle, lire [REGLES.md](REGLES.md). Préserver les règles non concernées et vérifier le mode solo et le duel avec le même moteur.
- Depuis `frontend`, utiliser Node 22 à jour, `npm ci` si nécessaire puis `npm test`. Décrire les changements, les vérifications, la façon de jouer la situation et de revenir en arrière.
- Ne pas intégrer les fichiers privés du cadeau, les paramètres d’hébergement, les bases de données ou les identifiants à une proposition de changement.
