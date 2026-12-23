# Santa game set: sleigh, 3 houses, pine, cactus, gift, lamp, hat. Run: blender.exe -b -P santa.py -- <out_dir> <models_dir>
# Front = -y (glTF +z). Sleigh flies toward +x. Materials named roof / win / box / ribbon are recoloured in the game.
import bpy, bmesh, math, random, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lowpoly import clear, mat, empty, stage_render, lin
from mathutils import Vector
A = sys.argv[sys.argv.index('--') + 1:]; OUT, MODELS = A[0], A[1]
clear(); random.seed(12); C = bpy.context.scene.collection; MM = {}
def M(n, c=0xffffff, r=.8, e=0):
    if n not in MM:
        MM[n] = m = mat(n, c, r)
        if e:
            b = next(x for x in m.node_tree.nodes if x.type == 'BSDF_PRINCIPLED'); b.inputs['Emission Color'].default_value = (*lin(c), 1); b.inputs['Emission Strength'].default_value = e
    return MM[n]
SNOW = lambda: M('snow', 0xf4f8ff, .7)
def ob(name, bm, m, root, loc=(0, 0, 0), rot=(0, 0, 0), bev=0, seg=2, smooth=False):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = smooth
    o = bpy.data.objects.new(name, me); C.objects.link(o); me.materials.append(m); o.parent = root; o.location = loc; o.rotation_euler = rot
    if bev: b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = .5
    return o
def box(m, root, loc, size, bev=.06, rot=(0, 0, 0), seg=2, taper=1):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        k = taper if v.co.z > 0 else 1; v.co = Vector((v.co.x * size[0] * k, v.co.y * size[1] * k, v.co.z * size[2]))
    return ob('box', bm, m, root, loc, rot, bev, seg)
def ball(m, root, loc, r, scl=(1, 1, 1), sub=2, rot=(0, 0, 0), smooth=True):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    for v in bm.verts: v.co = Vector((v.co.x * scl[0], v.co.y * scl[1], v.co.z * scl[2]))
    return ob('ball', bm, m, root, loc, rot, smooth=smooth)
def cyl(m, root, loc, r, h, n=16, r2=None, rot=(0, 0, 0), bev=0, smooth=False):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h); return ob('cyl', bm, m, root, loc, rot, bev, 2, smooth)
def tube(m, root, pts, r, cyc=False):
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 2; cu.resolution_u = 5; s = cu.splines.new('NURBS'); s.points.add(len(pts) - 1)
    for p, q in zip(s.points, pts): p.co = (*q, 1)
    s.use_endpoint_u = True; s.order_u = 3; s.use_cyclic_u = cyc; cu.use_fill_caps = True; cu.materials.append(m)
    o = bpy.data.objects.new('t', cu); C.objects.link(o); o.parent = root; return o
def plate(m, root, pts, y0, y1, bev=.05):       # x-z outline extruded along y
    bm = bmesh.new(); a = [bm.verts.new((x, y0, z)) for x, z in pts]; b = [bm.verts.new((x, y1, z)) for x, z in pts]; n = len(pts)
    bm.faces.new(a); bm.faces.new(b[::-1])
    for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    return ob('plate', bm, m, root, bev=bev)
def merge(root):
    g = {}; bpy.ops.object.select_all(action='DESELECT'); kids = [o for o in root.children if o.type != 'EMPTY']
    for o in kids: o.select_set(True)
    bpy.context.view_layer.objects.active = kids[0]; bpy.ops.object.convert(target='MESH')
    for o in [o for o in root.children if o.type != 'EMPTY']: g.setdefault(o.data.materials[0].name, []).append(o)
    for n, l in g.items():
        bpy.ops.object.select_all(action='DESELECT')
        for o in l: o.select_set(True)
        bpy.context.view_layer.objects.active = l[0]
        if len(l) > 1: bpy.ops.object.join()
        bpy.context.view_layer.objects.active.name = root.name + '_' + n

# ---------- 집 부품 ----------
def window(r, x, y, z, w=.8, h=1., cross=True):
    box(M('frame', 0xfff3e0), r, (x, y, z), (w + .26, .16, h + .26), .07); box(M('win', 0x26305e, .3), r, (x, y - .07, z), (w, .1, h), .05)
    if cross: box(M('frame'), r, (x, y - .13, z), (.08, .06, h), .02); box(M('frame'), r, (x, y - .13, z), (w, .06, .08), .02)
    ball(SNOW(), r, (x, y - .1, z - h / 2 - .13), .2, ((w + .3) / .4, .8, .42)); box(M('wood', 0x8a5238), r, (x, y - .06, z - h / 2 - .2), (w + .4, .3, .1), .03)
def door(r, x, y, z=0):
    box(M('frame'), r, (x, y, z + .95), (1.2, .16, 1.95), .1); box(M('door', 0x7a3b32), r, (x, y - .07, z + .9), (.92, .12, 1.72), .1); ball(M('gold', 0xffc83d, .35), r, (x + .3, y - .18, z + .85), .07)
    pts = [(x + math.cos(a) * .25, y - .17, z + 1.32 + math.sin(a) * .25) for a in [i / 10 * 2 * math.pi for i in range(10)]]; tube(M('leaf', 0x2f8a58), r, pts, .09, True); ball(M('red', 0xe8384a, .5), r, (x, y - .27, z + 1.07), .09)
    box(M('wood'), r, (x, y - .3, z + .06), (1.5, .6, .14), .04)
