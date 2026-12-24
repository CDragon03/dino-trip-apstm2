# 한밤의 너구리: 레벨마다 다른 장소의 배경과 발판 그림. night.py 의 도구를 빌려 쓴다
# blender -b -P blender/worlds.py -- <나올 폴더> <이름...>
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'night.py'), encoding='utf-8').read().split('# ---------- 먼 도시')[0])
from mathutils import Vector
R = rnd.uniform
def flush():
    for n, (m, v, f) in buf.items():
        me = bpy.data.meshes.new(n); me.from_pydata(v, [], f); me.validate(); me.materials.append(m); me.shade_smooth(); me.set_sharp_from_angle(angle=.65); o = bpy.data.objects.new(n, me); sc.collection.objects.link(o)
    buf.clear()
def sb(m, x, y, z, r, ry=1, n=22): lath(m, x, z, [(max(.001, r * math.sin(math.pi * i / 12)), y - r * ry * math.cos(math.pi * i / 12)) for i in range(13)], n)
def rod(m, p, q, r, n=10, r2=None):
    p, q = Vector(p), Vector(q); d = (q - p).normalized(); a = d.cross(Vector((0, 0, 1)) if abs(d.z) < .9 else Vector((1, 0, 0))).normalized(); b = d.cross(a); vs = []
    for c, s in ((p, r), (q, r if r2 is None else r2)): vs += [tuple(c + (a * math.cos(6.2832 * j / n) + b * math.sin(6.2832 * j / n)) * s) for j in range(n)]
    push(m, vs, [[j, (j + 1) % n, n + (j + 1) % n, n + j] for j in range(n)] + [list(range(n - 1, -1, -1)), list(range(n, 2 * n))])
def circ(x, y, r, n=24, a0=0): return [(x + math.cos(a0 + 6.2832 * i / n) * r, y + math.sin(a0 + 6.2832 * i / n) * r) for i in range(n)]
def ring(m, x, y, z, r, t, n=40):
    for i in range(n): a, b = 6.2832 * i / n, 6.2832 * (i + 1) / n; rod(m, (x + math.cos(a) * r, y + math.sin(a) * r, z), (x + math.cos(b) * r, y + math.sin(b) * r, z), t, 8)
def gear(m, x, y, z, r, k, d=.5, a0=0):
    p = []
    for i in range(k):
        for f, s in ((0, .84), (.18, 1), (.5, 1), (.68, .84)): a = a0 + 6.2832 * (i + f) / k; p.append((x + math.cos(a) * r * s, y + math.sin(a) * r * s))
    prism(m, p, z, z + d)
def tile(W, f):
    st = rnd.getstate()
    for o in (-W, 0, W): rnd.setstate(st); f(o)
def final(name, W, H, px, amb, ac, sun=(3, (.75, .82, 1)), alpha=True, spp=72, pitch=.1, frm=(18, 24, 16)):
    flush(); light('SUN', frm, sun[0], sun[1], .04, look=(0, 0, 0)); cam(W / 2, H / 2 - .2, W, H, px, pitch)
    for m in mats.values(): bsdf(m).inputs['Emission Strength'].default_value = m['em']
    BG.inputs[0].default_value = (*ac, 1); BG.inputs[1].default_value = amb; sc.render.film_transparent = alpha; sc.render.image_settings.color_mode = 'RGBA' if alpha else 'RGB'; sc.cycles.samples = spp; sc.render.filepath = f'{OUT}/{name}.png'; bpy.ops.render.render(write_still=True)
Y1, Y2, Y3 = [lambda e=1.2, c=c: mat(c, e) for c in ('#ffb14a', '#ffcf7a', '#ff8a3a')]
dk = lambda: mat('#2a2438')
def pt(x, y, z, e=60, c=(1, .62, .28)): light('POINT', (x, y, z), e, c, .2)
def win(x, y, z, w, h, on=None, fr='#e8dcc8'):
    on = rnd.random() < .6 if on is None else on; box(rnd.choice([Y1(), Y2(), Y3()]) if on else mat('#39406e'), x, y, z, w, h, .04); f = mat(fr); box(f, x, y - .08, z + .06, w + .2, .08, .14); box(f, x, y, z + .03, .05, h, .05); box(f, x, y + h * .5, z + .03, w, .05, .05); [box(f, x + q * (w / 2 + .03), y, z + .03, .07, h, .08) for q in (-1, 1)]; box(f, x, y + h, z + .04, w + .14, .08, .1)
def pine(x, z, h, c=('#24604a', '#2f7556', '#1d4f40'), snow=0, y=0):
    box(mat('#4a3026'), x, y - 1, z, .22 * h / 3, 1.6 + h * .1, .2); n = 5
    for i in range(n):
        t = i / n; r = h * .34 * (1 - t * .82); yy = y + h * .12 + t * h * .8; m = mat(rnd.choice(c)); lath(m, x, z, [(r, yy), (r * .98, yy + .05), (r * .35, yy + h * .2), (.02, yy + h * .3)], 14, R(0, 1))
        if snow: lath(mat('#eef4ff'), x, z, [(r * .9, yy + .09), (r * .62, yy + h * .13), (.02, yy + h * .32)], 11, R(0, 1))
def hills(W, z, H, amp, cols, caps=None, seed=1, base=0, depth=12, nx=150, jag=.5):
    g = random.Random(seed); ph = [(k, g.uniform(0, 6.28), g.uniform(.4, 1) / k ** .85) for k in (2, 3, 5, 7, 11, 17, 26)]; ny = 16; no = {}
    h = lambda x: base + H + amp * sum(a * math.sin(6.2832 * k * x / W + p) for k, p, a in ph) * .5
    vs = []; hs = []
    for i in range(nx + 1):
        for j in range(ny + 1):
            t = j / ny; x = W * i / nx; k = no.setdefault((i % nx, j), g.uniform(-1, 1)); y = h(x) * (1 - t ** 1.15) + (k * jag * (0 if j == 0 else 1)) * (1 - t) - 2 * t; vs.append((x, y, z + depth * t)); hs.append(y)
    F = {}
    for i in range(nx):
        for j in range(ny): a = i * (ny + 1) + j; q = [a, a + 1, a + ny + 2, a + ny + 1]; y = sum(hs[e] for e in q) / 4; c = caps[0] if caps and y > caps[1] + g.uniform(-.8, .8) else cols[g.randrange(len(cols))]; F.setdefault(c, []).append(q)
    for c, f in F.items():
        for o in (-W, 0, W): u = sorted({e for q in f for e in q}); ix = {e: n for n, e in enumerate(u)}; push(mat(c), [(vs[e][0] + o, vs[e][1], vs[e][2]) for e in u], [[ix[e] for e in q] for q in f])

