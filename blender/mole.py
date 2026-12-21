# Sand mole for "사막룡이의 여행" - low-poly, flat shaded, faces -X (toward the player).
# Run: blender.exe -b -P mole.py -- <out_dir>
import bpy, bmesh, math, random, sys, os
random.seed(7)
OUT = sys.argv[sys.argv.index('--') + 1]

for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
for m in list(bpy.data.meshes): bpy.data.meshes.remove(m)

def lin(h):
    c = [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255]
    return tuple(((x + .055) / 1.055) ** 2.4 if x > .04045 else x / 12.92 for x in c)

def mat(name, hexc, rough=.9):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree
    b = next((n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'), None)
    if b is None:
        b = nt.nodes.new('ShaderNodeBsdfPrincipled'); out = next((n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'), None) or nt.nodes.new('ShaderNodeOutputMaterial')
        nt.links.new(b.outputs[0], out.inputs[0])
    b.inputs['Base Color'].default_value = (*lin(hexc), 1); b.inputs['Roughness'].default_value = rough
    m.diffuse_color = (*lin(hexc), 1)
    return m

M = dict(fur=mat('fur', 0x7a5236), furD=mat('furDark', 0x5c3c26), tan=mat('tan', 0xe0b183), pink=mat('pink', 0xf2949f),
         black=mat('eye', 0x161212, .3), white=mat('shine', 0xffffff, .3), claw=mat('claw', 0xf6ead2, .6),
         sand=mat('sand', 0xebbb66), sandD=mat('sandDark', 0xd59f4e), hole=mat('hole', 0x4a2c18))

def link(name, bm, m, parent):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = False
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    me.materials.append(m); o.parent = parent
    return o

def loft(profile, n, jit=0., apex=None, base=None, open_top=False):
    bm = bmesh.new(); rings = []
    for k, (z, r, dx) in enumerate(profile):
        ring = []
        for i in range(n):
            a = 2 * math.pi * i / n + (math.pi / n if k % 2 else 0)
            rr = r * (1 + random.uniform(-jit, jit))
            ring.append(bm.verts.new((dx + rr * math.cos(a), rr * math.sin(a) * .93, z + random.uniform(-jit, jit) * .3)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        A, B = rings[k], rings[k + 1]
        for i in range(n):
            j = (i + 1) % n
            if k % 2 == 0: bm.faces.new((A[i], A[j], B[i])); bm.faces.new((A[j], B[j], B[i]))
            else: bm.faces.new((A[i], A[j], B[j])); bm.faces.new((A[i], B[j], B[i]))
    if base is not None:
        c = bm.verts.new(base); R = rings[0]
        for i in range(n): bm.faces.new((R[(i + 1) % n], R[i], c))
    if apex is not None:
        c = bm.verts.new(apex); R = rings[-1]
        for i in range(n): bm.faces.new((R[i], R[(i + 1) % n], c))
    return bm

def blob(name, m, parent, loc, r, scl=(1, 1, 1), sub=1, rot=None):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    o = link(name, bm, m, parent); o.location = loc; o.scale = scl
    if rot: o.rotation_euler = rot
    return o

def cone(name, m, parent, loc, r, depth, rot, n=5):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=0, depth=depth)
    o = link(name, bm, m, parent); o.location = loc; o.rotation_euler = rot
    return o

root = bpy.data.objects.new('Mole', None); bpy.context.scene.collection.objects.link(root)
body = bpy.data.objects.new('MoleBody', None); bpy.context.scene.collection.objects.link(body); body.parent = root
mound = bpy.data.objects.new('MoleMound', None); bpy.context.scene.collection.objects.link(mound); mound.parent = root

# 몸통+머리 한 덩어리 (아래는 둔덕 속)
prof = [(-.25, .40, 0), (.12, .47, 0), (.45, .50, 0), (.78, .45, -.02), (.98, .43, -.04), (1.2, .445, -.06), (1.4, .37, -.06), (1.55, .21, -.05)]
link('body', loft(prof, 10, .035, apex=(-.04, 0, 1.63), base=(0, 0, -.27)), M['fur'], body)
blob('belly', M['tan'], body, (-.25, 0, .5), .34, (.5, .82, 1.05), sub=2)
blob('snout', M['tan'], body, (-.42, 0, 1.11), .2, (1.4, .95, .8))
blob('nose', M['pink'], body, (-.68, 0, 1.15), .095, (1, 1.15, .9))
for s in (1, -1):
    blob('eye', M['black'], body, (-.37, .19 * s, 1.33), .068, (.55, 1, 1.25), sub=2)
    blob('shine', M['white'], body, (-.41, .175 * s, 1.37), .022, sub=1)
    blob('cheek', M['pink'], body, (-.31, .31 * s, 1.07), .075, (.5, 1, .7))
    paw = blob('paw', M['pink'], body, (-.43, .3 * s, .40), .17, (1.15, 1, .45))
    for k, off in enumerate((-.09, 0, .09)):
        cone('claw', M['claw'], body, (-.6, .3 * s + off, .40), .035, .13, (0, -math.pi / 2, 0), n=4)
for k, (dy, tilt) in enumerate(((-.07, -.45), (0, 0), (.07, .45))):
    cone('tuft', M['furD'], body, (-.02, dy, 1.64), .05, .2, (tilt, -.25, 0), n=4)

# 모래 둔덕 + 구멍 + 흙 부스러기
mprof = [(0, .88, 0), (.17, .74, 0), (.34, .52, 0), (.42, .43, 0)]
link('mound', loft(mprof, 12, .06), M['sand'], mound)
bm = bmesh.new(); bmesh.ops.create_circle(bm, cap_ends=True, segments=12, radius=.43)
h = link('hole', bm, M['hole'], mound); h.location = (0, 0, .41)
for i in range(7):
    a = i / 7 * math.pi * 2 + random.uniform(-.3, .3); d = random.uniform(.92, 1.1)
    blob('crumb', M['sandD'] if i % 2 else M['sand'], mound, (math.cos(a) * d, math.sin(a) * d * .9, .03), random.uniform(.06, .1), (1, 1, .6))

os.makedirs(OUT, exist_ok=True)
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'mole.glb'), export_format='GLB', export_yup=True, export_apply=True)

# 미리보기 렌더 (게임처럼 얼굴을 화면 쪽으로 돌림)
body.rotation_euler = (0, 0, .95)
sc = bpy.context.scene
for eng in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try: sc.render.engine = eng; break
    except Exception: pass
sc.render.resolution_x = sc.render.resolution_y = 900
sc.view_settings.view_transform = 'Standard'
w = sc.world or bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
bg = next((n for n in w.node_tree.nodes if n.type == 'BACKGROUND'), None)
if bg is None:
    bg = w.node_tree.nodes.new('ShaderNodeBackground'); wo = next((n for n in w.node_tree.nodes if n.type == 'OUTPUT_WORLD'), None) or w.node_tree.nodes.new('ShaderNodeOutputWorld'); w.node_tree.links.new(bg.outputs[0], wo.inputs[0])
bg.inputs['Color'].default_value = (*lin(0x7fd3ee), 1); bg.inputs['Strength'].default_value = .55
ld = bpy.data.lights.new('sun', 'SUN'); ld.energy = 3.2; L = bpy.data.objects.new('sun', ld); sc.collection.objects.link(L); L.rotation_euler = (math.radians(50), 0, math.radians(-35))
bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=8); link('floor', bm, M['sand'], None)
cd = bpy.data.cameras.new('cam'); cd.lens = 55; C = bpy.data.objects.new('cam', cd); sc.collection.objects.link(C); sc.camera = C
def shot(pos, name):
    from mathutils import Vector
    C.location = pos; d = Vector((0, 0, .8)) - Vector(pos); C.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = os.path.join(OUT, name); bpy.ops.render.render(write_still=True)
shot((-1.2, -5.6, 1.5), 'mole_front.png')
body.location.z = -1.0
shot((-1.2, -5.6, 1.5), 'mole_hidden.png')
body.location.z = 0
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'mole.blend'))
print('DONE', OUT)
# 쉼터 안내용 아이콘 (투명 배경 256px)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lowpoly import stage_render
MODELS = sys.argv[sys.argv.index('--') + 2] if len(sys.argv) > sys.argv.index('--') + 2 else os.path.join(OUT, '..', 'models')
os.makedirs(os.path.join(MODELS, 'icons'), exist_ok=True)
stage_render(os.path.join(MODELS, 'icons', 'mole.png'), target=(0, 0, .75), cam=(-1.3, -4.6, 1.5), size=256, transparent=True, floor=False)
