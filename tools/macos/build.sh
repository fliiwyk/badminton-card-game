#!/bin/bash
set -euo pipefail

if [[ $# != 2 || ! -f "$1" ]]; then
    echo "Usage: $0 jeu-autonome.html dossier-de-sortie" >&2
    exit 1
fi
src="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$2"
out="$(cd "$2" && pwd)"
if [[ -e "$out/BadmintonCard.app" ]]; then
    echo "Une application existe déjà dans ce dossier. Choisir un autre dossier." >&2
    exit 1
fi

stage="$(mktemp -d "${TMPDIR:-/tmp}/BadmintonCard.XXXXXXXX")"
trap 'rm -rf -- "$stage"' EXIT
app="$stage/BadmintonCard.app"
res="$app/Contents/Resources"
mkdir -p "$app/Contents/MacOS" "$res/Game" "$stage/Icon.iconset"
cp -X "$src/Info.plist" "$app/Contents/Info.plist"
cp -X "$1" "$res/Game/index.html"
plutil -lint "$app/Contents/Info.plist"
arch="$(uname -m)"
xcrun swiftc -O -target "$arch-apple-macos13.0" "$src/main.swift" -o "$app/Contents/MacOS/BadmintonCard"
xcrun swiftc "$src/Icon.swift" -o "$stage/drawicon"
"$stage/drawicon" "$src/../../frontend/arena/media/icone.svg" "$stage/Icon.iconset"
iconutil -c icns "$stage/Icon.iconset" -o "$res/BadmintonCard.icns"
codesign --force --sign - --timestamp=none "$app"
codesign --verify --strict --deep --verbose=2 "$app"
mv "$app" "$out/"
echo "$out/BadmintonCard.app"
