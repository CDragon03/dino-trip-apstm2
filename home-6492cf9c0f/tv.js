'use strict';
/** 텔레비전. 1979년 나무통, 80~90년대 회색 컬러, 2000년대 검은 브라운관, 새집의 얇은 화면. 정면은 -y, 바닥이 z 0. 상표는 그리지 않음 */
const TV = (() => {
  const Kit = SHOES.Kit, TAU = Math.PI * 2, { box, rev, tube } = SALIM, N = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n, i)), RGB = c => Array.isArray(c) ? c : new THREE.Color(c).toArray(), mul = (a, q) => a.map(x => x * q), mx = (a, b, t) => a.map((x, i) => lerp(x, b[i], clamp(t, 0, 1))), sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const h1 = a => { const v = Math.sin(a * 127.1) * 43758.5; return v - Math.floor(v); }, wood = (c, e = 0) => { const B = RGB(c); return (x, y, z) => mul(B, .90 + .10 * Math.sin((z + y * .6) * 150 + 3 * Math.sin(x * 9 + e)) * .5 + .08 * Math.sin((z - y) * 47 + x * 5 + e)); };
  /** 모서리가 둥근 네모의 둘레 [x, z] */
  const rr = (hw, hh, r, n = 5) => [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].flatMap(([a, b, t]) => N(n, u => { const q = rad(t + u * 90); return [a * (hw - r) + Math.cos(q) * r, b * (hh - r) + Math.sin(q) * r]; }));
  /** 네모 고리를 앞에서 뒤로 이은 통. L [반너비, 반높이, 둥글기, y, 가운데 높이] */
  const loft = (k, L, col, o = {}) => { const G = L.map(([w, h, r, y, z]) => rr(w, h, r).map(([a, b]) => [a, y, z + b])); k.grid(G, typeof col == 'function' ? (j, i) => col(...G[j][i], j) : col, { ring: 1, ink: o.ink ?? .0020, flip: !o.flip }); };
  const lid = (k, [w, h, r, y, z], col, flip) => { const P = rr(w, h, r); k.grid([P.map(([a, b]) => [a, y, z + b]), P.map(() => [0, y, z])], col, { ring: 1, ink: 0, flip: !flip }); };
  /** 꺼진 화면: 배가 나온 유리에 창빛이 비스듬히 비침 */
  function screen(k, x, z, hw, hh, y, bulge, c = '#46524f') {
    const B = RGB(c), G = N(22, v => N(28, u => { const a = u * 2 - 1, b = v * 2 - 1; return [x + a * hw * (1 - (bulge ? .045 : 0) * b * b), y - bulge * (1 - a * a * .8) * (1 - b * b * .8), z + b * hh * (1 - (bulge ? .045 : 0) * a * a)]; }));
    k.grid(G, (j, i) => { const a = i / 28 * 2 - 1, b = j / 22 * 2 - 1, d = a * .9 + b * .55, e = Math.max(Math.abs(a), Math.abs(b)); let q = mul(B, lerp(.62, 1.12, sm(-1.2, 1.3, b * .8 - a * .4))); q = mx(q, RGB('#c4d3d0'), .34 * sm(-.62, -.56, d) * (1 - sm(-.30, -.24, d)) + .20 * sm(-.16, -.12, d) * (1 - sm(-.04, 0, d))); return mul(q, 1 - .55 * sm(.86, 1, e) * (bulge ? 1 : .2)); }, { ink: 0 });
  }
  /** 화면 테: 앞으로 나왔다가 안으로 꺾여 들어감 */
  const bezel = (k, x, z, hw, hh, y, t, col, inn) => { const at = (w, h, r, yy) => rr(w, h, r).map(([a, b]) => [x + a, yy, z + b]), A = [at(hw + t, hh + t, .022, y + .001), at(hw + t, hh + t, .022, y - .012), at(hw + t * .8, hh + t * .8, .018, y - .015), at(hw + t * .25, hh + t * .25, .013, y - .015), at(hw - .004, hh - .004, .010, y - .001)]; k.grid(A, (j) => RGB(j < 3 ? col : inn), { ring: 1, ink: .0012 }); };
  const dial = (k, x, z, y, r, c, a = .6) => { rev(k, x, y, z, [[r * 1.28, 0], [r * 1.28, .004], [0, .0045]], '#c9c6bd', { ax: [0, -1, 0], n: 28, ink: .0009 }); for (let i = 0; i < 12; i++) { const t = i / 12 * TAU, p = q => [x + Math.cos(t) * r * q, y - .0052, z + Math.sin(t) * r * q]; k.cord([p(1.06), p(1.20)], .0011, '#3a3633', { ink: 0, k: 5, up: [0, -1, 0] }); } rev(k, x, y - .004, z, [[r, 0], [r * .96, .014], [r * .82, .018], [0, .018]], c, { ax: [0, -1, 0], n: 24, ink: .0011 }); box(k, x, y - .026, z, r * .34, .014, r * 1.7, c, { b: .003, r: [0, a * 57, 0], ink: .0008 }); };
  const ears = (k, z, y, s = 1) => { rev(k, 0, y, z, [[.034, 0], [.034, .008], [.020, .022], [0, .024]], '#2d2b2b', { n: 20 }); for (const [a, l] of [[-1, .34], [1, .30]]) { const p = [a * .010, y, z + .016], q = [a * (.010 + l * .52 * s), y + .02, z + .016 + l * .86 * s], m = p.map((v, i) => lerp(v, q[i], .5)); k.cord([p, m], .0034, '#b9bcbd', { k: 8, ink: .0006, up: [0, 1, 0] }); k.cord([m, q], .0021, '#cfd2d2', { k: 7, ink: .0006, up: [0, 1, 0] }); rev(k, ...q, [[0, -.005], [.0048, 0], [0, .005]], '#8d9091', { n: 10, ink: .0006 }); } };
  const cable = (k, P) => tube(k, P, .0042, '#2b2828', { ink: .0008 });
  /** 받침장: 문 둘이나 서랍 */
  function stand(k, w, d, h, c, kind) {
    const W = wood(c, 2), F = -d / 2, dk = mul(RGB(c), .55); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(k, a * (w / 2 - .04), b * (d / 2 - .04), .025, .038, .038, .05, W, { b: .004 });
    box(k, 0, 0, .05 + (h - .07) / 2, w - .02, d - .02, h - .07, W, { b: .006 }); box(k, 0, 0, h - .012, w, d, .024, W, { b: .007 });
    if (kind == 'door') for (const s of [-1, 1]) { box(k, s * w * .235, F + .004, h * .5 + .012, w * .445, .014, h - .11, wood(c, s + 4), { b: .004 }); box(k, s * w * .235, F - .003, h * .5 + .012, w * .36, .006, h - .17, W, { b: .003 }); rev(k, s * .030, F - .006, h * .5 + .012, [[.004, 0], [.004, .007], [.009, .012], [.007, .018], [0, .019]], '#c5a052', { ax: [0, -1, 0], n: 16, ink: .0009 }); }
    if (kind == 'open') { box(k, 0, F + .006, h * .5 + .010, w - .07, .012, h - .12, '#2a211c', { b: 0, ink: 0 }); box(k, 0, F - .002, h * .5 + .012, w - .06, .014, .014, W, { b: .003 }); box(k, -.02, F - .004, h * .30 + .008, w * .66, .020, .062, '#34343a', { b: .005 }); box(k, -.06, F - .016, h * .30 + .016, w * .36, .003, .018, '#17171b', { b: .001, ink: 0 }); box(k, .11, F - .016, h * .30 + .014, .060, .003, .014, '#5e7f78', { b: .001, ink: 0 }); for (let i = 0; i < 4; i++) box(k, w * .20 + i * .024 - .02, F + .002, h * .72 + .004, .019, .020, .100 - (i % 2) * .012, ['#8b3f3a', '#3f5668', '#d9cba8', '#4a4a50'][i], { b: .002 }); }
  }
  const MAKE = {
    /** 1979년: 다리 달린 나무통 */
    wood(k) {
      const z = .56, W = .30, H = .205, F = -.17, c = '#8a5231', G = wood(c), g = (x, y, zz) => G(x, y, zz); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { k.cord([[a * .20, b * .10, .37], [a * .265, b * .155, .030]], .0135, '#5d3823', { k: 12, ink: .0014, up: [0, 1, 0] }); k.cord([[a * .265, b * .155, .030], [a * .271, b * .160, 0]], .0110, '#c5a052', { k: 12, ink: .0010, up: [0, 1, 0] }); } box(k, 0, 0, .362, .46, .26, .018, '#5d3823', { b: .004 });
      box(k, 0, .005, z, W * 2, .35, H * 2 - .02, g, { b: .016 }); loft(k, [[.13, .12, .03, .17, z], [.11, .10, .03, .24, z], [.08, .07, .03, .25, z]], '#3a2c25'); lid(k, [.08, .07, .03, .25, z], '#2f241f');
      box(k, 0, F - .002, z, W * 2 - .035, .012, H * 2 - .055, '#d6c49c', { b: .010 }); bezel(k, -.075, z, .172, .138, F - .006, .020, '#b9a67e', '#57493a'); screen(k, -.075, z, .170, .136, F - .006, .017, '#56605a');
      box(k, .200, F - .010, z, .118, .010, .325, '#4a3125', { b: .005 }); dial(k, .200, z + .105, F - .014, .031, '#e3d8bd'); dial(k, .200, z + .020, F - .014, .026, '#e3d8bd', -.4); for (let i = 0; i < 7; i++) box(k, .200, F - .017, z - .055 - i * .014, .088, .005, .0065, '#c5a870', { b: .002, ink: .0004 }); ears(k, z + H - .012, .04);
    },
    /** 80~90년대: 회색 통에 다이얼과 스피커 */
    gray(k) {
      stand(k, .74, .40, .36, '#9a5f38', 'door'); const z = .36 + .232, F = -.165, c = '#8d8f90', B = RGB(c); box(k, 0, .01, .368, .50, .30, .018, '#2c2b2d', { b: .004 });
      loft(k, [[.312, .212, .014, F, z], [.318, .218, .020, F + .012, z], [.318, .218, .020, F + .19, z], [.25, .175, .03, F + .28, z - .01], [.17, .13, .03, F + .345, z - .02]], (x, y, zz) => mul(B, y > F + .195 ? .55 : .96 + .05 * Math.sin(zz * 40))); lid(k, [.17, .13, .03, F + .345, z - .02], '#3c3c40'); lid(k, [.312, .212, .014, F, z], '#4b4c50', 1);
      box(k, 0, F - .002, z, .600, .008, .400, '#55565b', { b: .003, ink: .0008 }); bezel(k, -.072, z + .008, .198, .158, F - .005, .022, '#b7b8b6', '#2c2c30'); screen(k, -.072, z + .008, .196, .156, F - .005, .019, '#4b5956');
      box(k, .222, F - .008, z, .124, .010, .372, '#2f2f33', { b: .004 }); dial(k, .222, z + .130, F - .013, .030, '#26262a'); dial(k, .222, z + .050, F - .013, .025, '#26262a', -.9); for (const x of [-.028, 0, .028]) rev(k, .222 + x, F - .013, z - .006, [[.0075, 0], [.0070, .008], [0, .009]], x ? '#c9c6bd' : '#b5463a', { ax: [0, -1, 0], n: 14, ink: .0007 });
      for (let i = 0; i < 12; i++) box(k, .222, F - .015, z - .035 - i * .0115, .096, .006, .0050, '#77787b', { b: .0015, ink: .0003 }); ears(k, z + .212, .02, .95); cable(k, [[.12, .17, z - .10], [.22, .21, .40], [.33, .19, .15], [.40, .17, .010]]);
    },
    /** 2000년대 어머니 집: 모서리가 둥근 검은 브라운관과 비디오 */
    black(k) {
      stand(k, .62, .42, .33, '#7d4d31', 'open'); const z = .33 + .228, F = -.185, c = '#3b3c42', B = RGB(c); loft(k, [[.17, .13, .02, -.10, .345], [.19, .14, .02, .10, .345]], '#26262a', { ink: 0 }); box(k, 0, -.01, .340, .40, .30, .020, '#26262a', { b: .006 });
      loft(k, [[.262, .200, .030, F, z], [.270, .208, .034, F + .014, z], [.270, .208, .034, F + .125, z], [.225, .175, .040, F + .20, z - .004], [.155, .125, .035, F + .37, z - .018]], (x, y, zz) => mul(B, y > F + .13 ? .80 : 1.05)); lid(k, [.155, .125, .035, F + .37, z - .018], '#26262a'); lid(k, [.262, .200, .030, F, z], c, 1);
      bezel(k, 0, z + .026, .208, .150, F + .002, .020, '#4a4b52', '#1d1d21'); screen(k, 0, z + .026, .206, .148, F + .002, .016, '#454f52');
      box(k, 0, F - .004, z - .168, .40, .008, .030, '#2a2a2f', { b: .003, ink: .0008 }); for (let i = 0; i < 6; i++) box(k, -.030 + i * .026, F - .011, z - .168, .017, .006, .0085, '#6d6e75', { b: .002, ink: .0004 }); rev(k, .172, F - .007, z - .168, [[.0085, 0], [.0080, .007], [0, .008]], '#8a8b90', { ax: [0, -1, 0], n: 16, ink: .0007 }); rev(k, .148, F - .007, z - .168, [[.0028, 0], [0, .002]], '#d8452f', { ax: [0, -1, 0], n: 10, ink: 0 });
      for (const s of [-1, 1]) for (let i = 0; i < 9; i++) box(k, s * .2705, F + .045 + i * .0085, z + .02, .003, .0035, .17, '#1f1f23', { b: 0, ink: 0 });
      box(k, .06, -.02, z + .212, .046, .150, .016, '#2b2b30', { b: .005, r: [0, 0, 16] }); for (let i = 0; i < 10; i++) { const a = rad(16), u = (i % 2) * .018 - .009, v = -.052 + (i >> 1) * .020; box(k, .06 + u * Math.cos(a) - v * Math.sin(a), -.02 + u * Math.sin(a) + v * Math.cos(a), z + .221, .010, .009, .004, i ? '#a9aaae' : '#c4493c', { b: .0015, ink: 0, r: [0, 0, 16] }); }      // 위에 얹어 둔 리모컨
      cable(k, [[-.08, .18, z - .09], [-.18, .22, .36], [-.26, .21, .14], [-.34, .19, .010]]);
    },
    /** 새집: 얇은 화면과 낮은 거실장 */
    flat(k) {
      const c = '#b9854f', W = wood(c, 7), w = 1.16, z = .30 + .055 + .305; box(k, 0, 0, .185, w, .30, .20, W, { b: .008 }); box(k, 0, 0, .290, w + .03, .32, .022, W, { b: .007 }); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.cord([[a * .48, b * .10, .09], [a * .51, b * .125, 0]], .012, '#6b4329', { k: 10, ink: .0012, up: [0, 1, 0] });
      for (let i = 0; i < 3; i++) { box(k, (i - 1) * .382, -.151, .183, .366, .012, .164, i == 1 ? '#3a2a20' : wood('#c8935b', i), { b: .004 }); if (i != 1) box(k, (i - 1) * .382, -.160, .250, .10, .010, .010, '#6b4329', { b: .003, ink: .0008 }); } box(k, .03, -.153, .150, .20, .020, .040, '#2a2b30', { b: .004 }); box(k, .09, -.165, .150, .010, .003, .004, '#7fc48a', { b: 0, ink: 0 });
      for (const s of [-1, 1]) { k.cord([[s * .36, 0, .375], [s * .40, -.085, .306]], .0075, '#2b2c30', { k: 8, ink: .0010, up: [1, 0, 0] }); k.cord([[s * .36, 0, .375], [s * .40, .080, .306]], .0075, '#2b2c30', { k: 8, ink: .0010, up: [1, 0, 0] }); }
      box(k, 0, 0, z, 1.06, .020, .605, '#222327', { b: .006 }); box(k, 0, .022, z - .10, .70, .028, .32, '#2b2c30', { b: .010 }); screen(k, 0, z + .005, .518, .288, -.0112, 0, '#2f373d'); box(k, 0, -.0115, z - .2935, .06, .002, .003, '#8a8d92', { b: 0, ink: 0 });
      box(k, 0, -.105, .318, .46, .050, .034, '#2a2b30', { b: .010 }); box(k, .40, -.10, .306, .040, .140, .012, '#33343a', { b: .004, r: [0, 0, -18] });
    },
  };
  for (const n in MAKE) { SHOES.MAKE['tv_' + n] = MAKE[n]; SHOES.ITEM['i_tv_' + n] = ['tv_' + n, {}]; }
  /** 시대마다 [모양, x, y, 돌림(도), 막힌 칸]. 돌림 0 은 정면, -90 은 왼쪽을 봄 */
  const C1 = [1.84, 2.58, .90, 1.5], C2 = [2.06, 2.58, .74, 1.24], old = ['wood', 2.16, 1.14, -38, C1], mid = ['gray', 2.13, 1.12, -36, C1], late = ['black', 2.335, .955, -84, C2];
  const AT = { e79: old, e80: old, e86: mid, e91: mid, e97: mid, e06: late, e23: late, e24: late, gyeot: ['flat', 2.17, 39.72, -90], final: ['flat', 2.17, -.28, -90] };
  // ---------- 켜진 화면 ----------
  /** 어머니가 계시면 드라마, 아버지 혼자면 뉴스. 새벽, 다들 주무시는 밤, 마지막 장면은 꺼 둠. 소리는 내지 않음 */
  const GLASS = { gray: [-.072, .600, .196, .156, -.170, .019, 320, 240], black: [0, .584, .206, .148, -.183, .016, 320, 240], flat: [0, .665, .518, .288, -.0112, 0, 512, 288] };
  const who = n => !!(typeof P != 'undefined' && P[n]?.on);
  function program(era, m) {
    if (home_ == 2 || m == 'dawn' || /^(final|e79|e80|e25)$/.test(era) || m == 'night' && era != 'e06') return ''; if (era == 'gyeot') return 'news';
    return !home_ && !who('mom') && !who('oldmom') && (who('dad') || who('olddad')) ? 'news' : 'drama';
  }
  const el = (x, X, Y, a, b, c, r = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(X, Y, a, b, r, 0, TAU); x.fill(); };
  /** 화면 속 사람의 윗몸. s 얼굴 반지름 */
  function bust(x, X, Y, s, o) {
    const { skin = '#efc09a', hair = '#2c211d', cloth = '#7d4a5a', in_ = '#f3ead8', talk = 0, blink = 0, look = 0, long = 0, tie } = o;
    if (long) { x.fillStyle = hair; x.beginPath(); x.ellipse(X, Y + s * .15, s * 1.16, s * 1.42, 0, 0, TAU); x.fill(); }
    x.fillStyle = cloth; x.beginPath(); x.moveTo(X - s * 2.0, Y + s * 4.2); x.bezierCurveTo(X - s * 2.0, Y + s * 1.9, X - s * 1.3, Y + s * 1.62, X - s * .5, Y + s * 1.38); x.lineTo(X + s * .5, Y + s * 1.38); x.bezierCurveTo(X + s * 1.3, Y + s * 1.62, X + s * 2.0, Y + s * 1.9, X + s * 2.0, Y + s * 4.2); x.fill();
    x.fillStyle = in_; x.beginPath(); x.moveTo(X - s * .52, Y + s * 1.36); x.lineTo(X, Y + s * 2.7); x.lineTo(X + s * .52, Y + s * 1.36); x.fill(); x.fillStyle = '#d9a37e'; x.beginPath(); x.moveTo(X - s * .34, Y + s * .7); x.lineTo(X - s * .36, Y + s * 1.42); x.quadraticCurveTo(X, Y + s * 1.86, X + s * .36, Y + s * 1.42); x.lineTo(X + s * .34, Y + s * .7); x.fill();
    if (tie) { x.fillStyle = tie; x.beginPath(); x.moveTo(X - s * .13, Y + s * 1.62); x.lineTo(X + s * .13, Y + s * 1.62); x.lineTo(X + s * .18, Y + s * 2.6); x.lineTo(X, Y + s * 2.8); x.lineTo(X - s * .18, Y + s * 2.6); x.fill(); }
    x.strokeStyle = 'rgba(0,0,0,.28)'; x.lineWidth = s * .07; for (const a of [-1, 1]) { x.beginPath(); x.moveTo(X + a * s * .52, Y + s * 1.36); x.lineTo(X + a * s * .72, Y + s * 1.95); x.lineTo(X, Y + s * 2.75); x.stroke(); }
    for (const a of [-1, 1]) el(x, X + a * s * .93, Y + s * .12, s * .15, s * .24, '#dfa581'); el(x, X, Y, s * .92, s * 1.08, skin); el(x, X + s * .45, Y + s * .2, s * .42, s * .8, 'rgba(190,110,80,.13)');
    const L = look * s * .16; x.fillStyle = hair; x.beginPath(); if (long) { x.moveTo(X - s * .98, Y + s * .5); x.bezierCurveTo(X - s * 1.12, Y - s * 1.0, X - s * .5, Y - s * 1.36, X, Y - s * 1.32); x.bezierCurveTo(X + s * .6, Y - s * 1.36, X + s * 1.12, Y - s * 1.0, X + s * .98, Y + s * .5); x.bezierCurveTo(X + s * .9, Y - s * .2, X + s * .5, Y - s * .55, X - s * .2, Y - s * .72); x.bezierCurveTo(X - s * .6, Y - s * .5, X - s * .86, Y - s * .1, X - s * .98, Y + s * .5); } else { x.moveTo(X - s * .96, Y + s * .02); x.bezierCurveTo(X - s * 1.12, Y - s * 1.1, X - s * .4, Y - s * 1.38, X + s * .1, Y - s * 1.30); x.bezierCurveTo(X + s * .8, Y - s * 1.30, X + s * 1.08, Y - s * .7, X + s * .96, Y + s * .02); x.bezierCurveTo(X + s * .86, Y - s * .4, X + s * .72, Y - s * .62, X + s * .4, Y - s * .66); x.bezierCurveTo(X, Y - s * .56, X - s * .5, Y - s * .60, X - s * .74, Y - s * .55); x.bezierCurveTo(X - s * .86, Y - s * .4, X - s * .9, Y - s * .2, X - s * .96, Y + s * .02); } x.fill();
    for (const a of [-1, 1]) { const E = X + a * s * .36 + L; if (blink) { x.strokeStyle = '#3a2620'; x.lineWidth = s * .06; x.beginPath(); x.arc(E, Y + s * .02, s * .13, .3, Math.PI - .3); x.stroke(); } else { el(x, E, Y + s * .05, s * .15, s * .12, '#fbf6ee'); el(x, E + L * .3, Y + s * .05, s * .085, s * .105, '#2b1d19'); el(x, E + L * .3 + s * .03, Y + s * .01, s * .025, s * .025, '#fff'); } x.strokeStyle = hair; x.lineWidth = s * .075; x.lineCap = 'round'; x.beginPath(); x.moveTo(E - s * .19, Y - s * .20 - a * s * .01); x.quadraticCurveTo(E, Y - s * .28, E + s * .19, Y - s * .20 + a * s * .01); x.stroke(); }
    x.strokeStyle = '#c98a68'; x.lineWidth = s * .055; x.beginPath(); x.moveTo(X + L * 1.2 + s * .03, Y + s * .15); x.quadraticCurveTo(X + L * 1.2 + s * .10, Y + s * .36, X + L * 1.2 - s * .05, Y + s * .37); x.stroke(); const c = long ? '#bd4b4b' : '#a85a4a'; talk > .08 ? el(x, X + L, Y + s * .66, s * .19, s * (.04 + .12 * talk), '#7c2f2f') : 0; x.strokeStyle = c; x.lineWidth = s * .075; x.beginPath(); x.moveTo(X + L - s * .2, Y + s * (.64 - .02 * talk)); x.quadraticCurveTo(X + L, Y + s * (.69 - .10 * talk), X + L + s * .2, Y + s * (.64 - .02 * talk)); x.stroke();
  }
  const talk_ = (t, e) => Math.max(0, Math.sin(t * 11 + e) * .6 + Math.sin(t * 17.3 + e * 2) * .5) * (Math.sin(t * 1.3 + e) > -.55 ? 1 : 0), blink_ = (t, e) => (t + e) % 3.7 < .16;
  function room_(x, W, H, k = 0) {      // 드라마 속 거실
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#d9b98d'); g.addColorStop(1, '#a87f62'); x.fillStyle = g; x.fillRect(0, 0, W, H); const w = W * .30, X = W * (.08 - k * .2); x.fillStyle = '#6d4a34'; x.fillRect(X - 5, H * .07 - 5, w + 10, H * .5 + 10); const s = x.createLinearGradient(0, H * .07, 0, H * .57); s.addColorStop(0, '#7f97ad'); s.addColorStop(1, '#e8c9a2'); x.fillStyle = s; x.fillRect(X, H * .07, w, H * .5); x.fillStyle = '#6d4a34'; x.fillRect(X + w / 2 - 2, H * .07, 4, H * .5);
    for (const a of [-.17, .82]) { x.fillStyle = '#c46f5c'; x.beginPath(); x.moveTo(X + w * a, 0); x.lineTo(X + w * (a + .35), 0); x.quadraticCurveTo(X + w * (a + .28), H * .35, X + w * (a + .36), H * .68); x.lineTo(X + w * (a - .02), H * .68); x.fill(); } const lx = W * (.90 - k * .2), q = x.createRadialGradient(lx, H * .3, 2, lx, H * .3, H * .55); q.addColorStop(0, 'rgba(255,232,170,.85)'); q.addColorStop(1, 'rgba(255,220,150,0)'); x.fillStyle = q; x.fillRect(0, 0, W, H); x.fillStyle = '#f7e3b0'; x.beginPath(); x.moveTo(lx - H * .06, H * .22); x.lineTo(lx + H * .06, H * .22); x.lineTo(lx + H * .10, H * .38); x.lineTo(lx - H * .10, H * .38); x.fill(); x.fillStyle = '#6d4a34'; x.fillRect(lx - 2, H * .38, 4, H * .4);
    x.strokeStyle = '#7a563c'; x.lineWidth = 4; x.fillStyle = '#8fa58b'; const fx = W * (.56 - k * .2); x.fillRect(fx, H * .10, W * .16, H * .20); x.strokeRect(fx, H * .10, W * .16, H * .20); el(x, fx + W * .05, H * .245, W * .05, H * .05, '#5f7d64'); el(x, fx + W * .11, H * .26, W * .05, H * .04, '#6f8c70');
  }
  function drama(x, W, H, t) {
    const c = t % 19, u = W / 320, A = { hair: '#3a2620', cloth: '#a8505e', in_: '#f5e8d6', long: 1 }, B = { cloth: '#46586c', in_: '#e9e6dc' }, wide = c < 6 || c > 15;
    if (wide) { room_(x, W, H); x.fillStyle = '#6e4c3f'; x.beginPath(); x.roundRect(W * .10, H * .56, W * .80, H * .5, 16); x.fill(); const w = c < 3 || c > 17; bust(x, W * .32, H * .44, 25 * u, { ...A, look: 1, talk: w ? talk_(t, 1) : 0, blink: blink_(t, 1) }); bust(x, W * .68, H * .41, 26 * u, { ...B, look: -1, talk: w ? 0 : talk_(t, 5), blink: blink_(t, 2.2) }); x.fillStyle = '#8a5a3a'; x.fillRect(W * .2, H * .88, W * .6, H * .12); for (const a of [.38, .62]) { x.fillStyle = '#f4efe2'; x.fillRect(W * a - 7 * u, H * .83, 14 * u, 13 * u); } }
    else { const m = c > 10.5, k = 1 + .010 * (c - (m ? 10.5 : 6)); room_(x, W, H, m ? 1 : -.6); x.save(); x.translate(W * (m ? .55 : .45), H * .42); x.scale(k, k); bust(x, 0, 0, 52 * u, m ? { ...B, look: -.7, talk: c < 13.5 ? talk_(t, 5) : 0, blink: blink_(t, 2.2) } : { ...A, look: .7, talk: c < 9 ? talk_(t, 1) : 0, blink: blink_(t, 1) }); x.restore(); }
  }
  function news(x, W, H, t) {
    const u = H / 240, g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#16365f'); g.addColorStop(.55, '#2f6a9c'); g.addColorStop(1, '#14304f'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(190,225,245,.16)'; x.lineWidth = 2 * u; for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(W * .30, H * .44, 26 * u * i + 8, 104 * u, 0, 0, TAU); x.stroke(); x.beginPath(); x.moveTo(0, H * (.12 + i * .16)); x.lineTo(W * .62, H * (.12 + i * .16)); x.stroke(); } const s = (t * 26) % (W * 1.6) - W * .3; x.fillStyle = 'rgba(255,255,255,.05)'; x.beginPath(); x.moveTo(s, 0); x.lineTo(s + 60 * u, 0); x.lineTo(s - 10 * u, H); x.lineTo(s - 70 * u, H); x.fill();
    const X = W * .54, Y = H * .13, w = W * .40, h = H * .43, k = t % 24 < 14; x.save(); x.fillStyle = '#dfe9ee'; x.fillRect(X - 3 * u, Y - 3 * u, w + 6 * u, h + 6 * u); x.beginPath(); x.rect(X, Y, w, h); x.clip();
    if (k) { const a = x.createLinearGradient(0, Y, 0, Y + h); a.addColorStop(0, '#7fc0e4'); a.addColorStop(1, '#cfeaf2'); x.fillStyle = a; x.fillRect(X, Y, w, h); el(x, X + w * .74, Y + h * .30, h * .15, h * .15, '#ffd35c'); for (const [a, b, r] of [[.20, .34, .11], [.32, .27, .14], [.44, .35, .10]]) el(x, X + w * (a + .02 * Math.sin(t * .3)), Y + h * b, h * r * 1.5, h * r, '#ffffff'); el(x, X + w * .25, Y + h * 1.02, w * .48, h * .34, '#7fae6c'); el(x, X + w * .80, Y + h * 1.05, w * .46, h * .42, '#5f9760'); }
    else { x.fillStyle = '#f0b98a'; x.fillRect(X, Y, w, h); for (let i = 0; i < 9; i++) { const q = .28 + .42 * h1(i + 3), a = X + i * w / 9; x.fillStyle = i % 2 ? '#6b7c92' : '#52647c'; x.fillRect(a, Y + h * (1 - q), w / 9 - 1, h * q); x.fillStyle = '#ffe2a0'; for (let j = 0; j < 4; j++) if (h1(i * 5 + j) > .4) x.fillRect(a + 3 * u + (j % 2) * 6 * u, Y + h * (1 - q) + (4 + (j >> 1) * 9) * u, 3 * u, 4 * u); } } x.restore();
    bust(x, W * .28, H * .42, 32 * u, { cloth: '#26334a', in_: '#f2f3f3', tie: '#a83a3a', talk: talk_(t, 3), blink: blink_(t, .7) }); x.fillStyle = '#c7d4dc'; x.fillRect(0, H * .795, W, 3 * u); x.fillStyle = '#1c2c44'; x.fillRect(0, H * .80, W, H * .20); x.fillStyle = '#b8322f'; const f = (s, X, w, c, z) => { x.fillStyle = c; x.textBaseline = 'middle'; let q = z; do x.font = `700 ${q}px "DoHyeon","Malgun Gothic",sans-serif`; while (x.measureText(s).width > w && (q -= .5) > 6); x.fillText(s, X, H * .895); }; x.fillRect(W * .03, H * .83, W * .29, H * .13); x.textAlign = 'center'; f(tr(/^(dusk|night|home)$/.test(now_) ? '저녁 뉴스' : '뉴스'), W * .175, W * .26, '#fff', 20 * u); x.textAlign = 'left'; f(tr('내일은 전국이 맑겠습니다'), W * .35, W * .62, '#f2f5f6', 20 * u);
  }
  const PIC = {};
  function pic(kind) {
    return PIC[kind] ??= (() => { const [x, z, hw, hh, y, bulge, W, H] = GLASS[kind], c = document.createElement('canvas'); c.width = W; c.height = H; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const g = new THREE.PlaneGeometry(1, 1, 24, 18), p = g.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const a = p[i] * 1.95, b = p[i + 1] * 1.94, e = bulge ? .045 : 0; p[i] = x + a * hw * (1 - e * b * b); p[i + 1] = y - bulge * (1 - a * a * .8) * (1 - b * b * .8) - .0012; p[i + 2] = z + b * hh * (1 - e * a * a); } g.computeBoundingSphere(); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, fog: false, color: kind == 'flat' ? '#e2e2e2' : '#d6d6d6' })); return { m, c, t, x: c.getContext('2d'), W, H, kind }; })();
  }
  function paint(p, what, t) {
    const { x, W, H } = p; x.setTransform(1, 0, 0, 1, 0, 0); (what == 'news' ? news : drama)(x, W, H, t);
    if (p.kind != 'flat') { x.fillStyle = 'rgba(10,14,24,.16)'; for (let j = 0; j < H; j += 3) x.fillRect(0, j, W, 1); const g = x.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .82); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(6,8,14,.62)'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.fillStyle = `rgba(150,190,230,${.05 + .02 * Math.sin(t * 7)})`; x.fillRect(0, 0, W, H); }
    x.fillStyle = 'rgba(255,255,255,.055)'; x.beginPath(); x.moveTo(W * .08, 0); x.lineTo(W * .30, 0); x.lineTo(W * .10, H); x.lineTo(0, H); x.lineTo(0, H * .4); x.fill(); p.t.needsUpdate = true;
  }
  let on = null; const M = {};
  let kind = '', now_ = '', what = '', t0 = 0, dt_ = 0, late_ = 0, home_ = 0;       // home_ 어머니가 화면 밖(부엌 등)에 계신 장면
  function show(era) { if (on) on.visible = false; on = null; what = ''; late_ = home_ = 0; kind = ''; const a = AT[era]; if (!a) return; kind = a[0]; on = M[era]; if (!on) { on = M[era] = model('i_tv_' + a[0]); on.position.set(a[1], a[2], 0); on.rotation.z = rad(a[3]); } scene.add(on); on.visible = true; if (GLASS[kind]) pic(kind).m.visible = false; }
  function mood_(m) { now_ = m; late_ = 0; }
  /** 장면이 열리고 사람이 다 선 뒤 한 번 정하고, 초에 여덟 번 다시 그림 */
  function tick(dt) {
    if (!on?.visible || !GLASS[kind]) return; t0 += dt; if (late_ < .5 && (late_ += dt) >= .25) { late_ = 9; what = program(era, now_); const p = pic(kind); on.add(p.m); if (what) paint(p, what, t0); }
    if (late_ == 9) { const o = on.position; pic(kind).m.visible = !!what && (U.all.value > .5 || spots.some(s => Math.hypot(s.x - o.x, s.y - o.y, s.z - .55) < s.r - .35)); }      // 선만 남은 장면에서는 색이 돌아온 자리에서만 켜짐
    if (!what || (dt_ += dt) < .125) return; dt_ = 0; paint(pic(kind), what, t0);
  }
  return { show, tick, mood: mood_, home: () => { home_ = 1; }, off: () => { home_ = 2; }, program, block: e => AT[e]?.[4] ? [AT[e][4]] : [], AT, get what() { return what; } };
})();
