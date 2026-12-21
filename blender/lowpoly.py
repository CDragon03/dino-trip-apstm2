# Shared helpers for the low-poly monsters (Blender 5.3, run headless).
import bpy, bmesh, math, random, os
from mathutils import Vector

def clear():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    for m in list(bpy.data.meshes): bpy.data.meshes.remove(m)
    for m in list(bpy.data.materials): bpy.data.materials.remove(m)
    for l in list(bpy.data.lights): bpy.data.lights.remove(l)
    for c in list(bpy.data.cameras): bpy.data.cameras.remove(c)

def lin(h):
    c = [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255]
    return tuple(((x + .055) / 1.055) ** 2.4 if x > .04045 else x / 12.92 for x in c)

def mat(name, hexc, rough=.9):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    b = next((n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'), None)
    if b is None:
        b = nt.nodes.new('ShaderNodeBsdfPrincipled')
        out = next((n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'), None) or nt.nodes.new('ShaderNodeOutputMaterial')
        nt.links.new(b.outputs[0], out.inputs[0])
    b.inputs['Base Color'].default_value = (*lin(hexc), 1); b.inputs['Roughness'].default_value = rough
    m.diffuse_color = (*lin(hexc), 1)
    return m

def empty(name, parent=None, loc=(0, 0, 0)):
    o = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(o); o.parent = parent; o.location = loc
    return o

def link(name, bm, m, parent):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = False
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    me.materials.append(m); o.parent = parent
    return o

def blob(name, m, parent, loc, r, scl=(1, 1, 1), sub=1, rot=None, jit=0.):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    if jit:
        for v in bm.verts: v.co *= 1 + random.uniform(-jit, jit)
    o = link(name, bm, m, parent); o.location = loc; o.scale = scl
    if rot: o.rotation_euler = rot
    return o

def cone(name, m, parent, loc, r, depth, rot, n=5, r2=0.):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r2, depth=depth)
    o = link(name, bm, m, parent); o.location = loc; o.rotation_euler = rot
    return o

def eye(parent, loc, r, M, look=(-1, 0, 0)):
    blob('eyeW', M['white'], parent, loc, r, (.6, 1, 1.15), sub=2)
    p = Vector(loc) + Vector(look).normalized() * r * .45
    blob('eyeP', M['black'], parent, tuple(p), r * .62, (.6, 1, 1.15), sub=2)
    s = Vector(loc) + Vector(look).normalized() * r * .62 + Vector((0, -r * .2, r * .3))
    blob('shine', M['white'], parent, tuple(s), r * .2, sub=1)

def export(path, root):
    bpy.ops.object.select_all(action='DESELECT')
    for o in [root] + list(root.children_recursive): o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_yup=True, export_apply=True, use_selection=True)

def stage_render(out_png, target=(0, 0, .8), cam=(-1.2, -5.6, 1.5), lens=55, size=900, transparent=False, floor=True):
    sc = bpy.context.scene
    for eng in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
        try: sc.render.engine = eng; break
        except Exception: pass
    sc.render.resolution_x = sc.render.resolution_y = size
    sc.view_settings.view_transform = 'Standard'
    sc.render.film_transparent = transparent
    w = sc.world or bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    bg = next((n for n in w.node_tree.nodes if n.type == 'BACKGROUND'), None)
    if bg is None:
        bg = w.node_tree.nodes.new('ShaderNodeBackground')
        wo = next((n for n in w.node_tree.nodes if n.type == 'OUTPUT_WORLD'), None) or w.node_tree.nodes.new('ShaderNodeOutputWorld')
        w.node_tree.links.new(bg.outputs[0], wo.inputs[0])
    bg.inputs['Color'].default_value = (*lin(0x7fd3ee), 1); bg.inputs['Strength'].default_value = .55
    if not bpy.data.objects.get('sun'):
        ld = bpy.data.lights.new('sun', 'SUN'); ld.energy = 3.2; L = bpy.data.objects.new('sun', ld); sc.collection.objects.link(L)
        L.rotation_euler = (math.radians(50), 0, math.radians(-35))
    fl = bpy.data.objects.get('floor')
    if floor and not fl:
        bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=8); fl = link('floor', bm, mat('floorM', 0xebbb66), None)
    if fl: fl.hide_render = not floor
    C = bpy.data.objects.get('cam')
    if not C:
        cd = bpy.data.cameras.new('cam'); C = bpy.data.objects.new('cam', cd); sc.collection.objects.link(C)
    C.data.lens = lens; sc.camera = C
    C.location = cam; d = Vector(target) - Vector(cam); C.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = out_png; bpy.ops.render.render(write_still=True)

def loft(profile, n, jit=0., apex=None, base=None):
    bm = bmesh.new(); rings = []
    for k, (z, r, dx) in enumerate(profile):
        ring = []
        for i in range(n):
            a = 2 * math.pi * i / n + (math.pi / n if k % 2 else 0)
            rr = r * (1 + random.uniform(-jit, jit))
            ring.append(bm.verts.new((dx + rr * math.cos(a), rr * math.sin(a), z)))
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

def band(name, m, parent, z, r, thick, tilt, n=12):
    bm = bmesh.new(); top = []; bot = []
    for i in range(n):
        a = 2 * math.pi * i / n
        for lst, dz, rr in ((top, thick / 2, r), (bot, -thick / 2, r * .96)):
            lst.append(bm.verts.new((rr * math.cos(a), rr * math.sin(a), dz)))
    for i in range(n):
        j = (i + 1) % n; bm.faces.new((bot[i], bot[j], top[j], top[i]))
    o = link(name, bm, m, parent); o.location = (0, 0, z); o.rotation_euler = tilt
    for p in o.data.polygons: pass
    o.data.materials[0] = m
    return o

def torus(name, m, parent, R, r, seg=10, sides=4, rot=(0, 0, 0), jit=0.):
    bm = bmesh.new(); grid = []
    for i in range(seg):
        a = 2 * math.pi * i / seg; RR = R * (1 + random.uniform(-jit, jit)); row = []
        for j in range(sides):
            b = 2 * math.pi * j / sides
            row.append(bm.verts.new(((RR + r * math.cos(b)) * math.cos(a), (RR + r * math.cos(b)) * math.sin(a), r * math.sin(b))))
        grid.append(row)
    for i in range(seg):
        for j in range(sides):
            bm.faces.new((grid[i][j], grid[(i + 1) % seg][j], grid[(i + 1) % seg][(j + 1) % sides], grid[i][(j + 1) % sides]))
    o = link(name, bm, m, parent); o.rotation_euler = rot
    return o
