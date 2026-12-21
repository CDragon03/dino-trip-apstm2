# Stage 2-5 monsters. Run: blender.exe -b -P monsters.py -- <blender_dir> <models_dir>
import bpy, math, random, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lowpoly import *
A = sys.argv[sys.argv.index('--') + 1:]; OUT, MODELS = A[0], A[1]
ICONS = os.path.join(MODELS, 'icons'); os.makedirs(ICONS, exist_ok=True)

def base_mats():
    return dict(white=mat('white', 0xffffff, .3), black=mat('black', 0x161212, .3), pink=mat('pink', 0xf2949f))

def finish(name, root, face_turn, cam_target, icon_cam):
    export(os.path.join(MODELS, name + '.glb'), root)
    body = root.children[0]; body.rotation_euler = (0, 0, face_turn)
    stage_render(os.path.join(OUT, name + '_front.png'), target=cam_target)
    stage_render(os.path.join(ICONS, name + '.png'), target=cam_target, cam=icon_cam, size=256, transparent=True, floor=False)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, name + '.blend'))

# ---------- 전갈 (2단계): 바닥을 기어옴, 꼬리를 들고 있음 ----------
def scorpion():
    clear(); random.seed(11); M = base_mats()
    M.update(sh=mat('shell', 0xe0763c), dk=mat('shellDark', 0xb5532a), cl=mat('claw', 0xec8f52), st=mat('sting', 0x5a2a1a), lg=mat('leg', 0xc4602f))
    root = empty('Scorpion'); body = empty('ScorpBody', root)
    for i, (x, r) in enumerate(((-.38, .27), (-.14, .3), (.1, .28), (.32, .24))):
        blob('seg', M['sh'] if i % 2 == 0 else M['dk'], body, (x, 0, .3), r, (1, 1.15, .62), jit=.04)
    head = blob('head', M['sh'], body, (-.6, 0, .36), .26, (1, 1.1, .85), jit=.03)
    eye(body, (-.74, .12, .55), .1, M); eye(body, (-.74, -.12, .55), .1, M)
    blob('cheek', M['pink'], body, (-.8, .2, .4), .05, (.5, 1, .7)); blob('cheek', M['pink'], body, (-.8, -.2, .4), .05, (.5, 1, .7))
    for s in (1, -1):
        blob('arm', M['dk'], body, (-.72, .32 * s, .3), .09, (1.8, .9, .8))
        blob('claw', M['cl'], body, (-.98, .36 * s, .32), .16, (1.3, .85, .7), jit=.04)
        cone('pincer', M['cl'], body, (-1.14, .42 * s, .36), .05, .2, (0, -math.pi / 2, .3 * s), n=4)
        cone('pincer', M['cl'], body, (-1.14, .3 * s, .36), .05, .2, (0, -math.pi / 2, -.3 * s), n=4)
        for k, x in enumerate((-.3, -.08, .14, .34)):
            cone('leg', M['lg'], body, (x, .38 * s, .14), .045, .34, (-1.15 * s, 0, 0), n=4)
    tail = empty('ScorpTail', body, (.45, 0, .34))
    pts = [(.05, .3, .23), (.18, .52, .2), (.22, .74, .18), (.12, .92, .16), (-.08, 1.0, .14)]
    for i, (x, z, r) in enumerate(pts):
        blob('tailSeg', M['sh'] if i % 2 == 0 else M['dk'], tail, (x, 0, z - .34 + .0), r, (1, 1, 1), jit=.04)
    cone('sting', M['st'], tail, (-.27, 0, .58), .07, .26, (0, -math.pi / 2 - .5, 0), n=5)
    finish('scorpion', root, .55, (-.2, 0, .5), (-1.6, -4.2, 1.6))

