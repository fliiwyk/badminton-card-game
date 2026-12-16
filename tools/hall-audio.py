"""Build the Arena room tone from the same Ljubljana match as match-audio.sh.
Pass the original club WebM. Requires FFmpeg and NumPy.
"""
from pathlib import Path
import subprocess
import sys
import numpy as np

rate = 24000
length = rate * 22
rng = np.random.default_rng(864)
target = Path(__file__).resolve().parents[1] / 'frontend/arena/media/club-hall.mp3'
raw = subprocess.check_output([
    'ffmpeg', '-v', 'error', '-i', sys.argv[1], '-vn', '-ac', '1',
    '-ar', str(rate), '-f', 'f32le', '-',
])
match = np.frombuffer(raw, '<f4')

# Windows between contacts, before the match ends. Leave out the cheering,
# the opening shout, sharp shoe squeaks and the attack of each racket.
gaps = [(2.13, 2.71), (3.26, 4.65), (7.02, 7.52), (8.06, 8.52),
        (9.67, 10.37), (10.91, 12.02), (13.26, 14.76), (16.34, 17.12),
        (18.16, 18.77)]


def diffuse():
    # Short fragments in a circular overlap-add mix lose intelligible speech
    # without imposing an audible beat on the music.
    room = np.zeros(length)
    for i in range(10 * 22):
        a, b = gaps[rng.integers(len(gaps))]
        n = int(rate * rng.uniform(.35, min(.64, b - a)))
        start = rng.integers(int(a * rate), int(b * rate) - n)
        voice = match[start:start+n]
        fragment = np.hanning(n) * np.tanh(.53 * voice / voice.std())
        at = (round(i * rate / 10) + rng.integers(-450, 450)) % length
        room[(np.arange(n) + at) % length] += fragment
    # Diffuse reflections roll off the nearby voices and sharp consonants.
    time = np.arange(rate) / rate
    tail = rng.normal(size=rate) * time * np.exp(-26 * time)
    tail /= np.linalg.norm(tail)
    freq = np.fft.rfftfreq(length, 1 / rate)
    response = np.interp(freq, [0, 80, 155, 340, 620, 1500, 3100, 4800],
                         [0, 0, .4, .72, 1, .75, .32, 0])
    hall = np.fft.irfft(np.fft.rfft(room) * response * (1.05 + np.fft.rfft(tail, length)))
    return hall / hall.std()


centre = diffuse()
stereo = np.column_stack([centre + .85 * diffuse(), centre + .85 * diffuse()])
stereo *= .089 / stereo.std()
# Give the browser enough clean material on both sides for a gapless join.
loop = np.concatenate([stereo[-rate//4:], stereo, stereo[:rate//4]])
subprocess.run([
    'ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(rate), '-ac', '2',
    '-i', '-', '-c:a', 'libmp3lame', '-b:a', '64k', '-map_metadata', '-1', str(target)
], input=loop.astype('<f4').tobytes(), check=True)
