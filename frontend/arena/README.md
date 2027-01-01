# BadmintonCard · Arena

Arena est un deuxième point d’entrée pour le jeu. Les fichiers du gymnase classique, les trajectoires, les règles et le jeu de 53 cartes sont conservés.

## Lancer le jeu

Avec Node.js 22 et npm, depuis le dossier `frontend` après `npm ci`.

| Commande | Fonction |
| --- | --- |
| `npm run arena` | Développement de cette interface |
| `npm run arena:build` | Fichier autonome `arena/dist/index.html`, à ouvrir par double-clic |
| `npm run arena:web` | Interface statique dans `arena/web/dist/`, sans service de matchs |
| `npm run atelier:installer` | Site fabriqué, installable et jouable sans connexion, sur le port 5188 |
| `npm run arena:host` | Interface et serveur du duel en ligne dans `arena/hosted/dist/` |
| `npm test` | Règles, coordonnées, parties complètes simulées et défis |
| `npm run dev` ou `npm run offline` | Interface classique et export classique, indépendants d’Arena |

Le fichier autonome contient les images, le modèle, les polices, les pistes audio et le code du jeu. Les modes locaux fonctionnent hors connexion. Le bouton Jouer en ligne est masqué dans le fichier autonome de test. Si le navigateur autorise le stockage local, **Reprendre** retrouve le dernier match solo, de carrière ou de duel local, même après fermeture. La sauvegarde contient les mains, le score, la pioche et le temps de jeu. Un nouveau match local utilise le même emplacement, `badminton-match-v1`. Les défis et le mode en ligne le laissent intact. En duel local, les mains restent masquées à la reprise.