def chimney(r, x, y, z0, top, w=1.75):
    b = M('brick', 0xb8604e); h = top - z0; box(b, r, (x, y, z0 + h / 2 - .2), (w * .86, w * .86, h - .1), .06)
    for i in range(3):
        for k in range(2): box(M('brick2', 0xd4806a), r, (x + (-.36 + k * .62 + (i % 2) * .16), y - w * .43, top - .75 - i * .42), (.42, .08, .22), .03)
    t = .27; o = w / 2
    for sx, sy, lx, ly in ((0, -o, w + t, t), (0, o, w + t, t), (-o, 0, t, w), (o, 0, t, w)): box(M('roof', 0xe8384a, .6), r, (x + sx, y + sy, top - .14), (lx, ly, .42), .07)
    box(M('soot', 0x1c1420), r, (x, y, top - .3), (w - .1, w - .1, .1), 0)
    for i in range(12):
        a = i / 12 * 2 * math.pi; ball(SNOW(), r, (x + max(-1, min(1, math.cos(a) * 1.35)) * o, y + max(-1, min(1, math.sin(a) * 1.35)) * o, top + .07), .21, (1.1, 1.1, .5), sub=1)
    e = empty('chim', r, (x, y, top)); return e
def lights(r, pts, every=.55):
    n = 0; cs = [('bulbA', 0xff5a5a), ('bulbB', 0xffd84a), ('bulbC', 0x5ac8ff)]; tube(M('wire', 0x2c3a4a), r, pts, .025)
    for a, b in zip(pts, pts[1:]):
        a, b = Vector(a), Vector(b); k = max(1, int((b - a).length / every))
        for i in range(k): c = cs[n % 3]; ball(M(c[0], c[1], .4), r, tuple(a.lerp(b, (i + .5) / k) + Vector((0, -.03, -.09))), .1, (1, 1, 1.3), sub=1); n += 1
def drift(r, w, d, y=-.4): # 집 둘레 눈더미
    for i in range(16):
        a = i / 16 * 2 * math.pi; ball(SNOW(), r, (math.cos(a) * w, math.sin(a) * d, 0), random.uniform(.5, .85), (1.4, 1, .45))
def slope(m, r, w, d, z, rise, th, over=.35, k0=0, k1=1, bev=.08, lift=0):   # 앞뒤로 기운 지붕면. k: 처마 0 ~ 용마루 1
    for s in (-1, 1):
        y0, y1 = s * (d / 2 + over) * (1 - k0), s * (d / 2 + over) * (1 - k1); z0, z1 = z - over * rise / (d / 2) + (rise + over * rise / (d / 2)) * k0, z - over * rise / (d / 2) + (rise + over * rise / (d / 2)) * k1
        bm = bmesh.new(); V = [bm.verts.new((x, y, q + dz + lift)) for x in (-w / 2, w / 2) for y, q in ((y0, z0), (y1, z1)) for dz in (0, th)]
        for f in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (1, 5, 7, 3), (0, 2, 6, 4)): bm.faces.new([V[i] for i in f])
        ob('slope', bm, m, r, bev=bev, seg=3)
def snowdrip(r, w, y, z, n=9, cx=0, sz=.34):
    for i in range(n): x = cx - w / 2 + (i + .5) * w / n; ball(SNOW(), r, (x, y + random.uniform(-.05, .1), z - random.uniform(0, .16)), sz, (w / n / sz * .62, .8, random.uniform(.55, 1.05)))

def houseA():       # 박공 오두막
    r = empty('houseA'); box(M('wallA', 0xf0d2b0), r, (0, 0, 1.5), (5, 4, 3.1), .14); box(M('stone', 0x8d86a8), r, (0, 0, .2), (5.2, 4.2, .5), .1)
    bm = bmesh.new(); v = [bm.verts.new((x, y, z)) for x in (-2.42, 2.42) for y, z in ((-1.95, 2.95), (1.95, 2.95), (0, 4.8))]
    for f in ((0, 1, 2), (3, 5, 4), (0, 3, 4, 1), (0, 2, 5, 3), (1, 4, 5, 2)): bm.faces.new([v[i] for i in f])
    ob('gable', bm, M('wallA'), r)
    slope(M('roof', 0xe8384a, .6), r, 5.8, 4, 2.95, 1.95, .26); slope(SNOW(), r, 5.7, 4, 2.95, 1.95, .3, k0=.45, k1=1.02, bev=.13, lift=.22); snowdrip(r, 5.6, -1.27, 4.05)
    box(M('frame'), r, (0, -2.36, 2.62), (5.9, .1, .22), .04); lights(r, [(-2.9, -2.44, 2.55), (-1.4, -2.44, 2.35), (0, -2.44, 2.55), (1.4, -2.44, 2.35), (2.9, -2.44, 2.55)])
    window(r, -1.55, -2.02, 1.65, 1.05, 1.05); window(r, 1.6, -2.02, 1.65, 1.05, 1.05); door(r, 0, -2.02, .3); chimney(r, .9, -.55, 3.4, 6.1); drift(r, 2.9, 2.6); return r
