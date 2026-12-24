// 캐릭터 12종. 전부 코드로 직접 만든 모양이고(용만 기존 모델), 발바닥이 y=0, 앞은 +z, 키는 약 2.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const mat = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .5, clearcoat: .25, clearcoatRoughness: .5, ...o });
const SPH = new THREE.SphereGeometry(1, 36, 26);
export const mesh = (g, m, x = 0, y = 0, z = 0, r) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); if (r) o.rotation.set(...r); o.castShadow = o.receiveShadow = true; return o; };
export const ball = (m, r, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = mesh(SPH, m, x, y, z); o.scale.set(r * sx, r * sy, r * sz); return o; };
export const cyl = (m, a, b, h, x, y, z, r, seg = 32) => mesh(new THREE.CylinderGeometry(a, b, h, seg), m, x, y, z, r);
export const cone = (m, a, h, x, y, z, r, seg = 32) => mesh(new THREE.ConeGeometry(a, h, seg), m, x, y, z, r);
export const cap = (m, r, h, x, y, z, ro) => mesh(new THREE.CapsuleGeometry(r, h, 8, 20), m, x, y, z, ro);
export const box = (m, w, h, d, x, y, z, r = .06, ro) => mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z, ro);
export const tor = (m, R, r, x, y, z, ro, arc = Math.PI * 2) => mesh(new THREE.TorusGeometry(R, r, 14, 40, arc), m, x, y, z, ro);
export const tube = (m, pts, r) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 36, r, 12), m);
export const grp = (...a) => { const g = new THREE.Group(); if (a.length) g.add(...a); return g; };
export const at = (o, x, y, z, ry = 0, s = 1) => { o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); return o; };
const lathe = (m, pts, seg = 48) => mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(p => new THREE.Vector2(...p))).getPoints(40), seg), m);

const BLK = mat('#241a22', { roughness: .12, clearcoat: 1 }), WHT = mat('#ffffff', { emissive: '#ffffff', emissiveIntensity: .35 }), BLUSH = new THREE.MeshBasicMaterial({ color: '#ff8f9c', transparent: true, opacity: .55, depthWrite: false });
// 얼굴: 눈, 반짝임, 볼, 입
function face(g, { y, z, d = .24, r = .1, by = -.17, bd = .2, bz = -.06, mouth = -.15, mz = .03, mr = .07, blush = true, wink = false }) {
  for (const q of [-1, 1]) {
    if (wink && q > 0) g.add(tor(BLK, r * .9, .022, d, y - .02, z, [0, 0, 0], Math.PI));
    else { g.add(ball(BLK, r, q * d, y, z, .86, 1.12, .55), ball(WHT, r * .34, q * d - r * .26, y + r * .42, z + r * .47, 1, 1, .5), ball(WHT, r * .16, q * d + r * .3, y - r * .35, z + r * .47, 1, 1, .5)); }
    if (blush) { const b = ball(BLUSH, .1, q * (d + bd), y + by, z + bz, 1.15, .68, .35); b.rotation.y = q * .55; b.castShadow = b.receiveShadow = false; g.add(b); }
  }
  if (mouth) g.add(tor(BLK, mr, .02, 0, y + mouth, z + mz, [0, 0, Math.PI], Math.PI));
}
// 못된 눈: 흰자, 작은 눈동자, 비스듬한 눈꺼풀, 치켜 올린 눈썹
function mean(g, skin, { y, z, d = .24, r = .15, iris = '#ffd23c', brow = '#2a1c22', tilt = .42, one = false }) {
  for (const q of one ? [0] : [-1, 1]) {
    const e = grp(ball(mat('#fffdf2', { roughness: .15, clearcoat: 1 }), r, 0, 0, 0, 1, 1, .7), ball(mat(iris, { roughness: .2 }), r * .56, -q * r * .14, -r * .1, r * .42, 1, 1, .5), ball(BLK, r * .3, -q * r * .16, -r * .1, r * .62, .62, 1.25, .4), ball(WHT, r * .1, -q * r * .16 - r * .16, r * .12, r * .74));
    const lid = mesh(new THREE.SphereGeometry(r * 1.09, 30, 16, 0, 6.283, 0, 1.3), skin); lid.scale.set(1, 1, .78); lid.rotation.set(.12, 0, q * tilt); e.add(lid);
    if (brow) e.add(cap(mat(brow), r * .2, r * 1.5, q * r * .1, r * 1.02, r * .62, [0, 0, Math.PI / 2 + q * (tilt + .08)])); e.position.set(q * d, y, z); e.rotation.y = q * .22; g.add(e);
  }
}
const fang = (m, x, y, z, s = .06, up = false) => cone(m, s, s * 2.3, x, y, z, up ? [0, 0, 0] : [Math.PI, 0, 0], 14);
const arm = (m, hand, q, x, y, z, a = .35, len = .3, r = .115) => { const g = grp(cap(m, r, len, 0, -len / 2, 0), ball(hand, r * 1.22, 0, -len - .06, 0)); g.position.set(q * x, y, z); g.rotation.z = q * a; g.name = q < 0 ? 'L' : 'R'; return g; };
const legs = (m, shoe, d = .22, y = .2, r = .13) => grp(...[-1, 1].flatMap(q => [cap(m, r, .14, q * d, y + .06, 0), ball(shoe, .19, q * d, .11, .07, .92, .6, 1.28)]));

