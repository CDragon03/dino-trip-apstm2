# 도둑 너구리(한밤의 너구리 주인공). 전부 식으로 빚은 모양이다. 좌표는 게임과 같다: x 오른쪽, y 위, z 앞
# blender -b -P blender/raccoon.py -- models/raccoon.glb
import bpy, bmesh, sys, json, struct, math, random
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import delaunay_2d_cdt
random.seed(4); OUT = sys.argv[sys.argv.index('--') + 1]
FUR, FUR2, DARK, PALE = '#a3958f', '#857672', '#352b36', '#f3e9df'
CREAM, INK, PLUM, RED, LEATHER, BRASS = '#f4ead8', '#2f2a3a', '#5a3f63', '#e23d3d', '#7a4a2c', '#f0b440'
parts = []
def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]; return [v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in c]
def add(node, v, f, col, cls='fur', fix=True, up=None):
    v = np.array(v, float); f = [list(q) for q in f]
    bm = bmesh.new(); vs = [bm.verts.new(p) for p in v]
    for q in f:
        try: bm.faces.new([vs[i] for i in q])
        except ValueError: pass
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    if fix: bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.normal_update()
    if up is not None and sum((q.normal.dot(Vector(up)) for q in bm.faces)) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces[:]); bm.normal_update()
    bm.verts.index_update(); V = np.array([p.co[:] for p in bm.verts]); N = np.array([p.normal[:] for p in bm.verts]); F = np.array([[p.index for p in q.verts] for q in bm.faces]); bm.free()
    parts.append(dict(node=node, v=V, n=N, f=F, c=lin(col), cls=cls)); return parts[-1]
def rot(p, rx=0, ry=0, rz=0):
    p = np.array(p, float)
    for a, i, j in ((rx, 1, 2), (ry, 2, 0), (rz, 0, 1)):
        if a: c, s = math.cos(a), math.sin(a); q = p.copy(); q[..., i] = p[..., i] * c - p[..., j] * s; q[..., j] = p[..., i] * s + p[..., j] * c; p = q
    return p
def sphere(nu=40, nv=26):
    v = [[0, 1, 0]]; f = []
    for i in range(1, nv):
        t = math.pi * i / nv
        for j in range(nu): a = 2 * math.pi * j / nu; v.append([math.sin(t) * math.sin(a), math.cos(t), math.sin(t) * math.cos(a)])
    v.append([0, -1, 0]); L = len(v) - 1
    for j in range(nu): f += [[0, 1 + j, 1 + (j + 1) % nu], [L, L - nu + (j + 1) % nu, L - nu + j]]
    for i in range(nv - 2):
        for j in range(nu): a = 1 + i * nu; f.append([a + j, a + nu + j, a + nu + (j + 1) % nu, a + (j + 1) % nu])
    return np.array(v, float), f
def blob(node, col, s, c, cls='fur', r=(0, 0, 0), fn=None, res=(26, 18)):
    v, f = sphere(*res); v = v * np.array(s)
    if fn: v = fn(v)
    return add(node, rot(v, *r) + np.array(c), f, col, cls)
def loft(node, col, pts, rad, cls='fur', nu=14, flat=1., nrm=(0, 0, 1), caps=True):
    pts = np.array(pts, float); v = []; f = []; n = len(pts); T = np.gradient(pts, axis=0); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-9
    for i in range(n):
        a = np.cross(T[i], nrm); a /= np.linalg.norm(a) + 1e-9; b = np.cross(a, T[i]); r = max(rad[i], 1e-4)
        for j in range(nu): t = 2 * math.pi * j / nu; v.append(pts[i] + a * math.cos(t) * r + b * math.sin(t) * r * flat)
    for i in range(n - 1):
        for j in range(nu): a = i * nu; f.append([a + j, a + (j + 1) % nu, a + nu + (j + 1) % nu, a + nu + j])
    if caps: f += [list(range(nu)), list(range((n - 1) * nu, n * nu))]
    return add(node, v, f, col, cls)
def bez(a, b, c, n=12): t = np.linspace(0, 1, n)[:, None]; return (1 - t) ** 2 * np.array(a) + 2 * t * (1 - t) * np.array(b) + t * t * np.array(c)
def spike(node, col, a, b, w, flat=.45, nrm=(0, 0, 1), bend=(0, 0, 0)): # 털끝
    m = (np.array(a) + np.array(b)) / 2 + np.array(bend); n = 12; return loft(node, col, bez(a, m, b, n), [w * (1 - (i / (n - 1)) ** 1.5) for i in range(n)], 'fur', 14, flat, nrm)