def candy(r, pts, q, n=1):       # red / white stripes along a path
    k = 0
    for a, b in zip(pts, pts[1:]):
        a, b = Vector(a), Vector(b)
        for i in range(n):
            u, v = a.lerp(b, i / n), a.lerp(b, (i + 1) / n); d = v - u; o = cyl(M('cRed', 0xe8283c, .4) if k % 2 else M('cWhite', 0xffffff, .4), r, tuple((u + v) / 2), q, d.length * 1.12, 10); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y'); k += 1
def canepath(x, y, z, h, w): return [(x, y, z + h * i / 6) for i in range(7)] + [(x + w / 2 - math.cos(a) * w / 2, y, z + h + math.sin(a) * w / 2) for a in [math.pi * k / 6 for k in range(1, 7)]] + [(x + w, y, z + h - .12 * h)]
def houseB():       # gingerbread house, gable to the front
    r = empty('houseB'); g = M('cookie', 0xc9803f, .85); ice = M('icing', 0xffffff, .5); box(g, r, (0, 0, 1.5), (4.3, 3.6, 3), .16); box(M('stone', 0x8d86a8), r, (0, 0, .2), (4.6, 3.9, .5), .1)
    plate(g, r, [(-2.15, 2.75), (2.15, 2.75), (0, 4.95)], -1.78, 1.78, .04)
    plate(M('roof', 0xe8384a, .6), r, [(-2.8, 2.3), (0, 5.1), (2.8, 2.3), (3.05, 2.56), (0, 5.62), (-3.05, 2.56)], -2.2, 2.1, .07)
    plate(SNOW(), r, [(-1.75, 3.62), (0, 5.36), (1.75, 3.62), (1.95, 3.98), (0, 5.95), (-1.95, 3.98)], -2.0, 2.0, .14)
    for s in (-1, 1):
        tube(ice, r, [(s * 2.95, -2.24, 2.42), (s * 1.5, -2.24, 3.87), (s * .02, -2.24, 5.36)], .14)
        for i in range(6): t = (i + .5) / 6; ball(ice, r, (s * (2.85 - 2.7 * t), -2.2, 2.32 + 2.7 * t), .2, (.8, .7, random.uniform(.9, 1.35)), sub=1)
        lights(r, [(s * 2.85, -2.42, 2.66), (s * .25, -2.42, 5.26)], .5); candy(r, [(s * 2.0, -2.02, .3), (s * 2.0, -2.02, 2.7)], .19, 9); ball(ice, r, (s * 2.0, -2.02, 2.72), .27, (1, 1, .6))
        window(r, s * 1.2, -1.82, 1.6, .82, .95); tube(ice, r, [(s * (.72 + k * .16), -1.84, 2.42 + (.09 if k % 2 else -.05)) for k in range(7)], .05)
        ball(M('gumG', 0x4fc98a, .4), r, (s * 1.45, -1.84, .72), .15, (1, .6, 1)); ball(M('gumP', 0xff8ac0, .4), r, (s * .95, -1.84, .72), .15, (1, .6, 1))
    cyl(ice, r, (0, -1.8, 3.7), .52, .14, 18, rot=(math.pi / 2, 0, 0)); cyl(M('win', 0x26305e, .3), r, (0, -1.87, 3.7), .4, .12, 18, rot=(math.pi / 2, 0, 0)); box(ice, r, (0, -1.95, 3.7), (.08, .05, .8), .02); box(ice, r, (0, -1.95, 3.7), (.8, .05, .08), .02)
    door(r, 0, -1.84, .3); chimney(r, 1.05, -.35, 3.6, 6.4); drift(r, 2.75, 2.4); return r
def houseC():       # 2층 뾰족집
    r = empty('houseC'); box(M('wallC', 0xc9d4f0), r, (-.9, 0, 2.5), (3, 3.4, 5.1), .14); box(M('wallA', 0xf0d2b0), r, (1.6, .1, 1.35), (2.6, 3.2, 2.8), .12); box(M('stone'), r, (.3, 0, .2), (5.6, 3.7, .5), .1)
    cyl(M('roof'), r, (-.9, 0, 6.35), 2.75, 2.9, 4, .12, (0, 0, math.pi / 4), .1); cyl(SNOW(), r, (-.9, 0, 7.05), 1.72, 1.85, 4, .1, (0, 0, math.pi / 4), .16); ball(M('gold', 0xffc83d, .35), r, (-.9, 0, 8.05), .24)
    snowdrip(r, 2.5, -1.2, 6.32, 6, -.9, .28); box(M('roof'), r, (1.7, .1, 2.9), (3, 3.6, .34), .08); box(SNOW(), r, (1.75, .15, 3.16), (2.9, 3.4, .34), .14); snowdrip(r, 2.8, -1.6, 3.12, 6, 1.75, .28)
    window(r, -.9, -1.72, 3.9, .95, 1.1); window(r, -1.5, -1.72, 1.55, .8, .95); window(r, 1.75, -1.52, 1.6, 1.05, 1.); door(r, .05, -1.74, .25)
    box(M('frame'), r, (-.9, -1.76, 2.85), (3.1, .1, .16), .03); lights(r, [(-2.9, -2.02, 4.85), (-1.6, -2.04, 4.65), (-.2, -2.04, 4.65), (1.1, -2.02, 4.85)]); lights(r, [(.7, -1.8, 2.68), (1.7, -1.8, 2.5), (3.1, -1.8, 2.68)])
    chimney(r, 1.95, -.1, 3.2, 5.6); drift(r, 3.1, 2.5); return r

