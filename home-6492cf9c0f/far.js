// 다녀왔습니다: 걸어갈 수 없는 먼 배경. 골목과 이웃집, 산, 아파트, 겨울 눈밭
const FAR = (() => {
  // ---------- 모양을 하나로 모으는 작은 연장통 ----------
  const kit = () => ({ leaf: [], lit: [[], [], [], []], ink: [[], [], [], []] });      // 자리, 면 방향, 색, 차례
  const col_ = new THREE.Color(), INK = '#5d4638', line_ = c => { const q = LINE_(col_.set(c || INK).toArray()); return '#' + col_.setRGB(...q).getHexString(); };
  const deep_ = c => '#' + col_.set(c).multiplyScalar(.70).getHexString();      // 잎 사이로 보이는 그늘
  function push(b, g, col, flip) {
    const [P, N, K, I] = b, n0 = P.length / 3, p = g.attributes.position.array, n = g.attributes.normal.array, ix = g.index?.array; col_.set(col);
    for (let i = 0; i < p.length; i++) { P.push(p[i]); N.push(n[i]); } for (let i = 0; i < p.length / 3; i++) K.push(col_.r, col_.g, col_.b);
    const m = ix ? ix.length : p.length / 3; for (let i = 0; i < m; i += 3) { const a = ix ? ix[i] : i, c = ix ? ix[i + 1] : i + 1, d = ix ? ix[i + 2] : i + 2; flip ? I.push(n0 + a, n0 + d, n0 + c) : I.push(n0 + a, n0 + c, n0 + d); }
    g.dispose();
  }
  const place = (g, x, y, z, r = 0) => { if (r) g.rotateZ(r); return g.translate(x, y, z); };
  /** 네모. 자리는 바닥 가운데 */
  function box(k, x, y, z, w, d, h, c, line = .018, r = 0) { push(k.lit, place(new THREE.BoxGeometry(w, d, h), x, y, z + h / 2, r), c); if (line) push(k.ink, place(new THREE.BoxGeometry(w + line * 2, d + line * 2, h + line * 2), x, y, z + h / 2, r), line_(c), 1); }
  function cyl(k, x, y, z, r, h, c, line = .014, r2 = r, seg = 12) { const f = q => new THREE.CylinderGeometry(r2 + q, r + q, h + q * 2, seg).rotateX(Math.PI / 2); push(k.lit, place(f(0), x, y, z + h / 2), c); if (line) push(k.ink, place(f(line), x, y, z + h / 2), line_(c), 1); }
  function blob(k, x, y, z, rx, ry, rz, c, line = .02) { const f = q => new THREE.IcosahedronGeometry(1, 3).scale(rx + q, ry + q, rz + q); push(k.lit, place(smooth(f(0)), x, y, z), c); if (line) push(k.ink, place(f(line), x, y, z), line_(c), 1); }
  const smooth = g => { const p = g.attributes.position.array, n = g.attributes.normal.array; let b = g.boundingBox || (g.computeBoundingBox(), g.boundingBox); const s = [b.max.x, b.max.y, b.max.z]; for (let i = 0; i < p.length; i += 3) { const v = [0, 1, 2].map(j => p[i + j] / (s[j] * s[j])), l = Math.hypot(...v); for (let j = 0; j < 3; j++) n[i + j] = v[j] / l; } return g; };
  /** 용마루가 동서로 놓인 맞배지붕 */
  function gable(k, x, y, z, w, d, h, c, snow) {
    const f = q => { const a = w / 2 + q, b = d / 2 + q * 1.6, t = h + q * 1.4, o = -q; const v = [[-a, -b, o], [a, -b, o], [a, 0, t], [-a, 0, t], [-a, b, o], [a, b, o]], F = [[0, 1, 2], [0, 2, 3], [5, 4, 3], [5, 3, 2], [4, 0, 3], [1, 5, 2], [4, 5, 1], [4, 1, 0]], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(F.flatMap(t_ => t_.flatMap(i => v[i])), 3)); g.computeVertexNormals(); return g; };
    push(k.lit, place(f(0), x, y, z), snow ? '#f4f6fa' : c); push(k.ink, place(f(.02), x, y, z), line_(c), 1);
    const a = Math.atan2(h, d / 2), L = Math.hypot(h, d / 2), n = Math.round(w / .42); col_.set(c).multiplyScalar(.86); const dark = '#' + col_.getHexString();
    for (const s of [-1, 1]) for (let i = 0; i <= n; i++) { if (snow && i % 3) continue; const g = new THREE.BoxGeometry(.05, L, .05); g.rotateX(-s * a); push(k.lit, place(g, x - w / 2 + w * i / n, y + s * d / 4, z + h / 2 + .02), snow ? '#dfe5ee' : dark); }       // 기와 골
    box(k, x, y, z + h - .05, w + .1, .16, .14, snow ? '#ffffff' : dark, .016);
  }
  function house(k, x, y, w, d, h, wall, roof, o = {}) {
    const z = -.25; box(k, x, y, z, w, d, h, wall); gable(k, x, y, z + h, w + .7, d + .9, o.rh || .95, roof, o.snow);
    for (const q of o.win || [-.28, .28]) { box(k, x + w * q, y - d / 2 - .02, z + h * .42, .9, .05, .8, '#6f5a48', .012); box(k, x + w * q, y - d / 2 - .05, z + h * .42 + .06, .78, .02, .68, o.lit ? '#ffd890' : '#a9bcc2', 0); box(k, x + w * q, y - d / 2 - .066, z + h * .42 + .06, .03, .01, .68, '#6f5a48', 0); }
    if (o.door !== 0) box(k, x + (o.door || 0) * w, y - d / 2 - .03, z, .8, .06, 1.75, '#6d5a4a', .012);
    if (o.chim) { box(k, x + w * .36, y + d * .2, z + h, .34, .34, 1.3, '#a98a78', .014); }
    if (o.tank) { cyl(k, x - w * .3, y, z + h + (o.rh || .95) * .5, .42, .8, '#e2c24a', .016); }
  }
  /** 옥상이 평평한 양옥 */
  function slab(k, x, y, w, d, h, wall, o = {}) {
    const z = -.25; box(k, x, y, z, w, d, h, wall); box(k, x, y, z + h, w + .3, d + .3, .14, o.snow ? '#f4f6fa' : '#a8a298');
    for (let f = 0; f < Math.round(h / 2.6); f++) for (const q of [-.3, 0, .3]) { const Z = z + .85 + f * 2.6; box(k, x + w * q, y - d / 2 - .02, Z, w * .2, .05, 1.0, '#8a9aa0', .012); box(k, x + w * q, y - d / 2 - .05, Z + .06, w * .2 - .12, .02, .88, o.lit && (f + q * 10 | 0) % 2 ? '#ffd890' : '#b8c8cc', 0); }
    if (o.tank) { box(k, x + w * .22, y, z + h + .14, 1.1, .9, .5, '#b9b2a6'); cyl(k, x + w * .22, y, z + h + .64, .42, .85, o.tank, .016); }
    for (const s of [-1, 1]) box(k, x + s * (w / 2 + .08), y - d / 2 - .08, z + h + .14, .06, .06, .5, '#8f8a80', 0); box(k, x, y - d / 2 - .08, z + h + .56, w + .2, .05, .05, '#8f8a80', 0);
  }
  function wall(k, x0, y0, x1, y1, h, c, cap) {
    const L = Math.hypot(x1 - x0, y1 - y0), r = Math.atan2(y1 - y0, x1 - x0), z = -.25; box(k, (x0 + x1) / 2, (y0 + y1) / 2, z, L, .2, h, c, .016, r); box(k, (x0 + x1) / 2, (y0 + y1) / 2, z + h, L + .06, .3, .08, cap, .014, r);
    const n = Math.round(L / .5); for (let q = 0; q < Math.round(h / .28); q++) for (let i = 0; i < n; i++) { const t = (i + (q % 2) * .5 + .25) / n; if (t < 1) push(k.lit, place(new THREE.BoxGeometry(.012, .206, .26), lerp(x0, x1, t), lerp(y0, y1, t), z + q * .28 + .14, r), '#8d8a84'); }
  }
  const pole = (k, x, y, far) => { cyl(k, x, y, -.25, .10, 5.8, '#9a948a', .014, .075, 10); box(k, x, y, 4.75, 1.3, .08, .08, '#7a6a58', .01); if (!far) { cyl(k, x + .22, y - .02, 4.0, .16, .5, '#8f9aa0', .012); for (let i = 0; i < 3; i++) box(k, x - .5 + i * .5, y, 4.83, .06, .06, .14, '#efe9dc', 0); cyl(k, x, y, .1, .108, .55, '#e0b23c', 0, .106, 10); } };
  /** 두 기둥 사이에 늘어진 줄 */
  function wire(k, a, b, sag = .5) { let p = null; for (let i = 0; i <= 12; i++) { const t = i / 12, q = [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t) - sag * (1 - (2 * t - 1) ** 2)]; if (p) { const d = V3(q[0] - p[0], q[1] - p[1], q[2] - p[2]), L = d.length(), g = new THREE.CylinderGeometry(.011, .011, L, 4); g.applyQuaternion(Q4().setFromUnitVectors(V3(0, 1, 0), d.normalize())); push(k.ink, place(g, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2), INK); } p = q; } }
  function tree(k, x, y, s, c, bare, seed = 1) {
    const r = i => { const v = Math.sin(seed * 12.9 + i * 78.2) * 43758.5; return v - Math.floor(v); }; cyl(k, x, y, -.3, .13 * s, 1.7 * s, '#7a5a42', .014, .08 * s, 9);
    if (bare) { for (let i = 0; i < 7; i++) { const a = i * 2.4 + r(i), g = new THREE.CylinderGeometry(.012 * s, .045 * s, 1.1 * s, 6); g.translate(0, .55 * s, 0); g.rotateX(Math.PI / 2); g.rotateY(.35 + r(i + 9) * .5); g.rotateZ(a); push(k.lit, place(g, x, y, (1.0 + r(i + 4) * .4) * s), '#7a5a42'); } return; }
    for (let i = 0; i < 6; i++) k.leaf.push([x + (r(i) - .5) * 1.3 * s, y + (r(i + 7) - .5) * .8 * s, (1.75 + r(i + 3) * .85) * s, (.55 + r(i + 5) * .2) * s, .5 * s, (.42 + r(i + 6) * .14) * s, c[i % c.length]]);
    for (let i = 0; i < 6; i++) blob(k, x + (r(i) - .5) * 1.3 * s, y + (r(i + 7) - .5) * .8 * s, (1.75 + r(i + 3) * .85) * s, (.55 + r(i + 5) * .2) * s, .5 * s, (.42 + r(i + 6) * .14) * s, deep_(c[i % c.length]), 0);
  }
  /** 아파트 앞면: 층마다 베란다 창과 난간, 가운데 계단실, 옆면의 동 번호 자리 */
  function flat_(k, x, y, w, d, n, fh, c, z = -.4) {
    const h = n * fh, F = y - d / 2; box(k, x, y, z, w, d, h, c, .03); box(k, x, y, z + h, w + .1, d + .1, .12, '#c9c4ba', .02); box(k, x, y, z + h + .12, w * .3, d * .6, .6, '#cfcac0', .02);
    for (const s of [-1, 1]) { box(k, x + s * w * .5, F - .05, z, .09, .16, h, '#cbc6bb', 0); box(k, x + s * w * .13, F - .05, z, .06, .14, h, '#d2cdc2', 0); }
    for (let f = 0; f < n; f++) { const q = z + f * fh; box(k, x, F - .02, q + fh * .28, w * .15, .04, fh * .46, '#8fa3ab', 0);
      for (const s of [-1, 1]) { const u = x + s * w * .315, W = w * .33; box(k, u, F - .02, q + fh * .30, W, .04, fh * .60, (f * 7 + s * 3) % 5 ? '#8ea6b0' : '#b9c9c8', 0); box(k, u, F - .16, q + fh * .02, W + .04, .30, .05, '#efeae0', 0); box(k, u, F - .30, q + fh * .07, W + .02, .03, fh * .24, '#dcd7cc', 0); for (const e of [-.25, 0, .25]) box(k, u + W * e, F - .045, q + fh * .30, .025, .02, fh * .60, '#e9e5db', 0); if ((f * 5 + s) % 3 == 0) box(k, u + W * .22, F - .075, q + fh * .36, W * .3, .02, fh * .46, ['#d9b8a0', '#c8d2b4', '#e2d3a8'][(f + 2) % 3], 0); } }
  }
  const hill = (k, x, y, w, h, c) => blob(k, x, y, -.4, w, 2.2, h, c, 0);
  function done(k) { const o = new THREE.Group(); for (const kind of ['lit', 'ink']) { const [P, N, K, I] = k[kind], g = new THREE.BufferGeometry(), at = (n, a) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, 3)); at('position', P); at('normal', N); at('color', K); g.setIndex(I); const m = new THREE.Mesh(g, mat(kind)); m.receiveShadow = kind == 'lit'; m.castShadow = kind == 'lit'; o.add(m); } const lf = LEAF.far(k.leaf); if (lf) o.add(lf); return o; }

  // ---------- 골목 동네 ----------
  const GREEN = { summer: ['#6f9a58', '#5f8a50', '#83aa64'], spring: ['#f3c3cc', '#efb3c0', '#f8d6da'], autumn: ['#c98a3c', '#b9703a', '#d9a24a'] };
  /** 옛집 둘레의 동네. yr: 해, s: 철 */
  function town(yr, s) {
    const k = kit(), W = s == 'winter', o = { snow: W }, new_ = yr > 1996, A = W ? '#dfe4ec' : '#b9b4aa';
    // 대문 앞 골목
    box(k, -12.05, -2, -.262, 2.7, 34, .02, A, 0); if (!W) for (let i = 0; i < 12; i++) box(k, -12.05, -17 + i * 2.8, -.241, 2.7, .02, .002, '#9a958b', 0); box(k, -13.2, -2, -.26, .22, 34, .03, W ? '#c6cdd8' : '#8f8a82', 0);
    wall(k, -13.6, -16, -13.6, -6.6, 1.55, '#c4bba8', '#7a7a80'); wall(k, -13.6, -4.6, -13.6, 5.2, 1.7, '#b9b4a8', '#7a7a80');
    box(k, -13.6, -5.6, -.25, .12, 1.8, 1.8, '#8a4a40', .016); box(k, -13.6, -6.62, -.25, .3, .3, 2.1, '#a8a298'); box(k, -13.6, -4.58, -.25, .3, .3, 2.1, '#a8a298'); box(k, -13.6, -5.6, 1.85, .7, 2.5, .14, W ? '#f4f6fa' : '#6f5a50');
    house(k, -17.8, -2.2, 5.6, 3.6, 2.3, '#d9c9a8', '#7a5a58', { ...o, chim: !new_ }); house(k, -17.2, 4.2, 5.0, 3.2, 2.4, '#cdbb9c', '#5f6f7a', { ...o, win: [-.25, .3], tank: new_ && !W });
    if (new_) slab(k, -18.6, -9.2, 5.4, 4.2, 5.2, '#b98a74', { ...o, tank: '#5a86b8' }); else house(k, -18.4, -9.0, 5.4, 3.6, 2.2, '#d6c4a0', '#8a5a4a', { ...o, chim: 1 });
    slab(k, -25, 1.5, 6, 4, new_ ? 5.2 : 2.7, '#c9b9a0', { ...o, tank: '#e2c24a' }); house(k, -24.5, -6, 5, 3.4, 2.4, '#cbb998', '#6a6f7a', o);
    pole(k, -13.05, -1.4); pole(k, -13.05, 9); for (const q of [-.5, 0, .5]) { wire(k, [-13.05 + q, -1.4, 4.9], [-13.05 + q, 9, 4.9], .45); wire(k, [-13.05 + q, -1.4, 4.9], [-10.8 + q, 3.4, 4.85], .25); wire(k, [-13.05 + q, -1.4, 4.9], [-13.05 + q, -15, 4.9], .5); }
    // 골목에 내놓은 것들
    if (yr < 1995) for (let i = 0; i < 7; i++) cyl(k, -13.25 + (i % 2) * .02, -3.9 + (i % 4) * .19, -.24 + (i > 3) * .16, .085, .15, i % 3 ? '#d9b49a' : '#c9a08a', .008, .085, 14);      // 다 탄 연탄
    else { box(k, -13.2, -3.7, -.24, .42, .42, .6, '#5f8a70', .012); box(k, -13.2, -3.7, .36, .46, .46, .06, '#4f7560', .01); }
    for (const [x, y, c] of [[-13.15, -8.6, '#a85c40'], [-13.15, -9.05, '#8a6a58'], [-13.15, -7.4, '#a85c40']]) { cyl(k, x, y, -.24, .12, .24, c, .01, .16); for (let i = 0; i < 5; i++) blob(k, x + Math.cos(i * 1.26) * .08, y + Math.sin(i * 1.26) * .08, .07 + (i % 2) * .05, .075, .075, .09, W ? '#8a7a66' : s == 'autumn' ? '#c9a84a' : '#7fa45c', .006); }
    // 오른쪽과 뒤쪽
    wall(k, 11.6, -14, 11.6, 5, 1.6, '#c4bba8', '#7a7a80'); house(k, 15.8, -3.4, 5.4, 3.6, 2.4, '#d9c9a8', '#6a6f7a', { ...o, chim: !new_ }); slab(k, 16.4, 3.4, 5.6, 3.8, new_ ? 5.2 : 2.8, '#c4a58c', { ...o, tank: '#5a86b8' });
    tree(k, -15.0, 1.6, 1.25, GREEN[s], W, 2); tree(k, -15.2, -11.8, 1.1, GREEN[s], W, 5); tree(k, -9.2, 4.6, 1.3, GREEN[s], W, 3); tree(k, 8.2, 5.0, 1.2, GREEN[s], W, 7); tree(k, 13.2, .8, 1.1, GREEN[s], W, 4);
    // 산, 그리고 1990년대 뒤로 들어선 아파트
    const H = W ? ['#d3dae4', '#c6cfdb'] : s == 'autumn' ? ['#b7a184', '#a8a58c'] : ['#a3b698', '#93a98e']; hill(k, -17, 25, 13, 6.4, H[0]); hill(k, 1, 27, 15, 7.6, H[1]); hill(k, 19, 25, 13, 5.8, H[0]); hill(k, -34, 14, 9, 6, H[1]);
    if (new_) for (const [x, y, n, c] of [[-14.5, 17, 11, '#e6dfd2'], [-9.4, 18.4, 13, '#dcd6cc'], [5.6, 17.4, 12, '#e6dfd2'], [11.2, 18.8, 14, '#dcd6cc']].slice(0, yr > 2004 ? 4 : 2)) {
      flat_(k, x, y, 4.0, 1.8, n, .78, c, -.25);
    }
    if (W) { // 마당에 쌓인 눈. 처마 밑은 비어 있음
      const g = new THREE.PlaneGeometry(60, 26, 120, 52), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) - 16.05; p.setXYZ(i, x, y, snowZ(x, y)); } g.computeVertexNormals(); push(k.lit, g, '#f3f6fb');
    }
    return done(k);
  }
  /** 마루에서 마당 쪽을 내다볼 때만 보이는 앞쪽. 늘 보이는 담장은 화면을 가리지 않게 낮으므로, 온전한 담장과 앞집들을 그 자리에 세움. 앞뒤가 바뀌므로 반 바퀴 돌려 놓음 */
  function south(yr, s) {
    const k = kit(), o = {}, new_ = yr > 1996, Y = 8.42;
    wall(k, -7.45, Y, 11.0, Y, 1.62, '#c4bba8', '#7a7a80');
    house(k, -8.6, 13.4, 6.4, 3.8, 2.5, '#d9c9a8', '#6a6f7a', { ...o, chim: !new_ }); house(k, .4, 13.0, 6.0, 3.6, 2.3, '#cdbb9c', '#7a5a58', o); if (new_) slab(k, 8.8, 14.6, 6.2, 4, 5.2, '#c4a58c', { tank: '#5a86b8' }); else house(k, 8.8, 13.6, 5.6, 3.6, 2.4, '#d6c4a0', '#5f6f7a', o);
    pole(k, -4.4, 9.7); pole(k, 5.6, 9.7); for (const q of [-.5, 0, .5]) { wire(k, [-4.4 + q, 9.7, 4.9], [5.6 + q, 9.7, 4.9], .5); wire(k, [-16 + q, 9.7, 4.9], [-4.4 + q, 9.7, 4.9], .5); wire(k, [5.6 + q, 9.7, 4.9], [17 + q, 9.7, 4.9], .5); }
    tree(k, -4.3, 11.8, 1.45, GREEN[s], 0, 2); tree(k, 4.7, 12.2, 1.3, GREEN[s], 0, 6); tree(k, -13, 11.6, 1.4, GREEN[s], 0, 3); tree(k, 13.2, 12, 1.4, GREEN[s], 0, 5);
    const H = ['#a3b698', '#93a98e']; hill(k, -18, 34, 16, 7.4, H[0]); hill(k, 3, 37, 18, 9.0, H[1]); hill(k, 24, 34, 15, 6.8, H[0]);
    if (yr > 2004) for (const [x, y, n, c] of [[-13.5, 24, 11, '#e6dfd2'], [-2.2, 26, 13, '#dcd6cc'], [3.2, 25, 12, '#e6dfd2']]) flat_(k, x, y, 4.0, 1.8, n, .78, c, -.25);
    const g = done(k); g.rotation.z = Math.PI; return g;
  }
  /** 공원, 숲, 잔디, 산소의 뒤편 */
  function field(s, city) {
    const k = kit(), H = s == 'winter' ? ['#b3b4b6', '#a3a6ab', '#c4c6ca'] : s == 'autumn' ? ['#b9a98a', '#a8a58c', '#c9b994'] : ['#a9bfa0', '#98b094', '#bccdb0'];
    box(k, 0, 14, -.5, 110, 40, .1, s == 'winter' ? '#e3e8ef' : s == 'autumn' ? '#b5a67c' : '#a3b981', 0); box(k, 0, -14, -.5, 110, 20, .1, s == 'autumn' ? '#a89e72' : '#9fb872', 0);
    hill(k, -26, 24, 17, 8.5, H[0]); hill(k, -4, 29, 20, 10, H[1]); hill(k, 22, 25, 17, 7.6, H[0]); hill(k, -40, 18, 13, 7, H[2]); hill(k, 42, 20, 14, 7.4, H[2]);
    if (city) for (const [x, y, n] of [[-19, 15, 13], [-14, 16.5, 10], [15.5, 15, 12], [20.5, 16.5, 15]]) flat_(k, x, y, 3.8, 1.8, n, .72, '#dfe3e2');
    for (let i = 0; i < 9; i++) { const x = -21 + i * 5.2 + (i % 2) * 1.3, q = Math.abs(x) < 10 ? 10.6 : 7.4 + (i % 3); tree(k, x, q, 1.3 + (i % 3) * .18, s == 'spring' && i % 2 ? GREEN.summer : s == 'autumn' ? GREEN.autumn : GREEN.summer, s == 'winter', i + 1); }
    return done(k);
  }
  /** 학교 앞길 양 끝과 뒤편 */
  function street(cold) {
    const k = kit(); box(k, 0, 2, -.14, 80, 40, .02, '#b3aea4', 0); wall(k, -30, 1.9, -12, 1.9, 1.5, '#c9c2b4', '#8f8a82'); wall(k, 12, 1.9, 30, 1.9, 1.5, '#c9c2b4', '#8f8a82');
    house(k, 16.5, 4.8, 6, 3.4, 2.6, '#d9c9a8', '#7a5a58'); slab(k, -17, 5.4, 7, 4, 5.4, '#cfc4b2', { tank: '#e2c24a' }); slab(k, 23.6, 5.6, 6, 4, 5.4, '#b98a74', {}); house(k, -25, 5, 6, 3.4, 2.5, '#cbb998', '#5f6f7a');
    for (const x of [-13.4, 13.4]) pole(k, x, 1.2); for (const q of [-.5, 0, .5]) wire(k, [-13.4 + q, 1.2, 4.9], [13.4 + q, 1.2, 4.9], .9); if (!cold) { tree(k, -14.8, 3.2, 1.4, GREEN.summer, 0, 2); tree(k, 13, 3.4, 1.4, GREEN.summer, 0, 6); }
    hill(k, -20, 26, 16, 8, '#9fb09a'); hill(k, 6, 29, 20, 9.4, '#93a690'); hill(k, 30, 25, 15, 7, '#9fb09a'); return done(k);
  }
  /** 1973년 읍내 길의 뒤편: 가게 사이로 보이는 담과 낮은 집, 산, 길 건너 */
  function eup() {
    const k = kit(), H = ['#a9bfa0', '#98b094']; box(k, 0, 14, -.32, 90, 40, .2, '#bdb48c', 0); box(k, 0, -12, -.32, 90, 19, .2, '#c2ac86', 0); for (const s of [-1, 1]) box(k, s * 22, 0, -.32, 20, 8.6, .26, '#c2ac86', 0);
    wall(k, -26, 3.6, 26, 3.6, 1.7, '#cbb894', '#8a7a68'); house(k, -13.4, 3.4, 4.2, 2.6, 2.5, '#d9c9a8', '#6a5a50', { chim: 1 }); house(k, -18.6, 3.6, 4.6, 2.8, 2.4, '#cdbb9c', '#5f6a6e'); house(k, 13.2, 3.4, 4.2, 2.6, 2.5, '#d6c4a0', '#7a5a48', { chim: 1 }); house(k, 18.4, 3.6, 4.6, 2.8, 2.4, '#cbb998', '#5f6f7a');
    house(k, -7.4, 8.4, 5.0, 3.2, 2.7, '#cdbb9c', '#7a5a48'); house(k, .8, 8.8, 5.4, 3.2, 2.8, '#d6c4a0', '#5f6a6e'); house(k, 6.6, 8.2, 4.8, 3.2, 2.6, '#cbb998', '#8a5a4a');
    tree(k, -11, 6.4, 1.5, GREEN.spring, 0, 2); tree(k, 3.9, 6.6, 1.4, GREEN.summer, 0, 4); tree(k, 11.2, 6.4, 1.5, GREEN.spring, 0, 6); hill(k, -22, 26, 17, 8.4, H[0]); hill(k, 0, 30, 20, 10, H[1]); hill(k, 24, 26, 17, 7.8, H[0]); return done(k);
  }
  /** 시장: 가게 사이의 벽과 처마 위, 양 끝으로 이어지는 가게들 */
  function arcade() {
    const k = kit(); box(k, 0, 3.05, 0, 26, .06, 3.1, '#a99e88', 0); box(k, 0, 2.0, -.06, 26, 2.3, .05, '#9b9a92', 0); box(k, 0, 1.10, 2.62, 30, .06, .46, '#b3a994', 0); box(k, 0, -8.2, -.11, 60, 10, .1, '#a8a79f', 0); for (const s of [-1, 1]) { box(k, s * 18.2, -1, -.11, 13, 5, .1, '#a8a79f', 0);
      for (const [i, c, d] of [[0, '#cfc2a4', '#6f8f86'], [1, '#c9bfae', '#a8604c'], [2, '#d6cbb0', '#5f7a9a']]) { const x = s * (12.4 + i * 3.6); box(k, x, 2.2, 0, 3.5, 1.9, 2.7, c, .012); box(k, x, 1.15, .06, 2.9, .1, 1.95, '#6d6a64', 0); for (let q = 0; q < 9; q++) box(k, x, 1.085, .12 + q * .21, 2.86, .03, .025, '#8a877f', 0); box(k, x, 1.02, 2.2, 3.4, .12, .46, d, .012); } } return done(k);
  }
  /** 눈 쌓인 높이. 처마 밑은 비어 있음 */
  const snowZ = (x, y) => -.262 + clamp((-3.05 - y) / .8, 0, 1) * (.044 + .012 * Math.sin(x * 1.7 + y) + .010 * Math.sin(y * 2.3 - x * .8));
  const MADE = {}, WHICH = { e79: [1979, 'autumn'], e80: [1980, 'spring'], e86: [1986, 'autumn'], e87: [1987, 'summer'], e91: [1991, 'summer'], e97: [1997, 'winter'], e06: [2006, 'spring'], e14: [2014, 'summer'], e23: [2023, 'autumn'], e24: [2025, 'summer'], e25: [2025, 'winter'] };
  const BUILD = { san: () => field('spring', 1), sup: () => field('autumn'), jandi: () => field('summer'), myo: () => field('summer'), gil73: eup, dwit: () => { const k = kit(); box(k, 0, 3.4, 0, 9, .05, 2.1, '#f1ead4', 0); return done(k); }, sijang: arcade, gyomun: street, gil97: () => street(1) };
  let on = null;
  // 방 안 장면에서 바닥과 벽이 끝난 자리의 색. 밝은 허공 대신 방의 그늘로 둠
  const SHADE = { gyeot: '#6e5443', final: '#6e5443', jachwi: '#5d4f42', dwit: '#5d4838', sajin: '#4a3a32' }, HALL = new THREE.Color('#5a5f6b'), tone = new THREE.Color();
  return {
    kit, box, cyl, blob, done, tree, snowZ,
    south(v) { const q = 'south_' + era; if (v && !MADE[q]) scene.add(MADE[q] = south(...WHICH[era])); if (MADE[q]) MADE[q].visible = !!v; },
    show(era) { if (on) on.visible = false; on = null; const W = U.dry.value > 0 && BUILD[era], f = W ? () => field('winter') : WHICH[era] ? () => town(...WHICH[era]) : BUILD[era], q = W ? 'winter_' : era; if (!f) return; on = MADE[q]; if (!on) { on = MADE[q] = f(); scene.add(on); } on.visible = true; },
    /** 방 안이면 바깥 색을 그늘로 바꿈. l: 지금 하늘색 */
    void_(l) { if (era == 'bus') return l; if (era != 'gyeot' && !(PLACE[era].box && !PLACE[era].out)) return l; tone.copy(SHADE[era] ? tone.set(SHADE[era]) : HALL); const b = clamp(Math.max(l.r, l.g, l.b), .25, 1); return l.copy(tone.multiplyScalar(b)); },
  };
})();
