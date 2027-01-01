// 다녀왔습니다: 사람의 손. 블렌더에서 온 손은 손가락 사이가 붙고 굽히면 찢어져서, 걷어 내고 새로 짬
// 손바닥 한 겹에서 네 손가락과 엄지가 갈라져 나오는 네모 그물을 짜고, 한 번 매끈하게 나눔(캣멀 클라크)
// 자리는 왼손 기준. 손은 아래(-z)로 늘어뜨리고 손등이 바깥(+x), 엄지가 앞(-y)
const HANDS = window.HANDS = (() => {
  const add = (a, b, k = 1) => a.map((x, i) => x + b[i] * k), sub = (a, b) => a.map((x, i) => x - b[i]), len = a => Math.hypot(...a), unit = a => { const l = len(a) || 1; return a.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
  const CX = .328, CY = -.099;
  /** 검지에서 새끼까지: 손등 마디의 자리 [y, z], 길이, 굵기, 벌어진 각 */
  const FING = [[-.0322, .5790, .0790, .0098, -4], [-.0108, .5815, .0870, .0101, -1], [.0106, .5790, .0815, .0097, 2.5], [.0312, .5735, .0660, .0087, 6.5]];
  const SEG = [.47, .29, .24];
  /** 마디 자리 15곳: 엄지 뿌리, 엄지 둘째, 첫 마디 넷, 가운데 마디 넷, 끝마디 넷, 엄지 끝마디 */
  const PARENT = [-1, 0, -1, -1, -1, -1, 2, 3, 4, 5, 6, 7, 8, 9, 1], C = {};
  const fit = (k, p) => [CX + (p[0] - CX) * (k < 1 ? .94 : 1), CY + (p[1] - CY) * k, p[2] > .61 ? p[2] : .61 - (.61 - p[2]) * (k < 1 ? .95 : 1)];
  const dir = i => { const a = FING[i][4] * Math.PI / 180; return [-.03, Math.sin(a), -Math.cos(a)]; };
  const TH = [[.3215, -.1200, .6320], [.3165, -.1465, .6000], [.3110, -.1620, .5755], [.3050, -.1745, .5500]];
  function joints(k, sl = 1) {
    if (sl < 1) return C['j' + k + sl] ??= joints(k).map(p => [p[0] * sl, p[1] * sl, p[2]]);      // 야윈 몸은 손도 소매를 따라 좁힘
    return C['j' + k] ??= (() => { const base = i => [CX, CY + FING[i][0], FING[i][1]], at = (i, t) => add(base(i), dir(i), FING[i][2] * t), I = [0, 1, 2, 3]; return [TH[0], TH[1], ...I.map(base), ...I.map(i => at(i, SEG[0])), ...I.map(i => at(i, SEG[0] + SEG[1])), TH[2]].map(p => fit(k, p)); })();
  }
  /** 그물의 뼈대. 무게 칸: 0 아래팔, 1 손, 2부터 마디 15곳 */
  function cage() {
    const V = [], F = [], v = (p, w, c = 0) => { const W = new Array(17).fill(0); for (const i in w) W[i] = w[i]; V.push([...p, ...W, c]); return V.length - 1; }, q = (...a) => F.push(a);
    // 손바닥의 가로 줄: [z, 가운데 x, 앞 y, 뒤 y, 손등 두께, 손바닥 두께, 아래팔 몫]
    const R = [[.690, .315, -.1135, -.0635, .0205, .0205, .85], [.664, .318, -.1165, -.0640, .0185, .0190, .45], [.643, .321, -.1255, -.0625, .0180, .0205, .10], [.619, .325, -.1375, -.0595, .0175, .0225, 0], [.598, .328, -.1430, -.0565, .0168, .0190, 0], [.5795, .329, -.1440, -.0555, .0150, .0150, 0]];
    const edge = [-.1440 - CY, -.0215, 0, .0212, -.0555 - CY], ring = R.map(([z, cx, y0, y1, hT, hB, fa], r) => {
      const g = [], tw = (r == 2 ? .22 : r == 3 ? .45 : r == 4 ? .30 : 0), pt = (j, s) => {
        const f = j / 8, e = Math.abs(f * 2 - 1), odd = j % 2, i = (j - odd) / 2, last = r == 5, y = last ? CY + (odd ? FING[i][0] : edge[i]) : lerp(y0, y1, f), arc = 1 - .34 * e ** 3.2, bump = last && s > 0 ? (odd ? .0028 : -.0012) : last ? (odd ? .0016 : .0002) : r == 3 && s < 0 ? (j < 3 ? .0035 : j > 6 ? .002 : -.0035) : 0;
        const w = { 0: fa, 1: 1 - fa }; if (j == 0 && tw) { w[1] -= tw; w[2] = tw; } if (last) { const h = s > 0 ? .42 : .22; if (odd) { w[1] = 1 - h; w[4 + i] = h; } else for (const a of [i - 1, i]) if (a >= 0 && a < 4) { w[4 + a] = h * .4; w[1] -= h * .4; } }
        return v([cx + s * ((s > 0 ? hT : hB) * arc + bump), y, last ? (odd ? FING[i][1] - .001 : z - .003) : z], w, last && odd && s > 0 ? 1 : 0);
      };
      for (let j = 0; j <= 8; j++) g.push(pt(j, 1)); const side = b => { const w = { 0: fa, 1: 1 - fa }; if (!b && tw) { w[2] = tw * 1.4; w[1] -= tw * 1.4; } if (r == 5) { w[4 + (b ? 3 : 0)] = .3; w[1] = .7; } return v([cx - .001, b ? (r == 5 ? CY + edge[4] + .0012 : y1 + .0045) : (r == 5 ? CY + edge[0] - .0012 : y0 - .0045), r == 5 ? .576 : z], w); };
      g.push(side(1)); for (let j = 8; j >= 0; j--) g.push(pt(j, -1)); g.push(side(0)); return g;
    });
    for (let r = 0; r < 5; r++) for (let j = 0; j < 20; j++) { if ((r == 2 || r == 3) && (j == 18 || j == 19)) continue; const n = (j + 1) % 20; q(ring[r][j], ring[r][n], ring[r + 1][n], ring[r + 1][j]); }
    // 손가락 사이의 물갈퀴: 옆 손가락과 함께 쓰는 점
    const ZW = [.560, .5555, .5555, .5545, .556], web = [0, 1, 2, 3, 4].map(j => { const out = j == 0 || j == 4, y = CY + edge[j] + (j == 0 ? .0022 : j == 4 ? -.0020 : 0), w = h => { const o = { 1: 1 - h }; const L = [j - 1, j].filter(a => a >= 0 && a < 4); for (const a of L) o[4 + a] = h / L.length; return o; }; return { T: v([CX + .0070, y, ZW[j] + (out ? 0 : .0025)], w(out ? .8 : .62)), M: v([CX - .0005, y + (j == 0 ? -.0022 : j == 4 ? .0022 : 0), ZW[j] - (out ? 0 : .0015)], w(out ? .7 : .55)), B: v([CX - .0078, y, ZW[j] + (out ? 0 : .0005)], w(out ? .55 : .42)) }; });
    const S8 = Math.SQRT1_2, ANG = [[S8, -S8], [1, 0], [S8, S8], [0, 1], [-S8, S8], [-1, 0], [-S8, -S8], [0, -1]];
    const sheath = (first, stations, bone) => { let prev = first; for (const s of stations) { const g = ANG.map(([a, b], n) => v(add(add(s.p, s.up, a * s.r * 1.09 * (a > 0 ? s.t ?? 1 : s.b ?? 1)), s.sd, b * s.r * 1.09 * (s.s ?? 1)), s.w, a > .5 ? s.c || 0 : 0)); for (let n = 0; n < 8; n++) q(prev[n], prev[(n + 1) % 8], g[(n + 1) % 8], g[n]); prev = g; } const e = stations.at(-1), c = v(add(e.p, e.ax, e.r * .62), e.w); for (let n = 0; n < 8; n += 2) q(prev[n], prev[n + 1], prev[(n + 2) % 8], c); };
    for (let i = 0; i < 4; i++) {
      const [y, z, L, r] = FING[i], t = v([CX + .0112, CY + y, .559], { 1: .10, [4 + i]: .90 }), b = v([CX - .0112, CY + y, .5575], { 1: .42, [4 + i]: .58 }), a = web[i], c = web[i + 1], top = ring[5], j = i * 2, bt = n => 18 - n; const first = [a.T, t, c.T, c.M, c.B, b, a.B, a.M];
      q(top[j], top[j + 1], t, a.T); q(top[j + 1], top[j + 2], c.T, t); q(top[bt(j + 1)], top[bt(j)], a.B, b); q(top[bt(j + 2)], top[bt(j + 1)], b, c.B); if (i == 0) { q(top[19], top[0], a.T, a.M); q(top[18], top[19], a.M, a.B); } if (i == 3) { q(top[8], top[9], c.M, c.T); q(top[9], top[10], c.B, c.M); }
      const D = unit(dir(i)), up = unit(sub([1, 0, 0], D.map(x => x * D[0]))), sd = cross(D, up).map(x => x), at = u => add([CX, CY + y, z], D, L * u), P1 = SEG[0], P2 = SEG[0] + SEG[1], A = 4 + i, B = 8 + i, E = 12 + i, s_ = (u, r_, w, o = {}) => ({ p: at(u), r: r * r_, w, up, sd: sd[1] < 0 ? sd.map(x => -x) : sd, ax: D, ...o });
      sheath(first, [s_(P1 - .075, 1.00, { [A]: 1 }), s_(P1, 1.07, { [A]: .5, [B]: .5 }, { c: 1, b: .97 }), s_(P1 + .075, .99, { [B]: 1 }), s_(P2 - .06, .97, { [B]: 1 }), s_(P2, 1.0, { [B]: .5, [E]: .5 }, { c: .7, b: .96 }), s_(P2 + .06, .94, { [E]: 1 }), s_(.885, .93, { [E]: 1 }, { t: .88, b: 1.08 }), s_(.968, .66, { [E]: 1 }, { t: .8, b: 1.05 })]);
    }
    { // 엄지: 손바닥 앞쪽에 비운 네 칸에서 나옴
      const g = ring, first = [g[2][0], g[2][19], g[2][18], g[3][18], g[4][18], g[4][19], g[4][0], g[3][0]], A8 = [[S8, S8], [1, 0], [S8, -S8], [0, -1], [-S8, -S8], [-1, 0], [-S8, S8], [0, 1]]; let prev = first;
      const seg = [sub(TH[1], TH[0]), sub(TH[2], TH[1]), sub(TH[3], TH[2])].map(unit), pt = (i, t) => mix(TH[i], TH[i + 1], t), st = [[0, .80, .0150, { 1: .15, 2: .85 }], [1, 0, .0138, { 2: .5, 3: .5 }, 1], [1, .35, .0126, { 3: 1 }], [1, .80, .0122, { 3: 1 }], [2, 0, .0126, { 3: .5, 16: .5 }, .8], [2, .24, .0124, { 16: 1 }], [2, .62, .0120, { 16: 1 }], [2, .93, .0082, { 16: 1 }]]; let e;
      for (const [i, t, r, w, c] of st) { const ax = i && !t ? unit(add(seg[i - 1], seg[i])) : seg[i], e2 = unit(sub([1, 0, 0], ax.map(x => x * ax[0]))), e1 = cross(ax, e2), sg = e1[1] < 0 ? 1 : -1, p = pt(i, t), n = A8.map(([a, b]) => v(add(add(p, e1, sg * a * r * 1.06), e2, b * r * 1.06 * (t > .5 && i == 2 && b > 0 ? .86 : 1)), w, b > .5 ? c || 0 : 0)); for (let j = 0; j < 8; j++) q(prev[(j + 1) % 8], prev[j], n[j], n[(j + 1) % 8]); prev = n; e = [p, ax, r, w]; }
      const c = v(add(e[0], e[1], e[2] * .62), e[3]); for (let j = 0; j < 8; j += 2) q(prev[(j + 2) % 8], prev[j + 1], prev[j], c);
    }
    return { V, F };
  }
  /** 네모 그물을 한 번 나눠 매끈하게 함. 자리와 무게와 색을 같은 셈으로 나눔 */
  function smooth({ V, F }) {
    const n = V[0].length, z = () => new Array(n).fill(0), acc = (o, a, k) => { for (let i = 0; i < n; i++) o[i] += a[i] * k; }, fp = F.map(f => { const o = z(); f.forEach(i => acc(o, V[i], 1 / f.length)); return o; }), E = new Map(), vf = V.map(() => []), ve = V.map(() => []);
    F.forEach((f, fi) => f.forEach((a, j) => { const b = f[(j + 1) % f.length], k = a < b ? a * 1e5 + b : b * 1e5 + a; let e = E.get(k); if (!e) { E.set(k, e = { a, b, f: [] }); ve[a].push(e); ve[b].push(e); } e.f.push(fi); vf[a].push(fi); }));
    const O = [], put = p => O.push(p) - 1, fi = fp.map(put); for (const e of E.values()) { const o = z(); if (e.f.length == 2) { acc(o, V[e.a], .25); acc(o, V[e.b], .25); acc(o, fp[e.f[0]], .25); acc(o, fp[e.f[1]], .25); } else { acc(o, V[e.a], .5); acc(o, V[e.b], .5); } e.i = put(o); }
    const vi = V.map((p, i) => { const o = z(), bd = ve[i].filter(e => e.f.length != 2); if (bd.length) { acc(o, p, .75); for (const e of bd) acc(o, V[e.a == i ? e.b : e.a], .125); return put(o); } const m = vf[i].length; for (const f of vf[i]) acc(o, fp[f], 1 / m / m); for (const e of ve[i]) { acc(o, V[e.a], 1 / m / m); acc(o, V[e.b], 1 / m / m); } acc(o, p, (m - 3) / m); return put(o); });
    const G = []; F.forEach((f, k) => f.forEach((a, j) => { const e = (x, y) => E.get(x < y ? x * 1e5 + y : y * 1e5 + x).i, b = f[(j + 1) % f.length], c = f[(j + f.length - 1) % f.length]; G.push([vi[a], e(a, b), fi[k], e(c, a)]); })); return { V: O, F: G };
  }
  const RAWH = () => C.raw ??= smooth(cage());
  /** 손 하나. s 1 왼손, -1 오른손. o: k 크기, skin 살빛(선형), old 나이 든 손, nb 몸 뼈의 수, ids [아래팔, 손] */
  function get(s, o) {
    const sl = o.slim || 1, key = [s, sl, o.blush, o.glove, o.k, o.old, o.nb, ...o.ids, ...o.skin.map(x => x.toFixed(3))].join(); return C[key] ??= (() => {
      const { V, F } = RAWH(), n = V.length, P = V.map(p => { const q = fit(o.k * (o.glove ? 1.035 : 1), p); q[0] *= s * sl; q[1] *= sl; return q; }), N = P.map(() => [0, 0, 0]), I = [], map = i => i < 2 ? o.ids[i] : o.nb + (s > 0 ? 0 : 15) + i - 2;
      for (const [a, b, c, d] of F) for (const t of [[a, b, c], [a, c, d]]) I.push(...(s > 0 ? [t[0], t[2], t[1]] : t));
      for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i], I[i + 1], I[i + 2]], m = cross(sub(P[b], P[a]), sub(P[c], P[a])); for (const v of [a, b, c]) N[v] = add(N[v], m); }
      let vol = 0; for (let i = 0; i < I.length; i += 3) { const c0 = [CX * s, CY, .60], a = sub(P[I[i]], c0), b = sub(P[I[i + 1]], c0), c = sub(P[I[i + 2]], c0), m = cross(b, c); vol += a[0] * m[0] + a[1] * m[1] + a[2] * m[2]; }
      const fl = vol < 0 ? -1 : 1; if (fl < 0) for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]]; const U = N.map(v => unit(v).map(x => x * fl)), sk = o.skin;
      const col = P.map((p, i) => { const c = V[i][20], tip = clamp((.525 - p[2]) / .03, 0, 1) * .5, a = c * (o.blush || (o.old ? .30 : .13)); return [sk[0] * (1 - a * .35), sk[1] * (1 - a * .62 - tip * .10), sk[2] * (1 - a * .62 - tip * .08)]; });
      const SI = [], SW = []; for (const p of V) { const w = p.slice(3, 20).map((x, i) => [x, map(i)]).filter(x => x[0] > .004).sort((a, b) => b[0] - a[0]).slice(0, 4), t = w.reduce((a, b) => a + b[0], 0); while (w.length < 4) w.push([0, 0]); SI.push(...w.map(x => x[1])); SW.push(...w.map(x => x[0] / t)); }
      const geo = (p, nr, c, i, si, sw) => { const g = new THREE.BufferGeometry(), a = (k, d, z) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(d), z)); a('position', p, 3); a('normal', nr, 3); a('color', c, 3); a('hd', new Array(p.length / 3 * 4).fill(0), 4); g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint16Array(si), 4)); a('skinWeight', sw, 4); g.setIndex(i); return g; };
      const L = o.line ?? .0019, ic = LINE_(sk), ink = geo(P.flatMap((p, i) => add(p, U[i], L)), U.flatMap(u => u.map(x => -x)), P.flatMap(() => ic), Array.from({ length: I.length / 3 }, (_, i) => [I[i * 3], I[i * 3 + 2], I[i * 3 + 1]]).flat(), SI, SW);
      // 손톱
      const p2 = P.flat(), n2 = U.flat(), c2 = col.flat(), i2 = [...I], s2 = [...SI], w2 = [...SW], nail = (at, ax, up, r, L_, bone) => { const sd = cross(ax, up), b0 = p2.length / 3, nu = 6, nv = 5, base = mix(sk, [1, .86, .80], .42); for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu * 2 - 1, v = j / nv, w = (.80 - .10 * (1 - v) ** 3 - (v > .8 ? .16 * (v - .8) / .2 : 0)) * (1 - .10 * (1 - v)), a = u * w * .98, cu = Math.abs(u) ** 4, z = lerp(-.5, .5, v) * L_ - (v < .3 ? cu * -.14 * L_ * (1 - v / .3) : 0) - (v > .7 ? cu * .16 * L_ * (v - .7) / .3 : 0), h = r * (1.0 - .10 * v * v) + (i == 0 || i == nu || j == 0 ? -.0008 : .0006), p = add(add(add(at, ax, z), up, Math.cos(a) * h), sd, Math.sin(a) * h), m = unit(add(up.map(x => x * Math.cos(a)), sd, Math.sin(a))), q = fit(o.k, p), e = i == 0 || i == nu || j == 0; p2.push(q[0] * s * sl, q[1] * sl, q[2]); n2.push(m[0] * s, m[1], m[2]); c2.push(...(e ? [sk[0] * .74, sk[1] * .60, sk[2] * .56] : j == nv ? mix(base, [1, .95, .90], .6) : base)); s2.push(map(bone), 0, 0, 0); w2.push(1, 0, 0, 0); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b0 + j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; for (const t of [[a, b, c], [b, d, c]]) { const g = t.map(x => p2.slice(x * 3, x * 3 + 3)), m = cross(sub(g[1], g[0]), sub(g[2], g[0])), nn = n2.slice(t[0] * 3, t[0] * 3 + 3); i2.push(...(m[0] * nn[0] + m[1] * nn[1] + m[2] * nn[2] > 0 ? t : [t[0], t[2], t[1]])); } } };
      if (!o.glove) for (let i = 0; i < 4; i++) { const [y, z, l, r] = FING[i], D = unit(dir(i)), up = unit(sub([1, 0, 0], D.map(x => x * D[0]))); nail(add([CX, CY + y, z], D, l * .885), D, up, r * .90, l * .135, 12 + i); }
      if (!o.glove) { const ax = unit(sub(TH[3], TH[2])), e2 = unit(sub([1, 0, 0], ax.map(x => x * ax[0]))), e1 = cross(ax, e2), sg = e1[1] < 0 ? 1 : -1, up = unit(add(e2, e1, sg * .25)); nail(mix(TH[2], TH[3], .60), ax, up, .0106, .0135, 16); }
      return [{ g: geo(p2, n2, c2, i2, s2, w2), k: 'lit' }, { g: ink, k: 'ink' }];
    })();
  }
  /** 블렌더의 손을 걷어 내고 살빛을 적어 둠 */
  function bare(R, parts) {
    const id = R.h.bones?.map(b => b[0]); if (!id) return PROP[R.h.name] ? prop(R.h.name) : parts; const H = ['hand.L', 'hand.R', 'fing.L', 'fing.R'].map(n => id.indexOf(n)), sum = [0, 0, 0]; let m = 0;
    for (const { g, k } of parts) { const I = g.attributes.skinIndex?.array, W = g.attributes.skinWeight?.array, x = g.index.array, c = g.attributes.color, p = g.attributes.position.array, nb = id.length; if (!I) continue; const n = p.length / 3, on = new Uint8Array(n); for (let i = 0; i < n; i++) { let w = 0; for (let j = 0; j < 4; j++) { const q = I[i * 4 + j]; if (W[i * 4 + j] && (H.includes(q) || q >= nb)) w += W[i * 4 + j]; } if (w > 200) { on[i] = 1; if (k != 'ink' && p[i * 3 + 2] < .60) { sum[0] += c.getX(i); sum[1] += c.getY(i); sum[2] += c.getZ(i); m++; } } for (let j = 0; j < 4; j++) if (I[i * 4 + j] >= nb) I[i * 4 + j] = H[0]; } for (let t = 0; t < x.length; t += 3) if (on[x[t]] && on[x[t + 1]] && on[x[t + 2]]) x[t + 1] = x[t + 2] = x[t]; g.index.needsUpdate = true; }
    if (m) R.palm = { skin: sum.map(x => x / m), k: R.h.hk || 1, old: /^p_(old|yg|gu|po|gm|dad14|mom14|dad10|mom10)/.test(R.h.name) ? 1 : 0, nb: id.length }; return parts;
  }
  /** 인물에게 두 손을 붙임 */
  function wear(w, sk) {
    let o = RAW[w.raw].palm; if (!o) return; if (w.raw.endsWith('momsick')) { const m = (o.skin[0] + o.skin[1] + o.skin[2]) / 3; o = { ...o, old: 1, skin: o.skin.map((e, i) => lerp(e, m * [1.09, 1.08, 1.04][i], .78)) }; }      // 병상의 어머니는 손도 얼굴처럼 핏기를 덜어 냄(wear.js)
    for (const [s, q] of [['L', 1], ['R', -1]]) for (const { g, k } of get(q, { ...o, ids: [w.names.indexOf('forearm.' + s), w.names.indexOf('hand.' + s)] })) { const m = new THREE.SkinnedMesh(g, mat(k, true)); m.bind(sk, new THREE.Matrix4()); m.frustumCulled = false; m.castShadow = m.receiveShadow = k == 'lit'; m.userData.k = k; m.userData.palm = s; w.root.add(m); }
  }
  /** 얇은 일회용 장갑. 처음 낄 때 만들어 두고, 그 뒤에는 맨손과 바꿔 보이기만 함 */
  function glove(w, on) {
    const o = RAW[w.raw].palm; if (!o || !on && !w.glM) return;
    if (!w.glM) { w.glM = []; for (const [s, q] of [['L', 1], ['R', -1]]) for (const { g, k } of get(q, { ...o, old: 0, glove: 1, skin: new THREE.Color('#a9cbe2').toArray(), ids: [w.names.indexOf('forearm.' + s), w.names.indexOf('hand.' + s)] })) { const m = new THREE.SkinnedMesh(g, mat(k, true)); m.bind(w.sk, new THREE.Matrix4()); m.frustumCulled = false; m.castShadow = m.receiveShadow = k == 'lit'; w.root.add(m); w.glM.push(m); } }
    for (const m of w.glM) m.visible = !!on; for (const m of w.root.children) if (m.userData.palm) m.visible = !on;
  }
  /** 마디마다의 각도. g 는 GRIP 의 한 모양, i 는 마디 번호, S 는 왼손 1 */
  function turn(g, i, S) {
    if (i == 0) return [g.t[0], g.t[1] * S]; if (i == 1) return [0, g.u * .55 * S]; if (i == 14) return [0, g.u * .75 * S]; const j = (i - 2) % 4, r = i < 6 ? 0 : i < 10 ? 1 : 2; if (g.x !== undefined) return [0, (j == g.x - 1 ? [2, 9, 6] : [76, 88, 50])[r] * S];      /* g.x: 그 손가락만 내밂(0 엄지) */ const c = g.c * j, sp = r ? 0 : (g.s || 0) * [-1, -.25, .5, 1.2][j]; return [sp, ([g.a + c, g.b + c, g.d ?? (g.b + c) * .62][r]) * S];
  }
  /** 크게 보이는 손 소품. K 크기, skin 살빛, g 손 모양, sl 소매 [색, 속에 비친 소맷부리], at 손에서 원점이 될 자리 [손끝에서 손목 쪽으로, 위로], fat 통통한 정도, y1 소매 끝, dz 소매가 처지는 정도 */
  const PROP = {
    i_hand_dad: { K: 2.15, skin: '#e9b48a', old: 1, g: { a: 9, b: 13, c: 3, t: [2, 2], u: 8, s: 5 }, sl: ['#b5652a'], y1: .75 },
    i_hand_mom: { K: 2.02, skin: '#ead2c0', old: 1, g: { a: 9, b: 12, c: 3, t: [6, 8], u: 10, s: 1 }, sl: ['#f1ead8'], y1: .62 },
    i_hand_me: { K: 2.12, skin: '#f0c19a', g: { a: 17, b: 24, c: 2, d: 14, t: [16, 6], u: 18, s: 1 }, sl: ['#2a2b32', '#f1eee6'], y1: 1.15 },
    i_hand_baby: { K: 1.22, skin: '#f8cfb0', g: { a: 10, b: 52, c: 2, d: 46, t: [30, 10], u: 10, s: 10 }, sl: ['#f7ecc9'], y1: .62, fat: 1.34, grip: .030, z0: .518, len: .95, dz: .10, chub: 1 },
  }, TIP = {};
  function prop(name, g_) {
    const o = g_ ? { ...PROP[name], g: g_ } : PROP[name], S = -1, M = [], E = new THREE.Euler(), sh = z => !o.chub ? z : z > .575 ? .575 + (z - .575) * .80 : .575 - (.575 - z) * (o.len || .66), f = o.fat || 1, top = o.grip ? .0195 * o.K * f + o.grip : .07, z0 = o.grip ? o.z0 || .566 : .4945, y0 = o.grip ? 0 : -.30, J = joints(1).map(p => [p[0] * S, p[1], sh(p[2])]);      // sh: 아기 손은 손가락과 손바닥이 짧음
    J.forEach((p, i) => { const [x, y] = turn(o.g, i, S), a = PARENT[i], m = new THREE.Matrix4().makeRotationFromEuler(E.set(x * Math.PI / 180, y * Math.PI / 180, 0, 'ZYX')).setPosition(...sub(p, a < 0 ? [0, 0, 0] : J[a])); M.push(a < 0 ? m : m.premultiply(M[a])); });
    const to = v => [-(v[1] - CY) * o.K * (o.chub ? 1.18 : 1), (v[2] - z0) * o.K + y0, -(v[0] + CX) * o.K * f + top], v3 = new THREE.Vector3(), sum = (i, p, W, I, dir) => { const r = [0, 0, 0]; for (let j = 0; j < 4; j++) { const w = W[i * 4 + j], b = I[i * 4 + j] - 17; if (!w) continue; if (b < 0) v3.set(...p); else if (dir) v3.set(...p).transformDirection(M[b]); else v3.set(...sub(p, J[b])).applyMatrix4(M[b]); r[0] += v3.x * w; r[1] += v3.y * w; r[2] += v3.z * w; } return r; };
    const out = get(S, { k: 1, old: o.old, blush: o.chub && .55, nb: 2, ids: [0, 1], skin: new THREE.Color(o.skin).toArray(), line: .0019 / Math.max(1, o.K * .62) }).map(({ g, k }) => { const p = g.attributes.position.array, n = g.attributes.normal.array, W = g.attributes.skinWeight.array, I = g.attributes.skinIndex.array, m = p.length / 3, P = new Float32Array(m * 3), N = new Float32Array(m * 3), G = new THREE.BufferGeometry();
      for (let i = 0; i < m; i++) { P.set(to(sum(i, [p[i * 3], p[i * 3 + 1], sh(p[i * 3 + 2])], W, I)), i * 3); const q = sum(i, n.slice(i * 3, i * 3 + 3), W, I, 1); N.set(unit([-q[1], q[2], -q[0] / f]), i * 3); }
      G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(N, 3)); G.setAttribute('color', g.attributes.color); G.setIndex(g.index); return { g: G, k }; });
    // 손가락마다 쥘 수 있는 자리: 엄지, 검지, 중지, 약지, 새끼
    TIP[name + (g_?.x ?? '')] = [14, 10, 11, 12, 13].map((b, i) => { const l = i ? FING[i - 1][2] * .10 : .010, d = i ? dir(i - 1) : unit(sub(TH[3], TH[2])); return to(v3.set(d[0] * S * l, d[1] * l, d[2] * l).applyMatrix4(M[b]).toArray()); });
    // 소매: 겹쳐 접은 끝단이 있고 팔꿈치 쪽으로 굵어짐
    const K = new SHOES.Kit(), yw = (sh(.672) - z0) * o.K + y0, r0 = .0345 * o.K, tube = (a, b, r, col, in_) => { const Y = [[a + .05, -.012], [a, -.010], [a - .003, -.004], [a, 0], [a + .028, .002], [a + .033, -.003], ...Array.from({ length: 12 }, (_, i) => [lerp(a + .05, b, i / 11), .032 * (i / 11) ** .7 + .0035 * Math.sin(i * 2.1)])];
      K.grid((in_ ? Y.slice(0, 5) : Y).map(([y, q]) => Array.from({ length: 36 }, (_, i) => { const w = i / 36 * Math.PI * 2, c = o.fat ? 1.12 : 1; return [Math.cos(w) * (r + q * o.K * .5) * c - .0105 * o.K, y, top - .0125 * o.K * f * Math.max(0, 1 - Math.max(0, y - a) * 3) + Math.sin(w) * (r + q * o.K * .5) * .90 * c - (o.dz || 0) * Math.max(0, y - a) ** 1.25]; })), col, { ring: 1, flip: 1, ink: .0030 }); };
    if (o.chub) {      // 아기 팔: 손목과 팔뚝에 살이 접힌 금이 있고, 소매는 그 위에서 시작함
      const Y = [[-.022, .70], [-.008, .84], [0, .90], [.008, 1.02], [.020, 1.14], [.034, 1.17], [.046, 1.10], [.053, 1.00], [.057, .98], [.062, 1.04], [.074, 1.20], [.092, 1.28], [.120, 1.28], [.150, 1.20]];
      K.grid(Y.map(([y, q]) => Array.from({ length: 36 }, (_, i) => { const w = i / 36 * Math.PI * 2; return [Math.cos(w) * r0 * q * 1.04 - .0105 * o.K, yw + y, top - .0125 * o.K * f + Math.sin(w) * r0 * q * .92]; })), o.skin, { ring: 1, flip: 1, ink: .0022 }); tube(yw + .098, o.y1, r0 * 1.42, o.sl[0]);
      return [...out, ...K.done()];
    }
    if (o.sl[1]) tube(yw - .030, o.y1, r0 * .95, o.sl[1], 1); tube(yw, o.y1, r0 * 1.06, o.sl[0]);
    return [...out, ...K.done()];
  }
  /** 놓인 손 소품의 손가락을 움직임. L 손 모양의 차례(첫째는 소품의 제 모양). 돌려주는 함수에 0부터 L.length 까지를 넣음 */
  function live(o, name, L) {
    const M = o.children.filter(m => m.isMesh), K = [M.map(m => m.geometry), ...L.map(g => tint_(prop(name, g)).map(q => q.g))].map(G => G.map(g => ['position', 'normal'].map(n => g.attributes[n]?.array))); M.forEach(m => { m.geometry = m.geometry.clone(); });
    return u => { const i = Math.min(L.length - 1, Math.floor(u)), t = u - i; M.forEach((m, j) => ['position', 'normal'].forEach((n, c) => { const a = m.geometry.attributes[n], p = K[i][j][c], q = K[i + 1][j][c]; if (!a || !p || !q) return; for (let v = 0; v < a.array.length; v++) a.array[v] = p[v] + (q[v] - p[v]) * t; a.needsUpdate = true; })); };
  }
  return { TIP, live, joints, PARENT, get, bare, wear, glove, turn, cage, smooth };
})();