# ---------- 박쥐 (4단계): 물결치며 날아옴 ----------
def bat():
    clear(); random.seed(21); M = base_mats()
    M.update(fur=mat('batFur', 0x6a5487), wing=mat('batWing', 0x9a7fc4), inner=mat('batInner', 0x4f3d68), fang=mat('fang', 0xfff7ea, .5))
    root = empty('Bat'); body = empty('BatBody', root, (0, 0, 1))
    blob('body', M['fur'], body, (0, 0, 0), .3, (1, .95, 1.05), jit=.04)
    blob('belly', M['wing'], body, (-.16, 0, -.06), .19, (.5, .85, 1))
    for s in (1, -1):
        cone('ear', M['fur'], body, (-.02, .15 * s, .33), .1, .28, (.25 * s, 0, 0), n=4)
        cone('earIn', M['pink'], body, (-.06, .15 * s, .32), .05, .2, (.25 * s, 0, 0), n=4)
        eye(body, (-.22, .12 * s, .08), .1, M)
        blob('cheek', M['pink'], body, (-.25, .2 * s, -.05), .045, (.5, 1, .7))
        cone('fang', M['fang'], body, (-.27, .05 * s, -.13), .025, .08, (math.pi, 0, 0), n=4)
        cone('foot', M['inner'], body, (.05, .1 * s, -.33), .04, .12, (math.pi, 0, 0), n=4)
        # 날개: 어깨에서 위로 들어 올린 V자 막(정면에서도 보이게), 끝은 물결 모양
        w = empty('WingL' if s > 0 else 'WingR', body, (0, .2 * s, .08)); w.rotation_euler = (.75 * s, 0, 0)
        pts = [(0, 0), (-.12, .4), (-.22, .85), (-.02, 1.1), (.16, .92), (.2, .7), (.34, .52), (.3, .25), (.16, .06)]
        bm = bmesh.new(); vs = [bm.verts.new((x, y * s, 0)) for x, y in pts]
        c = bm.verts.new((.06, .45 * s, .05))
        for i in range(len(vs)): bm.faces.new((vs[i], vs[(i + 1) % len(vs)], c))
        link('wing', bm, M['wing'], w)
        for (x, y, ln) in ((-.1, .43, .86), (.1, .45, .9)):
            cone('bone', M['inner'], w, (x, y * s, .02), .028, ln, (math.pi / 2 * s, 0, 0), n=4)
    finish('bat', root, .5, (0, 0, 1.1), (-1.4, -4.0, 1.6))

# ---------- 모래 정령 (5단계): 모래 회오리 몸, 머리 높이에 떠 있음 ----------
def spirit():
    clear(); random.seed(31); M = base_mats()
    M.update(s1=mat('sand1', 0xedc26c), s2=mat('sand2', 0xd29a4a), s3=mat('sand3', 0xa8692c), core=mat('core', 0xf6d98e))
    root = empty('Spirit'); body = empty('SpiritBody', root, (0, 0, 1.9))
    prof = [(-1.05, .05, .1), (-.8, .12, .07), (-.55, .2, .04), (-.3, .3, .02), (-.05, .4, 0), (.2, .44, 0), (.4, .38, 0), (.55, .24, 0)]
    link('body', loft(prof, 11, .05, apex=(0, 0, .63)), M['core'], body)
    swirl = empty('SpiritSwirl', body)
    for i, (z, r, t) in enumerate(((.02, .45, -.14), (-.2, .35, .2), (-.48, .24, -.22), (-.75, .15, .25))):
        band('band', M['s3'] if i % 2 == 0 else M['s2'], swirl, z, r * 1.14 + .03, .12, (t, -t * .6, i * .7))
    for i in range(8):
        a = i / 8 * math.pi * 2; z = random.uniform(-.6, .4); r = .55 + random.uniform(0, .15)
        blob('grain', [M['s1'], M['s2'], M['s3']][i % 3], swirl, (math.cos(a) * r, math.sin(a) * r, z), random.uniform(.05, .08), jit=.1)
    for s in (1, -1):
        eye(body, (-.38, .14 * s, .24), .13, M)
        cone('brow', M['s3'], body, (-.39, .15 * s, .4), .035, .22, (math.pi / 2, -.4 * s, 0), n=4)
    blob('mouth', M['s3'], body, (-.4, 0, -.02), .06, (.4, 1.7, .6))
    finish('spirit', root, .55, (0, 0, 1.7), (-1.3, -4.4, 2.1))

# ---------- 회전초 (3단계): 마른 덤불 공, 통통 튀며 굴러옴 ----------
def tumble():
    clear(); random.seed(41); M = base_mats()
    M.update(t1=mat('twig1', 0xc99a5a), t2=mat('twig2', 0xa97a3e), t3=mat('twig3', 0xdcb377))
    root = empty('Tumble'); body = empty('TumbleBall', root, (0, 0, .45))
    for i in range(11):
        torus('twig', [M['t1'], M['t2'], M['t3']][i % 3], body, random.uniform(.36, .45), .028, seg=9, sides=3,
              rot=(random.uniform(0, 3.14), random.uniform(0, 3.14), random.uniform(0, 3.14)), jit=.12)
    blob('core', M['t2'], body, (0, 0, 0), .22, jit=.15)
    face = empty('TumbleFace', root, (0, 0, .45))   # 굴러도 눈은 돌지 않게 따로 둠
    for s in (1, -1): eye(face, (-.36, .12 * s, .1), .09, M)
    finish('tumble', root, .6, (0, 0, .5), (-1.2, -3.4, 1.2))

import sys as _s
which = _s.argv[_s.argv.index('--') + 3:] or ['scorpion', 'bat', 'spirit']
for w in which: globals()[w]()
print('DONE')
