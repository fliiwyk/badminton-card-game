set -eu
base="$(cd "$(dirname "$0")/.." && pwd)"
python3 "$base/cinema/soundtrack.py"
encode(){
 ffmpeg -y -v error -framerate 30 -i "master/$1%04d.jpg" -i "$1.wav" -vf "scale=$2:-2:flags=lanczos,format=yuv420p" -c:v libx264 -preset fast -crf "$3" -movflags +faststart -c:a aac -b:a 160k "$4"
}
encode game 1920 16 BadmintonCard-Intro.mp4
encode game 1280 22 "$base/arena/media/intro.mp4"
encode gift 1600 21 cadeau.mp4
cwebp -quiet -q 92 -resize 1600 0 master/gift0509.jpg -o end.webp
cwebp -quiet -q 86 -resize 1440 0 master/gift0040.jpg -o cover.webp