def peak(x, z, r, h, cols, cap, base=0, n=15, snow=.55):
    g = [[(R(-.09, .09), R(-.05, .05)) for _ in range(n)] for _ in range(7)]; T = [0, .2, .4, .56, .72, .87, 1]; vs = []
    for i, t in enumerate(T):
        for j in range(n): a = 6.2832 * j / n + g[i][j][0] * 2; rr = r * ((1 - t) ** 1.12 + .015) * (1 + (.17 if j % 2 else -.1) * (1 - t) + g[i][j][0]); vs.append((x + math.cos(a) * rr, base + h * (t + g[i][j][1] * (0 < t < 1)), z + math.sin(a) * rr * .8))
    F = {}
    for i in range(6):
        for j in range(n): F.setdefault(cap if T[i] + (.16 if j % 3 == 0 else 0) >= snow else cols[(i * 5 + j * 3) % len(cols)], []).append([i * n + j, (i + 1) * n + j, (i + 1) * n + (j + 1) % n, i * n + (j + 1) % n])
    for c, f in F.items(): u = sorted({e for q in f for e in q}); ix = {e: k for k, e in enumerate(u)}; push(mat(c), [vs[e] for e in u], [[ix[e] for e in q] for q in f])
def peaks(W, seed, n, r, h, cols, cap, z=-8, snow=.55):
    rnd.seed(seed); l = [(W * (i + R(-.25, .25)) / n, R(*r), R(*h), z + R(-5, 3)) for i in range(n)]; st = rnd.getstate()
    for o in (-W, 0, W): rnd.setstate(st); [peak(x + o, zz, a, b, cols, cap, -1.5, snow=snow) for x, a, b, zz in l]
# ---------- 부두 ----------
CT = ['#c8503e', '#3f78a8', '#e0a23a', '#3f9474', '#8a5aa0', '#d8d2c4']
def cont(x, y, z, c, w=3, h=1.3):
    m = mat(c); box(m, x, y, z, w - .06, h - .04, 1.3)
    for i in range(int(w / .2)): box(m, x - w / 2 + .14 + i * .2, y + .1, z + .66, .1, h - .24, .06)
    for q in (0, h - .14): box(m, x, y + q, z + .67, w - .04, .1, .08)
    for q in (-1, 1): box(m, x + q * (w / 2 - .06), y, z + .67, .1, h - .04, .09)
def gantry(x, z, h=10, s=1):
    m = mat('#d8563a'); w = mat('#f0e6d8')
    for q in (-1.4, 1.4): box(m, x + q, -2, z, .34, h + 2, .34); box(m, x + q, -2, z - 2, .34, h + 2, .34)
    for y in (h * .45, h * .8): box(m, x, y, z, 3.1, .28, .28)
    rod(m, (x - 1.4, h * .45, z), (x + 1.4, h * .8, z), .1); box(m, x + 1.6 * s, h, z, 9.5, .42, .6); rod(m, (x, h + 2.6, z), (x + 5.6 * s, h + .4, z), .07); rod(m, (x, h + 2.6, z), (x - 2.6 * s, h + .4, z), .07); box(m, x, h, z, .3, 2.7, .3); box(w, x + 1.0 * s, h - 1.0, z + .3, 1.1, .9, .9); box(Y2(1.4), x + 1.0 * s, h - .75, z + .78, .8, .45, .04); c = x + 4.6 * s; rod(dk(), (c, h, z), (c, h - 3.2, z), .04); cont(c, h - 4.5, z, rnd.choice(CT), 2.4, 1.1); sb(mat('#ff4030', 3), x, h + 2.9, z, .16)
def boat(x, z, c, s=1):
    m = mat(c); prism(m, [(x - 2.4 * s, .3), (x - 1.9 * s, -1), (x + 1.7 * s, -1), (x + 2.8 * s, .7), (x + 1.6 * s, .45), (x - 2.4 * s, .45)], z - .8, z + .8); box(mat('#f4ead8'), x, .28 * s + .1, z + .82, 4.2 * s, .12, .04); box(mat('#f4ead8'), x - .8 * s, .4, z, 1.7 * s, 1.3, 1.1); [box(Y2(1.4), x + (-1.25 + i * .45) * s, .95, z + .57, .28, .34, .03) for i in range(3)]; box(m, x - .8 * s, 1.7, z, 2 * s, .14, 1.4); rod(mat('#7a5238'), (x + .7 * s, .4, z), (x + .7 * s, 5.2, z), .07); rod(mat('#7a5238'), (x + .7 * s, 1.4, z), (x + 2.2 * s, 1.7, z), .05); sb(Y2(3), x + .7 * s, 5.3, z, .12); rod(dk(), (x + .7 * s, 5.1, z), (x + 2.7 * s, .7, z), .02); rod(dk(), (x + .7 * s, 5.1, z), (x - 2.2 * s, .5, z), .02); pt(x - .5 * s, 2.6, z + 1.6, 40)
def har0():
    rnd.seed(3); W = 64
    def f(o):
        for x, w, c in ((4, 7, '#a8604a'), (24, 8, '#6a7a94'), (45, 7.5, '#b08a5a'), (59, 5.5, '#7a5a6a')):
            x += o; h = R(3.4, 4.4); box(mat(c), x, -2, -3, w, h + 2, 4); prism(mat('#4a4660'), [(x - w / 2 - .3, h - .1), (x, h + 1.7), (x + w / 2 + .3, h - .1)], -5.2, -.6); [box(mat('#5a5674'), x - w / 2 + .3 + i * .5, h - .05 + 1.75 * (1 - abs(-w / 2 + .3 + i * .5) / (w / 2 + .3)), -2.9, .12, .1, 4.8) for i in range(int(w / .5))]; box(dk(), x, -.5, -.98, 2.4, 3, .05); box(Y1(.9), x, -.5, -.95, 1.9, 2.6, .04); [win(x + q * w * .34, 1.4, -.95, .8, .9, True) for q in (-1, 1)]; pt(x, 3.1, .3, 70)
        for x, n in ((12.5, 3), (32, 4), (38, 2), (52.5, 3)):
            for i in range(n): cont(x + o + R(-.2, .2), i * 1.3 - .4, -.2, rnd.choice(CT), 3.2)
            cont(x + o + 3.0, -.4, .4, rnd.choice(CT), 3)
        gantry(17 + o, -1.5, 9.4); gantry(41 + o, -2, 10.4, -1); boat(9 + o, 3, '#3a6a8a'); boat(29 + o, 3.4, '#b8483a', 1.1); boat(48 + o, 3, '#3f8a6a'); boat(60 + o, 3.6, '#8a5a9a', .8)
        for i in range(9): x = o + 3.5 + i * 7.1; rod(dk(), (x, -1, 1), (x, 4.2, 1), .05); sb(Y2(4), x, 4.3, 1, .16)
    tile(W, f); final('har0', W, 16, 2560, .5, (.42, .52, 1), (2.6, (.7, .85, 1)))