La version web charge les ressources séparément avec des noms de fichiers versionnés. Le navigateur peut réutiliser les fichiers inchangés. Les effets audio sont demandés au premier geste avec le son activé. La musique attend que son volume soit actif. Le gymnase ne se charge qu’au premier échange ou à l’essai du curseur, si son réglage est actif. Pour tester cette version localement, exécuter `python3 -m http.server 8080 --bind 127.0.0.1 --directory arena/web/dist` depuis `frontend`, puis ouvrir [le jeu](http://127.0.0.1:8080).

## Installer le jeu sur un téléphone

La version web s’installe depuis le navigateur. Elle s’ouvre alors avec sa propre icône, en plein écran, et les modes locaux fonctionnent sans connexion. Sur Android, utiliser le menu de Chrome puis **Installer l’application** ou **Ajouter à l’écran d’accueil**. Sur iPhone, utiliser **Partager** puis **Sur l’écran d’accueil**. Les duels en ligne demandent toujours une connexion.

- `install/plugin.mjs` ajoute la fiche de l’application, les icônes et `sw.js` à la version web uniquement. Le fichier autonome et l’éditeur local n’en contiennent aucun.
- `install/sw.js` copie le jeu sur l’appareil après l’ouverture de la page, soit environ 8 Mo. Avec une connexion, la page vient toujours du site. Une nouvelle version est donc visible immédiatement. Sa copie remplace l’ancienne quand le jeu est fermé. `/api/duel` et `/atelier-version.json` ne sont jamais copiés.
- `safe-area.js` écarte le score, les cartes et les messages de la caméra et de la barre du bas. Sans encoche, le terrain garde exactement sa place.
- Les icônes reprennent `media/icone.svg`. Celle d’Android laisse une marge pour les découpes rondes.

Pour essayer sur un ordinateur, lancer `npm run atelier:installer`, attendre quelques secondes, arrêter le serveur puis actualiser la page. Le jeu s’ouvre encore.

## Ouvertures

Le [générique Premier vol](https://badmintoncard-atelier.thomas1298.workers.dev/#intro) est proposé une fois par onglet avant le menu. **Jouer** lance les 7,7 secondes du film avec son thème original. Le jeu prépare **Courtside Cards** pendant la projection et lance cette musique au menu, puis garde la même boucle en partie. **Passer** ou Échap mène directement au menu. **Réglages → Revoir la cinématique** relance le film avec les préférences audio du jeu. Les invitations, les liens vers la carte, la reprise et le mode « Réduire les animations » évitent le générique à l’ouverture.

L’édition cadeau propose son propre film à la place du générique public. Le bouton de l’enveloppe sur l’accueil le rejoue. Avec les animations réduites, le jeu passe directement au menu ou présente la lettre statique. Le [dossier de réalisation](../cinema/README.md) décrit le rendu et la personnalisation hors ligne.

## Jouer à distance

Ouvrir [Jouer en ligne](https://badmintoncard-atelier.thomas1298.workers.dev/#en-ligne), saisir un pseudo puis choisir la visibilité et les points par set. À l’arrivée du deuxième joueur, le serveur désigne au hasard celui qui choisit la couleur du jeton. Son adversaire reçoit la face opposée. Le serveur lance le jeton une seule fois après le choix.

- **Privé** est le choix initial. Envoyer le lien ou le code de 12 caractères uniquement à l'invité. Toute personne disposant de cette invitation peut prendre la place libre.
- **Public** fait apparaître le match dans la liste. Une partie en cours y reste visible avec la mention « Complet ». Les deux joueurs voient chacun leur main et le même tirage.
- Après un point, les deux joueurs valident la suite. Actualiser le même onglet permet de retrouver sa place via `sessionStorage`. Quitter via le menu ferme la partie pour les deux joueurs. Si un appareil se déconnecte ou passe en arrière-plan, la place est conservée pendant 25 secondes après le dernier signe de présence. Le contrôle continue pendant la pause, les animations et les résultats des échanges. Une partie sans action de jeu expire aussi au bout de 30 minutes.
- **Chat** ouvre la discussion du match en haut à droite. Les deux joueurs peuvent écrire, utiliser trois réactions rapides ou masquer les messages. La limite est de 160 caractères par message. Le serveur conserve les 24 derniers messages de la partie, effacés au dernier point, au départ d’un joueur ou à la purge du match expiré. L’aide se trouve dans le menu de pause.
- À la fin du match, **Revanche** permet de solliciter l’adversaire. Lorsque les deux joueurs acceptent, un nouveau tirage les départage dans le même salon. La visibilité et le format sont conservés. Les scores et les mains repartent de zéro avec une nouvelle distribution.

## Modes locaux

- **Jouer en solo → Jouer contre l’ordinateur** permet de choisir le niveau et de lancer un match en deux sets gagnants de 5, 8 ou 15 points. La distribution est aléatoire.
- **Jouer en solo → Mode carrière** ouvre la carte du monde et donne accès aux cinq étapes définies dans `career.js`. Pamiers, la coupe régionale, le championnat national, l’Open international et le championnat du monde se jouent en deux sets gagnants. Les adversaires passent du niveau débutant au niveau expert et les sets de 5 à 15 points. Seule la première victoire sur chaque étape est enregistrée, dans `badminton-career-v1` sur cet appareil.
- **Duel local** fait jouer deux personnes à tour de rôle sur un seul appareil. Le joueur 1 a le camp gauche et le joueur 2 le camp droit. Après un changement de joueur, les deux mains sont masquées. Le nouveau joueur choisit « Voir ma main » pour retrouver ses cartes en bas de l’écran. Le haut montre uniquement les dos de la main adverse.
- **Entraînement** propose trois exercices avec des distributions préparées à partir des 53 cartes. Chaque défi se termine après une tentative. Le moteur valide l’action suivant les [mêmes règles](../../REGLES.md) qu’en match. Les défis abordent l’amorti, le slice accompagné de Point gagnant et la réponse avec Challenge OUT.

## Carte du monde

Le **Mode carrière** ouvre directement la carte sur la prochaine étape à gagner. Le [globe](https://badmintoncard-atelier.thomas1298.workers.dev/#monde) et la liste utilisent les mêmes victoires. Les cinq villes se visitent dès le départ. Gagner le tournoi d’une ville donne accès au match suivant.

Sélectionner une ville sur le globe puis **Entrer** pour visiter sa maquette. Le bouton **Ville** et les repères du globe ouvrent aussi cette vue. Seul l’écran de la ville propose **Jouer** ou **Rejouer**. Chaque ville reste accessible même si son tournoi est verrouillé. La barre d’adresse permet de partager la visite sur le Web. Les liens ne modifient ni les titres ni le match en pause.

| Ville | Repères de la miniature |
| --- | --- |
| [Pamiers](https://badmintoncard-atelier.thomas1298.workers.dev/#pamiers) | Clocher de Saint-Antonin, canal et Pyrénées |
| [Toulouse](https://badmintoncard-atelier.thomas1298.workers.dev/#toulouse) | Capitole, Saint-Sernin et pont sur la Garonne |
| [Paris](https://badmintoncard-atelier.thomas1298.workers.dev/#paris) | Tour Eiffel, façades et bateaux sur la Seine |
| [Kuala Lumpur](https://badmintoncard-atelier.thomas1298.workers.dev/#kuala-lumpur) | Tours Petronas, passerelle, parc et tribunes |
| [Tokyo](https://badmintoncard-atelier.thomas1298.workers.dev/#tokyo) | Pagode, cerisiers, train et mont Fuji |

Faire glisser la carte pour la tourner. Utiliser la molette, deux doigts ou les commandes + et − pour zoomer. Les flèches du clavier fonctionnent quand la carte a le focus. **Solo** revient au choix du mode. Annuler le tirage au sort conserve la ville choisie. La liste des étapes reste accessible sur les appareils sans 3D.

Les maquettes interprètent librement les lieux, les distances et les proportions. Pamiers s’inspire du [patrimoine de la ville](https://www.ville-pamiers.fr/mes-demarches-administratives/urbanisme/patrimoine/). Les courts sont imaginaires. Le jeu construit uniquement la ville visitée et libère sa géométrie au changement de vue. Les contours terrestres de `world/land.json` proviennent des [polygones terrestres à 1:110 millions](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson) de [Natural Earth, domaine public](https://www.naturalearthdata.com/about/terms-of-use/).

## Couleurs du club

Les réglages et la pause proposent quatre thèmes, violet, rouge, bleu et jade. Le thème est mémorisé par appareil. Il modifie le menu, les dos, le logo et l’habillage du score. Les couleurs du jeton et des rectos conservent leur signification.

## Tirage au sort

Avant la distribution, choisissez **Violet** (volant) ou **Orange** (raquette). En duel local, le joueur 1 choisit. Si le jeton retombe sur la couleur choisie, ce joueur sert. Sinon, son adversaire sert. Le service part automatiquement. En duel local, le jeu passe donc la main au réceptionneur. Un nouveau tirage est proposé à chaque revanche. Le tirage ne s’applique ni aux entraînements, ni aux reprises, ni aux changements de set.

La touche Échap permet de revenir au choix du format avant de lancer le jeton. Après le lancer, la face et le serveur restent affichés pendant 1,8 seconde. « Réduire les animations » affiche directement ce résultat.

La couleur choisie identifie le joueur pendant tout le match, à la base des trajectoires, sur le score, au Moneytime et dans le bilan. L’adversaire prend l’autre couleur. Le violet suit le thème du club. La reprise conserve ces couleurs. Les entraînements utilisent le violet à gauche. Les teintes sont définies dans `players.css`.

La distribution d’ouverture dure 1,96 seconde. Entre les sets, le jeu affiche le dernier point et sa carte décisive pendant 3,2 secondes, puis annonce automatiquement le vainqueur et le score du set dans un bandeau central. Les cartes se regroupent au filet, se séparent en deux paquets, se mélangent puis rejoignent les deux mains en 1,92 seconde. Le titre **Deuxième set** ou **Set décisif** apparaît avant le service. Espace ou Échap permet de passer le bandeau ou la distribution. Avec « Réduire les animations », le bandeau reste fixe deux secondes et le mélange est omis. Les défis, la reprise et les échanges suivants démarrent directement.

Le bouton Collection ouvre le Smash de la page 14. Les flèches permettent ensuite de parcourir les 53 cartes. Pendant un échange, cliquer sur le dernier coup donne accès aux réponses possibles et à l’historique.

Après un point, la dernière carte jouée s’agrandit à côté du score. Les deux cartes d’une combinaison restent visibles ensemble. Pour un Challenge OUT ou un Challenge, le texte précise quel coup a été contesté et la réponse de l’arbitre. Dans un même set, choisissez « Échange suivant » pour reprendre le jeu. Pour rejoindre le menu en cours de match, ouvrez la pause au moment de choisir une carte. En fin de match, vous pouvez rejouer, revoir les points, changer de format ou quitter. L’option « Réduire les animations » affiche directement ce résultat.

## Niveau de l’ordinateur

En solo, choisissez le niveau avant de lancer un format. Le choix est enregistré au lancement du match. Annuler préserve le niveau du match en pause. Le bouton **Revanche** conserve le niveau, **Changer de format** permet de le modifier.

- **Débutant** renvoie une fois sur deux le coup ordinaire qui laisse le plus de réponses. Sinon, il choisit au hasard parmi les coups autorisés. Il utilise Point gagnant une fois sur dix.
- **Intermédiaire** est le niveau par défaut. Il privilégie les coups gagnants et les combinaisons. Il garde son Joker pour un retour difficile.
- **Expert** mémorise les cartes jouées depuis le début du set. Il estime les retours possibles, anticipe sa prochaine réponse et accepte de dépenser plus facilement une carte spéciale sur un volant de set ou de match. Il tente Challenge quand ses autres coups lui laissent moins de chances.

Les trois niveaux suivent les mêmes règles. L’ordinateur connaît sa main, la taille de la vôtre, le nombre de cartes dans la pioche et les coups publics. Les cartes qui viennent de retourner sous la pioche sont connues en groupe. Leur ordre reste caché. La mémoire repart de zéro à chaque set.

## Tableau des sets et bilan

En solo et en duel, le premier à remporter deux sets gagne. Pendant le jeu, les noms et le nombre de sets remportés apparaissent à gauche des points en cours. L’en-tête rappelle l’objectif de points. Ouvrez la pause ou le bilan pour consulter les scores de tous les sets. À chaque nouveau set, le vainqueur du précédent sert à 0–0 avec une nouvelle distribution de sept cartes par joueur.

L’écran de fin d’échange annonce **Volant de set** ou **Volant de match** selon que le prochain point permet de conclure le premier ou le deuxième set du joueur concerné. À 4–4, 7–7 ou 14–14 selon le format, le jeu continue jusqu’à deux points d’écart. À 9–9 en 5 points, 14–14 en 8 points ou 20–20 en 15 points, le **Point décisif** attribue le set, au maximum à 10–9, 15–14 ou 21–20.

À la première égalité décisive de chaque set (4–4, 7–7 ou 14–14), **Moneytime** affiche le score et rappelle les deux points d’écart avant le récapitulatif du point. L’annonce dure 2,54 secondes, ou 1,8 seconde sans mouvement si les animations sont réduites. Espace ou Échap permet de la passer. Le temps de jeu reprend au service. Les rangées de lumières violettes et orange restent aux deux extrémités du terrain pendant la prolongation. Au point décisif (9–9, 14–14 ou 20–20 selon le format), seul le rappel du point décisif s’applique.

Le bilan conserve les cartes décisives et compare les deux joueurs. Chaque segment sous le score représente un point dans l’ordre du match, dans la couleur du joueur. Survolez un segment pour retrouver le score à cet instant. Sélectionnez Match ou un set pour comparer les statistiques et isoler les points de la période. Les smashs décisifs comprennent les smashs non retournés, même sans carte bonus. Les fautes de service sont comptées du côté du serveur.

- Les coups comprennent les services, les frappes techniques et le Smash gagnant. Le plus long échange se mesure en coups. Les pioches, le Joker et les décisions d’arbitrage ne sont pas des frappes. Les coups d’un échange rejoué après un Let sont comptés, sans ajouter de segment à la bande des points.
- Une combinaison avec Point gagnant compte pour un seul coup. Le bilan crédite un point gagnant si la combinaison ou le Smash gagnant aboutissent. Un Challenge OUT, ou un Challenge dont la réponse est OUT, crédite uniquement le joueur qui a contesté le coup. Une réponse IN donne le point sans créditer de coup gagnant.
- Le chrono cumule les échanges du service au résultat, choix des cartes inclus. Il s’arrête pendant les pauses, les consultations hors du choix de carte, le passage de main en duel, les intervalles entre points et lorsque l’onglet est masqué.

**Revoir les points** ouvre la liste des points du match, set par set, avec le score, le coup décisif et le nombre de coups. Choisissez un point pour revoir l’échange sur le terrain, avec ses cartes, ses trajectoires et ses ralentis. La liste des coups remplace la main et suit l’échange, dans la couleur de chaque joueur. « Point suivant » enchaîne, « Revoir » recommence et Échap ramène à la liste. Les échanges rejoués après un Let n’y figurent pas. Le match n’est pas conservé après le retour au menu ou une revanche.

**Revanche** relance le même mode et le même format avec une nouvelle distribution, un score vierge et le chrono à zéro.

## Jouer une carte et piocher

Le tout premier service du match attend le joueur. Un bouton **Jouer** occupe le rond du premier serveur, dans sa couleur. Un clic, Espace ou Entrée le referme et le volant part. En ligne, chacun lance le service sur son écran. Les sets suivants, les échanges rejoués et l’entraînement s’enchaînent sans bouton. Le chrono démarre au service.

Cliquez sur une carte dorée ou faites-la glisser sur le terrain avec la souris ou le doigt. Relâchez-la hors du terrain ou appuyez sur Échap pour annuler le geste. Les touches de 1 à 9 puis 0 sélectionnent les cartes de la main.

« Jouer les coups simples en un clic » est activé par défaut dans les réglages. Un choix déjà mémorisé reste valable. Seule une carte technique avec un unique retour possible et sans Point gagnant disponible part directement. Les cartes spéciales demandent confirmation.

Avec **Point gagnant** en main, sélectionnez ou glissez votre carte technique. « Oui, jouer les deux cartes » ajoute le bonus. « Non, garder Point gagnant » joue la même frappe seule. Fermer la fenêtre annule le choix. Seul un Joker peut autoriser les deux tracés d’une même carte. Dans ce cas, choisissez d’abord la trajectoire. Vous pouvez aussi sélectionner Point gagnant en premier pour voir toutes les frappes auxquelles l’associer.

Dans un même set, chaque joueur conserve toutes ses cartes d’un échange à l’autre. Le jeu complète uniquement les mains de moins de sept cartes. Sans retour possible, vous pouvez piocher jusqu’à trois fois, même avec dix cartes ou plus. Les cartes s’adaptent à l’espace disponible.

Chaque joueur dispose d’un **Let** par set. Au premier blocage après les pioches, l’échange est rejoué sans point et le même joueur sert de nouveau. Le bouton de la dernière pioche indique « Dernier essai avant Let » tant qu’il est disponible. Hors du choix d’une pioche de secours, cliquer sur la pioche affiche les Let restants. L’historique garde la trace des échanges rejoués. Dès que la dernière pioche se révèle injouable, « Let, point à rejouer » (« Gêne extérieure ») s’affiche pendant 3,6 secondes. Si le Let du set est déjà utilisé, l’animation **Faute** (« Mauvais retour ») dure 4,4 secondes et le point va à l’adversaire. Espace ou Échap permet de passer ces annonces. Elles restent fixes pendant la même durée si les animations sont réduites. Leur texte se règle dans `call.js`, leur temps de lecture avec `reading`. Une partie enregistrée avant cette règle reprend avec un Let par joueur.

Le lob permet de renvoyer un service court depuis le bon mi-court. Après un Joker, le joueur choisit un coup technique depuis le mi-court gauche ou droit. Seuls Point gagnant et Smash gagnant ouvrent la possibilité de jouer un Challenge OUT déjà en main. Challenge répond à tous les autres coups techniques, jamais à un service. Voir les [règles détaillées](../../REGLES.md).

La troisième pioche de secours marque un temps d’arrêt au-dessus du terrain. Après un battement de cœur, votre carte se retourne en 0,90 s et reste visible de face pendant 0,32 s avant de rejoindre la main. La séquence dure 2,16 s au total. Celle de l’ordinateur reste face cachée. Le score reste inchangé à l’écran jusqu’à la fin de la pioche. Les deux premières pioches et les cartes de remplacement gardent leur rythme habituel. Le mode « Réduire les animations » supprime cette attente.

## Cartes en mouvement

La prise suit le pointeur et se relève progressivement au doigt. Une carte glissée sur le terrain attend la confirmation là où elle a été relâchée. En cas d’annulation, elle revient dans la main en 155 à 275 ms selon la distance. Une nouvelle saisie interrompt ce retour. Échap pendant le glisser, un changement de fenêtre ou un redimensionnement annulent immédiatement la saisie.

Les cartes voisines réservent les emplacements des cartes de remplacement dès la pose. Elles restent fixes pendant le vol et la pioche automatique. `grip.js` calcule la prise, le retour et le léger décalage entre cartes d’une même rangée. Le moteur conserve l’ordre et la composition des deux mains.

La pose dure 540 ms depuis la main, 365 ms après un glisser et 620 ms pour l’adversaire. Sa carte reste ensuite lisible 0,70 s, avec le nom du coup et sa cible, avant le départ du volant. Une combinaison ajoute 110 ms. Le premier coin touche la pile à 79 % du mouvement de chaque carte. La carte finit de basculer puis le volant part. Les cartes de ralenti conservent leur pose de 600 ms. La dernière pioche garde son retournement lent.

Dans `paper.js`, une rotation Three.js oriente le recto, le verso et les tranches. La projection de chaque surface évite que WebKit aplatisse les bords. Dans `card-stage.js`, seules les cartes en déplacement sont isolées du plateau. Les impressions SVG restent fixes et le jeu anime les transformations et l’opacité avec la même horloge que le volant. Le jeu libère les calques à la fin de chaque mouvement.

## Frappes et son

`pace.js` regroupe le rythme des échanges. Le service est annoncé pendant 0,95 s avant la frappe. L’ordinateur attend 1,25 s avant de répondre et 0,80 s entre deux pioches de secours. Avec « Réduire les animations », il attend 0,90 s. Tous les vols sont allongés de 25 % par rapport aux durées de référence de `strokes.js`.

La vitesse diminue selon une loi de traînée quadratique le long du tracé imprimé. La durée varie de 7,5 % au maximum selon la distance. La hauteur et la rotation sont stylisées pour la vue du dessus. Dans `strokes.js`, `rise` règle la hauteur visible de la courbe et `falls` désigne les coups qui retombent dès la frappe. Dans `comet.js`, `memory` règle la durée de vol conservée dans la queue de comète. L’inclinaison suit la montée puis la descente. Le smash pointe d’emblée vers le bas. Ces paramètres visuels ne déterminent jamais le résultat du coup.

Le Spin suit le même tracé et dure aussi longtemps qu’un contre-amorti. Le volant tourne cinq fois sur lui-même et oscille avant de se stabiliser. `swirl.js` dessine les deux fils enroulés derrière les plumes. L’effet s’arrête à l’arrivée et n’apparaît pas avec « Réduire les animations ».

Les zones de la carte fixent le départ et l’arrivée. Au fond du court, le volant va un peu plus loin que sur le dessin imprimé pour que le bouchon tombe dans le couloir arrière. Les rectos ne changent pas.

Le modèle de terrain `media/shuttle-nacre.glb` est généré depuis la racine du dépôt avec `blender -b --factory-startup --python-exit-code 1 -P tools/nacre-shuttle.py`. Ajouter `-- Volant-Nacre.blend` pour enregistrer la scène modifiable. Au chargement, les seize plumes, les attaches et le bouchon sont regroupés par matière pour limiter le nombre de dessins à six. Sans WebGL, le symbole vectoriel Nacre des cartes suit le même tracé.

La boucle instrumentale **Courtside Cards** démarre à la première interaction avec le son activé. Dans **Réglages** ou **Temps mort**, « Son du jeu » coupe tout et « Musique d’ambiance » permet de couper uniquement la musique. Le curseur règle le volume de la musique, initialement à 45 %. Le jeu mémorise le dernier niveau non nul. La musique baisse pendant les frappes et s’efface complètement pendant le ralenti. Elle se coupe lorsque l’onglet est masqué.

« Ambiance du gymnase » règle séparément le murmure du public. Il démarre à 20 % en solo et en duel local. Le curseur donne un aperçu de 2,8 secondes et l’interrupteur restaure le dernier niveau choisi. La salle s’efface pendant la pause, les ralentis, la dernière pioche et lorsque l’onglet est masqué. Le murmure monte légèrement à l’annonce Moneytime et au dernier point d’un set ou du match, sauf pendant un ralenti.

La carte se pose avant le départ du volant. Pour lire un dégagé ou un lift, suivez l’écart entre le volant et son ombre. L’amorti ralentit à l’approche du filet, le mi-court reste tendu et le slice dessine la courbe annoncée au survol. Seul un smash fait brièvement vibrer la surface de jeu. « Réduire les animations » affiche directement la position finale.

Pour essayer le ralenti, ouvrir **Entraînement → Le contre** et jouer **Challenge OUT**. La carte se pose à gauche du terrain en 0,60 s. Elle reste visible 1,05 s avant le ralenti de 4,65 s. Cinq battements de cœur accompagnent la descente depuis un mètre de haut. Ils cessent environ 0,2 s avant le contact à 3,12 s. L’empreinte noire apparaît au contact du bouchon avec le sol. Le rebond et le verdict OUT à 3,68 s restent silencieux.

**Challenge** reprend ce ralenti sans dévoiler la réponse. Elle est tirée dans le moteur au moment où la carte est jouée. En ligne, le serveur la tire une seule fois et les deux écrans reçoivent la même. Le volant tombe sur la ligne pour IN, à côté pour OUT. Le bandeau bleu ou rouge indique aussi qui marque et reste affiché 1,3 s de plus. Avec « Réduire les animations », la réponse se lit directement dans le récapitulatif.

Sur un service court ou long, la carte **Faute de service** se pose à gauche en 0,60 s et y reste 0,77 s avant le ralenti de 3,78 s. Le filet se creuse au contact à 1,06 s, puis se détend. Le volant retombe côté serveur. Le verdict apparaît à 2,86 s. Le point revient au réceptionneur.

La bande-son du ralenti part de la frappe de service du match de Ljubljana. On entend ensuite le contact du filet à 1,06 s puis deux notes descendantes à 1,32 s pour signaler le point perdu par le serveur. La chute, le verdict et la pioche de remplacement sont silencieux. Le jeu ne sonne à l’affichage du score que si le signal du ralenti n’a pas été joué. Si le jeu est mis en pause, la lecture reprend à la position du volant. Pour la régénérer après modification de la scène, exécuter `python3 tools/service-audio.py` depuis la racine du dépôt avec NumPy, Node, les dépendances du jeu et FFmpeg.

Un clic ou Espace passe le ralenti, Échap le met en pause. Si WebGL 2 manque ou si les animations sont réduites, la partie se poursuit directement.

La scène reconstitue la décision de la carte. La frappe contestée détermine l’inclinaison et la rotation du volant. La position de l’empreinte est illustrative. Le moteur, les zones du jeu papier et la trajectoire sur le plateau restent inchangés.

Avec **Point gagnant**, une traînée dorée suit le volant jusqu’à la réception. Le trait doré reste visible pendant la réponse adverse, même avec les animations réduites. Pour essayer l’effet, ouvrir **Entraînement → Le slice gagnant** et associer les deux cartes.

Une traînée de flammes suit les plumes pendant le smash. La carte spéciale **Smash gagnant** et la combinaison **Smash + Point gagnant** produisent une flamme dorée plus longue et un souffle stéréo dans le sens du vol. Les deux peuvent toujours être contrées par un Challenge OUT. La carte spéciale Smash gagnant n’a pas de zone imprimée. Son animation part de la réception et vise le mi-court en face, sans ajouter de zone au moteur.

La version hors ligne embarque neuf frappes extraites du [point décisif de Kaja Stanković, filmé par le Badminton klub Ljubljana](https://commons.wikimedia.org/wiki/File:Zmagovalna_to%C4%8Dka_Kaje_Stankovi%C4%87_za_tretji_naslov_slovenske_prvakinje.webm) sous [licence CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Les extraits sont découpés, filtrés et équilibrés. Les frappes gardent leur hauteur originale et la résonance de la salle. Pour le slice, deux de ces contacts sont retravaillés afin de faire entendre le frottement sur le cordage. Les [bruits de cartes de Kenney](https://kenney.nl/assets/casino-audio) sont sous licence CC0. Les [crédits complets](media/sounds/credits.txt) figurent aussi dans Règles du jeu → Licences.

Pour refaire les extraits avec FFmpeg et les deux slices avec Python 3 et NumPy, utiliser le fichier WebM original de Wikimedia Commons et lancer `sh tools/match-audio.sh chemin/vers/match.webm`. Pour recréer la boucle du gymnase à partir du même match, lancer `python3 tools/hall-audio.py chemin/vers/match.webm`. Les horaires se rapportent à cette version de 32 secondes.

## Fabrication

- `match.js` orchestre la présentation locale de cette maquette. La logique reste dans [le moteur partagé](../src/game/engine.ts). Le déplacement des cartes, le volant Three.js, ses coordonnées et les tracés imprimés viennent du [gymnase](../gymnase).
- `toss-scene.js` détermine le premier serveur à partir d’un bit aléatoire du navigateur, sans consommer le hasard de la pioche. La pose du jeton de 42 mm est calculée à partir du temps écoulé. `token.js` prépare les deux faces puis projette le cylindre et sa tranche cannelée sur un canevas 2D à partir de la rotation Three.js. `toss.js` transmet le serveur à la nouvelle partie uniquement à la fin de la présentation.
- `strokes.js` calcule le mouvement à partir des deux zones du coup. `court.js` applique la pose au volant et projette la même courbe sur le terrain. `sounds.js` sélectionne la prise de son et sa position stéréo. Les deux prises de smash ont un traitement plus puissant. `mix.js` renforce le cordage en limitant progressivement les crêtes.
- `hall.js` lit une boucle stéréo de 22 secondes. Le montage superpose les instants calmes entre les frappes du match de Ljubljana. Les 250 ms ajoutées avant et après la boucle permettent à `joinHallLoop` de faire un fondu de 80 ms à distance des bords du MP3.
- `soundtrack.js` lit la piste stéréo `media/courtside-cards.mp3` fournie pour Arena. Le fichier est intégré sans réencodage. Au décodage, `joinCourtsideLoop` raccorde les 40 mesures à 100 BPM sur une période de 96 s. Un fondu de 8 ms dans le silence qui précède le premier temps évite une coupure. Ces repères et le niveau de la musique dans `mix.js` sont propres à cette piste.
- `review-scene.js` définit le cadrage et la chronologie du Challenge en mètres et en secondes. `review-bird.js` construit un modèle détaillé à seize plumes pour le gros plan. `review-mat.js` projette le sol, la peinture de 40 mm et les ombres. `review.js` synchronise le verdict et les battements de cœur avec le temps de la partie. `heartbeat.js` synthétise un double battement au premier déverrouillage audio.
- `service-scene.js` anime les mailles du filet, le contact et la chute côté serveur. Les deux ralentis partagent le rendu WebGL, le modèle du volant, les éclairages et le tapis.
- `deal-scene.js` définit le plan 3D de distribution. `deal.js` projette chaque carte depuis la caméra Three.js dans une seule matrice CSS pour conserver son cadrage sur WebKit. Seule la face orientée vers la caméra est dessinée. Les sons suivent les mouvements dans le champ stéréo. Les reflets et les ombres ont chacun leur propre calque. Seule leur opacité change pour éviter de redessiner les 16 cartes à chaque image.
- Le tracé, la flamme et l’ombre du volant partagent un calque SVG distinct du terrain. Le modèle du volant regroupe les pièces rigides par matière. Au survol des cartes, la trajectoire change sans nouveau rendu 3D du volant immobile.
- `lessons.js` prépare les trois situations sans modifier le catalogue. La troisième démarre après deux actions jouées par le moteur.
- `media/BadmintonCard.svg` contient le lettrage vectoriel et le symbole du volant. `finish.svg` définit le vernis, le dos et les matières. `skin.js` habille les tracés du gymnase.
- La salle a été rendue avec Blender 5.3. Pour la reconstruire depuis la racine du dépôt, exécuter `blender -b --factory-startup -P tools/arena.py`. Le jeu livré utilise les rendus intégrés et fonctionne sans Blender.
- Les notices de Three.js et des polices figurent dans les règles du jeu. La police Outfit est distribuée sous [licence SIL OFL](media/Outfit-LICENSE.txt).

## Serveur du duel

Sur `atelier`, Workers Builds exécute `npm run atelier:cloudflare` depuis `frontend`. Après les tests, cette commande prépare `arena/hosted/dist/server/wrangler.atelier.json` avec la révision de la branche et la liaison D1 de test. L’identifiant `ATELIER_D1_ID` reste dans les variables de compilation Cloudflare. Les aperçus des autres branches sont désactivés.

Les deux migrations initiales ont été appliquées à la création de la base de test. Pour une évolution SQL, vérifier la compatibilité avec les parties existantes, tester la migration sur une copie locale puis la faire appliquer uniquement à la base de test. Vérifier le résultat avant de mettre à jour l’empreinte des fichiers SQL dans `atelier/cloudflare.mjs` et le test correspondant. La publication courante ne lance aucune requête de migration.

`npm run arena:host` reconstruit les fichiers publics dans `arena/hosted/dist/client` et le Worker ES dans `arena/hosted/dist/server/index.js`. Le serveur traite `POST /api/duel`. Il faut associer une base D1 à la liaison `DB` et appliquer les migrations de `arena/online/drizzle/`. La configuration Wrangler générée utilise un identifiant fictif pour les essais locaux.

Pour simuler le serveur avec Wrangler 4 installé, exécuter depuis `frontend` après la compilation sur une base locale vierge.

```sh
wrangler d1 execute DB --local --config arena/hosted/dist/server/wrangler.json --file arena/online/drizzle/0000_superb_warbound.sql
wrangler d1 execute DB --local --config arena/hosted/dist/server/wrangler.json --file arena/online/drizzle/0001_presence_chat.sql
wrangler dev --local --config arena/hosted/dist/server/wrangler.json
```

`online/rooms.js` passe les actions au moteur commun. Une révision identifie chaque coup pour éviter de le jouer deux fois en cas de reconnexion. La base conserve les empreintes des jetons de place. Seuls les comptes de cartes de la pioche et de la main adverse sont envoyés. Les lignes expirées sont purgées à la création d'un match. `rooms.test.mjs` teste le protocole avec SQLite, dont les arrivées simultanées et les trois formats de match.
