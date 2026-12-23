# 썰매방울과 교회 종을 숫자로 합성한다(녹음 자료를 쓰지 않음). py -3 tools_bells.py <출력 폴더>
import sys, numpy as np
from scipy.io import wavfile
R = 44100; rg = np.random.default_rng(7); out = sys.argv[1]
def shake(b, t0, vol, n=16):                      # 작은 방울 여러 개가 조금씩 어긋나 울린다
    for _ in range(n):
        f = rg.choice([2550, 2820, 3140, 3480, 3900]) * rg.uniform(.985, 1.015); i = int((t0 + abs(rg.normal(0, .018))) * R); L = int(.32 * R); t = np.arange(L) / R
        s = sum(a * np.sin(2 * np.pi * f * k * t + rg.uniform(0, 6)) * np.exp(-t / d) for k, a, d in ((1, 1, .075), (1.52, .5, .05), (2.13, .55, .04), (2.9, .3, .025))) + rg.normal(0, .5, L) * np.exp(-t / .006)
        s *= np.minimum(1, t / .0006); e = min(len(b), i + L); b[i:e] += s[:e - i] * vol * rg.uniform(.5, 1)
def put(n, b): b = b / np.abs(b).max() * .88; wavfile.write(f'{out}/{n}.wav', R, (b * 32767).astype('int16'))
b = np.zeros(int(1.5 * R)); [shake(b, .02 + i * .19, [1, .45, .8, .45, 1, .3][i]) for i in range(6)]; put('bells', b)
b = np.zeros(int(1.2 * R)); [shake(b, .01 + i * .085, 1 - i * .085, 12) for i in range(9)]; put('bells_fast', b)
def church(b, t0, f, vol):
    L = int(2.8 * R); t = np.arange(L) / R; s = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t / d) for k, a, d in ((.5, .5, 1.6), (1, 1, 1.1), (1.19, .55, .8), (1.5, .35, .6), (2, .8, .55), (2.51, .3, .35), (3.01, .25, .25), (4.1, .18, .15))) * np.minimum(1, t / .002); i = int(t0 * R); e = min(len(b), i + L); b[i:e] += s[:e - i] * vol
b = np.zeros(int(3.6 * R)); [church(b, .02 + i * .42, f, 1) for i, f in enumerate((784, 659, 587, 523))]; b[-int(.5 * R):] *= np.linspace(1, 0, int(.5 * R)); put('chime', b)
