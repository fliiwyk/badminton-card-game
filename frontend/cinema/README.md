# BadmintonCard · Ouvertures

Le navigateur lit une vidéo H.264. La caméra, le volant, le papier recto verso, la profondeur de champ et le logo en relief sont calculés hors ligne avec Three.js. Le générique public « Premier vol » dure 7,7 s et celui du cadeau 17 s, à 30 images par seconde. Le site utilise `arena/media/intro.mp4` en 1280 × 720 et l’affiche `arena/media/intro-cover.webp`. Le thème du générique est intégré à la vidéo. La boucle « Courtside Cards » reste indépendante.

## Mettre à jour Premier vol

Le fichier de présentation Full HD contient les 230 images et le mixage stéréo. Depuis `frontend`, pour mettre à jour le site à partir du master, indiquer son chemin dans la variable `PREMIER_VOL`. Les deux commandes remplacent le film et son affiche.

```sh
ffmpeg -y -i "$PREMIER_VOL" -vf 'scale=1280:-2:flags=lanczos' -c:v libx264 -preset fast -crf 20 -movflags +faststart -c:a copy arena/media/intro.mp4
ffmpeg -v error -ss 6.6 -i "$PREMIER_VOL" -vf 'scale=1536:-2' -frames:v 1 -f image2pipe -c:v png - | cwebp -quiet -q 91 -o arena/media/intro-cover.webp -- -
npm run arena:host
```

## Modifier le message

Ouvrir la copie locale `BadmintonCard-Dedicace.html`, modifier les trois champs, puis enregistrer le jeu personnalisé. Le nouveau fichier HTML contient tout le jeu et la dédicace. Le MP4 de présentation conserve le texte du dernier export. Pour modifier ce dernier, changer aussi les champs de `message.json` et refaire la dernière étape ci-dessous.

## Produire le cadeau et l’ancien générique de 4,8 secondes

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

La variable `PDF` désigne le chemin absolu de « 0jeu front fusion.pdf ». Le script `encode.sh` laisse les deux films dans le dossier de travail et préserve le générique public. Pour contrôler un moment précis, fournir les temps en secondes à la place de la plage de photogrammes, par exemple `node "$studio/render.cjs" gift 960 0.3,2.4,4.6,5.5,8,11 essais`.

## Assembler le cadeau et le film avec la lettre

Dans le même dossier privé, créer `message.json` avec trois chaînes de caractères, `title`, `message` et `signoff`. Le jeu les insère en texte brut. La version HTML les anime au-dessus de la vidéo. L’export MP4 reproduit cette animation à partir des styles du jeu.

```sh
python3 "$studio/package_gift.py"
node "$studio/lettering.cjs"
bash "$studio/print-film.sh"
```

Conserver dans le dossier privé les cartes extraites, les images de travail, le fichier JSON, les films cadeaux et l’éditeur. Pour le site, utiliser uniquement `npm run arena:host` depuis `frontend`.
