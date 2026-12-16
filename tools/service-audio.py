"""Render the three sounds of the service fault with Python, NumPy, Node and FFmpeg."""
from pathlib import Path
import json
import subprocess
import wave

import numpy as np

ARENA = Path(__file__).resolve().parents[1] / "frontend/arena"
SOUNDS = ARENA / "media/sounds"
RATE = 48000
impact, release, duration = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    "import {impact,release,duration} from './service-scene.js';"
    "console.log(JSON.stringify([impact,release,duration]))",
], cwd=ARENA))
t = np.arange(round(duration * RATE)) / RATE
tau = 2 * np.pi


def envelope(age, attack, decay):
    return -np.expm1(-age / attack) * np.exp(-age / decay)


# Keep the string contact and just the natural tail of the recorded serve.
with wave.open(str(SOUNDS / "service.wav"), "rb") as wav:
    assert wav.getparams()[:3] == (1, 2, RATE)
    serve = np.frombuffer(wav.readframes(wav.getnframes()), "<i2") / 32768
mix = np.interp((t - .062) * RATE * .92, np.arange(len(serve)), serve, left=0, right=0)
mix *= .80 / np.max(np.abs(mix)) * np.clip((.38 - t) / .20, 0, 1)


# A single short rustle with the low, damped resonance of a nylon net.
rng = np.random.default_rng(42)
hz = np.fft.rfftfreq(len(t), 1 / RATE)
band = np.interp(hz, [0, 125, 365, 800, 2300, 4700], [0, 0, 1, .82, .33, 0])
mesh = np.fft.irfft(np.fft.rfft(rng.standard_normal(len(t))) * band, len(t))
age = np.maximum(0, t - impact)
tension = 1 + .21 * np.sin(tau * (45 * age - 80 * age**2))
net = .108 * mesh / mesh.std() * envelope(age, .0028, .044) * tension
for pitch, bend, decay, gain in [(124, 26, .043, .085), (247, 43, .031, .037), (418, 62, .023, .017)]:
    phase = pitch * age - bend * .028 * np.expm1(-age / .028)
    net += gain * np.sin(tau * phase) * envelope(age, .002, decay)
mix += net * np.clip((release - t - .03) / .055, 0, 1)


# Two soft descending notes, beginning as the mesh releases the cork.
# Leave the fall and the on-screen verdict silent, including after a pause.
for offset, pitch, strength in [(0, 370, .074), (.108, 294, .064)]:
    age = np.maximum(0, t - release - offset)
    note = np.sin(tau * pitch * age) + .09 * np.sin(tau * pitch * 2 * age)
    mix += strength * note * envelope(age, .006, .064) * np.clip((.32 - age) / .05, 0, 1)

assert np.max(np.abs(mix)) < .95
subprocess.run([
    "ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-",
    "-c:a", "libmp3lame", "-b:a", "112k", "-map_metadata", "-1", str(SOUNDS / "service-fault.mp3")
], input=mix.astype("<f4").tobytes(), check=True)