const MAKE = {
  cat() {
    const f = mat('#f6a24a'), w = mat('#fff6ea'), dk = mat('#d9772b'), pk = mat('#ff9aa5'), g = grp();
    g.add(legs(f, w), ball(f, .5, 0, .66, 0, 1, 1.02, .88), ball(w, .47, 0, .64, .06, .92, .98, .88), box(mat('#4aa8a0'), .5, .1, .06, 0, .95, .42, .03, [-.3, 0, 0]));
    g.add(box(mat('#4aa8a0'), .3, .18, .05, 0, .6, .475, .04));
    const h = grp(ball(f, .64, 0, 1.4, 0, 1.12, .92, .96)); for (const q of [-1, 1]) { const e = grp(cone(f, .24, .46, 0, 0, 0), cone(pk, .15, .3, 0, -.03, .075)); e.scale.z = .62; e.position.set(q * .43, 1.9, 0); e.rotation.z = -q * .32; h.add(e); }
    h.add(ball(w, .17, -.12, 1.24, .53, 1, .8, .7), ball(w, .17, .12, 1.24, .53, 1, .8, .7), ball(pk, .055, 0, 1.33, .66, 1.3, .8, .8)); face(h, { y: 1.46, z: .565, d: .27, mouth: 0, by: -.2, bz: -.09, r: .105 });
    for (const q of [-1, 1]) for (const k of [0, 1]) h.add(cyl(w, .009, .009, .34, q * .55, 1.27 - k * .08, .45, [0, q * .5, Math.PI / 2 + q * (k ? .16 : -.06)], 6));
    for (const q of [-1, 0, 1]) h.add(box(dk, .07, .2, .05, q * .13, 1.86 - Math.abs(q) * .03, .4, .03, [-.85, 0, -q * .15]));
    const hat = grp(cyl(w, .3, .27, .24, 0, 0, 0)); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; hat.add(ball(w, .19, Math.cos(a) * .22, .23, Math.sin(a) * .22)); } hat.add(ball(w, .27, 0, .3, 0)); hat.position.set(.06, 2.05, -.05); hat.rotation.z = -.14; h.add(hat);
    const tail = tube(f, [[0, .45, -.4], [.35, .4, -.6], [.66, .62, -.5], [.68, .98, -.42]], .085); g.add(tail, ball(w, .1, .68, 1.0, -.42), h, arm(f, w, -1, .46, .9, .06, .5), arm(f, w, 1, .46, .9, .06, .5)); return g;
  },
  penguin() {
    const n = mat('#2d4374'), w = mat('#fffaf2'), o = mat('#ff9d2e'), r = mat('#ef4056'), g = grp();
    g.add(ball(o, .22, -.24, .09, .14, 1, .42, 1.35), ball(o, .22, .24, .09, .14, 1, .42, 1.35), ball(n, .68, 0, .74, 0, 1, 1.04, .92), ball(w, .6, 0, .68, .13, .92, 1.02, .9), ball(n, .56, 0, 1.42, 0, 1.06, .96, .98));
    for (const q of [-1, 1]) g.add(ball(w, .3, q * .19, 1.42, .3, .98, 1.08, .92)); g.add(ball(w, .3, 0, 1.25, .32, 1.1, .75, .85));
    face(g, { y: 1.47, z: .565, d: .22, mouth: 0, by: -.15, bd: .13 }); const bk = cone(o, .13, .26, 0, 1.33, .66, [1.62, 0, 0]); bk.scale.x = 1.35; g.add(bk);
    g.add(tor(r, .47, .115, 0, 1.03, .02, [Math.PI / 2, 0, 0]), box(r, .2, .5, .1, .27, .79, .56, .05, [-.12, .3, .12]), box(w, .21, .06, .11, .285, .68, .575, .02, [-.12, .3, .12]));
    for (const q of [-1, 1]) { const a = grp(ball(n, .34, 0, -.3, 0, .34, 1, .72)); a.position.set(q * .62, 1.02, 0); a.rotation.z = q * .42; a.name = q < 0 ? 'L' : 'R'; g.add(a); }
    g.add(ball(n, .1, 0, 1.98, -.02, .5, 1.2, .5), ball(n, .09, .07, 1.95, -.04, .5, 1, .5)); return g;
  },
  frog() {
    const f = mat('#6cc93f'), l = mat('#eaf7b8'), y = mat('#ffcb35', { metalness: .55, roughness: .28 }), g = grp();
    for (const q of [-1, 1]) g.add(ball(f, .3, q * .44, .26, .02, .9, .85, 1.1), ball(f, .19, q * .46, .08, .3, 1.35, .42, 1.2));
    g.add(ball(f, .56, 0, .6, 0, 1, .96, .9), ball(l, .5, 0, .57, .1, .94, .94, .88), ball(f, .7, 0, 1.24, 0, 1.18, .74, .95), ball(l, .64, 0, 1.12, .05, 1.14, .62, .95));
    for (const q of [-1, 1]) { g.add(ball(f, .25, q * .4, 1.68, .12), ball(mat('#fffef4'), .2, q * .4, 1.7, .215, 1, 1, .85), ball(BLK, .12, q * .38, 1.71, .335, .95, 1.1, .6), ball(WHT, .04, q * .38 - .03, 1.76, .4)); const b = ball(BLUSH, .12, q * .52, 1.24, .53, 1.1, .65, .35); b.rotation.y = q * .6; b.castShadow = false; g.add(b); g.add(ball(BLK, .018, q * .06, 1.42, .605)); }
    g.add(tube(BLK, [[-.42, 1.25, .575], [-.2, 1.17, .665], [0, 1.15, .69], [.2, 1.17, .665], [.42, 1.25, .575]], .02));
    const c = grp(cyl(y, .22, .2, .14, 0, 0, 0)); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + .31; c.add(cone(y, .075, .2, Math.cos(a) * .17, .15, Math.sin(a) * .17), ball(mat('#ff4f6d', { roughness: .15 }), .04, Math.cos(a) * .17, .27, Math.sin(a) * .17)); } c.position.set(0, 1.83, -.05); g.add(c);
    g.add(arm(f, f, -1, .5, .84, .08, .5, .28, .1), arm(f, f, 1, .5, .84, .08, .5, .28, .1)); return g;
  },
  bear() {
    const b = mat('#a8703f'), t = mat('#f3d6a6'), s = mat('#fff4e2'), r = mat('#e4503f'), gr = mat('#3a9d62'), g = grp();
    g.add(legs(b, mat('#8a5830'), .25), ball(b, .6, 0, .68, 0, 1.02, .98, .92)); g.add(mesh(new THREE.SphereGeometry(.625, 40, 24, 0, 6.2832, .95, 1.05), r, 0, .69, 0)); g.children.at(-1).scale.set(1.02, .98, .93);
    for (const q of [0, 1]) { const k = tor(s, q ? .595 : .625, .035, 0, .8 - q * .22, 0, [Math.PI / 2, 0, 0]); k.scale.y = .93; g.add(k); }
    g.add(ball(b, .66, 0, 1.45, 0, 1.08, .92, .96)); for (const q of [-1, 1]) g.add(ball(b, .22, q * .52, 1.88, -.03, 1, 1, .62), ball(t, .13, q * .53, 1.88, .08, 1, 1, .5));
    g.add(ball(t, .27, 0, 1.3, .5, 1.15, .82, .75), ball(BLK, .085, 0, 1.4, .7, 1.35, .85, .7), tor(BLK, .06, .018, 0, 1.29, .695, [0, 0, Math.PI], Math.PI)); face(g, { y: 1.5, z: .575, d: .29, mouth: 0, r: .088, by: -.18, bd: .17, bz: -.09 });
    const cp = grp(mesh(new THREE.SphereGeometry(.42, 36, 18, 0, 6.283, 0, 1.45), gr), ball(gr, .27, 0, .05, .4, 1.25, .16, 1), ball(s, .06, 0, .43, 0), ball(s, .11, 0, .22, .36, 1, 1, .35)); cp.position.set(0, 1.93, .03); cp.rotation.x = -.16; g.add(cp);
    g.add(arm(r, b, -1, .55, .97, .05, .5, .28, .14), arm(r, b, 1, .55, .97, .05, .5, .28, .14)); return g;
  },
  robot() {
    const w = mat('#f4f1ec', { roughness: .3 }), t = mat('#28b3b8', { roughness: .3 }), d = mat('#1c2740', { roughness: .1, clearcoat: 1 }), m = mat('#9aa6b8', { metalness: .75, roughness: .3 }), y = mat('#ffc43a'), ey = mat('#7ff4ff', { emissive: '#4fe8ff', emissiveIntensity: 1.6 }), g = grp();
    for (const q of [-1, 1]) { g.add(cyl(m, .09, .09, .26, q * .24, .3, 0), box(t, .32, .2, .46, q * .24, .1, .05, .09)); for (let i = 0; i < 3; i++) g.add(tor(m, .09, .03, q * .24, .24 + i * .07, 0, [Math.PI / 2, 0, 0])); }
    g.add(box(w, .92, .72, .7, 0, .74, 0, .2), box(t, .56, .36, .06, 0, .76, .34, .1), ball(y, .075, -.13, .76, .38, 1, 1, .5), ball(mat('#ff5f6e'), .075, .13, .76, .38, 1, 1, .5), cyl(m, .14, .14, .14, 0, 1.14, 0));
    g.add(box(w, 1.24, .86, .84, 0, 1.6, 0, .28), box(d, 1.0, .6, .1, 0, 1.6, .385, .2)); for (const q of [-1, 1]) g.add(ball(ey, .1, q * .24, 1.65, .44, .85, 1.25, .25), cyl(t, .17, .17, .14, q * .66, 1.6, 0, [0, 0, Math.PI / 2]), ball(m, .08, q * .74, 1.6, 0));
    g.add(tor(ey, .09, .022, 0, 1.5, .44, [0, 0, Math.PI], Math.PI), cyl(m, .025, .025, .26, 0, 2.13, 0), ball(y, .1, 0, 2.3, 0));
    for (const q of [-1, 1]) { const a = grp(); for (let i = 0; i < 5; i++) a.add(tor(m, .075, .04, 0, -.05 - i * .075, 0, [Math.PI / 2, 0, 0])); a.add(ball(t, .15, 0, -.48, 0), ball(t, .13, 0, .02, 0)); a.position.set(q * .55, .98, 0); a.rotation.z = q * .4; a.name = q < 0 ? 'L' : 'R'; g.add(a); } return g;
  },
  astro() {
    const w = mat('#f7f5f1'), o = mat('#ff7a3c'), s = mat('#ffd2b0'), h = mat('#5b3420'), m = mat('#9aa6b8', { metalness: .6, roughness: .3 }), g = grp();
    g.add(legs(w, o, .24, .22, .17), ball(w, .54, 0, .74, 0, 1, .96, .86), box(m, .72, .7, .3, 0, .88, -.45, .1), box(o, .4, .26, .1, 0, .78, .43, .06), ball(mat('#54d0ff'), .045, -.1, .79, .485), ball(mat('#ffd23c'), .045, .03, .79, .485), tor(o, .4, .07, 0, 1.1, 0, [Math.PI / 2, 0, 0]));
    g.add(ball(s, .5, 0, 1.58, .02, 1.05, .95, .94)); const hr = mesh(new THREE.SphereGeometry(.535, 36, 24, 0, 6.283, 0, 1.75), h, 0, 1.6, -.05, [-.62, 0, 0]); hr.scale.x = 1.04; g.add(hr); for (const q of [-1, 0, 1]) g.add(ball(h, .15, q * .2, 1.93, .33, 1.2, .62, .7));
    face(g, { y: 1.57, z: .475, d: .2, r: .088, by: -.14, bd: .13, mouth: -.15 }); const gl = ball(new THREE.MeshPhysicalMaterial({ color: '#dff4ff', transparent: true, opacity: .2, roughness: .03, clearcoat: 1, depthWrite: false }), .74, 0, 1.58, 0); gl.castShadow = false; gl.renderOrder = 5; g.add(gl);
    const sh = ball(new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .75, depthWrite: false }), .1, -.42, 1.94, .44, .5, 1.3, .3); sh.rotation.set(-.6, -.5, -.7); sh.castShadow = false; sh.renderOrder = 6; g.add(sh);
    for (const q of [-1, 1]) g.add(cyl(o, .16, .16, .12, q * .73, 1.58, 0, [0, 0, Math.PI / 2])); g.add(arm(w, o, -1, .5, .98, .02, .6, .28, .15), arm(w, o, 1, .5, .98, .02, .6, .28, .15)); return g;
  },
  wizard() {
    const s = mat('#ffd9bd'), p = mat('#6a45c9'), d = mat('#4a2c9c'), h = mat('#ff8a4c'), y = mat('#ffd23c', { emissive: '#ffb300', emissiveIntensity: .25 }), g = grp();
    g.add(ball(d, .17, -.17, .09, .16, 1, .6, 1.3), ball(d, .17, .17, .09, .16, 1, .6, 1.3), lathe(p, [[.02, 1.12], [.27, 1.08], [.34, .8], [.46, .42], [.62, .12], [.56, .1], [.02, .16]]), tor(y, .59, .035, 0, .16, 0, [Math.PI / 2, 0, 0]), box(y, .2, .16, .06, 0, .73, .37, .04));
    g.add(ball(h, .57, 0, 1.38, -.09, 1.06, 1, .92), ball(s, .52, 0, 1.4, .05, 1.04, .94, .92)); for (const q of [-1, 1]) g.add(ball(h, .2, q * .56, 1.12, .02, .85, 1.35, .85), ball(h, .15, q * .62, .84, .04, .85, 1.3, .85), tor(y, .11, .035, q * .6, .97, .03, [Math.PI / 2, 0, 0]), ball(h, .2, q * .22, 1.68, .36, 1.15, .6, .6));
    face(g, { y: 1.4, z: .5, d: .21, r: .095, by: -.15, bd: .14 }); const hat = grp(cyl(p, .78, .82, .07, 0, 0, 0), tor(p, .79, .045, 0, 0, 0, [Math.PI / 2, 0, 0]), cyl(p, .3, .48, .42, 0, .22, 0), tor(y, .465, .055, 0, .1, 0, [Math.PI / 2, 0, 0]));
    const t1 = grp(cyl(p, .17, .3, .32, 0, .16, 0)), t2 = grp(cone(p, .17, .4, 0, .18, 0)); t2.position.y = .3; t2.rotation.z = -.55; t1.add(ball(p, .3, 0, 0, 0, 1, .4, 1), ball(p, .17, 0, .31, 0), t2); t1.position.y = .42; t1.rotation.z = -.3; hat.add(t1); hat.position.set(0, 1.76, -.02); hat.rotation.x = -.13; g.add(hat);
    const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + Math.PI / 2, r = i % 2 ? .065 : .14; st[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const SG = new THREE.ExtrudeGeometry(st, { depth: .04, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 2 }); hat.add(mesh(SG, y, .02, .3, .39, [-.3, 0, .1]));
    const R = arm(p, s, 1, .36, 1.02, .08, .75, .28, .12); const wand = grp(cyl(mat('#8a5830'), .03, .04, .56, 0, .24, 0), mesh(SG, y, 0, .6, -.02)); wand.position.set(0, -.36, .08); wand.rotation.set(.5, 0, -.35); R.add(wand); g.add(arm(p, s, -1, .36, 1.02, .08, .6, .28, .12), R); return g;
  },
  pirate() {
    const s = mat('#f3bd92'), n = mat('#27365f'), r = mat('#e23d45'), w = mat('#fff7ea'), y = mat('#ffc43a', { metalness: .4, roughness: .3 }), h = mat('#3a2418'), g = grp();
    g.add(legs(n, h, .23, .2, .16), ball(w, .5, 0, .74, 0, 1, .98, .86)); for (let i = 0; i < 4; i++) { const yy = .98 - i * .16, k = tor(r, .5 * Math.sqrt(Math.max(.1, 1 - ((yy - .74) / .49) ** 2)) + .005, .038, 0, yy, 0, [Math.PI / 2, 0, 0]); k.scale.y = .87; g.add(k); }
    for (const q of [-1, 1]) g.add(mesh(new THREE.SphereGeometry(.545, 30, 24, q < 0 ? 2.0 : -.05 - .75, 1.95, .35, 2.1), mat('#3c54a0', { side: 2 }), 0, .74, -.01)); g.add(tor(h, .46, .06, 0, .48, 0, [Math.PI / 2, 0, 0]), box(y, .2, .16, .08, 0, .48, .44, .04));
    g.add(ball(h, .55, 0, 1.45, -.09, 1.04, .95, .9), ball(s, .55, 0, 1.42, .02, 1.05, .93, .94), ball(s, .11, -.57, 1.38, .02), ball(s, .11, .57, 1.38, .02), tor(y, .07, .02, .6, 1.24, .05), ball(s, .085, 0, 1.37, .55));
    g.add(ball(BLK, .092, -.22, 1.48, .495, .9, 1.12, .55), ball(WHT, .032, -.25, 1.52, .54), ball(BLK, .16, .22, 1.48, .465, 1, .95, .42)); const st = tor(BLK, .555, .02, 0, 1.5, .02, [Math.PI / 2, -.18, 0]); st.scale.set(1.04, .95, 1); g.add(st);
    const b = ball(BLUSH, .1, -.38, 1.31, .41, 1.1, .65, .35); b.rotation.y = -.6; b.castShadow = false; g.add(b, tor(BLK, .11, .022, 0, 1.29, .52, [0, 0, Math.PI], Math.PI));
    const hs = new THREE.Shape(); hs.moveTo(-.86, -.02); hs.quadraticCurveTo(-.55, .52, 0, .56); hs.quadraticCurveTo(.55, .52, .86, -.02); hs.quadraticCurveTo(.4, .12, 0, .1); hs.quadraticCurveTo(-.4, .12, -.86, -.02); const HG = new THREE.ExtrudeGeometry(hs, { depth: .12, bevelEnabled: true, bevelSize: .05, bevelThickness: .06, bevelSegments: 4, curveSegments: 20 });
    const hat = grp(ball(n, .53, 0, .06, -.02, 1, .62, .9), mesh(HG, n, 0, 0, .33, [-.16, 0, 0]), mesh(HG, n, 0, 0, -.5, [.16, 0, 0]), tube(y, [[-.84, .03, .53], [-.5, .4, .46], [0, .6, .4], [.5, .4, .46], [.84, .03, .53]], .035), ball(w, .13, 0, .34, .52, 1, .9, .4), box(w, .13, .08, .05, 0, .23, .55, .03), ball(BLK, .032, -.05, .34, .575), ball(BLK, .032, .05, .34, .575)); hat.position.set(0, 1.76, 0); hat.rotation.x = -.06; g.add(hat);
    const L = arm(mat('#3c54a0'), s, -1, .5, .98, .02, .55, .28, .13), R = grp(cap(mat('#3c54a0'), .13, .24, 0, -.12, 0), cyl(y, .13, .1, .1, 0, -.35, 0), tor(mat('#c9d2de', { metalness: .85, roughness: .2 }), .11, .03, .02, -.52, 0, [0, 0, -2.2], 4.2)); R.position.set(.5, .98, .02); R.rotation.z = .55; R.name = 'R'; g.add(L, R); return g;
  },
  ghost() {
    const w = mat('#f7f4ff', { roughness: .35, emissive: '#b8a8ff', emissiveIntensity: .16 }), p = mat('#8b6be0'), g = grp(), b = grp();
    const geo = new THREE.LatheGeometry(new THREE.SplineCurve([[.001, 1.85], [.3, 1.8], [.58, 1.52], [.66, 1.1], [.68, .7], [.78, .3], [.8, .12]].map(q => new THREE.Vector2(...q))).getPoints(50), 96), P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x), k = Math.max(0, 1 - y / .75); P.setXYZ(i, x * (1 + Math.cos(a * 7) * .09 * k), y + Math.cos(a * 7) * .11 * k, z * (1 + Math.cos(a * 7) * .09 * k)); } geo.computeVertexNormals();
    const bm = mesh(geo, mat('#f7f4ff', { roughness: .35, emissive: '#b8a8ff', emissiveIntensity: .16, side: 2 })); b.add(bm); face(b, { y: 1.32, z: .605, d: .23, r: .115, mouth: 0, by: -.17, bd: .16, bz: -.08 }); b.add(ball(mat('#7a3f6d'), .085, 0, 1.12, .64, 1, 1.25, .4), ball(mat('#ff8fa8'), .05, 0, 1.075, .67, 1, .7, .4));
    for (const q of [-1, 1]) { const a = grp(ball(w, .2, 0, -.12, 0, .8, 1.25, .8)); a.position.set(q * .7, 1.05, .12); a.rotation.z = q * 1.1; a.name = q < 0 ? 'L' : 'R'; b.add(a); }
    const hat = grp(cyl(p, .42, .42, .06, 0, 0, 0), cyl(p, .26, .24, .38, 0, .2, 0), cyl(mat('#ffd23c'), .255, .25, .09, 0, .08, 0)); hat.position.set(.2, 1.8, .02); hat.rotation.z = -.28; b.add(hat); b.position.y = .16; g.add(b); return g;
  },
  toast() {
    const c = mat('#c9803c', { roughness: .75, clearcoat: 0 }), i = mat('#ffe9bd', { roughness: .85, clearcoat: 0 }), y = mat('#ffd84a', { roughness: .25 }), bl = mat('#3f7fe0'), g = grp();
    const sh = k => { const s = new THREE.Shape(), w = .66 * k, h = .62 * k; s.moveTo(-w * .86, -h); s.lineTo(w * .86, -h); s.quadraticCurveTo(w, -h, w, -h * .8); s.lineTo(w * .96, h * .3); s.bezierCurveTo(w * 1.32, h * .5, w * 1.18, h * 1.2, w * .62, h * 1.2); s.lineTo(-w * .62, h * 1.2); s.bezierCurveTo(-w * 1.18, h * 1.2, -w * 1.32, h * .5, -w * .96, h * .3); s.lineTo(-w, -h * .8); s.quadraticCurveTo(-w, -h, -w * .86, -h); return s; };
    const ex = (k, d, bv) => new THREE.ExtrudeGeometry(sh(k), { depth: d, bevelEnabled: true, bevelSize: bv, bevelThickness: bv, bevelSegments: 5, curveSegments: 20 }); g.add(mesh(ex(1, .34, .07), c, 0, 1.12, -.2), mesh(ex(.86, .06, .03), i, 0, 1.13, .2));
    face(g, { y: 1.26, z: .3, d: .25, r: .1, by: -.18, bd: .17, bz: 0, mouth: -.16, mr: .09 }); g.add(box(y, .42, .14, .34, .1, 2.0, 0, .05, [0, .3, -.06]), ball(y, .1, .3, 1.88, .22, .8, 1.4, .5)); g.add(legs(c, bl, .26, .24, .085));
    for (const q of [-1, 1]) { const a = arm(c, mat('#ffffff'), q, .72, 1.02, .02, .7, .3, .075); g.add(a); } g.add(box(mat('#ff5a6a'), .16, .16, .1, -.13, .62, .32, .05, [0, 0, .5]), box(mat('#ff5a6a'), .16, .16, .1, .13, .62, .32, .05, [0, 0, -.5]), ball(mat('#d93b4e'), .06, 0, .62, .38)); return g;
  },
  octo() {
    const p = mat('#ff6f86', { roughness: .3 }), l = mat('#ffc0c4'), w = mat('#fffaf2'), r = mat('#2f6fd8'), g = grp();
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .39, c = Math.cos(a), s = Math.sin(a), t = tube(p, [[c * .25, .62, s * .25], [c * .5, .34, s * .5], [c * .74, .12, s * .74], [c * .98, .16, s * .98], [c * 1.04, .34, s * 1.04]], .12); g.add(t, ball(p, .12, c * 1.04, .35, s * 1.04)); for (let k = 0; k < 2; k++) g.add(ball(l, .055, c * (.95 + k * .07), .2 + k * .13, s * (.95 + k * .07) + .02)); }
    g.add(ball(p, .5, 0, .66, 0, 1, .7, 1), ball(p, .74, 0, 1.32, -.02, 1, 1.02, .95), ball(l, .09, -.3, 1.88, .3, 1, .7, .5), ball(l, .06, -.12, 1.99, .24, 1, .7, .5)); face(g, { y: 1.18, z: .665, d: .25, r: .115, mouth: 0, by: -.18, bd: .19, bz: -.09 });
    g.add(tor(p, .085, .05, 0, .98, .69), ball(BLK, .06, 0, .98, .69, 1, 1, .3)); const b = tor(w, .69, .07, 0, 1.5, -.02, [Math.PI / 2 - .12, 0, 0]); b.scale.z = 1.5; g.add(b, ball(mat('#e8384a'), .1, 0, 1.44, .74, 1, 1, .3), box(w, .13, .32, .06, .1, 1.4, -.76, .03, [0, 0, .4]), box(w, .13, .32, .06, -.1, 1.4, -.76, .03, [0, 0, -.4]));
    for (const q of [-1, 1]) { const a = grp(tube(p, [[0, 0, 0], [q * .2, -.12, .1], [q * .38, -.02, .16], [q * .42, .2, .16]], .1), ball(p, .1, q * .42, .21, .16)); a.position.set(q * .42, .84, .2); a.name = q < 0 ? 'L' : 'R'; g.add(a); } return g;
  },
  croc() {
    const f = mat('#4c8f3a'), l = mat('#d9e08a'), dk = mat('#2f6a2c'), w = mat('#fffdf0'), r = mat('#b3202e'), y = mat('#ffc43a', { metalness: .5, roughness: .3 }), g = grp();
    g.add(legs(f, dk, .27, .2, .17), ball(f, .6, 0, .72, 0, 1, 1, .92), ball(l, .53, 0, .68, .12, .9, .98, .88), tube(f, [[0, .4, -.4], [.25, .22, -.75], [.62, .16, -.85], [.98, .24, -.68]], .15), ball(f, .13, 1.0, .25, -.67));
    g.add(ball(f, .56, 0, 1.44, -.08, 1.06, .84, .9), box(f, .86, .28, .86, 0, 1.36, .42, .14), ball(f, .13, -.2, 1.53, .74), ball(f, .13, .2, 1.53, .74), ball(BLK, .035, -.2, 1.57, .85), ball(BLK, .035, .2, 1.57, .85), box(mat('#8e2034'), .72, .1, .72, 0, 1.2, .4, .04), box(l, .82, .17, .8, 0, 1.08, .38, .08, [.1, 0, 0]));
    for (let i = 0; i < 6; i++) { const x = -.35 + i * .14; g.add(fang(w, x, 1.19, .8, .055), fang(w, x + .07, 1.17, .74, .045, true)); } for (const q of [-1, 1]) for (let i = 0; i < 3; i++) g.add(fang(w, q * .39, 1.19, .62 - i * .17, .05));
    mean(g, f, { y: 1.75, z: .2, d: .25, r: .19, iris: '#ffb21a', brow: '#1f4a1e' }); for (let i = 0; i < 4; i++) g.add(cone(dk, .1, .2, 0, 1.9 - i * .3, -.32 - (i ? .2 + (i > 1 ? .06 : 0) : 0), [-.6 - i * .25, 0, 0], 10));
    g.add(tor(y, .44, .05, 0, 1.0, .06, [Math.PI / 2 - .5, 0, 0]), ball(y, .12, 0, .74, .56, 1, 1, .35)); g.add(arm(f, f, -1, .54, .95, .06, .6, .28, .14), arm(f, f, 1, .54, .95, .06, .6, .28, .14)); return g;
  },
  devil() {
    const f = mat('#e2353f'), d = mat('#8f1830'), h = mat('#3a1c2e'), w = mat('#fffdf0'), g = grp();
    g.add(legs(f, h, .2, .2, .12), ball(f, .44, 0, .68, 0, 1, 1, .88), ball(mat('#ff8a72'), .36, 0, .66, .14, .9, .95, .75), ball(f, .62, 0, 1.38, 0, 1.12, .92, .96));
    for (const q of [-1, 1]) { g.add(tube(h, [[q * .3, 1.8, .06], [q * .44, 2.02, .08], [q * .4, 2.24, .12], [q * .28, 2.36, .16]], .075), cone(h, .078, .16, q * .235, 2.41, .175, [0, 0, q * .9]), cone(f, .15, .42, q * .8, 1.5, -.02, [0, 0, -q * 1.25]));
      const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(.3, .5, .85, .5); s.quadraticCurveTo(.72, .3, .78, .08); s.quadraticCurveTo(.6, .14, .5, -.08); s.quadraticCurveTo(.36, .06, .24, -.14); s.quadraticCurveTo(.14, -.04, 0, -.16); const wg = mesh(new THREE.ExtrudeGeometry(s, { depth: .03, bevelEnabled: true, bevelSize: .02, bevelThickness: .02 }), d, q * .18, .95, -.38); wg.scale.x = q; wg.material.side = 2; wg.rotation.y = q * .25; g.add(wg); }
    mean(g, f, { y: 1.47, z: .52, d: .26, r: .165, iris: '#ffe04a', brow: '#3a1c2e' }); g.add(tube(BLK, [[-.3, 1.2, .545], [-.1, 1.12, .6], [.12, 1.13, .6], [.34, 1.27, .53]], .026), fang(w, -.17, 1.1, .6, .045), fang(w, .19, 1.12, .59, .045));
    const t = tube(f, [[0, .45, -.35], [-.4, .32, -.6], [-.78, .55, -.5], [-.76, .95, -.4]], .05); g.add(t, cone(d, .16, .28, -.76, 1.08, -.4, [0, 0, 0], 4)); const R = arm(f, f, 1, .4, .94, .06, .75, .28, .1), tr = grp(cyl(h, .03, .03, 1.5, 0, .05, 0)); for (const x of [-1, 0, 1]) tr.add(cone(h, .05, .34, x * .15, .95 + (x ? 0 : .07), 0, 0, 10)); tr.add(cyl(h, .03, .03, .32, 0, .8, 0, [0, 0, Math.PI / 2])); tr.position.set(0, -.36, .12); tr.rotation.z = -.6; R.add(tr); g.add(arm(f, f, -1, .4, .94, .06, .55, .28, .1), R); return g;
  },
  raccoon() {
    const f = mat('#8d93a3'), l = mat('#eceaf0'), k = mat('#2b2a36'), sk = mat('#b98a55', { roughness: .85, clearcoat: 0 }), g = grp();
    g.add(legs(f, k, .23), ball(f, .52, 0, .68, 0, 1, 1, .9)); for (let i = 0; i < 4; i++) { const yy = 1.0 - i * .19, rr = .52 * Math.sqrt(Math.max(.1, 1 - ((yy - .68) / .52) ** 2)); const t = tor(i % 2 ? k : l, rr + .005, .075, 0, yy, 0, [Math.PI / 2, 0, 0]); t.scale.y = .9; g.add(t); }
    g.add(ball(f, .62, 0, 1.4, 0, 1.14, .88, .94)); for (const q of [-1, 1]) g.add(ball(f, .2, q * .48, 1.86, -.02, 1, 1.1, .6), ball(k, .12, q * .48, 1.86, .08, 1, 1.1, .5), ball(k, .28, q * .27, 1.42, .4, 1.2, .78, .7), ball(l, .16, q * .3, 1.68, .42, 1.5, .4, .55));
    g.add(ball(l, .24, 0, 1.22, .5, 1.1, .72, .82), ball(k, .075, 0, 1.31, .72, 1.3, .85, .8)); mean(g, k, { y: 1.45, z: .565, d: .25, r: .125, iris: '#9fe07a', brow: null, tilt: .4 }); g.add(tube(BLK, [[-.12, 1.17, .69], [.02, 1.13, .71], [.17, 1.2, .67]], .02), fang(mat('#fffdf0'), .09, 1.12, .7, .032));
    const cp = grp(mesh(new THREE.SphereGeometry(.47, 36, 18, 0, 6.283, 0, 1.35), k), tor(k, .44, .07, 0, .1, 0, [Math.PI / 2, 0, 0])); cp.position.set(0, 1.72, -.05); g.add(cp);
    const bag = grp(ball(sk, .5, 0, 0, 0, 1, 1.05, .9), cone(sk, .22, .4, 0, .56, 0), tor(mat('#6d4a26'), .13, .04, 0, .46, 0, [Math.PI / 2, 0, 0]), box(mat('#7ec96a'), .3, .16, .05, .14, .72, .06, .02, [0, 0, .4])); bag.position.set(.66, .82, -.42); bag.rotation.z = -.25; g.add(bag, arm(k, f, -1, .47, .92, .08, .5, .28, .12)); const R = arm(k, f, 1, .47, .92, .08, 1.7, .22, .12); g.add(R);
    for (let i = 0; i < 5; i++) { const a = i * .3; g.add(ball(i % 2 ? k : f, .16 - i * .008, -.2 - Math.sin(a) * .5, .35 + i * .13, -.42 - i * .05)); } return g;
  },
  cyclops() {
    const f = mat('#8a4fd0'), l = mat('#c79bf0'), h = mat('#ffcf5a'), w = mat('#fffdf0'), g = grp();
    g.add(ball(f, .24, -.32, .12, .1, 1, .55, 1.3), ball(f, .24, .32, .12, .1, 1, .55, 1.3)); for (const q of [-1, 1]) for (let i = -1; i < 2; i++) g.add(ball(w, .05, q * .32 + i * .1, .09, .4, 1, .8, 1));
    g.add(lathe(f, [[.02, .1], [.6, .16], [.78, .5], [.76, .95], [.66, 1.4], [.5, 1.75], [.25, 1.93], [.02, 1.97]]), ball(l, .6, 0, .52, .3, .98, .56, .9)); for (const [x, y, z, r] of [[-.5, 1.42, .4, .09], [.56, 1.25, .38, .07], [.42, 1.62, .32, .06], [-.6, 1.1, .42, .06]]) g.add(ball(l, r, x, y, z, 1, 1, .5));
    mean(g, f, { y: 1.42, z: .5, r: .32, iris: '#4fd06a', brow: null, one: true }); for (const q of [-1, 1]) { g.add(tube(h, [[q * .4, 1.75, 0], [q * .62, 1.9, 0], [q * .7, 2.12, .02]], .09), cone(h, .092, .2, q * .72, 2.2, .025, [0, 0, -q * .15])); const b = cap(mat('#4a2380'), .06, .3, q * .19, 1.79, .62, [0, 0, Math.PI / 2 + q * .45]); g.add(b); }
    g.add(ball(mat('#4a1440'), .3, 0, .98, .66, 1.3, .5, .5)); for (const x of [-.24, -.08, .08, .24]) g.add(fang(w, x, 1.05 - Math.abs(x) * .16, .81 - Math.abs(x) * .3, .06)); g.add(fang(w, -.15, .9, .78, .05, true), fang(w, .15, .9, .78, .05, true)); g.add(arm(f, f, -1, .7, 1.05, .08, .5, .34, .14), arm(f, f, 1, .7, 1.05, .08, .5, .34, .14)); return g;
  },
  shark() {
    const f = mat('#4d7fa8', { roughness: .3 }), l = mat('#f2f7fa'), d = mat('#33597a'), w = mat('#ffffff'), g = grp();
    g.add(legs(f, d, .25, .2, .15), lathe(f, [[.02, .2], [.42, .26], [.6, .6], [.66, 1.05], [.62, 1.45], [.42, 1.85], [.16, 2.1], [.02, 2.14]]), ball(l, .56, 0, .62, .2, .97, .72, .88));
    g.add(ball(mat('#7d1f35'), .4, 0, 1.12, .47, 1.12, .52, .62)); for (let i = 0; i < 7; i++) { const x = -.33 + i * .11, k = Math.abs(x); g.add(fang(w, x, 1.23 - k * .24, .69 - k * .36, .055), fang(w, x, 1.0 + k * .26, .69 - k * .36, .05, true)); }
    mean(g, f, { y: 1.52, z: .47, d: .27, r: .135, iris: '#ff5a4a', brow: '#24435e' }); const fin = new THREE.Shape(); fin.moveTo(0, 0); fin.quadraticCurveTo(.1, .5, .5, .72); fin.quadraticCurveTo(.42, .3, .56, -.1); const FG = new THREE.ExtrudeGeometry(fin, { depth: .06, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 4 });
    const a = mesh(FG, d, .03, 1.25, -.5, [0, Math.PI / 2, 0]); g.add(a); const tl = mesh(FG, d, .03, .35, -.45, [0, Math.PI / 2, 0]); tl.scale.setScalar(.8); g.add(tl); for (const q of [-1, 1]) { const m = grp(ball(f, .34, 0, -.28, 0, .36, 1.05, .7)); m.position.set(q * .6, 1.02, .04); m.rotation.z = q * .75; m.name = q < 0 ? 'L' : 'R'; g.add(m); for (let i = 0; i < 3; i++) g.add(box(d, .02, .18, .04, q * (.655 - i * .012), 1.3, -.02 - i * .1, .01, [0, 0, 0])); }
    g.add(box(mat('#ffd9a0'), .24, .09, .02, -.42, 1.72, .33, .01, [0, -.6, .6]), box(mat('#ffd9a0'), .24, .09, .02, -.42, 1.72, .335, .01, [0, -.6, -.6])); return g;
  },
  skull() {
    const w = mat('#f6efdc', { roughness: .45 }), k = mat('#1f1826', { roughness: .4 }), c = mat('#7a1f3a', { side: 2, roughness: .7, clearcoat: 0 }), y = mat('#ffc43a', { metalness: .6, roughness: .25 }), e = mat('#7dffb0', { emissive: '#35ff8a', emissiveIntensity: 1.8 }), g = grp();
    for (const q of [-1, 1]) g.add(cyl(w, .06, .06, .34, q * .2, .3, 0), ball(w, .16, q * .2, .1, .07, .95, .6, 1.35), ball(w, .09, q * .2, .46, 0)); g.add(box(w, .5, .17, .3, 0, .52, 0, .08), cyl(w, .06, .06, .6, 0, .8, 0)); for (let i = 0; i < 3; i++) { const t = tor(w, .3 - Math.abs(i - 1) * .03, .05, 0, .7 + i * .14, 0, [Math.PI / 2, 0, 0]); t.scale.y = .78; g.add(t); }
    const cape = mesh(new THREE.CylinderGeometry(.36, .82, 1.0, 40, 1, true, Math.PI * .62, Math.PI * .76), c, 0, .62, 0); cape.rotation.y = 0; g.add(cape, tor(mat('#fff6ea', { roughness: .95, clearcoat: 0 }), .34, .12, 0, 1.08, -.02, [Math.PI / 2, 0, 0]), ball(y, .08, 0, 1.03, .42));
    g.add(ball(w, .58, 0, 1.55, 0, 1.12, .92, .98), box(w, .62, .28, .5, 0, 1.17, .22, .12)); for (const q of [-1, 1]) { const o = ball(k, .19, q * .25, 1.5, .44, 1.05, .95, .55); o.rotation.z = q * .3; g.add(o, ball(e, .06, q * .23, 1.48, .55), cap(w, .06, .3, q * .27, 1.68, .52, [0, 0, Math.PI / 2 + q * .5])); }
    g.add(cone(k, .065, .13, 0, 1.33, .56, [0, 0, 0], 4)); for (let i = 0; i < 5; i++) g.add(box(k, .025, .17, .04, -.2 + i * .1, 1.14, .465, .01)); g.add(box(k, .52, .025, .04, 0, 1.15, .465, .01));
    const cr = grp(cyl(y, .36, .33, .18, 0, 0, 0)); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .52, x = Math.cos(a) * .31, z = Math.sin(a) * .31; cr.add(cone(y, .1, .28, x, .2, z), ball(mat('#e8384a', { roughness: .1 }), .05, x, .36, z)); } cr.position.set(.04, 2.1, -.02); cr.rotation.z = -.12; g.add(cr);
    for (const q of [-1, 1]) { const a = grp(cyl(w, .05, .05, .34, 0, -.18, 0), ball(w, .08, 0, 0, 0), ball(w, .12, 0, -.42, 0)); a.position.set(q * .42, 1.0, .05); a.rotation.z = q * .75; a.name = q < 0 ? 'L' : 'R'; g.add(a); } return g;
  },
};