def har1():
    rnd.seed(8); W = 64; hills(W, -8, 3.6, 3, ['#2a4a6a', '#2d4f70', '#284664'], seed=4, depth=8, jag=.12)
    def f(o):
        for i in range(70): x = R(0, W); box(rnd.choice([Y1(1.6), Y2(1.6), Y3(1.6)]), x + o, R(.3, 2.6), .6, .16, .16, .05)
        for x, s in ((14, 1), (50, .8)): # 큰 배
            x += o; box(mat('#23385a'), x, 0, 3, 11 * s, 1.5 * s, 1.6); box(mat('#c8503e'), x, -.3, 3, 10.6 * s, .5, 1.7); [cont(x + (-3 + i * 1.7) * s, 1.5 * s + j * .8, 3, rnd.choice(CT), 1.6, .8) for i in range(4) for j in range(rnd.randint(1, 3))]; box(mat('#e8e4dc'), x + 4.2 * s, 1.5 * s, 3, 1.8 * s, 2.6 * s, 1.2); [box(Y2(1.8), x + (3.6 + i * .4) * s, (2.1 + j * .8) * s, 3.65, .22, .22, .03) for i in range(4) for j in range(3)]
        x = 33 + o # 등대
        sb(mat('#3c4a62'), x, -.6, 2, 3.2, .7); y = 1.2
        for i in range(5): lath(mat('#e8e2d8' if i % 2 else '#d04a3c'), x, 2, [(1.15 - i * .13, y + i * 1.5), (1.02 - i * .13, y + 1.5 + i * 1.5)], 20)
        box(dk(), x, 8.7, 2, 1.6, .16, 1.6); lath(Y2(5), x, 2, [(.4, 8.8), (.4, 9.8)], 14); lath(mat('#d04a3c'), x, 2, [(.7, 9.8), (.05, 10.9)], 16); pt(x, 9.3, 3.6, 200)
    tile(W, f); final('har1', W, 16, 2048, .5, (.36, .5, 1), (2.2, (.7, .85, 1)))
# ---------- 기차가 지나는 산골 ----------
def tra0():
    rnd.seed(12); W = 64; hills(W, -4, 1.6, 1.2, ['#24523f', '#2b6048', '#1f4838'], seed=9, depth=9, jag=.12)
    def f(o):
        for i in range(34): x = R(0, W); pine(x + o, R(-3.4, 2.4), R(3.2, 6.6), y=R(-.4, .8))
        for x in (10, 27, 47, 58):
            x += o; c = rnd.choice(['#d8b48a', '#c89a8a', '#a8b0c0']); box(mat(c), x, -1, 1, 3.6, 3.2, 2.6); prism(mat('#8a4438'), [(x - 2.2, 2.0), (x, 4.0), (x + 2.2, 2.0)], -.6, 2.6); [win(x + q, .7, 2.32, .7, .9, True) for q in (-1, 1)]; box(mat('#8a6a5a'), x + 1, 3, 1, .45, 1.6, .45); pt(x, 1.6, 4, 60)
        for i in range(6):
            x = o + 5 + i * 10.7; rod(mat('#6a4a38'), (x, -1, 4), (x, 8, 4), .12); [box(mat('#6a4a38'), x, 7 - q * .8, 4, 2, .14, .14) for q in (0, 1)]
            for q in (-.8, .8, -.4): [rod(dk(), (x + q + 10.7 * j / 6, 7.2 - 1.1 * math.sin(math.pi * j / 6), 4), (x + q + 10.7 * (j + 1) / 6, 7.2 - 1.1 * math.sin(math.pi * (j + 1) / 6), 4), .022, 5) for j in range(6)]
    tile(W, f); final('tra0', W, 16, 2560, .55, (.4, .55, .95), (2.8, (.8, .88, 1)))
def tra1():
    rnd.seed(5); peaks(64, 21, 10, (6, 9.5), (9.5, 14.6), ['#4a6a94', '#56789f', '#3f5c86'], '#eef4ff', snow=.62); peaks(64, 5, 15, (5, 7), (4, 6.6), ['#2c5a66', '#346872', '#28505e'], '#346872', 4, 2); final('tra1', 64, 16, 2048, .5, (.42, .56, 1), (3.2, (.86, .9, 1)))
