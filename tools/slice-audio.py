"""Shape two brushed string contacts from the Ljubljana rally, offline."""
from pathlib import Path
import wave

import numpy as np

DIRECTORY = Path(__file__).resolve().parents[1] / "frontend/arena/media/sounds"
RATE = 48000


def slice_take(source, name, seed, decay_ms):
    with wave.open(str(DIRECTORY / f"{source}.wav"), "rb") as wav:
        assert wav.getparams()[:3] == (1, 2, RATE)
        hit = np.frombuffer(wav.readframes(RATE // 4), "<i2") / 32768.0

    # Keep the actual cork impact and its room reflections. Spread the upper
    # partials of the first 8 ms across time to mimic sliding over the strings.
    peak = np.argmax(abs(hit))
    contact = hit[peak - 144:peak + 240] * np.hanning(384)
    spectrum = np.abs(np.fft.rfft(contact))
    freq = np.fft.rfftfreq(len(hit), 1 / RATE)
    color = np.sqrt(np.interp(freq, np.fft.rfftfreq(len(contact), 1 / RATE), spectrum))
    color *= np.interp(freq, [0, 1300, 3100, 5800, 11500, 15000], [0, 0, 0.8, 1, 0.35, 0])
    rng = np.random.default_rng(seed)
    rub = np.fft.irfft(np.fft.rfft(rng.standard_normal(len(hit))) * color)
    rub /= rub.std()

    # Soft approach, a short rasp just behind the impact, then only the hall.
    ms = (np.arange(len(hit)) - peak) * 1000 / RATE
    envelope = np.exp(np.minimum(ms / 5, -(ms - 3) / decay_ms))
    knots = np.arange(ms[0], ms[-1] + 1.6, 1.6)
    texture = np.interp(ms, knots, rng.uniform(0.55, 1.2, len(knots)))
    mix = 0.79 * hit + 0.14 * rub * envelope * texture
    edge = np.linspace(0, 1, round(0.008 * RATE))
    mix[:len(edge)] *= edge
    mix[-len(edge):] *= edge[::-1]
    mix *= 0.075 / np.sqrt(np.mean(mix[:RATE // 10] ** 2))
    assert np.max(abs(mix)) < 0.98
    with wave.open(str(DIRECTORY / f"{name}.wav"), "wb") as wav:
        wav.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        wav.writeframes(np.rint(mix * 32767).astype("<i2").tobytes())


slice_take("clear", "slice-a", 11, 23)
slice_take("service", "slice-b", 17, 18)
