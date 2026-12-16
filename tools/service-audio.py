"""Render the short net replay soundtrack. Run with Python 3, NumPy, Node and FFmpeg."""
from pathlib import Path
import json
import subprocess
import wave

import numpy as np

ARENA = Path(__file__).resolve().parents[1] / "frontend/arena"
SOUNDS = ARENA / "media/sounds"
RATE = 48000
impact, release, ground, verdict, duration = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    "import {impact,release,ground,verdict,duration} from './service-scene.js';"
    "console.log(JSON.stringify([impact,release,ground,verdict,duration]))",
], cwd=ARENA))
rng = np.random.default_rng(42)
t = np.arange(round(duration * RATE)) / RATE
hz = np.fft.rfftfreq(len(t), 1 / RATE)
tau = 2 * np.pi


def air(lo, hi):
    spectrum = np.fft.rfft(rng.standard_normal(len(t)))
    band = np.interp(hz, [0, lo * .6, lo, hi, hi * 1.65], [0, 0, 1, .7, 0])
    signal = np.fft.irfft(spectrum * band, len(t))
    return signal / signal.std()


def stroke(at, decay, rise=.002):
    age = np.maximum(0, t - at)
    return -np.expm1(-age / rise) * np.exp(-age / decay)


def swell(at, width):
    return np.exp(-((t - at) / width)**2)


def resonance(at, pitch, bend, decay):
    age = np.maximum(t - at, 0)
    phase = pitch * age - bend * .035 * np.expm1(-age / .035)
    return np.sin(tau * phase) * stroke(at, decay)


# The recorded service from the Ljubljana rally, slowed with the camera.
with wave.open(str(SOUNDS / "service.wav"), "rb") as wav:
    assert wav.getparams()[:3] == (1, 2, RATE)
    serve = np.frombuffer(wav.readframes(wav.getnframes()), "<i2") / 32768
mix = 1.4 * np.interp((t - .062) * RATE * .76, np.arange(len(serve)), serve, left=0, right=0)

# Rushing air shifts up into the feathers as the shuttle passes the camera.
mix += .046 * air(85, 360) * swell(.49, .32)
mix += .029 * air(320, 1080) * swell(.68, .33)
mix += .013 * air(1700, 4800) * swell(.87, .24) * (1 + .26 * np.sin(tau * 12 * t))

# Nylon mesh, tension in the top cord, then a smaller ripple on release.
mix += .15 * air(290, 2980) * stroke(impact, .036, .001)
mix += .052 * air(2250, 6900) * stroke(impact, .083)
for pitch, bend, decay, gain in [(131, 43, .074, .26), (317, 87, .061, .113), (573, 65, .041, .081)]:
    mix += gain * resonance(impact, pitch, bend, decay)
mix += .054 * air(440, 3100) * swell(impact + .115, .085)
mix += .052 * air(680, 4280) * stroke(release, .086, .011)
mix += .066 * resonance(release, 174, 42, .078)

# Feather flip, accelerating descent, cork and a much softer second touch.
mix += .027 * air(200, 820) * swell(release + .24, .20)
fall = (t - release) / (ground - release)
flutter = 1 + .39 * np.sin(tau * (4 * fall + 3 * fall**2))
mix += (.029 * air(165, 670) + .014 * air(870, 3400) * flutter) * swell(ground - .23, .42) * np.clip((ground - t) / .04, 0, 1)
for time, volume in [(ground, 1), (ground + .34, .27)]:
    mix += volume * (.163 * air(340, 3100) * stroke(time, .016, .0007)
                     + .113 * resonance(time, 294, 72, .019) + .134 * resonance(time, 97, 39, .061))
mix += .014 * air(1900, 5700) * swell(ground + .45, .087)

# A short low accent under the verdict, with a shared hall tail.
mix += .043 * air(110, 510) * swell(verdict, .093)
mix += .142 * resonance(verdict, 73, 33, .237) + .063 * resonance(verdict, 147, 63, .18)
room = air(180, 3700) * stroke(.018, .163, .012)
room *= .26 / np.linalg.norm(room)
n = 2 * len(t)
mix += np.fft.irfft(np.fft.rfft(room, n) * np.fft.rfft(mix, n), n)[:len(t)]
mix *= np.clip(t / .035, 0, 1) * np.clip((duration - t) / .17, 0, 1)
master = .83 * np.tanh(mix * 1.55)
subprocess.run([
    "ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-",
    "-c:a", "libmp3lame", "-b:a", "112k", "-map_metadata", "-1", str(SOUNDS / "service-fault.mp3")
], input=master.astype("<f4").tobytes(), check=True)
