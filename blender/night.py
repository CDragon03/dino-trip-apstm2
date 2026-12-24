# 한밤의 너구리 배경: 먼 도시 세 겹(city0~2)과 건물 벽 여섯 종류. 모두 입체로 짓고 빛을 구워 그림으로 남긴다
# blender -b -P blender/night.py -- <나올 폴더> <이름...>
import bpy, math, random, sys
A = sys.argv[sys.argv.index('--') + 1:]; OUT = A[0]; rnd = random.Random()
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; pr = bpy.context.preferences.addons['cycles'].preferences
try:
    pr.compute_device_type = 'OPTIX'; pr.get_devices()
    for d in pr.devices: d.use = d.type == 'OPTIX'
    sc.cycles.device = 'GPU'
except Exception as e: print('CPU', e)
sc.cycles.use_denoising = True; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.file_format = 'PNG'; sc.cycles.max_bounces = 5
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; NT = w.node_tree; NT.nodes.clear(); BG = NT.nodes.new('ShaderNodeBackground'); NT.links.new(BG.outputs[0], NT.nodes.new('ShaderNodeOutputWorld').inputs[0])
bsdf = lambda m: next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
mats = {}
def lin(h): return [(lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4)(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)] + [1]
def mat(c, em=0, idv=0., tint=None, rough=.85): # em: 불빛 세기, idv: 지붕이면 1
    k = (c, em, idv)
    if k not in mats:
        m = bpy.data.materials.new(str(k)); m.use_nodes = True; b = bsdf(m); b.inputs['Base Color'].default_value = lin(c); b.inputs['Roughness'].default_value = rough; b.inputs['Emission Color'].default_value = lin(c); b.inputs['Emission Strength'].default_value = 0; mats[k] = m; m['em'] = em; m['idv'] = idv; m['c'] = c
    return mats[k]
buf = {}
def push(m, vs, fs): v, f = buf.setdefault(m.name, (m, [], []))[1:]; o = len(v); v += [(x, -z, y) for x, y, z in vs]; f += [[i + o for i in q] for q in fs]
def box(m, x, y, z, sx, sy, sz, rz=0, ry=0): # 가운데 x, 바닥 y, 가운데 z
    vs = []; c, s = math.cos(rz), math.sin(rz); cy, sy_ = math.cos(ry), math.sin(ry)
    for a in (-1, 1):
        for b in (-1, 1):
            for d in (-1, 1): p, q, r = a * sx / 2, b * sy / 2, d * sz / 2; p, r = p * cy + r * sy_, r * cy - p * sy_; vs.append((x + p * c - q * s, y + sy / 2 + p * s + q * c, z + r))
    push(m, vs, [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]])
def prism(m, pts, z0, z1): n = len(pts); push(m, [(x, y, z1) for x, y in pts] + [(x, y, z0) for x, y in pts], [list(range(n)), list(range(2 * n - 1, n - 1, -1))] + [[i, i + n, (i + 1) % n + n, (i + 1) % n] for i in range(n)])
def lath(m, x, z, prof, n=20, a0=0):
    vs = []; fs = []
    for r, y in prof: vs += [(x + math.cos(a0 + 6.2832 * j / n) * r, y, z + math.sin(a0 + 6.2832 * j / n) * r) for j in range(n)]
    for i in range(len(prof) - 1): fs += [[i * n + j, (i + 1) * n + j, (i + 1) * n + (j + 1) % n, i * n + (j + 1) % n] for j in range(n)]
    push(m, vs, fs + [list(range(n)), list(range((len(prof) - 1) * n, len(prof) * n))])
def ball(m, x, y, z, r, ry=1): lath(m, x, z, [(max(.001, r * math.sin(math.pi * i / 10)), y - r * ry * math.cos(math.pi * i / 10)) for i in range(11)], 14)
def flush():
    for n, (m, v, f) in buf.items(): me = bpy.data.meshes.new(n); me.from_pydata(v, [], f); me.materials.append(m); o = bpy.data.objects.new(n, me); sc.collection.objects.link(o)
    buf.clear()
def clear():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    buf.clear()
def light(kind, loc, energy, col=(1, 1, 1), size=.3, look=None):
    from mathutils import Vector
    l = bpy.data.lights.new('l', kind); l.energy = energy; l.color = col; o = bpy.data.objects.new('l', l); x, y, z = loc; o.location = (x, -z, y)
    if kind == 'SUN': l.angle = size
    elif kind == 'AREA': l.size = size
    else: l.shadow_soft_size = size
    if look: a, b, c = look; o.rotation_euler = (Vector((a, -c, b)) - o.location).to_track_quat('-Z', 'Y').to_euler()
    sc.collection.objects.link(o); return o