def lathe(node, col, prof, sz=.86, cls='cloth', nu=36, c=(0, 0, 0)):
    v = []; f = []
    for r, y in prof:
        for j in range(nu): a = 2 * math.pi * j / nu; v.append([math.sin(a) * r + c[0], y + c[1], math.cos(a) * r * sz + c[2]])
    for i in range(len(prof) - 1):
        for j in range(nu): a = i * nu; f.append([a + j, a + (j + 1) % nu, a + nu + (j + 1) % nu, a + nu + j])
    return add(node, v, f, col, cls)
def torus(node, col, R, r, c, cls='metal', ro=(0, 0, 0), s=(1, 1, 1), nu=26, nv=8):
    v = []; f = []
    for i in range(nu):
        a = 2 * math.pi * i / nu
        for j in range(nv): b = 2 * math.pi * j / nv; v.append([(R + r * math.cos(b)) * math.cos(a), (R + r * math.cos(b)) * math.sin(a), r * math.sin(b)])
    for i in range(nu):
        for j in range(nv): f.append([i * nv + j, i * nv + (j + 1) % nv, ((i + 1) % nu) * nv + (j + 1) % nv, ((i + 1) % nu) * nv + j])
    return add(node, rot(np.array(v) * np.array(s), *ro) + np.array(c), f, col, cls)
def bvh(*ps):
    v = []; f = []
    for p in ps: o = len(v); v += [Vector(q) for q in p['v']]; f += [[int(i) + o for i in q] for q in p['f']]
    return BVHTree.FromPolygons(v, f)
def chaikin(p, n=2):
    p = np.array(p, float)
    for _ in range(n): q = np.roll(p, -1, 0); p = np.stack([p * .75 + q * .25, p * .25 + q * .75], 1).reshape(-1, 2)
    return p
def mir(p): return [[-x, y] for x, y in p][::-1]
def decal(node, col, poly, tree, t=.03, cls='fur', res=.04, e=None, base=0.): # 앞에서 본 도형을 면에 도톰하게 붙인다
    P = np.array(poly, float); b = []
    for i in range(len(P)):
        a, c = P[i], P[(i + 1) % len(P)]; n = max(1, int(np.linalg.norm(c - a) / res)); b += [a + (c - a) * k / n for k in range(n)]
    b = np.array(b); A, B = b, np.roll(b, -1, 0); D = B - A
    def dist(p): k = np.clip(((p - A) * D).sum(1) / ((D * D).sum(1) + 1e-12), 0, 1); return np.linalg.norm(A + D * k[:, None] - p, axis=1).min()
    def inside(p):
        x, y = p; c = ((A[:, 1] > y) != (B[:, 1] > y)) & (x < (B[:, 0] - A[:, 0]) * (y - A[:, 1]) / (B[:, 1] - A[:, 1] + 1e-15) + A[:, 0]); return c.sum() % 2 == 1
    lo, hi = b.min(0), b.max(0); pts = [Vector(p) for p in b]; r = 0; y = lo[1]
    while y < hi[1]:
        x = lo[0] + (r % 2) * res / 2
        while x < hi[0]:
            q = np.array([x, y])
            if inside(q) and dist(q) > res * .45: pts.append(Vector(q))
            x += res
        y += res * .866; r += 1
    n = len(b); vs, _, fs, *_ = delaunay_2d_cdt(pts, [(i, (i + 1) % n) for i in range(n)], [list(range(n))], 1, 1e-6); e = e or t * 1.3; out = []
    for p in vs:
        d = dist(np.array(p[:])); hit = tree.ray_cast(Vector((p[0], p[1], 5)), Vector((0, 0, -1))); z = hit[0].z if hit[0] else 0; nn = hit[1] if hit[0] else Vector((0, 0, 1)); nn = nn if nn.z > 0 else -nn
        h = base - .008 + (t + .008) * math.sqrt(max(0, 1 - (1 - min(1, d / e)) ** 2)); out.append(Vector((p[0], p[1], z)) + nn * h)
    return add(node, out, fs, col, cls, False, (0, 0, 1))

