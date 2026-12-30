'use strict';
/** 옛집의 살림. 블렌더의 부엌(막대 수도와 물받이 없는 싱크대)과 마당 수도를 지우고 여기서 새로 지음.
 *  나이(age 0~1)가 들수록 타일이 누레지고, 문짝이 처지고, 벽에 물 얼룩과 손때가 늘어남 */
const SALIM = (() => {
  const Kit = SHOES.Kit, TAU = Math.PI * 2, dk = (c, q) => '#' + new THREE.Color(c).multiplyScalar(q).getHexString(), mx = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
  const seed = n => () => (n = (n * 16807) % 2147483647) / 2147483647, N = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n, i));
  const AGE = { e79: 0, e80: .05, e86: .3, e87: .33, e91: .45, e97: .6, e06: .85, e14: .92, e23: 1, e24: 1, e25: 1 };
  // ---------- 모양 만드는 연장 ----------
  /** 모서리가 둥근 상자. 자리는 가운데. o: b 둥글기, r [x, y, z] 돌림(도), ink 선 굵기. col 이 함수면 (x, y, z) 자리로 색을 정함 */
  function box(k, x, y, z, w, d, h, col, o = {}) {
    const b = Math.min(o.b ?? .004, w / 2, d / 2, h / 2), n = b > .0015 ? 2 : 0, g = new THREE.BoxGeometry(1, 1, 1, n * 2 + 1, n * 2 + 1, n * 2 + 1), p = g.attributes.position.array, I = g.index.array, M = new THREE.Matrix4(), S = [w, d, h], ink = o.ink ?? .0022, b0 = k.P.length / 3, d0 = k.iP.length / 3;
    if (o.r) M.makeRotationFromEuler(new THREE.Euler(...o.r.map(rad))); M.setPosition(x, y, z); const v = V3(), nn = V3(), f = typeof col == 'function' ? col : (c => () => c)(new THREE.Color(col).toArray());
    const gn = g.attributes.normal.array;
    for (let i = 0; i < p.length; i += 3) {
      const q = [0, 1, 2].map(j => { const t = Math.round((p[i + j] + .5) * (n * 2 + 1)), H = S[j] / 2; return !n ? p[i + j] * S[j] : t <= n ? -H + b * (1 - Math.cos(t / n * Math.PI / 2)) * 1 : H - b * (1 - Math.cos((n * 2 + 1 - t) / n * Math.PI / 2)); });
      if (n) { const c = q.map((a, j) => clamp(a, -S[j] / 2 + b, S[j] / 2 - b)), e = [0, 1, 2].map(j => { const t = Math.round((p[i + j] + .5) * (n * 2 + 1)); return t < n ? -Math.cos(t / n * Math.PI / 2) : t > n + 1 ? Math.cos((n * 2 + 1 - t) / n * Math.PI / 2) : 0; }), l = Math.hypot(...e) || 1; nn.set(...e.map(a => a / l)); v.set(...c).addScaledVector(nn, b); } else { v.set(...q); nn.set(gn[i], gn[i + 1], gn[i + 2]); }
      const L = v.clone(); if (ink) { const s = n ? nn : V3(Math.sign(v.x), Math.sign(v.y), Math.sign(v.z)); L.addScaledVector(s, ink).applyMatrix4(M); } v.applyMatrix4(M); nn.transformDirection(M); const c = f(v.x, v.y, v.z);
      k.P.push(v.x, v.y, v.z); k.N.push(nn.x, nn.y, nn.z); k.C.push(...c); k.H.push(0, 0, 0, 0); if (ink) { k.iP.push(L.x, L.y, L.z); k.iC.push(...LINE_(c)); }
    }
    for (let i = 0; i < I.length; i += 3) { k.I.push(b0 + I[i], b0 + I[i + 1], b0 + I[i + 2]); if (ink) k.iI.push(d0 + I[i], d0 + I[i + 2], d0 + I[i + 1]); }
    g.dispose();
  }
  /** 돌려 깎은 모양. prof [반지름, 높이]를 아래에서 위로. ax 축 방향, sq 찌그러뜨림 */
  function rev(k, x, y, z, prof, col, o = {}) {
    const n = o.n || 24, A = V3(...(o.ax || [0, 0, 1])).normalize(), X = V3(...(Math.abs(A.z) > .9 ? [1, 0, 0] : [0, 0, 1])).cross(A).normalize(), Y = A.clone().cross(X);
    k.grid(prof.map(([r, h]) => Array.from({ length: n }, (_, i) => { const t = i / n * TAU, c = Math.cos(t) * r * (o.sq || 1), s = Math.sin(t) * r; return [x + X.x * c + Y.x * s + A.x * h, y + X.y * c + Y.y * s + A.y * h, z + X.z * c + Y.z * s + A.z * h]; })), col, { ring: 1, ink: o.ink ?? .0020, flip: o.flip });
  }
  /** 점들을 부드럽게 잇는 관 */
  const tube = (k, pts, r, col, o = {}) => k.cord(new THREE.CatmullRomCurve3(pts.map(p => V3(...p)), !!o.close, 'centripetal').getPoints(o.n || pts.length * 7).slice(0, o.close ? -1 : undefined).map(v => v.toArray()), r, col, { k: o.k || 10, close: o.close, ink: o.ink ?? .0016, up: o.up, r2: o.r2 });
  /** 물체 표면에 붙은 얇은 조각(까진 자리, 스티커). 정면(-y)을 봄 */
  function chip(k, x, y, z, w, h, col, sd, m = 11) { const R = seed(sd), q = Array.from({ length: m }, (_, i) => { const t = i / m * TAU, r = .72 + .4 * R(); return [x + Math.cos(t) * w / 2 * r, y, z + Math.sin(t) * h / 2 * r]; }); k.grid([q.map(() => [x, y, z]), q], col, { ring: 1, ink: 0, flip: 1 }); }
  function mesh(k, own) { const o = new THREE.Group(); for (const { g, k: q } of k.done(1)) { const m = new THREE.Mesh(g, mat(q, false, null, q == 'lit' ? 'prop' : '')); m.castShadow = q == 'lit' && !own; m.receiveShadow = q == 'lit'; o.add(m); } return o; }
  // ---------- 부엌 ----------
  const XL = -.705, XR = .745, YF = 1.07, TOP = .71, BX = [.365, .695, 1.105, 1.395];      // 싱크대 왼쪽과 오른쪽, 앞면, 상판 높이, 물받이 자리
  function kitchen(age, era) {
    const k = new Kit(), R = seed(77), door = mx('#b7cabb', '#bfc1a0', age), wood = '#6b5240', st = mx('#bcc4c9', '#aab0ae', age), late = era == 'e25', y0 = YF;
    const C = c => new THREE.Color(c).toArray(), shade = (c, z0 = .668, d = .085) => { const a = C(c); return (x, y, z) => { const q = clamp((z0 - z) / d, 0, 1), s = .50 + .50 * q * q * (3 - 2 * q), f = clamp((z - .06) / .10, 0, 1), t = s * (.82 + .18 * f); return [a[0] * t, a[1] * t * (.985 + .015 * q), a[2] * t]; }; };      // 상판 밑의 그늘은 색으로 넣어 두어 사람이 앞을 지나도 끊기지 않음
    const W = XR - XL, cx = (XL + XR) / 2;
    box(k, cx, 1.30, .035, W - .02, .36, .07, wood, { b: .002 }); box(k, cx, 1.29, .30, W, .40, .46, shade(dk(door, .86)), { b: .003 });
    N(7, t => box(k, cx, y0 + .012, .53 + t * .14, W, .024, .0215, shade(dk(door, .86)), { b: 0, ink: 0 })); for (const s of [XL + .01, XR - .01]) box(k, s, 1.29, .60, .02, .40, .14, dk(door, .8), { b: 0 });
    const cw = W / 4, edge = dk(door, .62);
    const front = (x, z, w, h, r = 0) => { N(5, (t, i) => i < 5 && 0); box(k, x, y0 - .008, z, w, .018, h, dk(door, 1.04), { b: .005, r: [0, r, 0] }); const a = rad(-r), P = (u, v) => [x + u * Math.cos(a) - v * Math.sin(a), y0 - .0185, z + u * Math.sin(a) + v * Math.cos(a)], m = .026; for (const [p, q] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) k.cord([P(p[0] * (w / 2 - m), p[1] * (h / 2 - m)), P(q[0] * (w / 2 - m), q[1] * (h / 2 - m))], .0030, dk(door, .90), { k: 6, ink: .0007, up: [0, 1, 0] }); };
    const pull = (x, z, v) => { const L = v ? [[x, y0 - .016, z - .045], [x, y0 - .036, z - .034], [x, y0 - .038, z], [x, y0 - .036, z + .034], [x, y0 - .016, z + .045]] : [[x - .045, y0 - .016, z], [x - .034, y0 - .036, z], [x, y0 - .038, z], [x + .034, y0 - .036, z], [x + .045, y0 - .016, z]]; tube(k, L, .0058, '#9a9484', { up: v ? [1, 0, 0] : [0, 0, 1] }); for (const p of [L[0], L[4]]) rev(k, p[0], y0 - .0165, p[2], [[.0105, 0], [.0095, .004], [0, .005]], '#8a8474', { ax: [0, -1, 0], n: 12, ink: .0010 }); };
    front(XL + cw * .5, .355, cw - .016, .50); pull(XL + cw - .045, .52, 1);
    for (const [z, h] of [[.538, .134], [.390, .144], [.196, .182]]) { front(XL + cw * 1.5, z, cw - .016, h); pull(XL + cw * 1.5, z + .008, 0); }
    front(XL + cw * 2.5, .355 - age * .004, cw - .016, .50, age * 1.1); pull(XL + cw * 3 - .040, .52, 1); front(XL + cw * 3.5, .355, cw - .016, .50); pull(XL + cw * 3 + .042, .52, 1);
    if (age > .25) { const Y = y0 - .0178, ply = '#a58a66', L = [[XL + .032, .118, .050, .030], [XL + cw * 3 - .035, .115, .060, .036], [XR - .034, .592, .034, .020], [XL + cw * 1.5 + .12, .115, .046, .022], [XL + cw * 2.5 - .13, .116, .030, .018], [XL + cw - .030, .590, .028, .016]]; L.slice(0, Math.round(L.length * age)).forEach(([x, z, w, h], i) => { chip(k, x, Y, z, w, h, ply, 31 + i * 7); chip(k, x + .003, Y - .0004, z - .002, w * .62, h * .55, dk(ply, .72), 91 + i * 5); });
      // 아이들이 붙인 꽃 스티커. 반쯤 닳음
      for (const [x, z, c, s] of [[XL + cw * .5 - .06, .46, '#c98d86', .013], [XL + cw * .5 + .01, .425, '#d3b26a', .010]]) { for (let i = 0; i < (age > .9 ? 4 : 5); i++) { const a = i / 5 * TAU + .3; chip(k, x + Math.cos(a) * s, Y - .0002, z + Math.sin(a) * s, s * 1.35, s * 1.35, mx(c, door, age * .45), 8 + i, 12); } chip(k, x, Y - .0006, z, s, s, mx('#f1e6c4', door, age * .3), 3, 12); } }
    // 상판: 앞턱과 뒤턱이 있는 스테인리스. 물받이 자리를 비워 둠
    const zt = TOP - .018, slab = (a, b, c, d) => box(k, (a + b) / 2, (c + d) / 2, zt, b - a, d - c, .036, st, { b: 0 });
    slab(XL - .012, BX[0], 1.045, 1.495); slab(BX[1], XR + .008, 1.045, 1.495); slab(BX[0], BX[1], 1.045, BX[2]); slab(BX[0], BX[1], BX[3], 1.495);
    box(k, cx - .002, 1.043, TOP - .019, W + .026, .020, .046, dk(st, 1.08), { b: .007 }); box(k, cx - .002, 1.486, TOP + .012, W + .020, .018, .030, st, { b: .004 });
    for (let i = 0; i < 6; i++) box(k, .125 + i * .036, 1.25, TOP + .0012, .010, .25, .0030, dk(st, 1.07), { b: .0014, ink: 0 });      // 물 빠지는 골
    const ring = (g, z, e = 9) => Array.from({ length: 56 }, (_, i) => { const t = i / 56 * TAU, c = Math.cos(t), s = Math.sin(t); return [(BX[0] + BX[1]) / 2 + Math.sign(c) * Math.abs(c) ** (2 / e) * ((BX[1] - BX[0]) / 2 + g), (BX[2] + BX[3]) / 2 + Math.sign(s) * Math.abs(s) ** (2 / e) * ((BX[3] - BX[2]) / 2 + g), z]; });
    const rows = [ring(.016, TOP + .0004, 14), ring(.013, TOP + .0042, 14), ring(.004, TOP + .0046, 13), ring(-.004, TOP - .002, 10), ring(-.007, TOP - .020, 9), ring(-.011, TOP - .080, 8), ring(-.016, TOP - .128, 7), ring(-.030, TOP - .146, 6), ring(-.080, TOP - .150, 4), ring(-.125, TOP - .153, 2.4)], cS = C(st), deep = [1.10, 1.14, 1.10, .90, .74, .60, .54, .62, .70, .66];
    k.grid(rows, j => cS.map(v => v * deep[Math.min(9, j)]), { ring: 1, ink: 0 }); const dx = (BX[0] + BX[1]) / 2, dy = (BX[2] + BX[3]) / 2, dz = TOP - .1535;
    k.grid([ring(-.125, dz + .0006, 2.4), ring(-.144, dz + .0002, 2)], dk(st, .66), { ring: 1, ink: 0 }); rev(k, dx, dy, dz, [[.036, 0], [.034, .004], [.027, .0045], [.026, .001], [0, .001]], dk(st, .95), { ink: .001 }); for (let i = 0; i < 7; i++) { const a = i / 6 * TAU, r = i < 6 ? .016 : 0; rev(k, dx + Math.cos(a) * r, dy + Math.sin(a) * r, dz + .0014, [[.0040, 0], [0, .0004]], '#2f2d2c', { ink: 0, n: 8 }); }
    // 벽 타일. 하나는 떨어져 나가고 하나는 다른 것으로 갈아 붙임
    const TX = .0765, nx = 20, nz = 6, x0 = -.752, z0 = .742; box(k, x0 + nx * TX / 2, 1.492, z0 + nz * TX / 2, nx * TX + .008, .016, nz * TX + .008, mx('#d8d3c6', '#a69a83', age), { b: 0 });
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const id = j * nx + i, x = x0 + (i + .5) * TX, z = z0 + (j + .5) * TX; if (age > .5 && id == 4 * nx + 13) { chip(k, x, 1.4836, z, .066, .062, '#8f8472', 5); continue; } const swap = age > .4 && id == 2 * nx + 9; box(k, x, 1.481, z, TX - .0044, .008, TX - .0044, swap ? '#b9c6cf' : mx('#efeee6', '#ddd2b4', clamp(age * (.55 + R() * .6), 0, 1)), { b: .0018, ink: 0 }); }
    if (age > .5) for (const [x, z, L] of [[-.10, 1.13, [[0, 0], [.018, -.022], [.014, -.044], [.034, -.066]]], [.655, .86, [[0, 0], [-.020, .020], [-.030, .046]]]]) k.cord(L.map(([a, b]) => [x + a, 1.4766, z + b]), .0008, '#7a6e5c', { k: 4, ink: 0, up: [0, 1, 0] });
    // 벽에 붙은 수도: 더운물 찬물 손잡이, 굽은 목, 끝에 끼운 고무 호스
    const fx = .53, fy = 1.476, fz = .915, cr = mx('#c4ccd0', '#aeb1aa', age), Yn = [0, -1, 0];
    for (const [s, c] of [[-1, '#b5483c'], [1, '#3f6d9a']]) { const x = fx + s * .062; rev(k, x, fy, fz, [[.026, 0], [.024, .007], [.014, .010], [.013, .042]], cr, { ax: Yn, n: 20 }); rev(k, x, fy - .042, fz - .012, [[.0165, 0], [.0175, .010], [.0145, .026], [.0100, .032], [.0085, .046]], cr, { n: 18 }); const hz = fz + .040; for (let a = 0; a < 4; a++) { const t = a * Math.PI / 2 + .5 + s * .3; k.cord([[x, fy - .042, hz], [x + Math.cos(t) * .017, fy - .042 + Math.sin(t) * .017, hz + .001], [x + Math.cos(t) * .026, fy - .042 + Math.sin(t) * .026, hz]], .0058, cr, { k: 8, r2: .0048 }); } rev(k, x, fy - .042, hz - .004, [[.0105, 0], [.0100, .010], [0, .013]], c, { n: 16, ink: .0010 }); }
    k.cord([[fx - .062, fy - .042, fz - .002], [fx, fy - .042, fz - .002], [fx + .062, fy - .042, fz - .002]], .0100, cr, { k: 12 }); rev(k, fx, fy - .042, fz - .018, [[.013, 0], [.0155, .006], [.0155, .026], [.011, .034]], cr, { n: 18 });
    tube(k, [[fx, fy - .042, fz + .010], [fx, fy - .046, fz + .070], [fx - .004, fy - .085, fz + .112], [fx - .010, fy - .145, fz + .104], [fx - .014, fy - .178, fz + .056], [fx - .015, fy - .183, fz + .020]], .0088, cr, { n: 40, k: 12 });
    const hx = fx - .015, hy = fy - .183; for (let i = 0; i < 9; i++) rev(k, hx, hy, fz - .050 + i * .0082, [[.0098, 0], [.0118, .0025], [.0118, .0055], [.0098, .0082]], mx('#8fb7bd', '#a5b0a0', age), { n: 14, ink: i % 9 ? 0 : .001 });
    // 가스대: 두 구, 받침살, 앞의 손잡이 두 개
    const gx = -.425, gy = 1.215, en = mx('#c9d0cc', '#b7b19c', age), iron = '#34302e'; for (const a of [-1, 1]) for (const b of [-1, 1]) rev(k, gx + a * .21, gy + b * .12, TOP, [[.013, 0], [.013, .012]], iron, { n: 10, ink: 0 });
    box(k, gx, gy, TOP + .036, .500, .305, .050, en, { b: .010 }); box(k, gx, gy + .010, TOP + .0625, .478, .270, .010, dk(st, 1.02), { b: .004 }); box(k, gx, gy - .154, TOP + .036, .46, .006, .036, dk(en, .72), { b: .002, ink: .001 });
    for (const s of [-1, 1]) {
      const bx = gx + s * .128, by = gy + .012, bz = TOP + .0672; rev(k, bx, by, bz, [[.088, 0], [.085, .0045], [.070, .0050], [.052, -.0010], [.030, .0010]], mx('#a9aba6', '#7d7264', age), { n: 32, ink: .0010 }); rev(k, bx, by, bz, [[.030, 0], [.030, .009], [.036, .011], [.036, .015], [.024, .018], [0, .0185]], '#6d5f48', { n: 24, ink: .0012 });
      for (let a = 0; a < 4; a++) { const t = a * Math.PI / 2 + .785, c = Math.cos(t), q = Math.sin(t); k.cord([[bx + c * .084, by + q * .084, bz + .002], [bx + c * .082, by + q * .082, bz + .020], [bx + c * .060, by + q * .060, bz + .0235], [bx + c * .024, by + q * .024, bz + .0225]], .0044, iron, { k: 7, ink: .0010 }); } k.cord(Array.from({ length: 28 }, (_, i) => { const t = i / 28 * TAU; return [bx + Math.cos(t) * .083, by + Math.sin(t) * .083, bz + .0065]; }), .0036, iron, { k: 7, close: 1, ink: .0008 });
      rev(k, gx + s * .145, gy - .156, TOP + .036, [[.0195, 0], [.0195, .006], [.0165, .010], [.0155, .022], [0, .0235]], '#e6dfca', { ax: Yn, n: 22, ink: .0012 }); box(k, gx + s * .145, gy - .182, TOP + .036, .0065, .010, .033, '#efe8d4', { b: .002, r: [0, s * 8, 0], ink: .0010 }); box(k, gx + s * .145, gy - .1875, TOP + .046, .0022, .001, .010, '#b5483c', { b: 0, ink: 0 });
    }
    // 양은 주전자
    const px = gx + .128, py = gy + .012, pz = TOP + .092, br = mx('#d9b843', '#c2a045', age); rev(k, px, py, pz, [[0, 0], [.068, 0], [.080, .007], [.090, .026], [.091, .044], [.083, .066], [.062, .086], [.046, .092]], br, { n: 34 }); rev(k, px, py, pz + .092, [[.049, 0], [.048, .004], [.038, .012], [.018, .018], [.008, .020]], dk(br, 1.08), { n: 28, ink: .0014 }); rev(k, px, py, pz + .111, [[.006, 0], [.006, .005], [.012, .011], [.010, .018], [0, .021]], iron, { n: 14, ink: .001 });
    k.grid(N(8, t => { const a = .42 * t, c = [px + .078 + t * .066, pz + .036 + t * t * .056 + t * .010], r = lerp(.024, .0098, t ** .7); return Array.from({ length: 14 }, (_, i) => { const q = i / 14 * TAU; return [c[0] - Math.sin(a + .7) * Math.cos(q) * r, py + Math.sin(q) * r * .9, c[1] + Math.cos(a + .7) * Math.cos(q) * r]; }); }), br, { ring: 1, ink: .0018, flip: 1 });
    for (const s of [-1, 1]) rev(k, px + s * .064, py, pz + .080, [[.008, 0], [.007, .012], [0, .015]], dk(br, .8), { n: 10, ink: .001 }); tube(k, [[px - .064, py, pz + .088], [px - .069, py, pz + .130], [px - .040, py, pz + .172], [px + .040, py, pz + .172], [px + .069, py, pz + .130], [px + .064, py, pz + .088]], .0045, dk(st, .85), { n: 34, k: 8, up: [0, 1, 0] }); k.cord(N(8, t => [px - .036 + t * .072, py, pz + .1745 + Math.sin(t * Math.PI) * .003]), .0088, iron, { k: 10, up: [0, 1, 0] });
    // 가스관과 중간 밸브, 주황 호스
    const vx = -.735, vy = 1.462, ye = mx('#d6b23f', '#b79a48', age); rev(k, vx, 1.476, 1.17, [[.020, 0], [.018, .006], [.009, .007], [.009, .012]], ye, { ax: Yn, n: 16 }); tube(k, [[vx, 1.468, 1.17], [vx, vy, 1.160], [vx, vy, 1.10], [vx, vy, .985]], .0085, ye, { n: 24 }); box(k, vx, vy, .975, .026, .026, .040, '#b48f4e', { b: .006 }); rev(k, vx, vy - .012, .975, [[.007, 0], [.007, .010]], '#8f8d84', { ax: Yn, n: 10 }); box(k, vx + .014, vy - .025, .975, .050, .007, .013, '#b5483c', { b: .003 });
    tube(k, [[vx, vy, .957], [vx, vy, .900], [vx + .008, vy - .012, .820], [vx + .030, vy - .030, .752], [vx + .085, vy - .045, .738], [vx + .150, 1.362, .744]], .0082, mx('#d08a4a', '#b0764a', age), { n: 50 }); box(k, vx + .001, vy + .004, 1.06, .026, .022, .010, '#9a9484', { b: .002, ink: .001 });
    const kk = new Kit(); {
    // 선반 밑의 걸이와 조리 도구
    const ry = 1.415, rz = 1.268, me = dk(st, .92); kk.cord([[-.40, ry, rz], [0, ry, rz], [.345, ry, rz]], .0045, me, { k: 8 }); for (const x of [-.385, .33]) kk.cord([[x, ry, rz], [x, ry + .004, 1.312]], .0038, me, { k: 7 });
    const hook = x => kk.cord([[x, ry + .006, rz + .003], [x, ry, rz + .0065], [x, ry - .007, rz], [x, ry - .006, rz - .014], [x, ry - .011, rz - .018]], .0018, me, { k: 5, ink: .0007 }), stick = (x, l, c = '#5a3f2f') => { hook(x); kk.cord([[x, ry - .008, rz - .012], [x, ry - .010, rz - .075]], .0062, c, { k: 8, r2: .0045 }); kk.cord([[x, ry - .010, rz - .070], [x + .001, ry - .010, rz - l]], .0030, me, { k: 7 }); };
    stick(-.02, .160); rev(kk, -.018, ry - .014, rz - .196, [[0, -.002], [.016, .002], [.028, .014], [.031, .028], [.029, .028], [.025, .016], [.012, .006], [0, .004]], me, { ax: [0, -.45, .9], n: 22 });
    if (!late) { stick(.10, .150); box(kk, .101, ry - .011, rz - .182, .058, .0028, .068, me, { b: .001 }); for (const d of [-.014, 0, .014]) box(kk, .101 + d, ry - .0130, rz - .184, .005, .0010, .040, '#4b4a48', { b: 0, ink: 0 }); hook(.22); kk.cord([[.22, ry - .009, rz - .016], [.22, ry - .010, rz - .060]], .0040, me, { k: 7 }); kk.cord(Array.from({ length: 28 }, (_, i) => { const t = i / 28 * TAU; return [.22 + Math.cos(t) * .044, ry - .012, rz - .104 + Math.sin(t) * .044]; }), .0034, me, { k: 7, close: 1, up: [0, 1, 0] }); rev(kk, .22, ry - .012, rz - .104, [[.043, 0], [.036, .012], [.020, .022], [0, .026]], '#a9a79c', { ax: [0, 1, 0], n: 24, ink: 0 }); }
    }
    // 그릇 말리는 틀
    const wx = .11, wy = 1.405, wc = mx('#d5d8d6', '#b9b7a6', age), hz = TOP + .012; for (const y of [wy - .052, wy + .052]) { k.cord([[wx - .125, y, hz], [wx, y, hz], [wx + .125, y, hz]], .0030, wc, { k: 6, ink: .0009 }); k.cord([[wx - .125, y, hz + .062], [wx, y, hz + .062], [wx + .125, y, hz + .062]], .0030, wc, { k: 6, ink: .0009 }); } for (let i = 0; i < 10; i++) { const x = wx - .125 + i * .0278; k.cord([[x, wy - .052, hz + .062], [x, wy - .050, hz], [x, wy + .050, hz], [x, wy + .052, hz + .062]], .0020, wc, { k: 5, ink: .0007 }); }
    if (!late) { for (const [i, r, c] of [[0, .076, '#f1ece0'], [1, .076, '#ece6d8'], [2, .068, '#dfe7ea'], [3, .060, '#f1ece0']]) rev(k, wx - .098 + i * .028, wy, hz + .010 + r, [[0, .003], [r * .55, .002], [r * .66, .003], [r, .011], [r * .99, .0135], [r * .62, .006], [0, .006]], c, { ax: [.96, 0, .26], n: 30, ink: .0012 }); for (const [x, c] of [[wx + .055, '#eee8da'], [wx + .098, '#e2dccb']]) rev(k, x, wy - .005, hz + .006, [[.048, 0], [.047, .010], [.036, .034], [.020, .040], [.019, .046], [0, .046]], c, { n: 26, sq: .62, ink: .0014 });
      // 나무 도마와 세제, 물에 담긴 바가지
      box(k, -.105, 1.462, TOP + .118, .150, .014, .220, '#b98d5c', { b: .006, r: [-5, 0, 0] }); rev(k, -.105, 1.4445, TOP + .205, [[.008, 0], [0, .0006]], '#5d4430', { ax: Yn, n: 12, ink: 0 }); }
    if (!late) { const m = '#c25a4a', g = [dx - .045, dy - .030, TOP - .140]; rev(k, ...g, [[0, 0], [.040, 0], [.056, .012], [.066, .044], [.069, .058], [.065, .058], [.060, .042], [.050, .014], [0, .006]], m, { n: 28 }); box(k, g[0] - .095, g[1] + .012, g[2] + .060, .070, .022, .008, m, { b: .003, r: [0, 8, -8] }); }
    const sx = .325, sy = 1.448; rev(k, sx, sy, TOP + .002, [[0, 0], [.024, 0], [.027, .004], [.027, .085], [.022, .100], [.010, .110], [.010, .118]], mx('#a7bf5a', '#a5ad62', age), { n: 22, sq: .75 }); rev(k, sx, sy, TOP + .118, [[.012, 0], [.012, .014], [.005, .018], [.005, .028], [0, .029]], '#efe9da', { n: 14 }); box(k, sx, sy - .0275, TOP + .050, .030, .0014, .036, '#f1ead6', { b: 0, ink: 0 });
    rev(k, .728, 1.415, TOP + .002, [[0, 0], [.014, .002], [.021, .012], [.019, .024], [.008, .031], [0, .032]], '#4f8a5a', { n: 16, sq: .8 });      // 수세미
    if (era != 'e79' && era != 'e80') { gloves(k, .62, late); }
    towel(k, XL + cw * 1.5, .546, mx('#d8b7a6', '#bfae98', age));
    const o = mesh(k); o.add(mesh(kk, 1)); return o;
  }
  /** 앞턱에 널어 둔 고무장갑 */
  function gloves(k, x, one) {
    const c = '#d88a92', y = 1.026; (one ? [[0, 0]] : [[-.036, 0], [.036, .012]]).forEach(([dx, d], j) => {
      const X = x + dx, T = .738 - d, el = (z, w, t, sx = 0) => Array.from({ length: 16 }, (_, i) => { const a = i / 16 * TAU; return [X + sx + Math.cos(a) * w, y + (z > .71 ? .012 : 0) + Math.sin(a) * t, z]; });
      k.grid([el(T - .168, .010, .004), el(T - .160, .029, .009), el(T - .130, .031, .011), el(T - .105, .026, .010), el(T - .080, .025, .010), el(T - .040, .030, .011), el(T - .004, .033, .011), el(T, .035, .012)], c, { ring: 1, ink: .0016 }); k.grid([el(T, .033, .010), el(T - .010, .010, .003)], dk(c, .55), { ring: 1, ink: 0 }); k.cord(el(T, .034, .0115), .0022, dk(c, .9), { close: 1, k: 6, ink: .0006 });
      const s = j ? -1 : 1; [[-.021, .040, .0068], [-.007, .054, .0074], [.008, .050, .0072], [.022, .036, .0064]].forEach(([u, l, r]) => k.cord([[X + u * s, y, T - .150], [X + u * s * 1.05, y - .003, T - .160 - l * .5], [X + u * s * 1.12, y - .002, T - .160 - l], [X + u * s * 1.12, y - .001, T - .164 - l]], r, c, { k: 9, r2: r * .72, up: [0, 1, 0], ink: .0013 })); k.cord([[X - .024 * s, y, T - .122], [X - .043 * s, y - .003, T - .140], [X - .050 * s, y - .003, T - .165]], .0078, c, { k: 9, r2: .0058, up: [0, 1, 0], ink: .0013 });
    });
  }
  /** 서랍 손잡이에 걸친 행주 */
  function towel(k, x, z, c) { const y = 1.030, w = .062, f = (u, v, s) => [x + (u - .5) * w * 2 * (1 - .06 * v) + Math.sin(v * 5 + u * 3) * .002, y - s * (.0045 + .0050 * Math.sin(u * 15 + v * 1.6) * (.35 + v)) - .002, z + .006 - v * (s > 0 ? .150 : .105)], cc = new THREE.Color(c).toArray(), bn = new THREE.Color('#a85f52').toArray(); k.grid([...N(10, v => N(26, u => f(u, 1 - v, -1))), ...N(14, v => N(26, u => f(u, v, 1)))], (j, i) => j > 20 && j < 23 ? bn : cc, { ink: .0014, flip: 1 }); }
  // ---------- 마당 수돗가 ----------
  function tap(age, era) {
    const k = new Kit(), g = -.25, cold = ['e25', 'e97'].includes(era), con = mx('#a9a69c', '#948f82', age), x = -2.4, y = -4.0, w = .50, d = .37;
    box(k, x, y, g + .030, w * 2, d * 2, .060, dk(con, .92), { b: .010 }); for (const [a, b, p, q] of [[0, -1, w * 2, .07], [0, 1, w * 2, .07], [-1, 0, .07, d * 2 - .12], [1, 0, .07, d * 2 - .12]]) box(k, x + a * (w - .035), y + b * (d - .035), g + .072, p, q, .064, con, { b: .012 });      // 턱
    rev(k, x + .28, y - .20, g + .0606, [[.040, 0], [.038, .003], [0, .003]], '#5b5f60', { n: 20, ink: .001 }); for (let i = -2; i < 3; i++) box(k, x + .28 + i * .014, y - .20, g + .0645, .005, Math.sqrt(.034 ** 2 - (i * .014) ** 2) * 2, .001, '#26282a', { b: 0, ink: 0 });
    const px = x - .02, py = y + .20, pi = mx('#8d9596', '#7d7566', age); box(k, px, py, g + .30, .115, .115, .50, dk(con, 1.06), { b: .012 }); rev(k, px, py, g + .54, [[.019, 0], [.019, .150], [.024, .152], [.024, .186], [.017, .192], [.017, .240]], pi, { n: 18 });
    const tz = g + .715, br = mx('#b99a5a', '#8f7b52', age); rev(k, px, py, tz, [[.019, 0], [.019, .050], [.022, .052], [.022, .070]], br, { ax: [0, -1, 0], n: 18 }); tube(k, [[px, py - .066, tz], [px, py - .102, tz], [px, py - .128, tz - .010], [px, py - .134, tz - .038], [px, py - .134, tz - .056]], .0135, br, { n: 26, k: 12 }); rev(k, px, py - .134, tz - .064, [[.0165, 0], [.0165, .014]], br, { n: 16 }); rev(k, px, py - .092, tz + .010, [[.0125, 0], [.0115, .018], [.007, .022], [.007, .040]], br, { n: 14 });
    for (let a = 0; a < 4; a++) { const t = a * Math.PI / 2 + .4; k.cord([[px, py - .092, tz + .050], [px + Math.cos(t) * .018, py - .092 + Math.sin(t) * .018, tz + .051], [px + Math.cos(t) * .031, py - .092 + Math.sin(t) * .031, tz + .050]], .0070, '#a8443a', { k: 8, r2: .0055 }); }
    if (cold) { const rag = ['#8a7f98', '#a58e7a']; for (let i = 0; i < 9; i++) { const z = g + .555 + i * .0195; k.cord(Array.from({ length: 22 }, (_, j) => { const t = j / 22 * TAU; return [px + Math.cos(t) * (.034 + .004 * Math.sin(i * 2.1 + t * 2)), py + Math.sin(t) * (.034 + .004 * Math.cos(i * 1.3 + t * 3)), z + Math.sin(t + i) * .007]; }), .0135, rag[i % 3 ? 0 : 1], { close: 1, k: 8 }); } for (const s of [-1, 1]) tube(k, [[px, py - .046, g + .650], [px + s * .022, py - .056, g + .640], [px + s * .040, py - .052, g + .600], [px + s * .036, py - .050, g + .565]], .0085, rag[1], { r2: .004 }); rev(k, px, py - .046, g + .640, [[0, -.013], [.013, -.005], [.013, .006], [0, .014]], rag[1], { n: 12 }); }      // 얼지 말라고 감은 헌 옷
    const bx = x - .02, by = y - .055, red = mx('#b4513f', '#a65a48', age), up = cold; if (up) rev(k, x - .30, y + .10, g + .062, [[.190, 0], [.196, .004], [.196, .014], [.176, .024], [.150, .118], [.140, .126], [0, .128]], red, { n: 40 }); else { rev(k, bx, by, g + .062, [[0, 0], [.138, 0], [.150, .006], [.178, .104], [.198, .114], [.198, .124], [.190, .126], [.170, .112], [.142, .014], [0, .010]], red, { n: 40 }); rev(k, bx, by, g + .062, [[.163, .078], [0, .0785]], '#8fb4bb', { n: 36, ink: 0 }); }      // 고무 대야. 겨울에는 엎어 둠
    if (!cold) { const q = [x + .30, y + .16, g + .062]; rev(k, ...q, [[0, 0], [.052, 0], [.072, .018], [.082, .060], [.078, .060], [.066, .018], [0, .008]], '#d2b04c', { n: 28 }); box(k, q[0] + .105, q[1], q[2] + .058, .075, .024, .010, '#d2b04c', { b: .003, r: [0, -6, 0] }); }
    return mesh(k);
  }
  // ---------- 벽에 붙은 것들 ----------
  function fittings(age, era) {
    const k = new Kit(), pl = mx('#eee9da', '#d6c79f', age), Y = 1.498;
    const plate = (x, z, w, h) => box(k, x, Y - .005, z, w, .010, h, pl, { b: .004, ink: .0014 }), socket = (x, z, n = 2) => { plate(x, z, .072 * n * .92, .074); for (let i = 0; i < n; i++) { const X = x + (i - (n - 1) / 2) * .060; rev(k, X, Y - .0098, z, [[.0225, 0], [.0215, .0016], [.0190, .0016], [.0185, .0004], [0, .0004]], dk(pl, .92), { ax: [0, -1, 0], n: 20, ink: .0006 }); for (const s of [-1, 1]) rev(k, X + s * .0085, Y - .0104, z, [[.0028, 0], [0, .0002]], '#3a332c', { ax: [0, -1, 0], n: 8, ink: 0 }); } };
    const sw = (y, z, X, s) => { box(k, X + s * .005, y, z, .010, .072, .112, pl, { b: .004, ink: .0014 }); for (const d of [-1, 1]) box(k, X + s * .011, y, z + d * .022, .007, .034, .030, dk(pl, .97), { b: .002, r: [0, d * 7, 0], ink: .0008 }); box(k, X + s * .004, y, (z + .056 + 2.25) / 2, .008, .014, 2.25 - z - .056, dk(pl, .95), { b: .002, ink: .0009 }); };      // 스위치와 겉으로 드러난 전선 덮개
    sw(.36, 1.12, -2.581, 1); sw(-1.02, 1.12, -2.699, -1); sw(-1.36, 1.12, -9.181, 1);
    socket(-.885, .36); socket(-3.32, .30); socket(-6.62, .30); if (age > .5) { const x = 1.60; box(k, x, Y - .012, 1.28, .088, .024, .124, pl, { b: .006 }); rev(k, x, Y - .024, 1.262, [[.026, 0], [.025, .008], [0, .010]], dk(pl, .9), { ax: [0, -1, 0], n: 22, ink: .001 }); box(k, x, Y - .0345, 1.274, .003, .001, .014, '#b5483c', { b: 0, ink: 0 }); box(k, x, Y - .0242, 1.322, .050, .001, .014, '#5b5548', { b: 0, ink: 0 }); rev(k, x + .032, Y - .0242, 1.302, [[.003, 0], [0, .001]], '#c9503f', { ax: [0, -1, 0], n: 8, ink: 0 }); box(k, x, Y - .004, 1.79, .013, .008, .89, dk(pl, .95), { b: .002, ink: .0009 }); }      // 보일러 조절기
    if (era == 'e25') for (const [x, z] of [[-.92, 1.632], [-5.2, 1.792]]) { k.cord([[x, Y, z], [x, Y - .012, z + .001], [x, Y - .018, z + .004]], .0016, '#6d6258', { k: 6, ink: .0006 }); }      // 달력과 액자를 걸었던 못
    return mesh(k, 1);
  }
  // ---------- 얼룩: 밑의 색에 곱해지는 그림 ----------
  const paint = {
    /** 물이 스민 자국. 가장자리가 진함 */
    damp(x, R, a) { const ph = R() * 9; for (const [q, f, e] of [[1, .20, .30], [.74, .10, .13], [.46, .08, .08]]) { const P = Array.from({ length: 72 }, (_, i) => { const t = i / 72 * TAU, u = 104 * q * (.80 + .13 * Math.sin(t * 2 + ph + q * 2) + .07 * Math.sin(t * 5 + ph * 2) + .035 * Math.sin(t * 11 + q * 7)); return [128 + Math.cos(t) * u * 1.08, 112 + Math.sin(t) * u * .92]; }); x.beginPath(); P.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p)); x.closePath(); x.filter = 'blur(7px)'; x.fillStyle = `rgba(176,140,84,${f * a})`; x.fill(); x.filter = 'blur(2px)'; x.strokeStyle = `rgba(140,98,48,${e * a})`; x.lineWidth = 2.4; x.stroke(); } x.filter = 'none'; },
    /** 위에서 흘러내린 자국 */
    drip(x, R, a) { x.filter = 'blur(2px)'; for (let i = 0; i < 16; i++) { const X = 26 + R() * 204, l = 60 + R() * 170, w = 2 + R() * 7, g = x.createLinearGradient(0, 8, 0, l); g.addColorStop(0, `rgba(120,88,52,${.24 * a})`); g.addColorStop(1, 'rgba(120,88,52,0)'); x.fillStyle = g; x.fillRect(X, 10, w, l); } x.filter = 'none'; },
    /** 가스대 위의 그을음과 기름때 */
    soot(x, R, a) { for (let i = 0; i < 9; i++) { const X = 128 + (R() - .5) * 90, Y = 200 - i * 17, r = 46 + R() * 34, g = x.createRadialGradient(X, Y, 2, X, Y, r); g.addColorStop(0, `rgba(112,82,46,${.13 * a})`); g.addColorStop(1, 'rgba(112,82,46,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); } for (let i = 0; i < 46; i++) { x.fillStyle = `rgba(110,74,34,${(.12 + R() * .28) * a})`; x.beginPath(); x.arc(40 + R() * 176, 90 + R() * 150, .8 + R() * 2.2, 0, TAU); x.fill(); } },
    /** 손때와 발길에 닳은 자국 */
    grime(x, R, a) { for (let i = 0; i < 22; i++) { const X = 128 + (R() + R() - 1) * 92, Y = 128 + (R() + R() - 1) * 92, r = 16 + R() * 34, q = Math.min(r, X - 2, Y - 2, 254 - X, 254 - Y), g = x.createRadialGradient(X, Y, 1, X, Y, Math.max(3, q)); g.addColorStop(0, `rgba(96,72,46,${.13 * a})`); g.addColorStop(1, 'rgba(96,72,46,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); } },
    scuff(x, R, a) { x.filter = 'blur(.7px)'; for (let i = 0; i < 40; i++) { const X = 30 + R() * 190, Y = 40 + R() * 170, l = 8 + R() * 34, t = (R() - .5) * .9; x.strokeStyle = `rgba(74,50,30,${(.08 + R() * .16) * a})`; x.lineWidth = .8 + R() * 1.8; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + l * .5, Y + t * 8 + 3, X + l, Y + t * l); x.stroke(); } x.filter = 'none'; paint.grime(x, R, a * .7); },
    /** 달력을 떼어 낸 자리: 둘레만 누렇고 안은 옛 벽지 그대로 */
    ghost(x, R, a) { x.filter = 'blur(13px)'; x.fillStyle = `rgba(150,120,76,${.30 * a})`; x.fillRect(42, 32, 172, 192); x.filter = 'blur(1.2px)'; x.fillStyle = '#fff'; x.fillRect(66, 54, 124, 148); x.filter = 'none'; },
    /** 벽지 이음새가 들뜬 자국 */
    seam(x, R, a) { x.filter = 'blur(1.2px)'; let X = 128; x.beginPath(); x.moveTo(X, 0); for (let y = 0; y < 257; y += 16) x.lineTo(X + (R() - .5) * 3, y); x.strokeStyle = `rgba(110,84,50,${.34 * a})`; x.lineWidth = 2; x.stroke(); x.filter = 'blur(6px)'; x.strokeStyle = `rgba(120,96,62,${.20 * a})`; x.lineWidth = 14; x.stroke(); x.filter = 'none'; const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#fff'); g.addColorStop(.2, '#fff0'); g.addColorStop(.75, '#fff0'); g.addColorStop(1, '#fff'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); },
  };
  const DM = {}, dm = (n, a, s) => DM[n + a + s] ??= (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 256); paint[n](x, seed(s * 131 + 7), a); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.MeshBasicMaterial({ map: t, blending: THREE.MultiplyBlending, transparent: true, depthWrite: false, fog: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); })();
  /** 자리: [그림, x, y, z, 너비, 높이, 면] 면 f 정면 벽, l 왼쪽 벽(+x 를 봄), r 오른쪽 벽(-x), d 바닥 */
  const STAIN = {
    all: [['damp', 2.18, 1.4965, 2.00, .80, .50, 'f'], ['damp', -2.25, 1.4965, 2.06, .70, .40, 'f'], ['drip', -1.62, 1.4965, .74, .86, .42, 'f'], ['soot', -.42, 1.4755, 1.00, .66, .50, 'f'], ['seam', 1.52, 1.4965, 1.55, .5, 1.3, 'f'], ['seam', -.98, 1.4965, 1.70, .5, 1.05, 'f'], ['grime', -2.5795, .36, 1.10, .34, .40, 'l'], ['scuff', .1, .62, .0035, 1.7, .75, 'd'], ['scuff', -1.5, -.6, .0035, 1.9, 1.2, 'd'], ['scuff', 1.6, -.5, .0035, 1.6, 1.3, 'd'], ['drip', .53, 1.4755, .80, .22, .16, 'f'], ['grime', XL + .32, 1.0505, .53, .17, .22, 'f'], ['grime', .38, 1.0505, .53, .24, .22, 'f'],
      ['damp', -3.05, 1.4965, 2.02, .74, .46, 'f'], ['seam', -5.72, 1.4965, 1.4, .5, 1.6, 'f'], ['drip', -4.05, 1.4965, .83, .9, .36, 'f'], ['damp', -8.85, 1.4965, 2.00, .70, .50, 'f'], ['seam', -7.1, 1.4965, 1.4, .5, 1.6, 'f'], ['drip', -8.25, 1.4965, .83, .8, .36, 'f']],
    e25: [['ghost', -.92, 1.4960, 1.45, .50, .59, 'f'], ['ghost', -5.2, 1.4960, 1.62, .88, .55, 'f']],
  };
  function stains(age, era) {
    const o = new THREE.Group(); [...STAIN.all, ...(STAIN[era] || [])].forEach(([n, x, y, z, w, h, f], i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), dm(n, +age.toFixed(2), i)); m.position.set(x, y, z); if (f != 'd') m.rotation.set(Math.PI / 2, f == 'l' ? Math.PI / 2 : f == 'r' ? -Math.PI / 2 : 0, 0); m.renderOrder = 1; o.add(m); }); return o;
  }
  // ---------- 지울 것과 켜기 ----------
  const GONE = { w_house: [[-.80, .64, 1.015, 1.4975, .004, 1.02]], w_yard: [[-3.02, -1.78, -4.50, -3.50, -.40, .80]], w_e25: [[-.56, -.14, -2.14, -1.70, -.004, .24], [-1.05, -.79, 1.490, 1.504, 1.26, 1.64], [-5.43, -4.97, 1.490, 1.504, 1.44, 1.80]] };
  const PUD = {};
  /** 길 위의 물웅덩이: 블렌더의 납작한 공은 지우고 자리만 남겨 둠 */
  function puddle(name, parts) {
    const L = PUD[name] = [];
    for (const { g } of parts) { const p = g.attributes.position.array, C = g.attributes.color, n = p.length / 3, K = []; if (!C) continue; const on = new Uint8Array(n), max = C.array instanceof Uint16Array ? 65535 : C.array instanceof Uint8Array ? 255 : 1;
      for (let i = 0; i < n; i++) { if (Math.abs(p[i * 3 + 2]) > .02 || p[i * 3 + 1] > .3) continue; const q = [0, 1, 2].map(j => C.array[i * C.itemSize + j] / max); if (Math.abs(q[0] - .546) < .01 && Math.abs(q[2] - .680) < .01) on[i] = 2; else if (q[0] < .2 && q[1] / q[0] > .8) on[i] = 1; }
      const w = []; for (let i = 0; i < n; i++) if (on[i] == 2) w.push(i); for (let s = 0; s + 86 <= w.length; s += 86) { let a = 9e9, b = -9e9, c = 9e9, d = -9e9; for (let i = s; i < s + 86; i++) { const x = p[w[i] * 3], y = p[w[i] * 3 + 1]; a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } L.push([(a + b) / 2, (c + d) / 2, (b - a) / 2, (d - c) / 2]); }
      const I = g.index.array; for (let t = 0; t < I.length; t += 3) if (!(on[I[t]] && on[I[t + 1]] && on[I[t + 2]])) K.push(I[t], I[t + 1], I[t + 2]); if (K.length < I.length) g.setIndex(new THREE.BufferAttribute(new Uint32Array(K), 1)); }
    return parts;
  }
  /** 오른쪽이 뚫려 바깥 하늘이 보이던 방의 벽: [x, y0, y1, 높이, 벽 색, 띠 색, 띠 높이, 띠 폭] */
  const WALL = { byeong: [5.54, -1.9, 1.6, 2.35, '#dde2dc', '#a9c4c0', .85, .10], jinryo: [2.74, -1.7, 1.6, 2.35, '#dde3dc', '#a9c4c0', .92, .07], sangdam: [2.84, -1.7, 1.6, 2.3, '#ddd5c2'], minwon: [3.64, -1.8, 1.6, 2.35, '#dfe4dc', '#8fb09a', 1.0, .08], ipgwan: [2.64, -1.8, 1.6, 2.4, '#e6dcb0', '#8b8f92', .06, .12], bongan: [3.64, -1.8, 1.6, 2.5, '#dcd6c8'] };
  function extra(n) {
    const w = WALL[n], L = PUD['w_' + n]; if (!w && !L?.length) return null; const k = new Kit();
    if (w) { const [x, a, b, h, c, s, sz, sh] = w; box(k, x, (a + b) / 2, h / 2, .08, b - a, h, c, { b: 0, ink: .003 }); if (s) box(k, x - .046, (a + b) / 2, sz, .012, b - a, sh, s, { b: 0, ink: 0 }); for (const [I, P] of [[k.I, k.P], [k.iI, k.iP]]) for (let t = 0; t < I.length; t += 3) if ([0, 1, 2].every(j => P[I[t + j] * 3] > x + .039)) I[t + 1] = I[t + 2] = I[t]; }      // 바깥면은 그리지 않음
    L?.forEach(([x, y, rx, ry], i) => { const R = seed(911 + i * 37), f = N(5, () => R() * TAU), q = N(3, () => .5 + R()), edge = (m, z) => Array.from({ length: 56 }, (_, j) => { const t = j / 56 * TAU, d = m * (1 + .20 * q[0] * Math.sin(2 * t + f[0]) + .13 * q[1] * Math.sin(3 * t + f[1]) + .07 * q[2] * Math.sin(5 * t + f[2]) + .035 * Math.sin(9 * t + f[3])); return [x + Math.cos(t) * rx * d, y + Math.sin(t) * ry * d * 1.25, z]; });
      const wet = '#8fa0ac', sky = '#a9bac5', O = edge(1.12, .0035), E = edge(.98, .0055), M = edge(.55, .0060); k.grid([M.map(() => [x, y, .0062]), M, E], (a, b) => new THREE.Color(sky).lerp(new THREE.Color('#bccad3'), a == 0 ? .8 : a == 1 ? .5 : 0).toArray(), { ring: 1, ink: 0, flip: FL }); k.grid([E.map(e => [e[0], e[1], .0052]), O], wet, { ring: 1, ink: 0, flip: FL }); });
    return mesh(k, 1);
  }
  const FL = 1;
  function clear(name, parts) { parts = FABRIC.boxes(name, parts); if (name == 'w_gil97' || name == 'w_gyomun') parts = puddle(name, parts);
    const B = GONE[name]; if (!B) return parts;
    for (const { g } of parts) { const p = g.attributes.position.array, I = g.index.array, K = [], e = .012, inn = i => B.some(b => p[i * 3] > b[0] - e && p[i * 3] < b[1] + e && p[i * 3 + 1] > b[2] - e && p[i * 3 + 1] < b[3] && p[i * 3 + 2] > b[4] && p[i * 3 + 2] < b[5]); for (let t = 0; t < I.length; t += 3) if (!(inn(I[t]) && inn(I[t + 1]) && inn(I[t + 2]))) K.push(I[t], I[t + 1], I[t + 2]); if (K.length < I.length) g.setIndex(new THREE.BufferAttribute(new Uint32Array(K), 1)); }
    return parts;
  }
  const MADE = {}; let on = null, drop = null, dt0 = 0;
  function show(era) {
    if (on) on.visible = false; on = null; const a = AGE[era]; if (a === undefined) return; on = MADE[era];
    if (!on) { on = MADE[era] = new THREE.Group(); on.add(kitchen(a, era), tap(a, era), fittings(a, era)); if (a > .2) on.add(stains(a, era)); if (era == 'e25') { const b = model('i_shoes'); b.position.set(-.35, -1.9, 0); on.add(b); on.boots = b; } if (a > .8) { drop ??= new THREE.Mesh(new THREE.SphereGeometry(.0042, 10, 8), new THREE.MeshBasicMaterial({ color: '#cfe0e6' })); } scene.add(on); }
    if (a > .8 && drop) on.add(drop); on.visible = true;
  }
  /** 덜 잠긴 수도에서 한 방울씩 */
  function tick(dt) { if (on?.boots) on.boots.visible = CHS_NOW() < 8;   // 8장에서는 정리할 유품으로 따로 놓임
    if (!drop || !on?.visible || drop.parent != on) return; dt0 = (dt0 + dt) % 2.9; const t = dt0, q = Math.max(0, t - 2.35), z = .862 - 4.9 * q * q; drop.visible = t > 1.2 && z > .565; drop.position.set(.515, 1.293, t < 2.35 ? .862 : z); drop.scale.setScalar(t < 2.35 ? clamp((t - 1.2) / 1.1, .01, 1) : 1); }
  return { show, clear, extra, tick, AGE, box, rev, tube };
})();