def cam(x, y, W, H, px, pitch=0):
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = max(W, H); c.clip_end = 200; o = bpy.data.objects.new('c', c); d = 60; o.location = (x, -d * math.cos(pitch), y + d * math.sin(pitch)); o.rotation_euler = (math.pi / 2 - pitch, 0, 0); sc.collection.objects.link(o); sc.camera = o; sc.render.resolution_x = px; sc.render.resolution_y = round(px * H / W); sc.render.resolution_percentage = 100
def shot(name, mode, spp, alpha=False):
    for m in mats.values(): bsdf(m).inputs['Emission Strength'].default_value = m['em'] if mode == 'warm' else m['idv'] if mode == 'id' else 0
    for o in bpy.data.objects:
        if o.type == 'LIGHT': o.hide_render = (o.get('warm', 0) == 1) != (mode == 'warm') or mode == 'id'
    BG.inputs[1].default_value = {'cool': sc['amb'], 'warm': 0, 'id': 0}[mode]; BG.inputs[0].default_value = (1, 1, 1, 1); sc.render.film_transparent = alpha; sc.render.image_settings.color_mode = 'RGBA' if alpha else 'RGB'; sc.cycles.samples = spp; sc.render.filepath = f'{OUT}/{name}_{mode}.png'; bpy.ops.render.render(write_still=True)