# ---------- 머리(목이 0, 가운데 높이 .52) ----------
HY = .52
def skull(v):
    y = v[:, 1] / .56; v[:, 0] *= 1 + .13 * np.exp(-((y + .35) / .45) ** 2) - .08 * np.clip(y, 0, 1); v[:, 2] *= 1 + .06 * np.exp(-((y + .2) / .5) ** 2); v[:, 1] = np.where(v[:, 1] < 0, v[:, 1] * .9, v[:, 1]); return v
h = lambda p: [[x, y + HY] for x, y in p]
sk = blob('head', FUR, (.72, .56, .60), (0, HY, 0), fn=skull, res=(56, 38)); mz = blob('head', PALE, (.345, .22, .28), (0, HY - .235, .45), res=(48, 30), fn=lambda v: v * np.stack([1 - .12 * np.clip(v[:, 2] / .27, 0, 1), np.ones(len(v)), np.ones(len(v))], 1)); T0 = bvh(sk); T1 = bvh(sk, mz)
for q in (1, -1): # 볼 털
    m = lambda p: h(p if q > 0 else mir(p))
    decal('head', PALE, m([[.20, -.24], [.34, -.27], [.50, -.23], [.61, -.12], [.67, .02], [.74, -.04], [.725, -.14], [.76, -.2], [.70, -.27], [.71, -.34], [.60, -.37], [.56, -.44], [.44, -.42], [.34, -.47], [.18, -.42]]), T0, .035)
    for a, b, w in (((.66, -.02, .22), (.86, -.05, .10), .10), ((.68, -.15, .20), (.89, -.24, .07), .12), ((.62, -.28, .20), (.78, -.43, .10), .11), ((.48, -.38, .24), (.56, -.54, .17), .09)): spike('head', PALE, (a[0] * q, a[1] + HY, a[2]), (b[0] * q, b[1] + HY, b[2]), w, .5, (0, 0, 1), (0, .02, .03))
    for a, b, w in (((.70, .10, 0), (.88, .06, -.14), .10), ((.70, -.08, -.05), (.92, -.14, -.22), .11), ((.62, -.26, -.05), (.78, -.40, -.2), .1)): spike('head', FUR2, (a[0] * q, a[1] + HY, a[2]), (b[0] * q, b[1] + HY, b[2]), w, .5)
MK = [[0, .03], [.10, .09], [.28, .19], [.48, .19], [.62, .10], [.70, -.03], [.60, -.13], [.52, -.24], [.36, -.27], [.24, -.20], [.12, -.07], [0, -.04]]
decal('head', DARK, h(chaikin(MK[:-1] + [MK[-1]] + mir(MK[1:-1]), 1)), T0, .04, base=.012)
decal('head', FUR2, h(chaikin([[0, .10], [.05, .2], [.035, .34], [.09, .44], [.02, .42], [0, .5], [-.02, .42], [-.09, .44], [-.035, .34], [-.05, .2]], 1)), T0, .03)
def ell(cx, cy, rx, ry, a=0, n=36): return [[cx + rx * math.cos(t) * math.cos(a) - ry * math.sin(t) * math.sin(a), cy + rx * math.cos(t) * math.sin(a) + ry * math.sin(t) * math.cos(a)] for t in np.linspace(0, 2 * math.pi, n, False)]
TM = bvh(sk, parts[-2])
for q in (1, -1): # 눈: 흰자, 초록 눈동자, 치켜 올린 눈썹
    ex, ey = .315 * q, HY - .035
    decal('head', '#ffffff', ell(ex, ey, .172, .165), T0, .03, 'eye', .022, .05, .062); TE = T0
    gx, gy = ex - .03 * q + .012, ey - .012
    decal('head', '#1c1420', ell(gx, gy, .140, .142), TE, .008, 'eye', .022, .02, .097); decal('head', '#8be04e', ell(gx, gy, .120, .122), TE, .007, 'eye', .02, .02, .109); decal('head', '#d6ff8a', ell(gx, gy - .072, .075, .032), TE, .005, 'eye', .015, .015, .120); decal('head', '#1c1420', ell(gx, gy, .078, .092), TE, .007, 'eye', .015, .02, .121); decal('head', '#ffffff', ell(gx + .045, gy + .045, .038, .038), TE, .008, 'eye', .012, .02, .130)
    B = [[.075, -.035], [.085, .065], [.17, .155], [.29, .235], [.39, .30], [.41, .255], [.52, .32], [.53, .26], [.67, .28], [.65, .215], [.73, .15], [.62, .125], [.48, .095], [.32, .035], [.19, -.03], [.13, -.075]]
    decal('head', PALE, h(B if q > 0 else mir(B)), T0, .075, e=.07, base=.09, res=.03)