export const CAST = [
  { k: 'dragon', n: 'DRAGON C', d: '지금까지의 주인공. 방구와 침이 특기', bg: ['#d9f5df', '#8fd6b0'] },
  { k: 'cat', n: '고양이 요리사', d: '손님 많은 가게의 요리사', bg: ['#ffeccd', '#f8bd7c'] },
  { k: 'penguin', n: '목도리 펭귄', d: '뒤뚱뒤뚱, 미끄럼이 특기', bg: ['#dcefff', '#96c3ee'] },
  { k: 'bear', n: '모자 쓴 곰', d: '힘이 세고 느긋함', bg: ['#fbe6d2', '#dba97e'] },
  { k: 'frog', n: '개구리 왕자', d: '멀리뛰기 선수', bg: ['#f0f9d0', '#b5da7c'] },
  { k: 'octo', n: '머리띠 문어', d: '팔이 여덟, 손이 빠름', bg: ['#ffe2e2', '#f59aa6'] },
  { k: 'robot', n: '꼬마 로봇', d: '표정이 화면에 나옴', bg: ['#d9f4f2', '#86ccd0'] },
  { k: 'astro', n: '꼬마 우주인', d: '둥둥 떠다님', bg: ['#e3e4ff', '#9d9fe0'] },
  { k: 'wizard', n: '견습 마법사', d: '별 지팡이로 마법', bg: ['#ecdfff', '#b392ea'] },
  { k: 'pirate', n: '꼬마 해적', d: '갈고리 손과 안대', bg: ['#fbe9c8', '#e0ab68'] },
  { k: 'ghost', n: '겁 많은 유령', d: '벽을 쏙 통과', bg: ['#e8e2fb', '#a596d8'] },
  { k: 'toast', n: '식빵이', d: '머리 위에 버터 한 조각', bg: ['#fff3cc', '#f2c869'] },
  { k: 'croc', n: '악어 대장', d: '이빨 자랑, 뭐든 한입에', bad: 1, bg: ['#d5dfa8', '#7f9c56'] },
  { k: 'devil', n: '꼬마 악마', d: '삼지창 들고 장난칠 궁리', bad: 1, bg: ['#ffc9b8', '#c25a63'] },
  { k: 'raccoon', n: '도둑 너구리', d: '훔친 돈자루를 멘 도둑', bad: 1, bg: ['#d3d6e2', '#8288a0'] },
  { k: 'cyclops', n: '외눈 괴물', d: '눈 하나로 노려봄', bad: 1, bg: ['#e4d0f7', '#9a72c8'] },
  { k: 'shark', n: '심술 상어', d: '흉터와 두 줄 이빨', bad: 1, bg: ['#c8e0ee', '#6a9cbd'] },
  { k: 'skull', n: '해골 왕', d: '초록 눈빛에 망토와 왕관', bad: 1, bg: ['#d8cfd8', '#83677f'] },
];
const made = {};
export async function loadCast() {
  await new Promise(res => new GLTFLoader().load('models/dino4.glb', gl => {
    const m = gl.scene; m.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.material = new THREE.MeshStandardMaterial({ map: o.material.map, flatShading: true, roughness: .85 }); } });
    m.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(m), k = 2.1 / (b.max.y - b.min.y); m.scale.setScalar(k); m.position.y = -b.min.y * k; made.dragon = grp(m); res();
  }, undefined, e => { console.error(e); made.dragon = MAKE.frog(); res(); }));
}
export const actor = k => made[k] || (made[k] = MAKE[k]());
