"""Render 'Côté service', an original instrumental loop for BadmintonCard.
Python 3, NumPy and FFmpeg with libmp3lame. No samples or network access.
"""
from pathlib import Path
import subprocess
import numpy as np

RATE = 48000
BEAT = 60 / 100
FRAMES = round(32 * 4 * BEAT * RATE)
rng = np.random.default_rng(419)
keys, rhythm, low, melody = [np.zeros((2, FRAMES), dtype=np.float32) for _ in range(4)]
sin, exp, tau = np.sin, np.exp, np.pi * 2


def time(seconds):
    return np.arange(round(seconds * RATE)) / RATE


def note(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def end(t, release):
    return np.clip((t[-1] - t) / release, 0, 1) ** 2


def play(bus, beat, wave, gain, pan=0):
    # All parts wrap, including releases, pickups, and the room response.
    offset = round(beat * BEAT * RATE) % FRAMES
    n = min(len(wave), FRAMES - offset)
    stereo = gain * np.sqrt([[1 - pan], [1 + pan]]) * wave
    bus[:, offset:offset+n] += stereo[:, :n]
    bus[:, :len(wave)-n] += stereo[:, n:]


def piano(at, midi, duration, level, pan):
    t = time(duration * BEAT + 0.41)
    w = tau * note(midi) * t
    index = 0.36 * exp(-4*t) + 0.13
    body = sin(w + index*sin(2.003*w)) + 0.21*sin(w*1.003)
    tine = (0.32*sin(w*2.002) + 0.21*sin(4.012*w) + 0.08*sin(7.05*w)) * exp(-7*t)
    env = (1-exp(-180*t)) * exp(-1.32*t) * end(t, 0.41)
    play(keys, at, (body+tine)*env, level, pan)


def pluck(at, midi, duration, level, pan):
    # Short muted lead, with a much quieter answer on the other side.
    t = time(duration * BEAT + 0.42)
    w = tau * note(midi)*t + 0.018*sin(tau*4*t)
    wave = sin(w + 0.54*exp(-9*t)*sin(w*1.002)) + 0.23*sin(2.003*w)*exp(-6*t)
    wave += 0.22*sin(0.998*w) + 0.08*sin(3.008*w)*exp(-16*t)
    env = (1-exp(-135*t)) * exp(-3.2*t) * end(t, 0.42)
    play(melody, at, wave*env, level, pan)
    play(melody, at+0.75, wave*env, 0.18*level, -0.66)
    play(melody, at+1.50, wave*env, 0.07*level, 0.66)


def bass(at, midi, duration, level=1):
    t = time(duration * BEAT + 0.06)
    w = tau * note(midi) * t + 0.42*(1-exp(-65*t))
    body = sin(w) + 0.52*sin(2*w+0.3)*exp(-2*t) + 0.24*sin(3*w)*exp(-5*t)
    env = (1-exp(-170*t))*exp(-1.65*t)*end(t, 0.11)
    play(low, at, np.tanh(body*1.23)*env, 0.18*level)


def drums(bar, light, pickup):
    start = bar*4
    for i, velocity in ([(0, 0.83), (2.5, 0.56)] if light else
                        [(0, 1), (1.75, 0.50), (2.5, 0.85 if bar%2 else 0.68)]):
        t = time(0.34)
        w = tau*(54*t+1.33*(1-exp(-48*t)))
        kick = (sin(w)+0.23*sin(2*w))*(1-exp(-560*t))*exp(-14*t)
        play(rhythm, start+i, kick*end(t, 0.1), 0.29*velocity)
    for i in [1,3]:
        t = time(0.185)
        noise = rng.normal(size=len(t))
        noise = np.convolve(noise, np.hanning(12)/3.4, 'same')
        taps = sum(exp(-38*np.maximum(0,t-a))*(t>=a) for a in [0,.007,.015])
        clap = (noise*taps*0.25 + 0.47*sin(t*tau*197)*exp(-32*t))*end(t, .05)
        play(rhythm, start+i+.019, clap, 0.049 if light else 0.078, -0.10)
    for i in range(16):
        if i%4 != 2 and (light or i not in (3,7,9,15)):
            continue
        t = time(0.17 if i == 14 else 0.094)
        grain = np.diff(rng.normal(size=len(t)+1))
        grain = np.convolve(grain, [0.24,0.52,0.24], 'same')
        env = (1-exp(-740*t))*exp((-28 if i==14 else -64)*t)*end(t,.03)
        play(rhythm,start+i/4+.027*(i%2)+rng.uniform(-.009,.009),grain*env,
             (0.035 if i%2==0 else .015)*rng.uniform(.8,1.1),.28 if i%2==0 else -.35)
    if pickup:
        t = time(.88)
        noise = np.convolve(rng.normal(size=len(t)), np.hanning(19)/5, 'same')
        play(rhythm, start+2.55,noise*sin(np.pi*t/.88)**2,.012,.22)


# Voicings above a moving bass. The bridge opens up the upper register.
A = [(37,[53,60,63,68]), (39,[55,60,65,70]), (36,[55,58,63,67]), (41,[56,60,63,67]),
     (34,[53,56,60,61]), (39,[55,58,60,65]), (32,[55,58,60,63]), (32,[54,58,60,65])]
B = [(41,[56,60,63,67]), (36,[55,58,63,70]), (37,[53,60,65,68]), (32,[55,58,60,63]),
     (34,[56,60,61,65]), (36,[55,58,63,67]), (37,[56,60,63,65]), (39,[56,58,60,65])]
motif = [
    [(0.5,72),(1.25,75),(2.5,77)], [(0.5,75),(1.5,72),(2.75,70)],
    [(1,67),(1.75,70),(2.5,75)], [(0,72),(2.5,68)],
    [(0.5,65),(1.25,68),(2.5,72)], [(1.0,70),(1.75,67),(3,65)],
    [(0.5,63),(1.25,67),(2.5,70)], [(0,72),(3.5,70)]]
answer = [
    [(0,77),(0.75,75),(2.5,72)], [(1,70),(2.5,67)],
    [(0.5,68),(1.5,72),(2.25,75)], [(0,70)],
    [(0.5,72),(1.25,73),(2.5,77)], [(0.5,75),(2,70)],
    [(1,68),(1.75,72),(3,75)], [(0.5,70),(2.5,68),(3,67)]]

for bar in range(32):
    section, i = divmod(bar,8)
    chords = B if section==2 else A
    root, voicing = chords[i]
    start = bar*4
    light = section==2 and i<4 or bar in (0,1,30,31)
    drums(bar, light, i==7)
    bass(start+.03, root, 1.32)
    if not light:
        bass(start+1.55, root+12, .32, .48)
    bass(start+2.51, root+7 if i%2==0 else root, .65, .76)
    if i%2 and bar!=31:
        next_root = chords[(i+1)%8][0]
        bass(start+3.75, next_root-1, .2, .5)
    for beat, length, velocity in ([(.02,2.1,1),(2.76,.66,.55)] if light else
                                    [(.02,1.28,.97),(1.78,.44,.60),(2.51,.91,.77)]):
        for j, midi in enumerate(voicing):
            piano(start+beat+j*.013+rng.uniform(-.008,.008),midi,length,
                  .054*velocity*rng.uniform(.85,1.12),[-.22,.31,-.42,.25][j])
    if bar not in (0,1,6,7,14,15,16,17,26,27,31):
        for j,(offset,midi) in enumerate((answer if section==2 else motif)[i]):
            pluck(start+offset+.014,midi,.78 if j==2 else .5,.06 if j==0 else .05,
                  -.19 if i%2 else .19)

# Circular room convolution keeps the musical tail across the loop boundary.
signal = keys + melody + low + rhythm
send = keys + melody*1.35 + rhythm*.14
t = time(1.62)
for c in range(2):
    impulse = rng.normal(size=len(t))*exp(-4.3*t)*(t>.029)
    impulse = np.convolve(impulse,np.hanning(7),'same')
    impulse *= .20/np.linalg.norm(impulse)
    wet = np.fft.irfft(np.fft.rfft(send[c])*np.fft.rfft(impulse,FRAMES))
    signal[c] += wet + .12*np.roll(send[1-c],round((.048+c*.025)*RATE))
signal = np.tanh(signal*1.45)
signal *= .82/np.max(np.abs(signal))
out = Path(__file__).resolve().parents[1]/'frontend/arena/media/cote-service.mp3'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(RATE),'-i','-',
                '-c:a','libmp3lame','-b:a','112k','-metadata','title=Côté service',
                '-metadata','artist=BadmintonCard',str(out)],input=signal.T.astype('<f4').tobytes(),check=True)