# 비웃는 입과 금니
MO = [[-.20, -.245], [-.07, -.300], [.07, -.295], [.18, -.225], [.262, -.115], [.272, -.20], [.215, -.315], [.10, -.395], [-.05, -.40], [-.165, -.34]]
decal('head', '#4a1626', h(chaikin(MO, 2)), T1, .012, 'eye', .018)
TT = [(-.125, -.274, .050, 0), (-.05, -.301, .055, 0), (.032, -.301, .056, 0), (.112, -.271, .054, 1), (.177, -.223, .046, 0), (.226, -.165, .038, 0)]
for x, y, w, g in TT:
    a = .0 if x < 0 else (x / .23) ** 1.4 * .95; c, s = math.cos(a), math.sin(a); P = [[-w * .72, .012], [w * .72, .012], [w * .45, -.03], [0, -.082], [-w * .45, -.03]]; decal('head', BRASS if g else '#ffffff', h([[x + u * c - v * s, y + u * s + v * c] for u, v in P]), T1, .022, 'metal' if g else 'eye', .014, base=.008)
blob('head', '#241a26', (.098, .068, .06), (0, HY - .115, .725), 'gloss'); blob('head', '#ffffff', (.026, .012, .01), (.032, HY - .076, .772), 'eye', (.5, 0, 0))
for q in (1, -1): # 귀
    def ear(v): t = np.clip(v[:, 1] / .34, -1, 1); v[:, 0] *= 1 - .42 * np.clip(t, 0, 1) ** 1.4; v[:, 0] += .05 * np.clip(t, 0, 1) ** 2; return v
    R = (-.12, q * .22, -q * .50); C = np.array((.50 * q, HY + .49, -.06)); blob('head', FUR2, (.245, .345, .10), C, fn=lambda v: ear(v) * np.array([q, 1, 1]), r=R, res=(36, 28)); blob('head', '#5e4650', (.165, .25, .055), C + rot([0, .0, .072], *R), fn=lambda v: ear(v) * np.array([q, 1, 1]), r=R, res=(32, 22))
    for dx, l in ((-.10, .20), (-.02, .24), (.06, .18)): a = C + rot([dx * q, -.20, .09], *R); b = C + rot([(dx * 1.5 + .02) * q, -.20 + l, .16], *R); spike('head', PALE, a, b, .055, .5)
torus('head', BRASS, .058, .016, (.735, HY + .40, -.02), 'metal', (0, .9, 0))
for x, z, H, l in ((0, .12, .555, .20), (-.10, .02, .55, .17), (.11, .0, .55, .17), (.02, -.14, .53, .18)): spike('head', FUR2, (x, HY + H - .06, z), (x * 1.6 + .03, HY + H + l - .05, z - .16), .085, .6, (0, 0, 1), (0, .05, .03))
# 고글: 띠는 머리 둘레를 따라가고 알은 이마 위에
ts = 64; v = []; f = []; prof = [(-.062, 0), (-.05, .034), (0, .042), (.05, .034), (.062, 0)]; P0 = np.array([0, HY + .33, .0]); tilt = .27
for i in range(ts):
    a = 2 * math.pi * i / ts; d = rot([math.sin(a), 0, math.cos(a)], -tilt); up = rot([0, 1, 0], -tilt)
    for w, r in prof: o = P0 + up * w + d * 3; hit = T0.ray_cast(Vector(o), Vector(-d)); v.append(np.array(hit[0]) + d * (r - .004))
for i in range(ts):
    for j in range(4): f.append([i * 5 + j, i * 5 + j + 1, ((i + 1) % ts) * 5 + j + 1, ((i + 1) % ts) * 5 + j])
