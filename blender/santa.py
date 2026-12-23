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
def houseB():       # 사막 흙집: 색 돔
    r = empty('houseB'); cyl(M('wallB', 0xe8b48c), r, (0, 0, 1.6), 2.45, 3.3, 20, 2.3, bev=.12, smooth=False); cyl(M('stone', 0x8d86a8), r, (0, 0, .2), 2.6, .5, 20, bev=.08)
    ball(M('roof'), r, (0, 0, 3.1), 2.5, (1, 1, .82), sub=3, smooth=True); cyl(M('frame', 0xfff3e0), r, (0, 0, 3.12), 2.6, .26, 24, bev=.06)
    ball(SNOW(), r, (0, .1, 3.62), 2.22, (.94, .94, .8), sub=3)
    for i in range(13): a = i / 13 * 2 * math.pi; ball(SNOW(), r, (math.cos(a) * 1.86, math.sin(a) * 1.86 + .06, 4.34 - random.uniform(0, .16)), .42, (1.15, 1, .9))
    pts = [(math.cos(a) * 2.68, math.sin(a) * 2.68, 2.95 - .16 * (i % 2)) for i, a in enumerate([math.pi * (1.04 + .92 * k / 8) for k in range(9)])]; lights(r, pts)
    for s in (-1, 1): box(M('frame'), r, (s * 1.35, -1.93, 1.75), (1.1, .5, 1.25), .1, (0, 0, s * .6)); box(M('win', 0x26305e, .3), r, (s * 1.44, -2.07, 1.75), (.84, .5, .98), .07, (0, 0, s * .6))
    door(r, 0, -2.42, .25)
    for k in range(5): cyl(M('wood', 0x8a5238), r, (-1.6 + k * .8, -math.sqrt(max(.1, 2.4 ** 2 - (-1.6 + k * .8) ** 2)) - .1, 2.72), .09, .5, 8, rot=(math.pi / 2, 0, 0))
    chimney(r, .75, -.35, 4.2, 6.7); drift(r, 2.75, 2.75); return r
def houseC():       # 2층 뾰족집
    r = empty('houseC'); box(M('wallC', 0xc9d4f0), r, (-.9, 0, 2.5), (3, 3.4, 5.1), .14); box(M('wallA', 0xf0d2b0), r, (1.6, .1, 1.35), (2.6, 3.2, 2.8), .12); box(M('stone'), r, (.3, 0, .2), (5.6, 3.7, .5), .1)
    cyl(M('roof'), r, (-.9, 0, 6.35), 2.75, 2.9, 4, .12, (0, 0, math.pi / 4), .1); cyl(SNOW(), r, (-.9, 0, 7.05), 1.72, 1.85, 4, .1, (0, 0, math.pi / 4), .16); ball(M('gold', 0xffc83d, .35), r, (-.9, 0, 8.05), .24)
    snowdrip(r, 2.5, -1.2, 6.32, 6, -.9, .28); box(M('roof'), r, (1.7, .1, 2.9), (3, 3.6, .34), .08); box(SNOW(), r, (1.75, .15, 3.16), (2.9, 3.4, .34), .14); snowdrip(r, 2.8, -1.6, 3.12, 6, 1.75, .28)
    window(r, -.9, -1.72, 3.9, .95, 1.1); window(r, -1.5, -1.72, 1.55, .8, .95); window(r, 1.75, -1.52, 1.6, 1.05, 1.); door(r, .05, -1.74, .25)
    box(M('frame'), r, (-.9, -1.76, 2.85), (3.1, .1, .16), .03); lights(r, [(-2.9, -2.02, 4.85), (-1.6, -2.04, 4.65), (-.2, -2.04, 4.65), (1.1, -2.02, 4.85)]); lights(r, [(.7, -1.8, 2.68), (1.7, -1.8, 2.5), (3.1, -1.8, 2.68)])
    chimney(r, 1.95, -.1, 3.2, 5.6); drift(r, 3.1, 2.5); return r