# ---------- 놀이공원 ----------
def tent(x, z, r, h, c1, c2, y=0):
    n = 24; prof = [(r * .94, y - 1), (r * .94, y + h * .42), (r * 1.1, y + h * .40), (r * .62, y + h * .62), (r * .26, y + h * .84), (.06, y + h)]
    for j in range(n):
        m = mat(c1 if j // 2 % 2 else c2); a, b = 6.2832 * j / n, 6.2832 * (j + 1) / n; vs = [(x + math.cos(q) * s, yy, z + math.sin(q) * s) for s, yy in prof for q in (a, b)]; push(m, vs, [[i * 2, i * 2 + 1, i * 2 + 3, i * 2 + 2] for i in range(len(prof) - 1)]); sb(Y2(4), x + math.cos(a) * r * 1.12, y + h * .38, z + math.sin(a) * r * 1.12, .1, n=8)
    rod(dk(), (x, y + h, z), (x, y + h + 1.2, z), .05); prism(mat('#ff5a6a'), [(x, y + h + 1.2), (x + 1, y + h + .95), (x, y + h + .7)], z, z + .05); prism(Y1(1), [(x - r * .22, y - 1), (x + r * .22, y - 1), (x, y + h * .36)], z + r * .95, z + r * .96); pt(x, y + 1.2, z + r + 1.4, 90)
NE = lambda: [mat(c, 3) for c in ('#ff5a8a', '#ffd040', '#50e0ff', '#8aff7a', '#c080ff')]
def coaster(o, W, z, f, m, n=90, leg=1):
    p = [(o + W * i / n, f(W * i / n)) for i in range(n + 1)]
    for i in range(n):
        for q in (-.35, .35): rod(m, (*p[i], z + q), (*p[i + 1], z + q), .09, 7)
        rod(mat('#f0e8dc'), (*p[i], z - .35), (*p[i], z + .35), .05, 5)
        if leg and i % 3 == 0: rod(mat('#e8e0f0'), (p[i][0], -2, z), (p[i][0], p[i][1], z), .06, 6); rod(mat('#e8e0f0'), (p[i][0], max(-1, p[i][1] - 2.6), z), (p[(i + 3) % (n + 1)][0] if i + 3 <= n else p[i][0] + 2, p[min(n, i + 3)][1] - .2, z), .035, 5)
        if i % 2 == 0: sb(rnd.choice(NE()), p[i][0], p[i][1] + .16, z + .5, .085, n=8)
def par0():
    rnd.seed(6); W = 64
    def f(o):
        for x, r, h, a, b in ((6, 3.6, 7.4, '#e0484a', '#fff2dc'), (25, 2.6, 5.4, '#3f78d0', '#fff2dc'), (38, 4, 8.4, '#8a4ac0', '#ffd860'), (55, 3, 6, '#20a088', '#fff2dc')): tent(x + o, 0, r, h, a, b)
        for x in (13, 17, 31, 46.5, 61):
            x += o; c = rnd.choice(['#ff6a7a', '#ffb52e', '#40b0a0']); box(mat('#8a5a6a'), x, -1, 2, 2.6, 2.2, 1.6); box(Y2(1.1), x, 1.2, 1.6, 2.3, 1.1, .1); [box(mat(c if i % 2 else '#fff6e8'), x - 1.4 + i * .4, 2.3, 2.7, .4, .12, 1.7) for i in range(8)]; [box(mat('#5a4058'), x + q * 1.2, 1.2, 2.6, .1, 1.1, .1) for q in (-1, 1)]; pt(x, 1.9, 3.6, 30)
        for i in range(8): # 전구 줄
            a = o + i * 8; rod(dk(), (a, -1, 4), (a, 5.6, 4), .06)
            for j in range(12): t = j / 12; sb(rnd.choice(NE()), a + 8 * t, 5.6 - 1.3 * math.sin(math.pi * t), 4, .13, n=8)
        for i in range(9): sb(mat(rnd.choice(['#2f7a5a', '#3a8a66'])), o + R(0, W), -.2, 3, R(.8, 1.4))
    tile(W, f); final('par0', W, 16, 2560, .5, (.6, .42, 1), (2.2, (.85, .75, 1)))
def par1():
    rnd.seed(7); W = 64
    def f(o):
        x, y, r = 16 + o, 8, 6.6; w = mat('#f4ecff')
        for z in (-.5, .5): ring(w, x, y, z, r, .1, 48); ring(w, x, y, z, r * .55, .06, 36); [rod(w, (x, y, z), (x + math.cos(a * .5236) * r, y + math.sin(a * .5236) * r, z), .05, 6) for a in range(12)]
        for a in range(48): sb(NE()[a // 4 % 5], x + math.cos(a * .1309) * r, y + math.sin(a * .1309) * r, .75, .14, n=8)
        for a in range(12): gx, gy = x + math.cos(a * .5236 + .26) * r, y + math.sin(a * .5236 + .26) * r; c = mat(['#ff6a7a', '#ffc83a', '#4ab8e0', '#6ad08a'][a % 4]); lath(c, gx, .9, [(.12, gy - 1.25), (.5, gy - 1.1), (.55, gy - .7)], 14); lath(c, gx, .9, [(.62, gy - .25), (.05, gy + .15)], 14); [rod(w, (gx + q * .5, gy - .7, .9), (gx + q * .5, gy - .25, .9), .03, 5) for q in (-1, 1)]; box(Y2(1.4), gx, gy - .7, .7, .8, .42, .1)
        for q in (-1, 1): rod(w, (x, y, 1), (x + q * 3.6, -2, 1), .16)
        sb(NE()[1], x, y, 1.1, .6)
        for i, (cx, h, r) in enumerate(((40, 6.5, 1.3), (43, 9, 1.5), (46, 11, 1.7), (49, 8.6, 1.5), (52, 6, 1.3))): # 성
            cx += o; lath(mat('#e8d4f0'), cx, -2, [(r, -2), (r, h - 2.4), (r * 1.2, h - 2.2), (r * 1.2, h - 1.8)], 20); lath(mat(['#ff7aa0', '#7a6ae0'][i % 2]), cx, -2, [(r * 1.35, h - 1.8), (r * .5, h), (.03, h + 1.8)], 20); sb(Y2(4), cx, h + 1.9, -2, .16); [prism(Y1(1.4), [(cx - .22, yy), (cx + .22, yy), (cx + .22, yy + .7), (cx, yy + 1), (cx - .22, yy + .7)], -2 + r, -1.96 + r) for yy in (h - 3.8, h - 6)]; pt(cx, 1, 1.6, 60, (1, .5, .8))
        box(mat('#d8c0e8'), 46 + o, -2, -2.4, 13, 6, 1.6)
        coaster(o, W, 2.4, lambda t: 3.4 + 2.4 * math.sin(6.2832 * 3 * t / W + 1) + 1.6 * math.sin(6.2832 * 5 * t / W), mat('#ff5a5a'), 100)
    tile(W, f); final('par1', W, 16, 2560, .5, (.6, .42, 1), (2.2, (.85, .75, 1)))
# ---------- 박물관 안 ----------
def mus0():
    rnd.seed(4); W, H = 48, 24; wl, pn, mb, gd = mat('#6a2f3c'), mat('#7c3a46'), mat('#d8cbb8'), mat('#d8a440', 0, 0, None, .35)
    def f(o):
        box(wl, W / 2 + o, -2, -1, W, H + 4, .4); box(mat('#4a2430'), W / 2 + o, -2, .1, W, 4.6, 1.2); box(gd, W / 2 + o, 2.6, .5, W, .2, .6); box(mb, W / 2 + o, 20.2, .3, W, 1.2, 1.6); box(gd, W / 2 + o, 20, .6, W, .2, 1.8); box(mat('#3a1c28'), W / 2 + o, 21.4, 0, W, 4, 2)
        for i in range(4):
            x = o + i * 12; lath(mb, x, .8, [(1.05, 2.8), (1.05, 3.2), (.78, 3.5), (.7, 18), (.95, 18.6), (1.1, 19.4), (1.1, 20.2)], 24); [rod(mat('#c4b6a2'), (x + math.cos(a) * .74, 3.6, .8 + math.sin(a) * .74), (x + math.cos(a) * .67, 18, .8 + math.sin(a) * .67), .055, 6) for a in [k * .4 for k in range(16)]]; box(gd, x, 5.8, 1.7, .4, .7, .2); sb(Y2(5), x, 6.9, 1.8, .24); pt(x, 7, 2.8, 170)
        for x in (6, 30): # 큰 창
            x += o; P = lambda r, e: [(x - r, 5.2 - e), (x + r, 5.2 - e)] + [(x + math.cos(a * math.pi / 18) * r, 14.6 + math.sin(a * math.pi / 18) * r) for a in range(19)]; prism(mb, P(3.3, .4), -.85, -.5); prism(mat('#5a86d8', 1.1), P(2.8, 0), -.5, -.4); [box(mat('#3a3050'), x + q * 1.4, 5.2, -.3, .14, 11.4, .14) for q in (-1, 0, 1)]; [box(mat('#3a3050'), x, y, -.3, 5.6, .14, .14) for y in (8, 11, 14)]; light('AREA', (x, 11, .2), 260, (.4, .6, 1), 5, look=(x, 4, 8))
            for q in (-1, 1): [rod(mat('#a83040'), (x + q * (2.7 + k * .18), 18.4, -.1 + .12 * (k % 2)), (x + q * (3.0 + k * .15), 4.8, .1 + .12 * (k % 2)), .15, 8) for k in range(5)]
        # 공룡 뼈
        x = 18 + o; bn = mat('#efe4cc'); box(mat('#3a2a34'), x, 2.6, 2.2, 9.6, .9, 2.2); box(gd, x, 3.4, 2.4, 9.8, .12, 2.3); sp = [(x - 5 + i * .5, 7.2 + 1.5 * math.sin(i * .2) + (.10 * (i - 14) ** 1.75 if i > 14 else 0), 2.2) for i in range(20)]
        for i in range(19): rod(bn, sp[i], sp[i + 1], .09); sb(bn, *sp[i], .2, n=10); rod(bn, sp[i], (sp[i][0] - .1, sp[i][1] + .5, 2.2), .06, 6)
        for i in range(8, 15):
            for q in (-1, 1):
                a, b, c = sp[i]; L = 2.3 - abs(i - 11) * .22; k = [(a + .1 * j, b - L * j / 6, c + q * .85 * math.sin(math.pi * (j + .6) / 7)) for j in range(7)]; [rod(bn, k[j], k[j + 1], .06, 6) for j in range(6)]
        hx, hy, _ = sp[19]; prism(bn, [(hx - .5, hy - .2), (hx - .3, hy + .8), (hx + .6, hy + .9), (hx + 2.1, hy + .35), (hx + 2.2, hy - .05), (hx + .6, hy)], 1.75, 2.65); prism(bn, [(hx - .2, hy - .3), (hx + 1.9, hy - .5), (hx + 1.8, hy - .75), (hx, hy - .7)], 1.8, 2.6); prism(dk(), circ(hx + .3, hy + .5, .2, 12), 2.65, 2.68); [prism(bn, [(hx + .7 + j * .24, hy + .02), (hx + .9 + j * .24, hy + .02), (hx + .8 + j * .24, hy - .28)], 2.5, 2.6) for j in range(6)]
        for i, d in ((9, -.4), (13, .2)): a, b, c = sp[i]; [(rod(bn, (a, b, c + q * .4), (a + d, b - 2, c + q * .5), .12), rod(bn, (a + d, b - 2, c + q * .5), (a - .2, 3.5, c + q * .5), .1), rod(bn, (a - .2, 3.5, c + q * .5), (a + .6, 3.5, c + q * .5), .09)) for q in (-1, 1)]
        for q in (-3, 0, 3): light('SPOT', (x + q, 12, 7), 300, (1, .78, .5), .3, look=(x + q, 7, 2))
        x = 42 + o # 그림과 조각상
        for px, py, w, h, c in ((-2.2, 9, 3.6, 4.6, ('#3f6a9a', '#e0b060', '#3f7a5a')), (2.2, 10.2, 3, 3.4, ('#d87a5a', '#f0d070', '#6a4a8a')), (2.2, 6.8, 3, 2.4, ('#7ab0c8', '#e8e0d0', '#a85a4a'))): box(gd, x + px, py, -.4, w, h, .3); box(mat(c[0]), x + px, py + .25, -.22, w - .5, h - .5, .04); prism(mat(c[2]), [(x + px - w / 2 + .25, py + .25), (x + px + w / 2 - .25, py + .25), (x + px + w / 2 - .25, py + h * .3), (x + px + w * .1, py + h * .5), (x + px - w * .2, py + h * .32)], -.2, -.17); prism(mat(c[1], .4), circ(x + px + w * .2, py + h * .7, w * .12), -.2, -.17); light('SPOT', (x + px, py + h + 2, 4), 120, (1, .8, .55), .2, look=(x + px, py + h * .5, -.4))
        for q, c in ((-3.4, '#4a90b0'), (0, '#c86a4a'), (3.4, '#5a9a70')): lath(mb, x + q, 2, [(.7, 2.8), (.6, 3), (.55, 4.6), (.7, 4.8)], 20); lath(mat(c, 0, 0, None, .25), x + q, 2, [(.22, 4.8), (.5, 5.3), (.55, 5.8), (.25, 6.4), (.32, 6.7)], 20)
    tile(W, f); final('mus0', W, H, 2560, .3, (.55, .5, .9), (.5, (.7, .8, 1)), False, 128, 0)
# ---------- 눈 덮인 산 ----------
def sno0():
    rnd.seed(14); W = 64; hills(W, -4, 1.8, 1.6, ['#dfe9fb', '#e8f0ff', '#d4e0f6'], seed=13, depth=9, jag=.1)
    def f(o):
        for i in range(30): pine(R(0, W) + o, R(-3.4, 2.6), R(3.2, 6.8), ('#2a5a5a', '#326868', '#24504f'), 1, R(-.2, .7))
        for x in (8, 25, 44, 57):
            x += o; [rod(mat(rnd.choice(['#8a5a3c', '#7a4e34'])), (x - 2, -.4 + i * .36, 2.2), (x + 2, -.4 + i * .36, 2.2), .2) for i in range(8)]; box(mat('#6a4632'), x, -1, .9, 3.8, 3.4, 2.4); prism(mat('#f4f8ff'), [(x - 2.7, 1.8), (x - 2.6, 2.3), (x - .3, 4.5), (x + .3, 4.5), (x + 2.6, 2.3), (x + 2.7, 1.8), (x + 2.1, 1.95), (x, 3.7), (x - 2.1, 1.95)], -.6, 2.9); prism(mat('#7a4e34'), [(x - 2, 2), (x, 3.8), (x + 2, 2)], 1.9, 2.3); [win(x + q, .6, 2.42, .75, .9, True) for q in (-1, 1)]; box(mat('#8a7a80'), x + 1.1, 3, 1, .5, 1.8, .5); box(mat('#f4f8ff'), x + 1.1, 4.8, 1, .62, .2, .62); pt(x, 1.4, 4, 60)
        for i in range(3): x = o + 14 + i * 21.3; rod(mat('#5a6078'), (x, -1, -1), (x, 9, -1), .16); box(mat('#5a6078'), x, 8.9, -1, 2.6, .2, .3); [rod(dk(), (x + q, 9.1, -1), (x + q + 21.3, 9.1, -1), .035, 5) for q in (-1.1, 1.1)]; c = mat(['#e0504a', '#40a0c8', '#ffb83a'][i]); gx = x + 9; rod(dk(), (gx, 9.1, -1), (gx, 8, -1), .06); box(c, gx, 6.2, -1, 2.2, 1.8, 1.6); box(Y2(1.2), gx, 6.9, -.18, 1.8, .7, .05); box(mat('#f4f8ff'), gx, 8, -1, 2.3, .16, 1.7)
    tile(W, f); final('sno0', W, 16, 2560, .6, (.5, .64, 1), (2.4, (.82, .88, 1)))
def sno1():
    peaks(64, 33, 9, (6.5, 10), (10, 15.4), ['#7a90c4', '#8ea4d4', '#6a80b6'], '#f6faff', snow=.36); peaks(64, 17, 13, (5.5, 8), (4, 7), ['#b4c6ec', '#c6d6f6', '#a4b8e2'], '#f0f6ff', 4, .5); final('sno1', 64, 16, 2048, .45, (.45, .6, 1), (3, (.9, .92, 1)))
# ---------- 고층 빌딩 숲 ----------
def tower(x, w, h, z, c, g=.62):
    box(mat(c), x, -2, z, w, h + 2, 3); n = int(w / .5); f = z + 1.51; warm = rnd.random() < .6
    for j in range(int(h / .62)):
        row = rnd.random() < .3
        for i in range(n):
            if rnd.random() < (.75 if row else .34): box(rnd.choice([Y1(1.3), Y2(1.3)] if warm else [mat('#8fd8ff', 1.2), Y2(1.2)]), x - w / 2 + (i + .5) * w / n, .1 + j * .62, f, w / n * .62, .36, .03)
            else: box(mat('#26305c'), x - w / 2 + (i + .5) * w / n, .1 + j * .62, f, w / n * .62, .36, .02)
    for q in (-1, 1): box(mat('#c8cce8'), x + q * w / 2, -2, z + 1.4, .08, h + 2, .3)
    s = rnd.random()
    if s < .35: box(mat(c), x, h, z, w * .6, 1, 2); rod(dk(), (x, h + 1, z), (x, h + 3, z), .05); sb(mat('#ff4030', 4), x, h + 3.1, z, .13)
    elif s < .6: prism(mat(c), [(x - w / 2, h), (x + w / 2, h), (x + w / 2, h + 1.6)], z - 1.5, z + 1.5)
    elif s < .8: k = rnd.choice(NE()); box(dk(), x, h, z + 1, w * .8, 1.1, .2); box(k, x, h + .2, z + 1.12, w * .7, .1, .05); box(k, x, h + .85, z + 1.12, w * .7, .1, .05); [box(k, x - w * .22 + i * w * .22, h + .4, z + 1.12, w * .12, .3, .05) for i in range(3)]
def sit(k):
    rnd.seed(30 + k); W = 64; it = []; x = 0
    while x < W - 1.4: w = R(2.2, 4.2); w = W - x if W - x - w < 1.8 else w; it.append((x + w / 2, w - .3, R(4, 8.5) if not k else R(7, 13.4), R(-2, 1))); x += w
    def f(o):
        for x, w, h, z in it: tower(x + o, w, h, z, rnd.choice(['#4a5688', '#5a5a90', '#3f4f80', '#66608e']))
        if not k:
            for x, s in ((18, 1), (50, -1)): # 타워크레인
                x += o; m = mat('#ffb52e'); [rod(m, (x + q, -2, 3), (x + q, 11.6, 3), .06) for q in (-.35, .35)]; [rod(m, (x - .35 * (-1) ** i, i * .7, 3), (x + .35 * (-1) ** i, (i + 1) * .7, 3), .035, 5) for i in range(16)]; [rod(m, (x - 3 * s, y, 3), (x + 8.5 * s, y, 3), .05) for y in (11.4, 12)]; [rod(m, (x + (-3 + i * .7) * s, 11.4 + .6 * (i % 2), 3), (x + (-2.3 + i * .7) * s, 11.4 + .6 * ((i + 1) % 2), 3), .03, 5) for i in range(16)]; box(mat('#8a86a0'), x - 2.6 * s, 10.6, 3, 1, .8, .8); rod(m, (x, 13.6, 3), (x + 7 * s, 12, 3), .03, 5); box(m, x, 12, 3, .2, 1.6, .2); rod(dk(), (x + 6 * s, 11.4, 3), (x + 6 * s, 7, 3), .03, 5); box(mat('#c0704a'), x + 6 * s, 6.4, 3, 2.6, .4, .5); sb(mat('#ff4030', 4), x, 13.8, 3, .15)
    tile(W, f); final(f'sit{k}', W, 16, (2560, 2048)[k], .5, (.55, .5, 1), (2.4, (.85, .8, 1)))
# ---------- 공장 ----------
def fac0():
    rnd.seed(9); W = 64; st, cu, rs = mat('#5a5468', 0, 0, None, .5), mat('#b06a42', 0, 0, None, .4), mat('#8a4a3a')
    def f(o):
        box(mat('#3a3044'), W / 2 + o, -2, -4, W, 8, .4)
        for x in (5, 21.5, 38, 55): # 용광로
            x += o; lath(rs, x, 0, [(2.6, -2), (2.6, 3), (1.9, 5), (1.2, 6.2), (1.2, 9)], 28); [lath(st, x, 0, [(2.72, y), (2.72, y + .3)], 28) for y in (-.4, 1.4, 3)]; prism(mat('#ff7a1c', 2.2), circ(x, .9, 1.0), 2.4, 2.76); prism(mat('#ffd050', 3), circ(x, .7, .6), 2.7, 2.8); ring(st, x, .9, 2.75, 1.1, .14, 24); [box(st, x + q * .35, .0, 2.9, .1, 1.9, .1) for q in (-1, 0, 1)]; pt(x, .9, 4.4, 200, (1, .45, .12))
        for x, r, k in ((12.5, 2.6, 14), (15.8, 1.5, 9), (30, 3.2, 16), (46.4, 2.4, 13), (49.4, 1.5, 9)): gear(cu if k % 2 == 0 else st, x + o, 5.4 + (k % 3), 1, r, k, .5); ring(st, x + o, 5.4 + (k % 3), 1.55, r * .5, .1, 24); sb(st, x + o, 5.4 + (k % 3), 1.5, r * .2)
        for y, z in ((2.2, -1.6), (7.6, -1.2), (8.5, -1.5)): rod(cu if y < 8 else st, (o, y, z), (o + W, y, z), .34, 14); [lath(st, o + i * 5 + 2, z, [(.44, y - .44), (.44, y + .44)], 12) for i in range(12)]
        for i in range(11): x = o + 2.8 + i * 5.9; rod(rnd.choice([cu, st]), (x, -2, -1), (x, R(7, 10), -1), .26, 12); prism(mat('#f4ead8', .5), circ(x, 4.2, .42), -.7, -.62); box(mat('#d83a2a'), x + .05, 4.2, -.6, .05, .3, .03, -.7); ring(st, x, 4.2, -.64, .44, .06, 20)
        for i in range(10): x = o + 3 + i * 6.4; rod(dk(), (x, 12, 1.6), (x, 9.4, 1.6), .03, 5); lath(dk(), x, 1.6, [(.6, 9.1), (.1, 9.5)], 16); sb(Y2(5), x, 9.05, 1.6, .2); pt(x, 8.4, 2.6, 60)
    tile(W, f); final('fac0', W, 16, 2560, .35, (.8, .5, .7), (1.6, (1, .7, .6)))
def fac1():
    rnd.seed(10); W = 64
    def f(o):
        for x, w in ((6, 11), (27, 13), (49, 12)):
            x += o; box(mat('#5a3a48'), x, -2, -2, w, 6.5, 3)
            for i in range(int(w / 2)): a = x - w / 2 + i * 2; prism(mat('#6e4654'), [(a, 4.4), (a + 2, 4.4), (a + 2, 6.3)], -3.5, -.5); prism(Y3(1.2), [(a + .3, 4.6), (a + 1.8, 4.6), (a + 1.8, 5.8)], -.5, -.46); [box(rnd.choice([Y1(1.2), Y3(1.2), mat('#3a2a44')]), a + 1 + q * .4, 1 + j * 1.2, -.48, .5, .8, .04) for q in (-1, 1) for j in range(3)]
        for x, h in ((3, 12.4), (15, 10.8), (18, 12.8), (36, 11.4), (40, 13), (57, 12), (60.5, 10.4)):
            x += o; lath(mat('#8a4a42'), x, 0, [(.95, -2), (.62, h), (.76, h + .05), (.76, h + .4)], 20); [lath(mat('#e8dcd0'), x, 0, [(.78 - i * .035, h - 1 - i * 1.1), (.75 - i * .035, h - .5 - i * 1.1)], 20) for i in range(2)]; sb(mat('#ff4030', 4), x, h + .6, .6, .13)
        for x in (22, 45): x += o; [(lath(mat('#a8a0b4', 0, 0, None, .4), x + q * 2.3, 1, [(1, -2), (1, 4.6), (.7, 5.4), (.03, 5.7)], 22), [lath(mat('#7a7288'), x + q * 2.3, 1, [(1.04, y), (1.04, y + .14)], 22) for y in (1, 2.6, 4.2)]) for q in (-.5, .5)]
    tile(W, f); final('fac1', W, 16, 2048, .5, (1, .55, .6), (2.4, (1, .72, .6)))
# ---------- 구름 위 ----------
def puff(x, y, z, s, m, n=9):
    for i in range(n): t = i / (n - 1) * 2 - 1; sb(m, x + t * s * 1.9 + R(-.2, .2), y + (1 - t * t) * s * .5 + R(-.15, .2) * s, z + R(-.6, .6) * s, s * (R(.62, .85) - abs(t) * .28), .92, 26)
def ballon(x, y, z, s, a, b):
    n = 24; prof = [(.16, -1.15), (.42, -.85), (.82, -.2), (1, .35), (.96, .75), (.72, 1.15), (.36, 1.4), (.01, 1.48)]
    for j in range(n): q0, q1 = 6.2832 * j / n, 6.2832 * (j + 1) / n; push(mat(a if j // 3 % 2 else b), [(x + math.cos(q) * r * s, y + h * s, z + math.sin(q) * r * s) for r, h in prof for q in (q0, q1)], [[i * 2, i * 2 + 1, i * 2 + 3, i * 2 + 2] for i in range(len(prof) - 1)])
    box(mat('#9a6a42'), x, y - 1.75 * s, z, .42 * s, .34 * s, .42 * s); [rod(dk(), (x + q * .2 * s, y - 1.4 * s, z), (x + q * .2 * s, y - 1.0 * s, z), .02, 5) for q in (-1, 1)]; sb(Y1(4), x, y - 1.2 * s, z, .1 * s, n=10); pt(x, y - .9 * s, z + 1.2 * s, 50 * s * s)
def sky(k):
    rnd.seed(40 + k); W = 64; m = mat(['#f0ecff', '#d8d4f8'][k])
    def f(o):
        for i in range(17 - k * 3): puff(o + (i + R(-.3, .3)) * W / (17 - k * 3), R(.2, 1.8) + k, R(-2, 2), R(1.7, 2.6), m, 13)
        if k: [puff(o + x, y, -4, s, m, 7) for x, y, s in ((8, 10, 1), (30, 12, .8), (52, 9.4, 1.1))]
        for x, y, s, a, b in ((11, 8.6, 1.9, '#e8504a', '#fff0d8'), (36, 10, 2.2, '#4a8ae0', '#ffe070'), (55, 7.8, 1.6, '#50b890', '#fff0d8')) if not k else ((20, 9, 1.2, '#c070e0', '#fff0d8'), (43, 11, 1, '#ff9a4a', '#fff0d8')): ballon(o + x, y, 1, s, a, b)
        if k: x = 32 + o; e = lambda t: 1.5 * math.sqrt(max(.002, 1 - (t * 2 - 1) ** 2)); [rod(mat('#e8c050' if i % 6 < 3 else '#fff0d0'), (x - 4 + i / 3, 6, 0), (x - 4 + (i + 1) / 3, 6, 0), e(i / 24), 28, e((i + 1) / 24)) for i in range(24)]; [prism(mat('#d8604a'), [(x - 3.4, 6 + q * .5), (x - 4.6, 6 + q * 1.7), (x - 4.9, 6 + q * .5)], -.08, .08) for q in (-1, 1)]; box(mat('#8a5a3c'), x, 4.2, 0, 2.6, .6, .8); [box(Y2(1.6), x - .9 + i * .6, 4.4, .42, .34, .26, .03) for i in range(4)]
    tile(W, f); final(f'sky{k}', W, 16, (2560, 2048)[k], .62, (.52, .5, 1), (2.8, (1, .92, .86)))
# ---------- 발판 벽: 가로 6, 이어 붙는다 ----------
def two(name, W, H, px, amb, alpha=False): flush(); sc['amb'] = amb; light('SUN', (-3, 9, 6), 1.5, size=.4, look=(0, 0, 0)); cam(0, H / 2, W, H, px, 0); sc.camera.data.ortho_scale = max(W, H); shot(name, 'cool', 64, alpha); shot(name, 'warm', 96, alpha)
def cont_():
    def f(o):
        for j, c in enumerate(('#c8503e', '#3f78a8')):
            y = j * 2.6; m = mat(c); box(m, o, y, -.2, 6, 2.6, .2); [box(m, o - 3 + .2 + i * .3, y + .25, -.05, .16, 2.1, .14) for i in range(20)]; [box(m, o, y + q, .02, 6, .22, .2) for q in (0, 2.36)]; [box(m, o + q, y, .02, .24, 2.6, .22) for q in (-2.87, 2.87)]; box(mat('#f4ead8'), o - 1.4, y + 1.2, .05, 1.7, .5, .02); [box(mat(c), o - 2.05 + i * .32, y + 1.3, .065, .18, .3, .01) for i in range(5)]; box(mat('#ffd040'), o + 2.2, y + .5, .05, .5, .5, .02, .785)
            for i in range(14): box(mat('#7a4030'), o + R(-2.7, 2.7), y + R(.2, 1), .03, R(.03, .07), R(.2, .7), .01)
    rnd.seed(2); tile(6, f); two('cont', 6, 5.2, 1152, .75)
def train():
    bd, cr, gd, met = mat('#2f5a4c'), mat('#f2e2c0'), mat('#e0b048', 0, 0, None, .35), mat('#4a4658', 0, 0, None, .4)
    def f(o):
        box(bd, o, .8, -.2, 6, 1.15, .3); box(cr, o, 1.95, -.2, 6, 1.45, .28); [box(gd, o, y, -.02, 6, .07, .08) for y in (.86, 1.9, 3.3)]
        for i in range(3):
            x = o - 2 + i * 2; box(rnd.choice([mat('#ffbf66', .95), mat('#ffd48a', 1)]), x, 2.08, -.05, 1.3, 1.05, .02); ink = mat('#3a2438'); s = i
            if s == 0: sb(ink, x - .2, 2.62, -.03, .17); sb(ink, x - .2, 2.1, -.03, .28, 1.2)
            if s == 1: sb(ink, x + .2, 2.55, -.03, .16); sb(ink, x + .2, 2.08, -.03, .27, 1.1); [prism(ink, [(x + .2 + q * .13 - .07, 2.65), (x + .2 + q * .13 + .07, 2.65), (x + .2 + q * .16, 2.85)], -.05, 0) for q in (-1, 1)]
            if s == 2: [box(mat('#c8483a'), x + q * .5, 2.08, .0, .22, 1.05, .02) for q in (-1, 1)]
            [box(gd, x + q * .7, 2.0, 0, .09, 1.2, .1) for q in (-1, 1)]; [box(gd, x, y, 0, 1.5, .09, .1) for y in (1.99, 3.12)]; box(cr, x, 2.75, .0, 1.3, .05, .05)
            box(mat('#3a6e5c'), x, 1.05, -.02, 1.4, .7, .06)
        for x in (-1.9, 1.9):
            for q in (-.55, .55): prism(met, circ(o + x + q, .44, .43, 28), .1, .25); prism(mat('#b8b4c8'), circ(o + x + q, .44, .3, 24), .25, .28); prism(met, circ(o + x + q, .44, .1, 14), .28, .36)
            box(met, o + x, .62, .3, 1.7, .16, .1)
        box(met, o, .62, -.2, 6, .22, .3); [box(met, o + q, .36, -.1, .7, .3, .3) for q in (-.35, .45)]
    rnd.seed(2); tile(6, f); two('train', 6, 3.4, 1152, .75, True)
def mus():
    mb, gd = mat('#eadfce'), mat('#e0ac44', 0, 0, None, .35)
    def f(o):
        box(mb, o, 0, -.7, 6, 6, .2); [box(mat(rnd.choice(['#e2d5c2', '#efe6d8', '#dccdb8'])), o - 2.5 + i, j * 1.0 + .02, -.56 + R(0, .02), .97, .96, .1) for i in range(6) for j in range(6)]
        for j in (0, 1):
            for i, x in enumerate((-1.5, 1.5)):
                y = j * 3 + .4; x += o; P = lambda r, e: [(x - r, y - e), (x + r, y - e)] + [(x + math.cos(a * math.pi / 14) * r, y + 1.3 + math.sin(a * math.pi / 14) * r) for a in range(15)]; prism(mat('#7c3444'), P(.75, 0), -.48, -.46); [rod(gd, (*P(.8, 0)[k], -.4), (*P(.8, 0)[(k + 1) % 17], -.4), .06, 7) for k in range(17)]; lath(mb, x, -.1, [(.42, y - .1), (.36, y), (.32, y + .45), (.42, y + .55)], 18); c = [['#3f86b8', '#c8603a'], ['#d8b040', '#5a9a70']][j][i]
                if (i + j) % 2: lath(mat(c, 0, 0, None, .25), x, -.1, [(.14, y + .55), (.34, y + .9), (.3, y + 1.2), (.13, y + 1.42), (.2, y + 1.55)], 20)
                else: lath(mat('#f4ecdf'), x, -.1, [(.3, y + .55), (.16, y + .8), (.2, y + .95)], 16); sb(mat('#f4ecdf'), x, y + 1.2, -.1, .27, 1.15); [sb(mat('#f4ecdf'), x + q * .2, y + 1.4, -.12, .1) for q in (-1, 1)]
                l = light('SPOT', (x, y + 2.05, .7), 60, (1, .74, .42), .1, look=(x, y + .9, -.2)); l['warm'] = 1
            box(gd, o, j * 3, -.35, 6, .1, .2); [lath(mb, o + q, -.3, [(.24, j * 3 + .1), (.18, j * 3 + .2), (.16, j * 3 + 2.7), (.25, j * 3 + 2.9), (.25, j * 3 + 3)], 18) for q in (-3, 0)]
    rnd.seed(2); tile(6, f); two('mus', 6, 6, 1152, .7)
def fac():
    st, cu = mat('#6a6478', 0, 0, None, .45), mat('#c0764a', 0, 0, None, .35)
    def f(o):
        box(mat('#2e2838'), o, 0, -.8, 6, 6, .2)
        [box(mat(rnd.choice(['#5a5468', '#635c72', '#524c60'])), o - 2.25 + i * 1.5, j * 1.5, -.6 + R(0, .03), 1.46, 1.46, .1) for i in range(4) for j in range(4)]; [sb(mat('#8a8498'), o - 2.9 + i * .5, j * 1.5 + .1, -.52, .045, n=8) for i in range(12) for j in range(4)]
        for x, y in ((-1.4, .5), (1.6, 3.5)): box(mat('#ff8a26', 1.5), o + x, y, -.5, 1.8, 1.4, .06); [box(dk(), o + x - .75 + i * .3, y, -.42, .09, 1.4, .1) for i in range(6)]; [box(st, o + x, y + q, -.4, 2.1, .16, .2) for q in (-.12, 1.36)]; l = light('AREA', (o + x, y + .7, -.2), 30, (1, .45, .14), 1.2, look=(o + x, y, 3)); l['warm'] = 1
        rod(cu, (o - 3, 2.6, -.1), (o + 3, 2.6, -.1), .2, 16); rod(cu, (o + .5, 0, -.15), (o + .5, 6, -.15), .16, 14); rod(st, (o - 3, 5.6, -.2), (o + 3, 5.6, -.2), .14, 12); [lath(st, o + x, -.1, [(.27, 2.35), (.27, 2.85)], 12) for x in (-2.2, -.5, 2.2)]
        gear(st, o - 1.6, 4.1, -.4, .9, 12, .2); gear(cu, o - .3, 4.9, -.36, .5, 8, .16); prism(mat('#f4ead8', .8), circ(o + 2.1, 1.5, .42), -.35, -.3); ring(cu, o + 2.1, 1.5, -.3, .45, .07, 22); box(mat('#d83a2a'), o + 2.15, 1.5, -.27, .05, .3, .02, -.6)
    rnd.seed(2); tile(6, f); two('fac', 6, 6, 1152, .7)
D = dict(har0=har0, har1=har1, tra0=tra0, tra1=tra1, par0=par0, par1=par1, mus0=mus0, sno0=sno0, sno1=sno1, sit0=lambda: sit(0), sit1=lambda: sit(1), fac0=fac0, fac1=fac1, sky0=lambda: sky(0), sky1=lambda: sky(1), cont=cont_, train=train, mus=mus, fac=fac)
import traceback
for n in A[1:]:
    clear(); sc['amb'] = .5
    try: D[n](); print('완성', n, flush=True)
    except Exception: print('Error', n, traceback.format_exc()[-700:], flush=True)