add('head', v, f, LEATHER, 'cloth')
for q in (1, -1):
    c = np.array([.215 * q, HY + .415, .50]); R = (-.52, q * .32, 0)
    def ringy(prof, col, cls):
        nu = 40; v = []; f = []
        for r, z in prof:
            for j in range(nu): t = 2 * math.pi * j / nu; v.append([math.cos(t) * r, math.sin(t) * r * .94, z])
        for i in range(len(prof) - 1):
            for j in range(nu): a = i * nu; f.append([a + j, a + (j + 1) % nu, a + nu + (j + 1) % nu, a + nu + j])
        add('head', rot(v, *R) + c, f, col, cls)
    ringy([(.150, -.14), (.185, -.10), (.192, -.02), (.18, .015)], LEATHER, 'cloth'); ringy([(.182, -.02), (.206, .0), (.206, .055), (.190, .075), (.160, .075), (.150, .05), (.150, .02)], BRASS, 'metal'); ringy([(.152, .045), (.13, .068), (.09, .085), (.045, .094), (.0005, .097)], '#ff9a2e', 'glass')
    for k in range(6): t = k / 6 * 6.283 + .3; blob('head', '#8a5a1e', (.014, .014, .01), c + rot([math.cos(t) * .184, math.sin(t) * .173, .076], *R), 'metal', res=(10, 6))
    b = [[-.085, .03], [-.03, .10], [.0, .10], [-.06, .02]]; add('head', rot([[x, y, .094 - (x * x + y * y) * 1.6 + .004] for x, y in b], *R) + c, [[0, 1, 2, 3]], '#fff4d8', 'eye', False, (0, 0, 1))
loft('head', BRASS, bez((-.06, HY + .425, .585), (0, HY + .45, .61), (.06, HY + .425, .585), 8), [.028] * 8, 'metal', 12)

# ---------- 몸 ----------
prof = lambda y: float(np.interp(y, [.24, .34, .44, .56, .68, .80, .90], [.25, .325, .345, .335, .30, .245, .18]))
Y = np.linspace(.43, .90, 7)
for i in range(6): lathe('body', INK if i % 2 else CREAM, [(prof(y) + .012 * math.sin(math.pi * k / 6), y) for k, y in enumerate(np.linspace(Y[i], Y[i + 1], 7))])
lathe('body', PLUM, [(.02, .20), (.18, .20), (.27, .24), (.335, .32), (.35, .42), (.33, .45)]); lathe('body', LEATHER, [(.33, .395), (.368, .40), (.374, .43), (.368, .465), (.33, .47)]); 
blob('body', BRASS, (.075, .055, .02), (0, .432, .325), 'metal', fn=lambda v: np.sign(v) * np.abs(v / [.075, .055, .02]) ** .5 * [.075, .055, .02]); blob('body', LEATHER, (.04, .03, .02), (0, .432, .335), 'cloth')
sq = lambda s: (lambda v: np.sign(v) * np.abs(v / np.array(s)) ** .55 * np.array(s))
for x, z, r in ((.29, .16, .75), (-.27, .19, -.7)): s = (.085, .085, .05); blob('body', '#93603a', s, (x, .385, z), 'cloth', (0, r, 0), sq(s)); s = (.09, .035, .055); blob('body', LEATHER, s, (x, .445, z), 'cloth', (0, r, 0), sq(s)); blob('body', BRASS, (.014,) * 3, (x + .055 * math.sin(r), .42, z + .055 * math.cos(r)), 'metal', res=(10, 8))
lathe('body', FUR, [(.16, .84), (.17, .90), (.16, 1.0)]) # 목
for y, R, r, a in ((.90, .225, .075, .10), (.955, .20, .07, -.08)): # 목도리
    n = 40; v = []; f = []
    for i in range(n):
        t = 2 * math.pi * i / n; rr = r * (1 + .10 * math.sin(t * 5 + y * 20))
        for j in range(12): b = 2 * math.pi * j / 12; v.append([(R + rr * math.cos(b)) * math.sin(t), y + rr * .85 * math.sin(b) + a * .25 * math.sin(t), (R + rr * math.cos(b)) * math.cos(t) * .95])
    for i in range(n):
        for j in range(12): f.append([i * 12 + j, i * 12 + (j + 1) % 12, ((i + 1) % n) * 12 + (j + 1) % 12, ((i + 1) % n) * 12 + j])
    add('body', v, f, RED, 'cloth')