def sleigh():
    r = empty('sleigh'); red = M('sled', 0xd8283c, .35); gold = M('goldT', 0xffc83d, .3)
    SX = 1.34; out = [(-1.75, .55), (-1.95, 1.2), (-2.05, 1.95), (-1.8, 2.12), (-1.55, 1.9), (-1.35, 1.35), (-.7, 1.12), (.3, 1.06), (.95, 1.25), (1.35, 1.72), (1.72, 1.85), (1.9, 1.6), (1.75, 1.05), (1.35, .55), (.6, .38), (-1.1, .38)]
    for s in (-1, 1):
        plate(red, r, out, s * .92 - .07, s * .92 + .07, .05); top = [(x, s * .98, z) for x, z in out[1:13]]; tube(gold, r, top, .07); tube(gold, r, [(x * .82, s * 1.0, .78 + (z - .9) * .34) for x, z in out[1:13]], .04)
        for k in range(3): ball(gold, r, (-.75 + k * .55, s * 1.01, .82), .12, (1, .5, 1))
        tube(gold, r, [(-2.1, s * .75, .02), (-1.2, s * .75, 0), (.8, s * .75, 0), (1.9, s * .75, .02), (2.55, s * .75, .35), (2.6, s * .75, .95), (2.2, s * .75, 1.12), (2.08, s * .75, .82), (2.3, s * .75, .72)], .075)
        for x in (-1.1, .1, 1.1): tube(gold, r, [(x, s * .75, 0), (x + .06, s * .8, .25), (x, s * .85, .5)], .06)
    box(red, r, (-.2, 0, .5), (3, 1.8, .2), .05); box(red, r, (-1.78, 0, 1.3), (.16, 1.8, 1.4), .06, (0, -.13, 0)); box(red, r, (1.6, 0, 1.1), (.16, 1.8, 1.1), .06, (0, .3, 0)); box(M('seat', 0x7a2140), r, (.15, 0, .85), (.95, 1.6, .5), .14)
    for o in list(r.children): o.data.transform(__import__('mathutils').Matrix.Diagonal((SX, 1, 1, 1))) if o.location.length < 1e-6 else setattr(o, 'location', (o.location.x * SX, o.location.y, o.location.z)) or setattr(o, 'scale', (SX, 1, 1))
    n0 = len(r.children); bag = M('sack', 0xb98452); ball(bag, r, (-1.55, 0, 1.6), .92, (.95, 1, 1.05), sub=2, smooth=False); tube(gold, r, [(-1.55 + math.cos(a) * .52, math.sin(a) * .55, 2.36) for a in [i / 10 * 6.283 for i in range(10)]], .07, True)
    for i, (x, y, z, c, q) in enumerate([(u - .5, v, w + .16, c, q) for u, v, w, c, q in [(-1.25, -.35, 2.5, 'red', .5), (-.8, -.2, 2.62, 'blue', .44), (-1.05, .35, 2.6, 'yel', .52), (-1.4, .15, 2.82, 'blue', .36)]]):
        m = M(c, {'red': 0xe8384a, 'blue': 0x3a8bff, 'yel': 0xffc928}[c], .5); a = (.2 * i - .3, .25 - .15 * i, .4 * i); box(m, r, (x, y, z), (q, q, q), .04, a); box(M('white', 0xffffff, .5), r, (x, y, z), (q * 1.04, q * .22, q * 1.04), .02, a); box(M('white'), r, (x, y, z), (q * .22, q * 1.04, q * 1.04), .02, a)
    cyl(gold, r, (2.4, 0, 2.0), .05, .45, 8); ball(M('lampG', 0xffe08a, .3, 3), r, (2.4, 0, 2.3), .17); return r
def hat():
    r = empty('hat'); red = M('red', 0xe8384a, .5); prev = None
    P = [(0, 0, .52), (.02, .16, .47), (.06, .32, .38), (.16, .48, .28), (.32, .56, .18), (.5, .5, .1)]
    bm = bmesh.new(); rings = []
    for i, (x, z, q) in enumerate(P):
        t = i / 5 * 1.5; rings.append([bm.verts.new((-x + math.cos(a) * q * math.cos(t), math.sin(a) * q, z - math.cos(a) * q * -math.sin(t))) for a in [k / 12 * 6.283 for k in range(12)]])
    for a, b in zip(rings, rings[1:]):
        for k in range(12): bm.faces.new((a[k], a[(k + 1) % 12], b[(k + 1) % 12], b[k]))
    bm.faces.new(rings[-1]); ob('cap', bm, red, r, smooth=True)
    for k in range(12): a = k / 12 * 6.283; ball(SNOW(), r, (math.cos(a) * .5, math.sin(a) * .5, .02), .17, sub=1, smooth=False)
    ball(SNOW(), r, (-.58, 0, .44), .17, sub=1, smooth=False); return r
