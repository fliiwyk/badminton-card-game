# BadmintonCard

- Le jeu moderne est dans `frontend/arena`. Ne pas confondre avec l’ancien prototype lancé par `npm run dev`.
- Pour expérimenter, partir de la branche `atelier` ou de son archive. Si le dossier courant est une copie de référence, proposer une copie de travail séparée. Ne jamais pousser vers le dépôt d’origine, publier un site ou changer les accès sans demande explicite.
- Suivre [le guide de l’atelier](ATELIER.md). Une copie ZIP peut rester sans dépôt Git. Travailler localement, sans compte ni secret.
- Pour toute intervention sur la présentation du jeu, lire [DIRECTION-ARTISTIQUE.md](DIRECTION-ARTISTIQUE.md) avant de modifier les fichiers. Le terrain vu du dessus sans personnages, les deux trajectoires des cartes physiques et le déplacement du volant sont les repères prioritaires du créateur.
- Avant de modifier une règle, lire [REGLES.md](REGLES.md). Préserver les règles non concernées et vérifier le mode solo et le duel avec le même moteur.
- Depuis `frontend`, utiliser Node 22 à jour, `npm ci` si nécessaire puis `npm test`. Décrire les changements, les vérifications, la façon de jouer la situation et de revenir en arrière.
- Ne pas intégrer les fichiers privés du cadeau, les paramètres d’hébergement, les bases de données ou les identifiants à une proposition de changement.

## Dans cette copie de test

La racine Git peut être absente. Ne pas créer de dépôt distant et ne jamais configurer de jeton. Garder l’étiquette « Version de test » et les salons isolés. Le serveur local en mémoire n’a besoin ni de Wrangler ni de Cloudflare. Utiliser `npm run atelier` dans `frontend` pour voir les changements. Si un autre serveur occupe le port, vérifier son origine avant de choisir un autre port. Pour livrer un essai, exécuter `npm run atelier:verifier` depuis `frontend` puis donner le chemin absolu de la page autonome produite. Une demande visant seulement le code ou les règles ne vaut pas demande de publication.