blob('scarf', RED, (.085, .075, .065), (0, 0, 0), 'cloth')
for q, L in ((1, .62), (-1, .5)): # 뒤로 날리는 자락(뼈대는 게임에서 흔든다)
    n = 14; v = []; f = []
    for i in range(n):
        s = i / (n - 1); w = .045 + .075 * s ** .7; c = np.array([q * (.03 + .05 * s), -.02 - q * .05 * s, -s * L])
        for u, d in ((-1, 0), (-.5, .016), (.5, .016), (1, 0), (.5, -.016), (-.5, -.016)): v.append(c + np.array([d + .02 * u * u, u * w, (-.05 if abs(u) < .6 and i == n - 1 else 0)]))
    for i in range(n - 1):
        for j in range(6): f.append([i * 6 + j, i * 6 + (j + 1) % 6, i * 6 + 6 + (j + 1) % 6, i * 6 + 6 + j])
    f += [list(range(6)), list(range(n * 6 - 6, n * 6))]; add('scarf', v, f, RED if q > 0 else '#c22f35', 'cloth')
for q, nm in ((-1, 'armL'), (1, 'armR')):
    cs = np.linspace(.04, -.21, 5)
    for i in range(4): ys = np.linspace(cs[i], cs[i + 1], 6); lathe(nm, INK if i % 2 else CREAM, [((.105 if i else .10 * math.sin(math.pi / 2 * min(1, (k + .6) / 3))) + .008 * math.sin(math.pi * k / 5), y) for k, y in enumerate(ys)], 1, nu=24)
    lathe(nm, FUR, [(.085, -.20), (.088, -.27), (.09, -.33), (.06, -.36)], 1, 'fur', 24)
    for k in range(5): a = k / 5 * 6.283; spike(nm, FUR2, (math.cos(a) * .075, -.30, math.sin(a) * .075), (math.cos(a) * .115, -.385, math.sin(a) * .115), .045, .6)
    blob(nm, DARK, (.098, .10, .085), (0, -.415, .01), 'cloth')
    for x, z, l in ((-.055, .03, .07), (0, .045, .085), (.055, .03, .07)): loft(nm, DARK, bez((x, -.46, z), (x * 1.2, -.50 - l * .3, z + .01), (x * 1.1, -.52, z + .05), 8), [.036, .037, .037, .036, .035, .032, .024, .008], 'cloth', 12)
    loft(nm, DARK, bez((-q * .07, -.40, .03), (-q * .13, -.43, .06), (-q * .12, -.48, .08), 8), [.036, .036, .035, .034, .032, .03, .022, .006], 'cloth', 12)
for q, nm in ((-1, 'legL'), (1, 'legR')):
    lathe(nm, PLUM, [(.02, .04), (.15, .02), (.168, -.06), (.172, -.14), (.165, -.165), (.13, -.165)], 1, nu=28); lathe(nm, '#7b5a86', [(.165, -.125), (.182, -.13), (.182, -.165), (.165, -.17)], 1, nu=28); lathe(nm, FUR, [(.11, -.14), (.105, -.20), (.11, -.27)], 1, 'fur', 24)
    blob(nm, DARK, (.135, .078, .20), (0, -.272, .055), fn=lambda v: v * np.stack([np.ones(len(v)), np.where(v[:, 1] < 0, .8, 1), np.ones(len(v))], 1))
    for x in (-.075, 0, .075): blob(nm, DARK, (.047, .045, .06), (x, -.285, .225 - abs(x) * .4), res=(16, 12))
# 밧줄에 매달릴 때 쓰는 팔: 얼굴을 비켜 위로 뻗는다
gp = np.concatenate([bez((-.26, .78, .02), (-.74, .72, .30), (-.80, 1.12, .50), 25), bez((-.80, 1.12, .50), (-.85, 1.42, .62), (-.74, 1.72, .62), 25)[1:]])
for i in range(8): a, b = i * 6, min(48, i * 6 + 6); c = (CREAM if i % 2 else INK) if i < 6 else FUR; loft('grab', c, gp[a:b + 1], [(.105 - .012 * i / 7) + .008 * math.sin(math.pi * k / 6) for k in range(b - a + 1)], 'cloth' if i < 6 else 'fur', 20)
blob('grab', DARK, (.105, .115, .10), (-.725, 1.79, .62), 'cloth')
for k in range(4): y = 1.72 + k * .048; loft('grab', DARK, bez((-.82, y, .60), (-.80, y + .01, .78), (-.655, y, .70), 10), [.034] * 9 + [.02], 'cloth', 12)
loft('grab', DARK, bez((-.63, 1.74, .60), (-.62, 1.86, .72), (-.70, 1.92, .72), 8), [.036] * 7 + [.02], 'cloth', 12)
# 꼬리: 톱니처럼 갈라진 털 띠를 겹친다
Cp = np.array([[0, 0, .05], [-.02, -.05, -.22], [-.05, .0, -.50], [-.09, .20, -.74], [-.12, .50, -.80], [-.12, .78, -.70], [-.10, .96, -.56]]); t = np.linspace(0, len(Cp) - 1.001, 90); sp = []
for u in t:
    i = int(u); k = u - i; a, b, c, d = (Cp[max(0, min(len(Cp) - 1, i + o))] for o in (-1, 0, 1, 2)); sp.append(.5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k ** 3))
