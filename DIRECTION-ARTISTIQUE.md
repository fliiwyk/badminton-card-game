# BadmintonCard · repères à conserver

## Priorités validées

- **Le terrain occupe le centre entre les deux mains.** La main adverse est en haut, face cachée. Chaque dos représente une carte effectivement en main. La main locale est en bas, face visible. Sur ordinateur, les dos partagent le bandeau du score pour laisser au terrain toute sa hauteur. La carte jouée se pose à gauche et la pioche reste à droite.
- **Le terrain se voit du dessus en entier.** La caméra reste à la verticale pendant le jeu et les frappes. Les limites, les lignes de service, les deux camps et le filet restent visibles. Le terrain reste dégagé. **Aucun personnage, raquette ou avatar sur le court.** Seul le volant bouge pendant le coup. Pas de vue de profil ni de perspective en trois quarts.
- **Les rectos conservent les schémas du jeu physique.** La référence est le PDF fourni par le créateur, `0jeu front fusion.pdf` (53 rectos, carte Smash aux pages 13 et 14). Terrain vert vertical, lignes blanches, cadre violet pour les techniques et rouge pour les services, pions en U avec disque, pointillés bleus et rouges, volants blancs au bout des trajectoires. La couleur dépend du côté de départ. Sur certaines cartes, les deux départs sont du même côté.
- **Les deux tracés restent visibles simultanément sur une carte technique**, y compris en main. Le nom, le picto et les éventuels effets de frappe laissent le schéma lisible. Une illustration en grand, deux lignes de texte ou un dessin de profil ne peuvent pas le remplacer. Les cartes de la main sont visibles de face. Le verso avec le logo est réservé à la pioche et aux cartes masquées par le jeu.
- **Le volant traverse réellement le terrain.** Depuis le point de frappe, il passe au-dessus du filet et atteint la cible de la carte. La trace sert à lire le coup. Le volant lui-même se déplace, bouchon en avant. Utiliser le modèle court à seize plumes créé dans Blender.
- **La carte se pose avant le départ du volant.** Elle quitte la main et reste visible à gauche du terrain. Sur écran étroit, sa place est à gauche sous le terrain. Après le vol, les cartes de remplacement partent de la pioche et se retournent en rejoignant la main. Une pioche manuelle suit le même mouvement.
- Le joueur local est en bas sur la carte et à gauche sur le plateau paysage. La rotation d’un quart de tour dans le sens horaire conserve les six zones. Utiliser les coordonnées de `frontend/src/game/layout.ts` et les coups du catalogue. La numérotation du PDF est donnée par `frontend/src/game/printed.ts`.

## Style retenu pour le gymnase

Cartoon de club de badminton, parquet mat, terrain vert, score à volets, lettrage sportif lisible et matériel utile. Le parquet ne porte aucun numéro ni tracé d’un autre sport. Les lignes blanches sont réservées au terrain de badminton. Ne pas ajouter de petits traits de repérage au milieu des demi-terrains. Garder les accessoires discrets. Une seule priorité à la fois, la carte sélectionnée avant la frappe puis le volant pendant le vol. Pas de palmiers, d’étoiles, de halos, de dégradés décoratifs ou de rangée de boutons ronds. Pas de générateur d’images. Le nom du jeu est **BadmintonCard** et le logo figure sur le dos des cartes.

## Identité de la maquette Arena

- Logo blanc et violet, dans la teinte des cartes techniques. Conserver le pictogramme du volant et supprimer les traits dorés. Appliquer le même traitement au dos des cartes et à l’icône du jeu. Le liseré doré en main reste un repère de jouabilité.
- L’accueil montre les trois cartes en éventail. Le gros volant décoratif disparaît. Le volant de l’échange et les volants des schémas imprimés conservent leur rôle.
- À chaque point, montrer en grand la carte décisive à côté du score. Un coup avec Point gagnant montre ses deux cartes côte à côte. Le résultat reste lisible jusqu’à l’action du joueur, y compris si les animations sont réduites.
- À l’ouverture d’un match ou d’une revanche, le paquet s’ouvre en deux éventails. En moins de deux secondes, les cartes rejoignent leurs emplacements réels, la pioche à droite et le service à gauche. Le volant part ensuite. En duel local, garder les deux mains masquées jusqu’à « Voir ma main ».
- En solo, nommer l’adversaire « Ordinateur ». Entre deux échanges, conserver uniquement « Échange suivant ». Le menu est accessible par la pause au choix des cartes et à la fin du match.
- Distinguer les frappes par leur vitesse, l’inclinaison du volant, la hauteur lisible dans l’ombre et le son de l’impact. Le slice suit la même courbe en aperçu et en vol. Son impact laisse entendre un frottement bref sur le cordage. Écarter les grincements de semelles. Le smash fait vibrer uniquement le court. Conserver le son du cordage et la résonance de la salle captés en match.
- **Challenge OUT** est la seule coupure vers une vue au ras du sol pendant un échange. La carte se pose à gauche et reste lisible 1,05 s, y compris quand l’ordinateur la joue. Ensuite, le ralenti 3D de 4,65 s occupe tout l’écran. La caméra suit la chute du volant depuis un mètre au-dessus du tapis. Le bouchon touche le sol au-delà du bord blanc et rebondit en silence. Seuls cinq battements de cœur de plus en plus rapprochés accompagnent le ralenti, sans bruit de choc ni applaudissements. L’empreinte et le verdict OUT apparaissent ensemble après le dernier battement. Revenir au terrain en vue verticale avec la trajectoire contestée inchangée. Aucun encart d’arbitrage sur le court.
- Le smash est la frappe la plus sonore. La musique d’ambiance s’efface pendant les frappes et le ralenti. On peut la régler ou la couper en conservant les bruitages depuis l’accueil et la pause.

## Vérifications avant livraison

1. Vérifier la lisibilité des deux trajectoires de chaque carte à la taille de la main, puis en grand. Conserver le Smash de la page 14 comme référence. Le tracé bleu relie le fond gauche au mi-court gauche. Le rouge relie le mi-court droit au fond droit.
2. Survoler une carte jouable et comparer la cible au schéma. Suivre le volant du départ à l’arrivée sur le terrain, même en redimensionnant la fenêtre.
3. Vérifier une partie complète contre l’ordinateur, avec la pioche, le score, une fin de match et une revanche. La présentation du gymnase est désormais celle de la partie jouable. Conserver le moteur, les règles, les familles de coups et le système de cartes.