def sleigh():
    r = empty('sleigh'); red = M('sled', 0xd8283c, .35); gold = M('goldT', 0xffc83d, .3)
    out = [(-1.75, .55), (-1.95, 1.2), (-2.05, 1.95), (-1.8, 2.12), (-1.55, 1.9), (-1.35, 1.35), (-.7, 1.12), (.3, 1.06), (.95, 1.25), (1.35, 1.72), (1.72, 1.85), (1.9, 1.6), (1.75, 1.05), (1.35, .55), (.6, .38), (-1.1, .38)]
    for s in (-1, 1):
        plate(red, r, out, s * .92 - .07, s * .92 + .07, .05); top = [(x, s * .98, z) for x, z in out[1:13]]; tube(gold, r, top, .07); tube(gold, r, [(x * .82, s * 1.0, .78 + (z - .9) * .34) for x, z in out[1:13]], .04)
        for k in range(3): ball(gold, r, (-.75 + k * .55, s * 1.01, .82), .12, (1, .5, 1))
        tube(gold, r, [(-2.1, s * .75, .02), (-1.2, s * .75, 0), (.8, s * .75, 0), (1.9, s * .75, .02), (2.55, s * .75, .35), (2.6, s * .75, .95), (2.2, s * .75, 1.12), (2.08, s * .75, .82), (2.3, s * .75, .72)], .075)
        for x in (-1.1, .1, 1.1): tube(gold, r, [(x, s * .75, 0), (x + .06, s * .8, .25), (x, s * .85, .5)], .06)
    box(red, r, (-.2, 0, .5), (3, 1.8, .2), .05); box(red, r, (-1.78, 0, 1.3), (.16, 1.8, 1.4), .06, (0, -.13, 0)); box(red, r, (1.6, 0, 1.1), (.16, 1.8, 1.1), .06, (0, .3, 0)); box(M('seat', 0x7a2140), r, (.15, 0, .85), (.95, 1.6, .5), .14)
    bag = M('sack', 0xb98452); ball(bag, r, (-1.05, 0, 1.55), .82, (.95, 1, 1.05), sub=2, smooth=False); tube(gold, r, [(-1.05 + math.cos(a) * .52, math.sin(a) * .55, 2.2) for a in [i / 10 * 6.283 for i in range(10)]], .07, True)
    for i, (x, y, z, c, q) in enumerate([(-1.25, -.35, 2.5, 'red', .5), (-.8, -.2, 2.62, 'blue', .44), (-1.05, .35, 2.6, 'yel', .52), (-1.4, .15, 2.82, 'blue', .36)]):
        m = M(c, {'red': 0xe8384a, 'blue': 0x3a8bff, 'yel': 0xffc928}[c], .5); a = (.2 * i - .3, .25 - .15 * i, .4 * i); box(m, r, (x, y, z), (q, q, q), .04, a); box(M('white', 0xffffff, .5), r, (x, y, z), (q * 1.04, q * .22, q * 1.04), .02, a); box(M('white'), r, (x, y, z), (q * .22, q * 1.04, q * 1.04), .02, a)
    cyl(gold, r, (1.75, 0, 2.0), .05, .45, 8); ball(M('lampG', 0xffe08a, .3, 3), r, (1.75, 0, 2.3), .17); return r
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
def cactus():
    r = empty('cactus'); g = M('cact', 0x3f9a70)
    tube(g, r, [(0, 0, 0), (0, 0, 1.2), (0, 0, 2.5)], .36); ball(g, r, (0, 0, 2.5), .36)
    for s, z in ((-1, 1.0), (1, 1.4)): tube(g, r, [(0, 0, z), (s * .75, 0, z), (s * .85, 0, z + .3), (s * .85, 0, z + .85)], .23); ball(g, r, (s * .85, 0, z + .85), .23); ball(SNOW(), r, (s * .85, 0, z + 1.0), .27, (1, 1, .6))
    ball(SNOW(), r, (0, 0, 2.72), .42, (1, 1, .6)); lights(r, [(-.42, -.2, .7), (0, -.42, .95), (.42, -.2, 1.2)], .3); lights(r, [(-.42, -.2, 1.5), (0, -.42, 1.75), (.42, -.2, 2.0)], .3); return r
def gift():
    r = empty('gift'); box(M('box', 0xe8384a, .45), r, (0, 0, .5), (1, 1, .9), .06); box(M('box'), r, (0, 0, .95), (1.12, 1.12, .26), .05); w = M('ribbon', 0xffffff, .4)
    box(w, r, (0, 0, .54), (.24, 1.15, 1.12), .03); box(w, r, (0, 0, .54), (1.15, .24, 1.12), .03)
    for s in (-1, 1): tube(w, r, [(0, 0, 1.12), (s * .28, 0, 1.55), (s * .52, 0, 1.45), (s * .42, 0, 1.18), (0, 0, 1.12)], .075)
    ball(w, r, (0, 0, 1.17), .13); return r
def lamp():
    r = empty('lamp'); d = M('iron', 0x2c3050, .5); cyl(d, r, (0, 0, 1.5), .08, 3, 8); cyl(d, r, (0, 0, .15), .24, .3, 8, .14); box(M('lampG', 0xffe08a, .3, 3), r, (0, 0, 3.25), (.42, .42, .55), .05); cyl(d, r, (0, 0, 3.65), .4, .26, 4, .08, (0, 0, math.pi / 4)); ball(SNOW(), r, (0, 0, 3.8), .24, (1, 1, .5)); return r

roots = [houseA(), houseB(), houseC(), sleigh(), hat(), pine(), cactus(), gift(), lamp()]
for r in roots: merge(r)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=os.path.join(MODELS, 'santa.glb'), export_format='GLB', export_yup=True, export_apply=True, use_selection=True)
for r, p in zip(roots, [(-7, 0, 0), (0, 0, 0), (7, 0, 0), (-6, -7, 0), (-2.6, -7, .4), (12, 0, 0), (2.4, -7, 0), (-.6, -7, 0), (5, -7, 0)]): r.location = p
stage_render(os.path.join(OUT, 'santa_set.png'), target=(1, -2, 2.4), cam=(1, -30, 9), lens=50, size=1400)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'santa.blend'))
