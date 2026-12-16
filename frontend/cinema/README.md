# BadmintonCard · Ouvertures

Le navigateur lit une vidéo H.264. La caméra, le volant, le papier recto verso, la profondeur de champ et le logo en relief sont calculés hors ligne avec Three.js. Le film du jeu dure 4,8 s et celui du cadeau 17 s, en 30 images par seconde. Les fichiers MP4 de présentation sont en 1920 × 1080. La version publique charge un film de 1280 × 720 au lancement. Seul ce dernier, dans `arena/media/intro.mp4`, fait partie de la livraison web.

## Modifier le message

Ouvrir la copie locale `BadmintonCard-Dedicace.html`, modifier les trois champs, puis enregistrer le jeu personnalisé. Le nouveau fichier HTML contient tout le jeu et la dédicace. Le MP4 de présentation conserve le texte du dernier export. Pour modifier ce dernier, changer aussi les champs de `message.json` et refaire la dernière étape ci-dessous.

## Produire les films

Le jeu utilise uniquement les dépendances existantes de `frontend`. Pour refaire les rendus, utiliser Node.js 22, Playwright avec WebKit et Chrome, FFmpeg avec libx264, cwebp, Python 3 avec NumPy et pdfimages. Le modèle Three.js du volant et le tracé du logo viennent du jeu. Les images des cartes papier proviennent du PDF fourni par son créateur.

Depuis `frontend`, préparer un dossier de travail privé hors du dépôt. Les commandes suivantes utilisent un shell compatible avec Bash.

```sh
npm run arena:build
studio="$PWD/cinema"
work="$(mktemp -d)"
cd "$work"
npm install --no-save playwright@1.61.0
export NODE_PATH="$work/node_modules"
node node_modules/playwright/cli.js install webkit
node "$studio/cards.cjs"
for n in 14 1 11 19 24; do
  pdfimages -j -f "$n" -l "$n" "$PDF" "print$n"
done
node "$studio/render.cjs" game 1920 0-144 master
node "$studio/render.cjs" gift 1920 0-510 master
bash "$studio/encode.sh"
(cd "$studio/.." && npm run arena:build)
```

La variable `PDF` désigne le chemin absolu de « 0jeu front fusion.pdf ». Le script `encode.sh` met aussi à jour le petit film public dans le dépôt. Pour contrôler un moment précis, fournir les temps en secondes à la place de la plage de photogrammes, par exemple `node "$studio/render.cjs" gift 960 0.3,2.4,4.6,5.5,8,11 essais`.

## Assembler le cadeau et le film avec la lettre

Dans le même dossier privé, créer `message.json` avec trois chaînes de caractères, `title`, `message` et `signoff`. Le jeu les insère en texte brut. La version HTML les anime au-dessus de la vidéo. L’export MP4 reproduit cette animation à partir des styles du jeu.

```sh
python3 "$studio/package_gift.py"
node "$studio/lettering.cjs"
bash "$studio/print-film.sh"
```

Conserver dans le dossier privé les cartes extraites, les images de travail, le fichier JSON, les films cadeaux et l’éditeur. Pour le site, utiliser uniquement `npm run arena:host` depuis `frontend`.
