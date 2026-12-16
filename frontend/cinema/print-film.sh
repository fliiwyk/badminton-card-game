set -eu
ffmpeg -v error -y -framerate 30 -i master/gift%04d.jpg -framerate 30 -i letters/%03d.png -i gift.wav \
 -filter_complex "[1:v]format=rgba,setpts=PTS+290/30/TB[ink];[0:v][ink]overlay=eof_action=repeat:format=auto,format=yuv420p[out]" \
 -map "[out]" -map 2:a -c:v libx264 -preset fast -crf 16 -c:a aac -b:a 192k -movflags +faststart -t 17 BadmintonCard-Pour-Papa.mp4
for sample in BadmintonCard-Intro.mp4 BadmintonCard-Pour-Papa.mp4; do
 ffprobe -v error -show_entries stream=codec_name,width,height,channels,r_frame_rate,nb_frames,duration -of compact "$sample"
 ffmpeg -v error -i "$sample" -f null -
done