# ---------- 먼 도시 ----------
def city(k):
    rnd.seed(20 + k * 7); W, H = 64, 16; wall = [mat('#cfcfcf', 0, v) for v in (0, .08, .16, .26)]; roof = mat('#c4c4c4', 0, 1.); dark = mat('#2c2c2c', 0, .0); lit = [mat('#ffffff', e, 0) for e in (1.0, 1.6, 2.2)]; trim = mat('#e6e6e6', 0, .5)
    def win(x, y, z, w, h, arch=False):
        on = rnd.random() < (.5, .42, .36)[k]; m = rnd.choice(lit) if on else dark; box(m, x, y, z + .01, w, h, .02)
        if arch: prism(m, [(x + math.cos(t * math.pi / 8) * w / 2, y + h + math.sin(t * math.pi / 8) * w / 2) for t in range(9)], z, z + .02)
        box(trim, x, y - .1, z + .08, w + .22, .1, .2); box(trim, x - w / 2 - .04, y, z + .04, .07, h, .1); box(trim, x + w / 2 + .04, y, z + .04, .07, h, .1); box(trim, x, y, z + .03, .05, h, .05); box(trim, x, y + h * .5, z + .03, w, .05, .05)
        if not arch: box(trim, x, y + h, z + .07, w + .16, .09, .16)
    def gable(x, y, w, d, h, z, side=False): # 기와 골이 있는 지붕
        n = max(6, int(w / .22)); o = .3
        for q in (1, -1):
            vs = []; fs = []
            for i in range(n * 2 + 1):
                u = -w / 2 - o + (w + 2 * o) * i / (n * 2); b = .07 if i % 2 else 0
                for t in range(6): s = t / 5; vs.append((x + u, y + h * (1 - s) ** 1.25 - .12 * s + b, z + q * s * (d / 2 + .4)))
            for i in range(n * 2):
                for t in range(5): a = i * 6 + t; fs.append([a, a + 1, a + 7, a + 6])
            push(roof, vs, fs)
        box(roof, x, y + h - .05, z, w + .7, .2, .24); prism(wall[1], [(x - w / 2, y), (x + w / 2, y), (x + w / 2, y + .1), (x - w / 2, y + .1)], z - d / 2, z + d / 2)
        for q in (-1, 1): push(wall[1], [(x + q * w / 2, y, z - d / 2), (x + q * w / 2, y, z + d / 2), (x + q * w / 2, y + h, z)], [[0, 1, 2]]); box(roof, x + q * (w / 2 + .3), y + h - .05, z, .2, .42, .3)
    def front(x, y, w, h, z): # 앞을 보는 박공
        prism(rnd.choice(wall), [(x - w / 2, y), (x + w / 2, y), (x, y + h)], z - .3, z); L = math.hypot(w / 2 + .35, h * 1.12); a = math.atan2(h * 1.12, w / 2 + .35)
        for q in (-1, 1):
            for i in range(9): t = (i + .5) / 9; box(roof, x + q * (w / 2 + .35) * (1 - t), y - .12 + h * 1.12 * t, z - 1.6, L / 9 * 1.12, .16 + .05 * (i % 2), 4, -q * a)
        win(x, y + h * .2, z, .5, .55, True)
    def house(x, w, z):
        d = 4; h = rnd.uniform(5.0, 9.2) + (0, .6, 1.2)[k]; m = rnd.choice(wall); box(m, x, -2, z, w, h + 2, d); f = z + d / 2; fl = int(h / 1.55); nx = max(1, int((w - .5) / 1.15)); arch = rnd.random() < .3
        for i in range(fl):
            y = h - 1.35 - i * 1.55
            if y < .4: break
            for j in range(nx): win(x + (j - (nx - 1) / 2) * (w - .5) / nx, y, f, .56, .82 if not arch else .6, arch)
            if rnd.random() < .35: box(trim, x, y - .32, f + .1, w + .1, .1, .22)
            if rnd.random() < .16: # 발코니
                bx = x + rnd.uniform(-.2, .2) * w; box(trim, bx, y - .2, f + .35, 1.5, .1, .7)
                for g in range(8): box(trim, bx - .7 + g * .2, y - .1, f + .68, .04, .42, .04)
                box(trim, bx, y + .3, f + .68, 1.5, .06, .06)
        s = rnd.random()
        if s < .5: gable(x, h, w, d, rnd.uniform(1.3, 2.1), z)
        elif s < .8: front(x, h, w, rnd.uniform(1.7, 2.7), f)
        else:
            box(trim, x, h, z, w + .3, .22, d + .3); [box(trim, x - w / 2 + g * .3 + .15, h + .2, f, .07, .36, .07) for g in range(int(w / .3))]; box(trim, x, h + .55, f, w + .2, .1, .16)
            if rnd.random() < .6: # 물탱크
                for a in (-.4, .4): box(dark, x + a, h + .2, z, .08, 1, .08)
                lath(wall[2], x, z, [(.62, h + 1.1), (.62, h + 2.1)]); lath(roof, x, z, [(.72, h + 2.1), (.02, h + 2.7)])
        if s < .8 and rnd.random() < .7: cx = x + rnd.choice((-1, 1)) * w * .27; box(wall[2], cx, h + .4, z + .6, .42, 1.9, .42); box(trim, cx, h + 2.3, z + .6, .56, .13, .56); lath(roof, cx, z + .6, [(.1, h + 2.4), (.1, h + 2.7)], 10)
        if rnd.random() < .3: ax = x - w * .3; box(dark, ax, h + 1, z, .04, 2.2, .04); [box(dark, ax, h + 2.5 + g * .2, z, .7 - g * .15, .03, .03) for g in range(3)]
    def tower(x, z, clock=False):
        w = rnd.uniform(1.9, 2.5); h = rnd.uniform(9.5, 11.3); f = z + w / 2; box(rnd.choice(wall), x, -2, z, w, h + 2, w)
        for i in range(4): box(trim, x, 2 + i * 2.2, z, w + .16, .14, w + .16)
        for i in range(3): win(x, 2.7 + i * 2.2, f, .5, .8, True)
        if clock:
            vs = [(x + math.cos(t * math.pi / 12) * .78, h - 1.05 + math.sin(t * math.pi / 12) * .78) for t in range(24)]; prism(trim, [(x + (a - x) * 1.14, h - 1.05 + (b - h + 1.05) * 1.14) for a, b in vs], f, f + .1); prism(lit[1], vs, f + .1, f + .14); box(dark, x + .14, h - 1.0, f + .16, .06, .5, .03, -.5); box(dark, x - .12, h - 1.05, f + .16, .06, .4, .03, 1.1)
        else: win(x - .4, h - 1.5, f, .42, .8, True); win(x + .4, h - 1.5, f, .42, .8, True)
        box(trim, x, h, z, w + .5, .24, w + .5); lath(roof, x, z, [(w * .82, h + .2), (w * .56, h + .9), (w * .3, h + 2), (.03, h + 3.6)], 4 if rnd.random() < .5 else 14, math.pi / 4); ball(lit[0], x, h + 3.7, z, .12)
    def pagoda(x, z):
        y = 2
        for i in range(4):
            w = 4.2 - i * .7; box(wall[1], x, y - (4 if not i else 0), z, w * .66, 1.5 + (4 if not i else 0), w * .66)
            for j in (-1, 0, 1): win(x + j * w * .2, y + .35, z + w * .33, .38, .7)
            P = 13; vs = []; fs = []
            for a in range(4):
                b = len(vs)
                for i2 in range(P):
                    u = i2 / (P - 1) * 2 - 1
                    for t in range(5): s = t / 4; r = w * (.3 + .36 * s); yy = y + 1.5 + .75 * (1 - s) ** 1.7 + .34 * abs(u) ** 3 * s + (.05 if i2 % 2 else 0); px, pz = u * r, r; c, q = [(1, 0), (0, 1), (-1, 0), (0, -1)][a]; vs.append((x + px * c + pz * q, yy, z + pz * c - px * q))
                fs += [[b + i2 * 5 + t, b + i2 * 5 + t + 1, b + i2 * 5 + t + 6, b + i2 * 5 + t + 5] for i2 in range(P - 1) for t in range(4)]
            push(roof, vs, fs); y += 2.05
        lath(trim, x, z, [(.2, y - .1), (.1, y + .4), (.2, y + .6), (.02, y + 1.6)], 12)
    def tree(x, z):
        for i in range(7): ball(mat('#8c8c8c', 0, .7), x + rnd.uniform(-.7, .7), 3.2 + rnd.uniform(-.8, 1.4), z + rnd.uniform(-.5, .5), rnd.uniform(.6, 1.0))
        box(dark, x, -1, z, .3, 4, .3)
    spec = {0: {9: 'p', 34: 't', 52: 'c'}, 1: {15: 'c', 28: 'p', 47: 't', 58: 't'}, 2: {6: 't', 21: 'p', 38: 'c', 45: 't', 60: 'p'}}[k]; items = []; x = 0
    while x < W - 1.5: w = min(rnd.uniform(2.8, 5), W - x); w = W - x if W - x - w < 2 else w; items.append((x + w / 2, w - .12, rnd.uniform(-1.2, .8))); x += w
    state = rnd.getstate()
    for off in (-W, 0, W):
        rnd.setstate(state)
        for x, w, z in items: house(x + off, w, z)
        for x, s in spec.items(): (pagoda if s == 'p' else tower)(x + off, 3.2, **({'clock': s == 'c'} if s != 'p' else {}))
        for i in range((9, 5, 2)[k]): tree(rnd.uniform(0, W) + off, 4.4)
    flush(); sc['amb'] = .16; light('SUN', (20, 24, 14), 3.0, size=.04, look=(0, 0, 0)); cam(W / 2, H / 2 - .2, W, H, (3072, 2560, 2048)[k], .10)
    shot(f'city{k}', 'cool', 48, True); shot(f'city{k}', 'warm', 96, True); shot(f'city{k}', 'id', 1, True)