def pine():
    r = empty('pine'); cyl(M('wood', 0x8a5238), r, (0, 0, .4), .24, .9, 7)
    for i, (z, q, h) in enumerate(((1.5, 1.45, 1.7), (2.45, 1.15, 1.5), (3.35, .82, 1.4))):
        cyl(M('leafD', 0x2c7a62), r, (0, 0, z), q, h, 9, .1, bev=.05); cyl(SNOW(), r, (0, 0, z + h * .2), q * .68, h * .68, 9, .06, (0, 0, .3), bev=.09)
    return r
def santahat(r, at, k=1):        # the tip is blown back (-x)
    red = M('coat', 0xd81f35, .6); P = [(0, 0, .52), (.02, .16, .47), (.06, .32, .38), (.16, .48, .28), (.32, .56, .18), (.5, .5, .1)]; bm = bmesh.new(); rings = []; A0 = Vector(at)
    for i, (x, z, q) in enumerate(P):
        t = i / 5 * 1.5; rings.append([bm.verts.new(A0 + k * Vector((-x + math.cos(a) * q * math.cos(t), math.sin(a) * q, z + math.cos(a) * q * math.sin(t)))) for a in [n / 12 * 6.283 for n in range(12)]])
    for a, b in zip(rings, rings[1:]):
        for n in range(12): bm.faces.new((a[n], a[(n + 1) % 12], b[(n + 1) % 12], b[n]))
    bm.faces.new(rings[-1]); ob('cap', bm, red, r, smooth=True)
    for n in range(12): a = n / 12 * 6.283; ball(FUR(), r, tuple(A0 + k * Vector((math.cos(a) * .5, math.sin(a) * .5, .02))), .16 * k, sub=1)
    ball(FUR(), r, tuple(A0 + k * Vector((-.58, 0, .44))), .17 * k, sub=2)
FUR = lambda: M('fur', 0xffffff, .9)
def santa():        # sits facing +x, origin on the seat
    r = empty('santa'); red = M('coat', 0xd81f35, .6); skin = M('skin', 0xffcfae, .7); blk = M('belt', 0x2a1c22, .45)
    ball(red, r, (0, 0, .72), .72, (.95, 1, 1.05), sub=3); tube(blk, r, [(math.cos(a) * .7, math.sin(a) * .74, .62) for a in [i / 14 * 6.283 for i in range(14)]], .1, True); box(M('goldT', 0xffc83d, .3), r, (.74, 0, .62), (.1, .36, .28), .04); box(blk, r, (.78, 0, .62), (.08, .2, .13), .01)
    for i in range(16): a = i / 16 * 6.283; ball(FUR(), r, (math.cos(a) * .58, math.sin(a) * .62, .14), .17, sub=1)
    for i in range(4): ball(FUR(), r, (.7 - .05 * i, 0, .86 + i * .12), .1, sub=1)
    for s in (-1, 1): tube(red, r, [(.1, s * .32, .2), (.65, s * .34, .3), (.95, s * .34, -.05)], .22); ball(blk, r, (1.02, s * .34, -.2), .24, (1.25, .9, .85))
    ball(skin, r, (.06, 0, 1.72), .43, (1, 1, .98), sub=3)
    for x, y, z, q in ((.26, 0, 1.36, .34), (.2, .2, 1.46, .24), (.2, -.2, 1.46, .24), (.34, 0, 1.12, .24), (.06, .34, 1.56, .19), (.06, -.34, 1.56, .19), (.3, .13, 1.24, .22), (.3, -.13, 1.24, .22), (-.18, .25, 1.55, .22), (-.18, -.25, 1.55, .22), (-.3, 0, 1.55, .24)): ball(FUR(), r, (x, y, z), q, sub=2)
    for s in (-1, 1):
        ball(FUR(), r, (.47, s * .13, 1.6), .13, (.75, 1.35, .7), rot=(s * .35, 0, 0)); ball(blk, r, (.44, s * .16, 1.84), .058, (.7, 1, 1.25)); ball(M('cheek', 0xff9a8a, .8), r, (.4, s * .27, 1.7), .1, (.5, 1, .8)); ball(FUR(), r, (.43, s * .17, 1.97), .075, (.6, 1.5, .6), sub=1)
    ball(M('cheek'), r, (.53, 0, 1.73), .105); santahat(r, (-.05, 0, 2.06), .88); return r
def santaArm():     # shoulder at the origin, reaching forward
    r = empty('santaArm'); red = M('coat'); tube(red, r, [(0, 0, 0), (.32, 0, -.22), (.72, 0, -.1)], .19); ball(red, r, (0, 0, 0), .23); ball(FUR(), r, (.74, 0, -.09), .2, (.7, 1.1, 1.1)); ball(M('mitt', 0x2f8a58, .8), r, (.93, 0, -.04), .18); return r
