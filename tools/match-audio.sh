#!/bin/sh
# Extract from the original Opus track on Wikimedia Commons, without re-encoding
# the source video. The instructions and attribution are in arena/README.md.
set -eu
source_file=${1:?"Pass the original Ljubljana match .webm as the first argument"}
directory="$(dirname "$0")/../frontend/arena/media/sounds"

# Name, start, duration, start and length of tail fade (s), adjustment (dB).
# Keep the string transient and the hall. Cut before the next shoe or voice.
contact() {
  ffmpeg -y -loglevel error -ss "$2" -i "$source_file" -t "$3" -vn \
    -af "highpass=f=300,highpass=f=170,equalizer=f=650:width_type=q:w=1:g=-2,equalizer=f=4900:width_type=q:w=1:g=2.2,volume=${6}dB,afade=t=in:d=0.006,afade=t=out:st=$4:d=$5:curve=hsin" \
    -ac 1 -ar 48000 -map_metadata -1 -c:a pcm_s16le -bitexact "$directory/$1.wav"
}
contact service   2.802 0.390 0.085 0.305 4
contact long      4.780 0.320 0.100 0.220 1.8
contact overhead  5.878 0.150 0.046 0.104 8
contact clear     7.589 0.400 0.105 0.295 0
contact cut       8.875 0.320 0.080 0.240 6
contact flat     12.122 0.275 0.093 0.182 7
contact touch    12.917 0.195 0.035 0.160 16
contact net      14.894 0.200 0.035 0.165 18
contact attack   16.066 0.230 0.050 0.180 2
contact smash    17.792 0.460 0.145 0.315 1
ffmpeg -y -loglevel error -ss 26.82 -i "$source_file" -t 1.28 -vn \
  -af "highpass=f=180,lowpass=f=10400,afade=t=in:d=0.105,afade=t=out:st=0.52:d=0.76:curve=hsin" \
  -ac 1 -ar 32000 -map_metadata -1 -c:a pcm_s16le -bitexact "$directory/crowd.wav"