# ---------- 건물 벽: 가로 3, 세로 6 이 이어 붙는다 ----------
TH = {'han': ('#f1e4d0', '#7c4527', '#4f6db0'), 'red': ('#efcfa2', '#8a4a34', '#cf5f4a'), 'sea': ('#f0cfc4', '#f7efe6', '#2f9a94'), 'mud': ('#cfae86', '#6a4128', '#b07c4a'), 'site': ('#aaa6b8', '#e3a02c', '#7b7790'), 'clk': ('#cfc3ea', '#8a78c0', '#5c4aa6')}
def wall(t):
    rnd.seed(hash(t) % 1 + sum(map(ord, t))); c, tr, ac = TH[t]; W, T, AC = mat(c), mat(tr), mat(ac); glass = mat('#4c5a94'); ink = mat('#2c2338'); warm = [mat('#ffbf66', .95), mat('#ffa94d', .85), mat('#ffd48a', 1.0)]; lampm = mat('#ffc668', 5); gr = [mat(q) for q in ('#4f9a58', '#6db565', '#3a7f55')]; fl = [mat(q) for q in ('#ff6f86', '#ffd34a', '#ffffff', '#ff9a4a')]; dk = mat('#4a3a55')
    def rep(f):
        st = rnd.getstate()
        for o in (-3, 0, 3): rnd.setstate(st); f(o)
    def room(x, y, w, h, on): # 창 안쪽: 켜진 방에는 살림과 그림자가 있다
        d = .5; b = rnd.choice(warm) if on else glass; box(b, x, y, -d, w, h, .04)
        if on:
            s = rnd.random()
            if s < .3: ball(ink, x + rnd.uniform(-.1, .1), y + .43, -.36, .11); ball(ink, x, y + .06, -.36, .19, 1.3)
            elif s < .5: ball(ink, x - w * .15, y + .12, -.3, .12, .9); ball(ink, x - w * .15 + .06, y + .28, -.28, .075); prism(ink, [(x - w * .15 + .0, y + .3), (x - w * .15 + .05, y + .42), (x - w * .15 + .09, y + .32)], -.3, -.27); prism(ink, [(x - w * .15 + .07, y + .32), (x - w * .15 + .12, y + .42), (x - w * .15 + .14, y + .3)], -.3, -.27)
            elif s < .75: box(mat('#6a3a24'), x + w * .1, y + h * .3, -.4, w * .7, .04, .2); [box(rnd.choice([mat('#a83a34'), mat('#3f6a8a'), mat('#d8a040')]), x - w * .15 + i * .07, y + h * .3 + .04, -.4, .05, rnd.uniform(.12, .2), .12) for i in range(6)]
            else: box(ink, x, y + h * .8, -.3, .012, h * .2, .012); lath(mat('#c8483a'), x, -.3, [(.14, y + h * .68), (.04, y + h * .8)], 16)
    def hole_wall(rects, m, th=.5): # 창 자리를 비운 벽
        xs = sorted({-1.5, 1.5} | {v for r in rects for v in (r[0], r[2])}); ys = sorted({0, 6} | {v for r in rects for v in (r[1], r[3])})
        for i in range(len(xs) - 1):
            for j in range(len(ys) - 1):
                X, Y = (xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2
                if not any(r[0] < X < r[2] and r[1] < Y < r[3] for r in rects):
                    for o in (-3, 0, 3): box(m, X + o, ys[j], -th / 2, xs[i + 1] - xs[i] + .001, ys[j + 1] - ys[j] + .001, th)
    ww, hh = (.82, 1.12) if t != 'han' else (1.02, 1.08); cs = [-.75, .75]; rects = [(x - ww / 2, r * 2 + .52, x + ww / 2, r * 2 + .52 + hh) for r in range(3) for x in cs]
    if t == 'site': rects = [(-1.36, r * 2 + .3, 1.36, r * 2 + 1.86) for r in range(3)]
    hole_wall(rects, W); lits = [rnd.random() < .68 for _ in range(6)]; lits[4] = True; lits[1] = True
    if t == 'site':
        def f(o):
            for r in range(3):
                y = r * 2 + .3; box(mat('#5b5670'), o, y, -1.6, 3, 1.6, .05); box(mat('#827e96'), o, y - .02, -.8, 3, .04, 1.6)
                for q in (-.9, .1, .95): box(T, o + q, y, -.5 - (q > 0) * .4, .06, 1.6, .06)
                if r != 1:
                    lx = o + rnd.uniform(-.6, .6); box(ink, lx, y + 1.3, -.4, .01, .3, .01); ball(lampm, lx, y + 1.22, -.4, .08); l = light('POINT', (lx, y + 1.1, -.4), 26, (1, .66, .3), .08); l['warm'] = 1
                for i in range(4): box(mat('#b98a52'), o - 1 + rnd.uniform(-.1, .1), y + i * .09, -.6, .9, .07, .4)
                box(T, o + .9, y, -.35, .32, .4, .3); box(T, o, y + .55, .02, 3, .05, .05); box(T, o, y + .3, .02, 3, .05, .05)
                for q in (-1.43,): box(mat('#9a96aa'), o + q, 0, .04, .28, 6, .16)
                for i in range(9): box(T if i % 2 else ink, o - 1.5 + (i + .5) / 3, y - .28, .06, .335, .16, .05)
        rep(f)
    else:
        def f(o):
            for i, (x0, y0, x1, y1) in enumerate(rects):
                x, y, w, h = (x0 + x1) / 2 + o, y0, x1 - x0, y1 - y0; on = lits[i]; room(x, y, w, h, on)
                if t == 'han':
                    for a in range(5): box(T, x0 + o + w * (a + .5) / 5, y, -.12, .028, h, .03)
                    for a in (.12, .2, .5, .58, .86, .94): box(T, x, y + h * a, -.12, w, .024, .03)
                    box(T, x, y, -.1, .06, h, .06)
                else:
                    box(T if t != 'sea' else mat('#fffaf2'), x, y, -.1, .05, h, .05); box(T if t != 'sea' else mat('#fffaf2'), x, y + h * .58, -.1, w, .045, .05)
                    for q in (-1, 1): # 커튼
                        if on and rnd.random() < .7: cm = rnd.choice([mat('#fff1d8'), mat('#f0b0a0'), mat('#a8c8d8')]); [box(cm, x + q * (w / 2 - .035 - a * .05), y + .02, -.2 - .02 * (a % 2), .05, h, .03) for a in range(4)]
                fm = T if t in ('han', 'red', 'mud') else mat('#fffaf2') if t == 'sea' else AC; b = .075
                for q in (-1, 1): box(fm, x + q * (w / 2 + b / 2), y - b, .04, b, h + 2 * b, .14)
                box(fm, x, y + h, .05, w + .22, b * 1.3, .18); box(fm, x, y - b * 1.4, .10, w + .3, b * 1.4, .28)
                if t in ('red', 'mud'): # 덧문
                    for q in (-1, 1):
                        sx = x + q * (w / 2 + .235); sm = AC if t == 'red' else mat('#5f7f8c'); box(sm, sx, y, .03, .27, h, .05); [box(mat('#a8452f' if t == 'red' else '#4a6774'), sx, y + .07 + a * h / 10, .065, .21, .035, .03, 0) for a in range(9)]
                if t == 'red' or (t == 'sea' and rnd.random() < .6): # 화분
                    box(mat('#8a4a34'), x, y - .17, .30, w + .1, .17, .22)
                    for a in range(16): ball(rnd.choice(gr), x + rnd.uniform(-.44, .44), y + rnd.uniform(0, .09), .30 + rnd.uniform(-.06, .12), rnd.uniform(.05, .085))
                    for a in range(11): ball(rnd.choice(fl), x + rnd.uniform(-.44, .44), y + rnd.uniform(.03, .16), .36 + rnd.uniform(0, .08), .037)
                if t == 'sea': prism(fm, [(x + math.cos(a * math.pi / 14) * (w / 2 + .1), y + h + .09 + math.sin(a * math.pi / 14) * .24) for a in range(15)], 0, .10); prism(AC, [(x + math.cos(a * math.pi / 14) * (w / 2), y + h + .1 + math.sin(a * math.pi / 14) * .16) for a in range(15)], .09, .12)
                if t == 'clk': prism(AC, [(x - w / 2 - .12, y + h + .08), (x + w / 2 + .12, y + h + .08), (x, y + h + .46)], 0, .12); prism(W, [(x - w / 2 + .06, y + h + .13), (x + w / 2 - .06, y + h + .13), (x, y + h + .36)], .10, .13); ball(mat('#ffd77a', 1.2), x, y + h + .21, .13, .05)
            for r in range(3):
                y = r * 2
                if t == 'han':
                    box(T, o, y - .06, .03, 3, .15, .18); box(T, o, y + 1.80, .02, 3, .10, .13)
                    for x in (-1.5, 0): box(T, x + o, y, .04, .15, 2, .17)
                    if r == 1: # 난간
                        box(T, o, y + .12, .42, 3, .07, .75)
                        for a in range(12): box(T, o - 1.5 + (a + .5) * .25, y + .19, .72, .035, .34, .035)
                        box(T, o, y + .52, .72, 3, .05, .06)
                    else: [box(mat('#c9bca8') if (a + b) % 2 else mat('#b8a994'), o - 1.5 + (a + .5) * .3, y + .10 + b * .15, .01, .285, .135, .05) for a in range(10) for b in range(2)]
                elif t == 'red':
                    box(mat('#f7e6c6'), o, y - .05, .05, 3, .13, .16)
                    for a in range(16): bx = rnd.uniform(-1.4, 1.4); by = y + rnd.choice([.12, .24, .36, 1.75, 1.86]); box(mat(rnd.choice(['#d08a68', '#dda07a', '#c67c5c'])), bx + o, by, .0, .2, .09, .03)
                elif t == 'sea':
                    [ball(mat('#fffaf2'), o - 1.5 + (a + .5) * .2, y + .02, .06, .075) for a in range(15)]; box(mat('#fffaf2'), o, y - .1, .05, 3, .1, .16)
                    if r == 1:
                        box(mat('#fffaf2'), o + .75, y + .36, .36, 1.3, .08, .66); [box(AC, o + .75 - .6 + a * .1, y + .44, .66, .022, .4, .022) for a in range(13)]; box(AC, o + .75, y + .84, .66, 1.3, .045, .05)
                elif t == 'mud':
                    [box(mat(rnd.choice(['#c9a67c', '#bd976c', '#d6b78e', '#b08a62'])), o - 1.5 + (a + .5) * .5 + (b % 2) * .25 - .125, y + b * .25, -.005, .47, .225, .05 + rnd.uniform(0, .035)) for a in range(6) for b in range(8) if not any(q[0] - .32 < -1.5 + (a + .5) * .5 + (b % 2) * .25 - .125 < q[2] + .32 and q[1] - .3 < y + b * .25 + .1 < q[3] + .2 for q in rects)]; box(T, o, y - .06, .04, 3, .14, .18)
                elif t == 'clk':
                    box(AC, o, y - .06, .05, 3, .12, .18); [box(mat('#ded4f4'), o - 1.5 + q, y + a * .4 + .1, .02, .34 if a % 2 else .24, .36, .08) for q in (0, 3) for a in range(5)]; [prism(mat('#ded4f4'), [(o - 1.5 + a * .3, y + .09), (o - 1.5 + a * .3 + .3, y + .09), (o - 1.5 + a * .3 + .15, y + .24)], 0, .04) for a in range(10)]
            for r in ((1, 2) if t == 'han' else (2, 0)): # 벽등
                y = r * 2 + 1.42; box(ink, o, y + .14, .12, .05, .05, .28); lath(lampm, o, .25, [(.05, y - .1), (.09, y - .02), (.09, y + .06), (.05, y + .12)], 10); l = light('POINT', (o, y, .34), 5.5, (1, .62, .28), .1); l['warm'] = 1
            l = None
            if t in ('mud', 'red'): # 담쟁이
                for a in range(46): v = a / 46; ball(rnd.choice(gr), -.02 + o + math.sin(v * 9) * .13 + rnd.uniform(-.1, .1), 3.35 - v * 2.6 + rnd.uniform(-.05, .05), .06, rnd.uniform(.035, .075) * (1.2 - v * .5))
        rep(f)
        for i, (x0, y0, x1, y1) in enumerate(rects):
            if lits[i]:
                for o in (-3, 0, 3): l = light('AREA', ((x0 + x1) / 2 + o, (y0 + y1) / 2, -.06), 5, (1, .66, .32), .6, look=((x0 + x1) / 2 + o, y0 - .5, 1.5)); l['warm'] = 1
    flush(); sc['amb'] = .72; light('SUN', (-3, 9, 6), 1.25, size=.5, look=(0, 0, 0)); cam(0, 3, 3, 6, 640, 0); sc.camera.data.ortho_scale = 6; shot(t, 'cool', 64); shot(t, 'warm', 128)
# ---------- 아지트: 널빤지로 엮은 다락집 ----------
def den():
    rnd.seed(5); wd = [mat(q) for q in ('#8a5a3c', '#7a4c34', '#9a6846', '#6c4230')]; dk = mat('#3c2838'); ink = mat('#241a2c'); glow = mat('#ffb04a', 1.3); lamp = mat('#ffd07a', 6); br = mat('#e8b040', 0, 0, None, .35); rf = [mat(q) for q in ('#4a5f9e', '#5670b4', '#3f5290')]; red = mat('#d8433c'); st = mat('#8a8496')
    for i in range(18): x = -2.7 + i * .318; box(rnd.choice(wd), x, 0, 0, .305, 2.75 + rnd.uniform(-.05, .05), .12 + rnd.uniform(0, .05), rnd.uniform(-.006, .006))
    for y in (.0, 2.55): box(dk, 0, y, .12, 5.9, .17, .16)
    for x in (-2.85, 2.85, -.95, .95): box(dk, x, 0, .14, .17, 2.8, .18)
    ys = 0; box(glow, 0, .05, .09, 1.5, 1.9, .02); vs = [(math.cos(a * math.pi / 14) * .75, 1.75 + math.sin(a * math.pi / 14) * .5) for a in range(15)]; prism(glow, vs, .08, .1)
    for q in (-1, 1): box(dk, q * .82, 0, .2, .15, 1.8, .22)
    for a in range(15): t = (a + .5) / 15 * math.pi; box(st, math.cos(t) * .87, 1.68 + math.sin(t) * .6, .2, .2, .16, .24, t - math.pi / 2)
    ball(ink, -.28, .62, .16, .27, 1.6); ball(ink, -.28, 1.18, .16, .2); prism(ink, [(-.46, 1.25), (-.44, 1.5), (-.3, 1.34)], .12, .2); prism(ink, [(-.26, 1.34), (-.12, 1.5), (-.1, 1.25)], .12, .2)
    for i in range(26): lath(br, .32 + rnd.uniform(-.3, .3), .2 + rnd.uniform(-.08, .1), [(.075, .05 + i * .012), (.075, .075 + i * .012)], 12)
    for q in (-1, 1): # 둥근 창
        x = q * 1.9; p = [(x + math.cos(a * math.pi / 12) * .42, 1.45 + math.sin(a * math.pi / 12) * .42) for a in range(24)]; prism(glow, p, .1, .14)
        for a in range(24): t = a * math.pi / 12; box(br, x + math.cos(t) * .47, 1.41 + math.sin(t) * .47, .2, .13, .1, .12, t + math.pi / 2)
        box(dk, x, 1.03, .17, .05, .84, .05); box(dk, x, 1.42, .17, .84, .05, .05)
    for r in range(7):
        for i in range(17): x = -3.2 + i * .4 + (r % 2) * .2 - .1; box(rnd.choice(rf), x, 2.68 + r * .15, .75 - r * .15, .39, .05, .34, rnd.uniform(-.03, .03)); lath(rnd.choice(rf), x, .9 - r * .15, [(.19, 2.67 + r * .15), (.19, 2.72 + r * .15)], 14)
    box(dk, 0, 3.7, -.2, 6.7, .16, .3); prism(rf[2], [(-3.25, 2.6), (3.25, 2.6), (3.25, 3.72), (-3.25, 3.72)], -.6, -.3)
    for r in range(7): box(rf[r % 3], 0, 2.62 + r * .15, .62 - r * .15, 6.5, .16, .3)
    box(mat('#a8583e'), 1.9, 3.3, -.3, .6, 1.2, .5); box(dk, 1.9, 4.5, -.3, .76, .14, .66); box(mat('#8f8aa0'), -2.1, 3.3, -.2, .06, 1.7, .06); prism(ink, [(-2.07, 4.95), (-1.0, 4.85), (-1.15, 4.58), (-1.0, 4.3), (-2.07, 4.4)], -.2, -.17); ball(mat('#fff4e0'), -1.62, 4.68, -.12, .15); box(mat('#fff4e0'), -1.62, 4.42, -.12, .16, .12, .1); ball(ink, -1.68, 4.68, .02, .042); ball(ink, -1.56, 4.68, .02, .042)
    for x, z, s in ((2.5, .75, .62), (3.0, .6, .5), (-2.55, .7, .66)):
        box(wd[2], x, 0, z, s, s, s); [box(dk, x, y, z + s / 2 + .01, s + .04, .07, .05) for y in (0, s - .07)]; [box(dk, x + q * (s / 2 - .03), 0, z + s / 2 + .01, .07, s, .05) for q in (-1, 1)]; box(dk, x, s * .02, z + s / 2 + .01, .07, s * 1.28, .04, .78)
    lath(wd[0], -3.05, .7, [(.24, 0), (.3, .25), (.3, .5), (.24, .75)], 18); [lath(br, -3.05, .7, [(.292, y), (.305, y + .03), (.292, y + .06)], 18) for y in (.14, .55)]; ball(mat('#d3a065'), 2.52, .88, .72, .3, .95); lath(mat('#d3a065'), 2.52, .72, [(.08, 1.12), (.15, 1.3)], 12)
    for q in (-1, 1): box(ink, q * 1.22, 2.3, .4, .04, .04, .6); lath(lamp, q * 1.22, .62, [(.06, 1.92), (.12, 1.99), (.12, 2.12), (.06, 2.2)], 12); box(ink, q * 1.22, 2.2, .62, .14, .05, .14); l = light('POINT', (q * 1.22, 2.0, .85), 26, (1, .62, .28), .12); l['warm'] = 1
    l = light('AREA', (0, 1.1, .3), 40, (1, .62, .26), 1.2, look=(0, .2, 3)); l['warm'] = 1; [l.__setitem__('warm', 1) for l in [light('AREA', (q * 1.9, 1.45, .25), 9, (1, .62, .26), .5, look=(q * 1.9, .6, 3)) for q in (-1, 1)]]
    flush(); sc['amb'] = .55; light('SUN', (-4, 9, 7), 1.6, size=.2, look=(0, 0, 0)); cam(0, 2.5, 7.2, 5.4, 1152, .06); shot('den', 'cool', 96, True); shot('den', 'warm', 128, True)
for n in A[1:]: clear(); (den() if n == 'den' else city(int(n[4])) if n.startswith('city') else wall(n)); print('완성', n)