def deer():         # faces +x, hooves at z = 0
    r = empty('deer'); f = M('deerA', 0x9c6236, .85); c = M('deerB', 0xf0d8b4, .85); d = M('deerC', 0x5a3826, .8); red = M('coat'); gold = M('goldT')
    ball(f, r, (0, 0, 1.28), .5, (1.45, .86, .9), sub=3); ball(c, r, (.56, 0, 1.36), .4, (.85, .82, 1.05)); ball(f, r, (-.45, 0, 1.33), .44, (1, .9, .95)); ball(c, r, (-.88, 0, 1.5), .16, (1.2, .8, 1)); tube(f, r, [(.42, 0, 1.42), (.75, 0, 1.75), (.95, 0, 2.15)], .25); ball(c, r, (.82, 0, 1.68), .24, (.8, .85, 1.3))
    ball(f, r, (1.08, 0, 2.3), .38, (1.12, .95, 1), sub=3); ball(c, r, (1.43, 0, 2.17), .25, (1.1, .95, .85), sub=3); ball(M('nose', 0x3a241c, .3), r, (1.7, 0, 2.26), .15)
    for s in (-1, 1):
        ball(M('eye', 0x1a1014, .15), r, (1.31, s * .27, 2.4), .095, (.8, .7, 1.15)); ball(M('white', 0xffffff, .4), r, (1.37, s * .325, 2.45), .034, sub=1); ball(f, r, (.9, s * .42, 2.45), .17, (.55, 1.35, .7), rot=(s * .35, 0, 0)); ball(M('cheek'), r, (1.32, s * .27, 2.2), .08, (1, .5, .8))
        tube(d, r, [(1.0, s * .15, 2.58), (.86, s * .34, 2.9), (.92, s * .52, 3.2), (1.12, s * .56, 3.48)], .062); tube(d, r, [(.88, s * .32, 2.86), (1.1, s * .4, 3.02), (1.26, s * .42, 3.24)], .05); tube(d, r, [(.9, s * .48, 3.12), (.68, s * .6, 3.24), (.6, s * .64, 3.44)], .05)
    ball(red, r, (-.08, 0, 1.37), .5, (.82, .93, .87), sub=3)
    for x in (-.45, .29): tube(gold, r, [(x, math.cos(a) * .4, 1.36 + math.sin(a) * .42) for a in [i / 12 * 6.283 for i in range(12)]], .05, True)
    tube(red, r, [(.76 + math.cos(a) * .3, math.sin(a) * .32, 1.74 - math.cos(a) * .16) for a in [i / 12 * 6.283 for i in range(12)]], .09, True)
    for a in (-1.1, -.4, .4, 1.1): ball(gold, r, (.76 + math.cos(a) * .36, math.sin(a) * .38, 1.62 - math.cos(a) * .17), .1)
    return r
def deerLeg():      # hip at the origin
    r = empty('deerLeg'); tube(M('deerA'), r, [(0, 0, .05), (.06, 0, -.4), (0, 0, -.6), (-.03, 0, -.95)], .115); ball(M('deerB'), r, (-.02, 0, -.78), .125, (1, 1, 1.1)); cyl(M('deerC'), r, (0, 0, -1.02), .15, .2, 8, .1); return r
