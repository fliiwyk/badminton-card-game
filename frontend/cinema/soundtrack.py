"""Stereo print master. Source material is local to the game. Run from the render folder."""
from pathlib import Path
import subprocess as sp
import numpy as np
import wave

BASE=Path(__file__).resolve().parents[1]/'arena'/'media'
RATE=48000
def decode(path, t, offset=0):
    data=sp.check_output(['ffmpeg','-v','error','-ss',str(offset),'-i',str(path),'-t',str(t),'-ar',str(RATE),'-ac','2','-f','f32le','-'])
    return np.frombuffer(data,dtype='<f4').reshape(-1,2).astype(float)

def mix(private):
    random=np.random.default_rng(411)
    dur=17 if private else 4.8
    song=decode(BASE/'courtside-cards.mp3',dur,0 if private else 8.73)
    time=np.arange(len(song))/RATE
    smooth=lambda a,b: np.clip((time-a)/(b-a),0,1)
    if private:
        # Unwrap the treble at the turn. No interruption between the two spaces.
        lp=np.cumsum(song,axis=0)
        low=(lp-np.roll(lp,17,axis=0))/17
        low[:17]=0
        score=low+(song-low)*(.21+.79*smooth(3.41,5.02))[:,None]
        level=.57+.28*smooth(3.8,5)-.113*smooth(8.7,10)
    else:
        score=song
        level=.59+.19*smooth(1.84,2.52)
    score*= (level*smooth(0,.35 if private else .066)*(1-smooth(dur-(1.14 if private else .66),dur)))[:,None]
    def layer(start,signal,gain,pan=0):
        pos=int(start*RATE)
        signal=signal[:len(score)-pos]
        stereo=np.linspace(*pan,len(signal)) if type(pan)==tuple else np.full(len(signal),float(pan))
        score[pos:pos+len(signal)] += gain*signal[:,None]*np.column_stack([np.sqrt(1-stereo),np.sqrt(1+stereo)])
    def sample(name,time,gain,pan,speed=1):
        a=decode(BASE/'sounds'/(name+'.wav'),1).mean(axis=1)
        sig=np.interp(np.arange(0,len(a),speed),np.arange(len(a)),a)
        layer(time,sig/np.abs(sig).max(),gain,pan)
    def air(start,seconds,volume,pan):
        t=np.arange(int(seconds*RATE))/RATE
        src=random.normal(0,1,len(t))
        filtered=np.convolve(src,np.hanning(34)/17,'same')-np.convolve(src,np.hanning(146)/73,'same')
        layer(start,filtered*np.sin(np.pi*t/seconds)**3,volume*.31,pan)
    def hit(start,note,gain):
        t=np.arange(RATE*.762)/RATE
        wave=np.sin(2*np.pi*note*t+1.4*np.sin(np.pi*2*note*t)*np.exp(-24*t))
        layer(start,wave*np.exp(-7*t)*(1-np.exp(-170*t)),gain)
    if private:
        sample('slide',2.45,.21,(-.13,.14),.84)
        air(3.07,2.25,.25,(-.38,.36))
        sample('draw',4.38,.29,(-.43,.44),.76)
        for t,pan,rate in [(5.66,-.52,.88),(5.76,.41,1.08),(5.89,-.64,1.32),(6.06,.63,.94)]:
            sample('slide',t,.171,pan,rate)
        air(6.43,.94,.33,(.32,-.28))
        sample('place',7.225,.25,0,.81)
        hit(7.295,99,.13)
        air(8.32,1.66,.15,(-.42,.51))
    else:
        sample('smash',.005,.59,(-.51,.19),.957)
        air(.014,.655,.55,(-.63,.32))
        air(.938,.702,.73,(-.34,.66))
        sample('draw',1.485,.413,(.58,-.52),.82)
        air(1.38,.707,.58,(.66,-.71))
        for t,pan,speed in [(1.74,-.61,1.23),(1.85,.54,.993),(2.076,-.34,.924),(2.184,.28,1.13)]:
            sample('slide',t,.248,pan,speed)
        hit(2.511,87.31,.27)
        sample('place',2.517,.34,0,.83)
        air(2.48,1.31,.19,(-.7,.7))
    with wave.open('gift.wav' if private else 'game.wav','wb') as f:
        f.setparams((2,2,RATE,len(score),'NONE','not compressed'))
        f.writeframes((np.tanh(score*1.14)*31200).astype('<i2').tobytes())

mix(False)
mix(True)