sp = np.array(sp); Rr = lambda s: float(np.interp(s, [0, .12, .35, .6, .8, .92, 1], [.09, .15, .235, .265, .235, .15, .0])); at = lambda s: np.array([np.interp(s * 89, range(90), sp[:, k]) for k in range(3)])
nb, nu = 7, 32
for b in range(nb):
    s0, s1 = b / nb, (b + 1) / nb; v = []; f = []; m = 9
    for i in range(m):
        k = i / (m - 1)
        for j in range(nu):
            a = 2 * math.pi * j / nu; saw = abs((j / nu * 8 + b * .5) % 1 - .5) * 2; s = min(1, s0 - .03 + (s1 - s0 + .03 + saw * .055) * k); c = at(s); T = at(min(1, max(0, s) + .02)) - at(max(0, min(1, s) - .02)); T /= np.linalg.norm(T) + 1e-9; X = np.cross(T, [1, 0, 0]); X /= np.linalg.norm(X); Z = np.cross(X, T)
            r = Rr(s) * (1 + .11 * k) * (1 + .05 * saw * k) * (1 if k < .99 else .93) - (.012 if i == 0 else 0); v.append(c + (X * math.cos(a) + Z * math.sin(a)) * max(r, .001))
    for i in range(m - 1):
        for j in range(nu): a = i * nu; f.append([a + j, a + (j + 1) % nu, a + nu + (j + 1) % nu, a + nu + j])
    add('tail', v, f, DARK if b % 2 else FUR, 'fur')
# ---------- 돈자루 ----------
def bag(v): y = v[:, 1] / .5; k = 1 + .05 * np.sin(np.arctan2(v[:, 0], v[:, 2]) * 7) * np.clip(y + .3, 0, 1); v[:, 0] *= k * (1 + .08 * (y < 0) * -y); v[:, 2] *= k; v[:, 1] = np.where(y < -.7, -.35 + (v[:, 1] + .35) * .5, v[:, 1]); return v
bg = blob('sack', '#d3a065', (.50, .50, .46), (0, 0, 0), 'cloth', fn=bag, res=(56, 34)); lathe('sack', '#d3a065', [(.20, .43), (.12, .50), (.115, .53), (.17, .60), (.235, .70), (.20, .69), (.10, .58)], 1, nu=36)
for y in (.495, .53): torus('sack', '#8a3b2c', .125, .024, (0, y, 0), 'cloth', (math.pi / 2, 0, 0))
TB = bvh(bg)
for q in (0, 1): # 앞뒤에 큼직한 보석 무늬 천
    n0 = len(parts); decal('sack', '#fff0cf', [[-.2, .10], [-.12, .21], [.12, .21], [.2, .10], [0, -.18]], TB, .022, 'cloth', .022); decal('sack', '#e2574a', [[-.14, .095], [-.085, .165], [.085, .165], [.14, .095], [0, -.115]], TB, .026, 'cloth', .02, base=.022); decal('sack', '#ff9b83', [[-.05, .10], [-.03, .15], [.03, .15], [.05, .10], [0, -.06]], TB, .016, 'cloth', .016, base=.046)
    if q:
        for p in parts[n0:]: p['v'] = rot(p['v'], 0, math.pi); p['n'] = rot(p['n'], 0, math.pi)