def owl():          # faces -x
    r = empty('owl'); w = M('owlA', 0xf6f8ff, .9); ball(w, r, (0, 0, .7), .62, (.95, .95, 1.1), sub=3); ball(w, r, (-.12, 0, 1.35), .52, (1, 1.1, .9), sub=3); g = M('owlB', 0xb9c4e6, .9)
    for i in range(9): ball(g, r, (-.5 + .08 * (i // 3), (-1 + i % 3) * .24, .45 + (i // 3) * .22), .07, (.5, 1, .7), sub=1)
    for s in (-1, 1): cyl(M('white'), r, (-.56, s * .23, 1.42), .24, .1, 14, rot=(0, math.pi / 2, 0)); cyl(M('beak', 0xffb020, .4), r, (-.6, s * .23, 1.42), .17, .1, 14, rot=(0, math.pi / 2, 0)); ball(M('eye'), r, (-.67, s * .22, 1.42), .1); ball(M('beak'), r, (-.2, s * .2, .08), .13, (1.3, .8, .5)); ball(w, r, (-.05, s * .36, 1.74), .15, (.6, .8, 1.3)); ball(M('coat'), r, (-.1, s * .56, 1.36), .2, (1, .5, 1))
    cyl(M('beak'), r, (-.7, 0, 1.27), .1, .24, 6, .01, (0, -math.pi / 2 - .5, 0)); tube(M('coat'), r, [(-.12 + math.cos(a) * .47, math.sin(a) * .48, 1.02) for a in [i / 12 * 6.283 for i in range(12)]], .13, True); tube(M('coat'), r, [(.3, -.4, 1.0), (.75, -.45, 1.05), (1.1, -.42, .92)], .11); tube(M('coat'), r, [(-.05, 0, 1.78), (-.02, .4, 1.68), (-.08, .56, 1.4)], .05); tube(M('coat'), r, [(-.05, 0, 1.78), (-.02, -.4, 1.68), (-.08, -.56, 1.4)], .05); ball(w, r, (.62, 0, .5), .3, (1.4, 1, .4)); return r
def owlWing():      # shoulder at the origin, stretches along -y
    r = empty('owlWing'); w = M('owlA'); g = M('owlB'); ball(w, r, (0, -.45, 0), .5, (.75, 1.15, .22), sub=2)
    for i in range(4): ball(g if i % 2 else w, r, (.12 + i * .05, -.62 - i * .17, -.03), .3 - i * .02, (1.2, .55, .22), sub=2)
    return r
def kid(name, paj, hair, cap):   # pyjama child, faces -y, arms up
    r = empty(name); p = M(name + 'P', paj, .85); sk = M('skin'); h = M(name + 'H', hair, .9); q = M(name + 'C', cap, .8); ball(p, r, (0, 0, .62), .4, (1, .9, 1.15), sub=3)
    for s in (-1, 1): tube(p, r, [(s * .17, 0, .4), (s * .19, 0, .12)], .15); ball(FUR(), r, (s * .2, -.07, .06), .17, (1, 1.3, .7)); tube(p, r, [(s * .28, 0, .86), (s * .55, -.05, 1.05), (s * .66, -.08, 1.38)], .12); ball(sk, r, (s * .67, -.09, 1.46), .13); ball(M('eye'), r, (s * .17, -.42, 1.4), .062, (1, .6, 1.3)); ball(M('cheek'), r, (s * .3, -.36, 1.25), .085, (1, .5, .8)); ball(h, r, (s * .4, .06, 1.42), .17)
    for k in range(3): ball(FUR(), r, (0, -.37 + .02 * k, .85 - k * .2), .05, sub=1)
    ball(sk, r, (0, 0, 1.34), .47, (1, .95, .95), sub=3); ball(h, r, (0, .1, 1.45), .47, (1.04, .95, .95), sub=3); ball(M('mouth', 0xa8303c, .6), r, (0, -.45, 1.2), .085, (1.1, .5, 1.1)); cyl(q, r, (.03, .06, 2.0), .43, .62, 14, .1, (0, .22, 0), smooth=True); ball(q, r, (.32, .06, 2.24), .15, (1.7, .8, .8)); ball(FUR(), r, (.56, .02, 2.14), .13)
    for i in range(12): a = i / 12 * 6.283; ball(FUR(), r, (math.cos(a) * .42, .05 + math.sin(a) * .42, 1.73), .12, sub=1)
    return r
def snowman():
    r = empty('snowman'); w = SNOW(); k = M('belt', 0x2a1c22, .45); ball(w, r, (0, 0, .75), .85, sub=3); ball(w, r, (0, 0, 1.9), .62, sub=3); ball(w, r, (0, 0, 2.75), .47, sub=3)
    for s in (-1, 1): ball(k, r, (s * .16, -.42, 2.86), .065); tube(M('wood', 0x8a5238), r, [(s * .5, 0, 2.0), (s * 1.0, -.1, 2.3), (s * 1.3, -.1, 2.65)], .05); tube(M('wood'), r, [(s * 1.05, -.1, 2.36), (s * 1.3, -.1, 2.35)], .035)
    for z in (1.65, 1.9, 2.15): ball(k, r, (0, -.6, z), .07)
    for i in range(5): a = (i - 2) * .32; ball(k, r, (math.sin(a) * .27, -.43, 2.68 - math.cos(a) * .12), .035, sub=1)
    cyl(M('beak'), r, (0, -.62, 2.75), .09, .42, 8, .01, (math.pi / 2, 0, 0)); tube(M('coat'), r, [(math.cos(a) * .47, math.sin(a) * .47, 2.36) for a in [i / 12 * 6.283 for i in range(12)]], .14, True); tube(M('coat'), r, [(.3, -.45, 2.3), (.42, -.6, 1.95), (.4, -.62, 1.6)], .12); cyl(k, r, (0, 0, 3.12), .62, .09, 18, bev=.03); cyl(k, r, (0, 0, 3.45), .4, .62, 18, .43, bev=.04); cyl(M('coat'), r, (0, 0, 3.24), .42, .16, 18); return r
def star3(m, r, loc, q):
    x, y, z = loc; plate(m, r, [(x + math.sin(i / 10 * 6.283) * (q if i % 2 == 0 else q * .45), z + math.cos(i / 10 * 6.283) * (q if i % 2 == 0 else q * .45)) for i in range(10)], y - q * .2, y + q * .2, q * .08)
def xtree():        # decorated tree
    r = empty('xtree'); cyl(M('wood', 0x8a5238), r, (0, 0, .4), .28, .9, 8); cs = [('bulbA', 0xff5a5a), ('bulbB', 0xffd84a), ('bulbC', 0x5ac8ff)]; n = 0
    for z, q, h in ((1.5, 1.75, 1.7), (2.5, 1.4, 1.55), (3.45, 1.02, 1.4), (4.25, .66, 1.2)):
        cyl(M('leafX', 0x1f7a4c), r, (0, 0, z), q, h, 12, .1, bev=.05); cyl(SNOW(), r, (0, 0, z + h * .3), q * .5, h * .5, 12, .05, (0, 0, .3), bev=.08); k = max(6, int(q * 7))
        tube(M('goldT'), r, [(math.cos(a) * q * .82, math.sin(a) * q * .82, z - h * .3 - .06 * (i % 2)) for i, a in enumerate([j / (2 * k) * 6.283 for j in range(2 * k)])], .04, True)
        for i in range(k): a = (i + n * .3) / k * 6.283; c = cs[(i + n) % 3]; ball(M(c[0], c[1], .4), r, (math.cos(a) * q * .98, math.sin(a) * q * .98, z - h * .47), .13, sub=1)
        n += 1
    star3(M('starT', 0xffd23c, .3, 2), r, (0, 0, 5.25), .5); return r
def cane():
    r = empty('cane'); candy(r, canepath(-.26, 0, -.62, .85, .52), .135); return r
def belfry():       # far church tower
    r = empty('belfry'); w = M('wallD', 0xb9c0e4); box(w, r, (0, 0, 1.6), (3, 4, 3.4), .1); plate(M('roofD', 0x5a4a94), r, [(-1.8, 3.1), (1.8, 3.1), (0, 5)], -2.2, 2.2, .06); plate(SNOW(), r, [(-1.4, 3.75), (0, 5.2), (1.4, 3.75), (0, 5.0)], -2.3, 2.3, .06); box(w, r, (-2.2, -.4, 3.2), (1.9, 1.9, 6.6), .1); cyl(M('roofD'), r, (-2.2, -.4, 7.9), 1.65, 3.2, 4, .05, (0, 0, math.pi / 4), .05); cyl(SNOW(), r, (-2.2, -.4, 8.6), 1.05, 2, 4, .04, (0, 0, math.pi / 4), .08); star3(M('starT', 0xffd23c, .3, 2), r, (-2.2, -.4, 9.9), .5)
    for x, y, z, a, h in ((-2.2, -1.36, 5.2, .7, 1.2), (-2.2, -1.36, 2.6, .55, 1.1), (0, -2.02, 1.9, .9, 1.6)): box(M('lit', 0xffd070, .4, 2), r, (x, y, z), (a, .1, h), .05)
    return r
def gift():
    r = empty('gift'); box(M('box', 0xe8384a, .45), r, (0, 0, .5), (1, 1, .9), .06); box(M('box'), r, (0, 0, .95), (1.12, 1.12, .26), .05); w = M('ribbon', 0xffffff, .4)
    box(w, r, (0, 0, .54), (.24, 1.15, 1.12), .03); box(w, r, (0, 0, .54), (1.15, .24, 1.12), .03)
    for s in (-1, 1): tube(w, r, [(0, 0, 1.12), (s * .28, 0, 1.55), (s * .52, 0, 1.45), (s * .42, 0, 1.18), (0, 0, 1.12)], .075)
    ball(w, r, (0, 0, 1.17), .13); return r
def lamp():
    r = empty('lamp'); d = M('iron', 0x2c3050, .5); cyl(d, r, (0, 0, 1.5), .08, 3, 8); cyl(d, r, (0, 0, .15), .24, .3, 8, .14); box(M('lampG', 0xffe08a, .3, 3), r, (0, 0, 3.25), (.42, .42, .55), .05); cyl(d, r, (0, 0, 3.65), .4, .26, 4, .08, (0, 0, math.pi / 4)); ball(SNOW(), r, (0, 0, 3.8), .24, (1, 1, .5)); tube(M('leaf'), r, [(math.cos(a) * .3, -.14, 2.55 + math.sin(a) * .3) for a in [i / 10 * 6.283 for i in range(10)]], .1, True); ball(M('coat', 0xd81f35, .6), r, (-.13, -.24, 2.27), .12, (1.3, .6, .8)); ball(M('coat'), r, (.13, -.24, 2.27), .12, (1.3, .6, .8)); return r

roots = [houseA(), houseB(), houseC(), sleigh(), hat(), pine(), gift(), lamp(), santa(), santaArm(), deer(), deerLeg(), owl(), owlWing(), kid('kidA', 0x4f8fe0, 0x5a3420, 0xe8384a), kid('kidB', 0xff9ac0, 0xc87a30, 0x3a9a68), snowman(), xtree(), cane(), belfry()]
for r in roots: merge(r)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=os.path.join(MODELS, 'santa.glb'), export_format='GLB', export_yup=True, export_apply=True, use_selection=True)
at = dict(houseA=(-9, 0, 0), houseB=(-2, 0, 0), houseC=(5, 0, 0), xtree=(10.5, 0, 0), belfry=(15.5, 3, 0), sleigh=(-9, -8, 0), hat=(-13, -8, .4), santa=(-4.5, -8, .3), santaArm=(-3.4, -8, 1.5), deer=(-1, -8, 0), deerLeg=(1.6, -8, 1.1), owl=(3.5, -8, 0), owlWing=(4.9, -8, 1), kidA=(6, -8, 0), kidB=(7.6, -8, 0), snowman=(9.8, -8, 0), cane=(11.8, -8, .8), gift=(13, -8, 0), pine=(-13.5, 0, 0), lamp=(14.5, -8, 0))
for r in roots: r.location = at[r.name]
stage_render(os.path.join(OUT, 'santa_set.png'), target=(1, -4, 2.2), cam=(1, -40, 12), lens=50, size=2000)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'santa.blend'))