# ---------- 자리, 구석 그늘, 저장 ----------
PV = dict(head=(0, .93, 0), body=(0, 0, 0), scarf=(-.06, .93, -.24), armL=(-.30, .79, 0), armR=(.30, .79, 0), legL=(-.165, .345, 0), legR=(.165, .345, 0), tail=(0, .38, -.28), grab=(0, 0, 0), sack=(0, 0, 0))
def shade(ps, rays=40, far=.45):
    v = []; f = []
    for p in ps: o = len(v); w = p['v'] + np.array(PV[p['node']]); v += [Vector(q) for q in w]; f += [[int(i) + o for i in q] for q in p['f']]
    tr = BVHTree.FromPolygons(v, f); ds = []
    for i in range(rays): y = 1 - 2 * (i + .5) / rays; r = math.sqrt(1 - y * y); a = i * 2.39996; ds.append(np.array([math.cos(a) * r, y, math.sin(a) * r]))
    for p in ps:
        w = p['v'] + np.array(PV[p['node']]); ao = []
        for q, n in zip(w, p['n']):
            s = t = 0
            for d in ds:
                c = d @ n
                if c < .1: continue
                t += c; hit = tr.ray_cast(Vector(q + n * .012), Vector(d), far)
                if hit[0]: s += c * (1 - hit[3] / far) ** .7
            ao.append(1 - s / max(t, 1e-6))
        ao = np.array(ao); p['ao'] = 1 - .72 * (1 - ao) if p['cls'] not in ('eye', 'glass') else np.ones(len(ao))
shade([p for p in parts if p['node'] not in ('sack', 'grab')]); shade([p for p in parts if p['node'] == 'grab']); shade([p for p in parts if p['node'] == 'sack'])
buf = b''; views = []; acc = []; meshes = []; nodes = []; mats = ['fur', 'cloth', 'eye', 'gloss', 'metal', 'glass']
def put(a, target, typ, comp, mm=False):
    global buf
    while len(buf) % 4: buf += b'\0'
    d = a.tobytes(); views.append(dict(buffer=0, byteOffset=len(buf), byteLength=len(d), target=target)); buf += d; q = dict(bufferView=len(views) - 1, componentType=comp, count=len(a) if typ != 'SCALAR' else a.size, type=typ)
    if mm: q.update(min=a.min(0).tolist(), max=a.max(0).tolist())
    acc.append(q); return len(acc) - 1
tri = 0
def nrm(N): i = put(N, 34962, 'VEC3', 5120); acc[i]['normalized'] = True; views[-1]['byteStride'] = 4; return i
for nm, pv in PV.items():
    prim = []
    for ci, cls in enumerate(mats):
        ps = [p for p in parts if p['node'] == nm and p['cls'] == cls]
        if not ps: continue
        V = np.concatenate([p['v'] for p in ps]).astype('f4'); N = np.concatenate([p['n'] for p in ps]); N = np.concatenate([np.round(N * 127), np.zeros((len(N), 1))], 1).astype('i1'); C = np.concatenate([np.concatenate([np.outer(p['ao'] ** 1.0, p['c']) + np.outer(1 - p['ao'], np.array(p['c']) * [.28, .10, .22]), np.ones((len(p['v']), 1))], 1) for p in ps]); C = (np.clip(C, 0, 1) * 65535).astype('u2'); o = 0; F = []
        for p in ps: F.append(p['f'] + o); o += len(p['v'])
        F = np.concatenate(F).astype('u2' if len(V) < 65535 else 'u4'); tri += len(F); c = put(C, 34962, 'VEC4', 5123); acc[c]['normalized'] = True
        prim.append(dict(attributes=dict(POSITION=put(V, 34962, 'VEC3', 5126, True), NORMAL=nrm(N), COLOR_0=c), indices=put(F.reshape(-1), 34963, 'SCALAR', 5123 if F.dtype == 'u2' else 5125), material=ci))
    meshes.append(dict(primitives=prim, name=nm)); nodes.append(dict(name=nm, mesh=len(meshes) - 1, translation=list(pv)))
while len(buf) % 4: buf += b'\0'
js = json.dumps(dict(asset=dict(version='2.0', generator='raccoon.py'), extensionsUsed=['KHR_mesh_quantization'], extensionsRequired=['KHR_mesh_quantization'], scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes, meshes=meshes, materials=[dict(name=m, pbrMetallicRoughness=dict(baseColorFactor=[1, 1, 1, 1], metallicFactor=0, roughnessFactor=.7)) for m in mats], accessors=acc, bufferViews=views, buffers=[dict(byteLength=len(buf))])).encode(); js += b' ' * (-len(js) % 4)
open(OUT, 'wb').write(struct.pack('<III', 0x46546C67, 2, 28 + len(js) + len(buf)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(buf), 0x004E4942) + buf); print('너구리', tri, '삼각형', len(buf) // 1024, 'KB')
