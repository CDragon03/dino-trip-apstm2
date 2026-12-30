'use strict';
/** 발에 신는 것. 블렌더의 발(살구색 덩어리)은 지우고 여기서 운동화, 구두, 작업화, 슬리퍼, 병원 실내화, 양말을 만들어 발뼈에 붙임.
 *  장소가 바뀌거나 마당과 마루를 오가면 저절로 갈아 신음. 장면에서 직접 정할 때는 P.me.wear = 'sock' 처럼 적고, 되돌릴 때는 null */
const SHOES = (() => {
  const Y0 = .080, Y1 = -.186, sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mix = (T, u) => { let i = 0; while (i < T.length - 2 && u > T[i + 1][0]) i++; const [a, p] = T[i], [b, q] = T[i + 1]; return lerp(p, q, sm(a, b, u)); };
  const RGB = c => Array.isArray(c) ? c : new THREE.Color(c).toArray();
  /** 여러 겉면을 모아 살과 테두리 두 덩어리로 만듦. w: 0 천, -1 가죽이나 고무(윤이 남) */
  class Kit {
    constructor() { this.P = []; this.N = []; this.C = []; this.H = []; this.I = []; this.iP = []; this.iC = []; this.iI = []; }
    /** 줄마다 점의 수가 같은 그물 */
    grid(rows, col, { w = 0, ink = .0020, ring = 0, flip = 0 } = {}) {
      const n = rows[0].length, m = rows.length, V = rows.flat(), F = [], c = typeof col == 'function' ? col : (q => () => q)(RGB(col));
      for (let j = 0; j < m - 1; j++) for (let i = 0; i < n - (ring ? 0 : 1); i++) { const a = j * n + i, b = j * n + (i + 1) % n, d = a + n, e = b + n; flip ? F.push(a, d, b, b, d, e) : F.push(a, b, d, b, e, d); }
      const M = new Map(), K = V.map(v => v.map(x => Math.round(x * 2e4)).join()), A = V.map(() => 0); K.forEach((k, i) => { if (!M.has(k)) M.set(k, [0, 0, 0]); A[i] = M.get(k); });
      for (let t = 0; t < F.length; t += 3) { const [p, q, r] = [V[F[t]], V[F[t + 1]], V[F[t + 2]]], u = q.map((x, i) => x - p[i]), v = r.map((x, i) => x - p[i]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const s of new Set([A[F[t]], A[F[t + 1]], A[F[t + 2]]])) for (let i = 0; i < 3; i++) s[i] += x[i]; }
      const b = this.P.length / 3, d = this.iP.length / 3;
      V.forEach((v, i) => { const s = A[i], l = Math.hypot(...s) || 1, q = s.map(x => x / l), k = c(Math.floor(i / n), i % n); this.P.push(...v); this.N.push(...q); this.C.push(...k); this.H.push(v[0], v[1], v[2], w); if (ink) { this.iP.push(v[0] + q[0] * ink, v[1] + q[1] * ink, v[2] + q[2] * ink); this.iC.push(...LINE_(k)); } });
      for (const f of F) this.I.push(b + f); if (ink) for (let t = 0; t < F.length; t += 3) this.iI.push(d + F[t], d + F[t + 2], d + F[t + 1]);
      return this;
    }
    /** 끈, 테두리, 바느질: 점들을 잇는 줄. 납작하게 하려면 r2 */
    cord(L, r, col, o = {}) {
      const n = L.length, k = o.k || 8, r2 = o.r2 || r, rows = [], cl = o.close; let up = V3(...(o.up || [0, 0, 1]));
      for (let i = 0; i < n + (cl ? 1 : 0); i++) { const p = L[i % n], a = L[cl ? (i - 1 + n) % n : Math.max(0, i - 1)], b = L[cl ? (i + 1) % n : Math.min(n - 1, i + 1)], t = V3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), N = o.nor ? V3(...o.nor[i % n]) : up.clone(); const s = V3().crossVectors(t, N).normalize(); N.crossVectors(s, t).normalize(); const row = []; for (let j = 0; j < k; j++) { const q = j / k * Math.PI * 2, x = Math.cos(q) * r, z = Math.sin(q) * r2; row.push([p[0] + s.x * x + N.x * z, p[1] + s.y * x + N.y * z, p[2] + s.z * x + N.z * z]); } rows.push(row); }
      if (!cl) { rows.unshift(rows[0].map(() => L[0])); rows.push(rows[0].map(() => L[n - 1])); }
      return this.grid(rows, col, { ring: 1, ink: .0012, flip: 1, ...o });
    }
    done(side) {      // side -1: 오른발은 거울처럼
      const g = (P, N, C, I, H) => { const G = new THREE.BufferGeometry(), a = Float32Array.from(P), n = N && Float32Array.from(N), h = H && Float32Array.from(H), x = Uint32Array.from(I); if (side < 0) { for (let i = 0; i < a.length; i += 3) { a[i] = -a[i]; if (n) n[i] = -n[i]; } for (let i = 0; i < x.length; i += 3) { const t = x[i]; x[i] = x[i + 1]; x[i + 1] = t; } } G.setAttribute('position', new THREE.BufferAttribute(a, 3)); if (n) G.setAttribute('normal', new THREE.BufferAttribute(n, 3)); G.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); if (h) G.setAttribute('hd', new THREE.BufferAttribute(h, 4)); G.setIndex(new THREE.BufferAttribute(x, 1)); return G; };
      return [{ g: g(this.P, this.N, this.C, this.I, this.H), k: 'lit' }, { g: g(this.iP, null, this.iC, this.iI), k: 'ink' }];
    }
  }
  /** 신골. W: 자리마다 반너비, H: 발등 높이, s: 밑창 높이. +x 가 바깥쪽 */
  function last(o) {
    const L = { y0: Y0, y1: Y1, ...o }, y = u => lerp(L.y0, L.y1, u), hs = u => mix(L.s, u), e = L.toe || 2.2, t0 = L.t0 || .74;
    const end = u => u < .20 ? Math.sqrt(Math.max(0, 1 - ((.20 - u) / .20) ** 2)) : u > t0 ? Math.max(0, 1 - ((u - t0) / (1 - t0)) ** e) ** (1 / e) : 1;
    const c = u => -.004 + .006 * sm(.3, .7, u) - (L.skew ?? .010) * sm(.72, 1, u), hw = (u, q) => mix(L.W, u) * end(u) * (q > 0 ? 1.03 : u > .3 && u < .6 ? .95 : 1), h0 = L.h0 || .82;
    const H = u => { const h = mix(L.H, u); return u > h0 ? hs(u) + (h - hs(u)) * Math.max(0, 1 - ((u - h0) / (1 - h0)) ** 2.3) ** .5 : h; }, sp = u => (L.spring ?? .010) * sm(.70, 1, u) ** 1.5;
    /** 겉면의 점. f -1(안쪽 밑) ~ 0(발등) ~ 1(바깥쪽 밑), d 겉으로 띄움 */
    const S = (u, f, d = 0) => { u = clamp(u, 0, 1); const a = (1 - Math.abs(f)) * Math.PI / 2, q = Math.sign(f) || 1, w = hw(u, q) - .002, z0 = hs(u) - .002, h = H(u) - z0, k = L.box || .86; const p = [c(u) + q * w * Math.cos(a) ** k, y(u), z0 + h * Math.sin(a) ** k + sp(u)]; if (!d) return p; const n = nor(u, f); return p.map((x, i) => x + n[i] * d); };
    const nor = (u, f) => { const e = .012, a = S(clamp(u - e, .004, .996), f), b = S(clamp(u + e, .004, .996), f), g = S(u, Math.max(-1, f - .03)), h = S(u, Math.min(1, f + .03)), t = b.map((x, i) => x - a[i]), s = h.map((x, i) => x - g[i]), n = V3(...t).cross(V3(...s)).normalize(); return n.dot(V3(f, 0, 1 - Math.abs(f))) < 0 ? n.negate().toArray() : n.toArray(); };
    const rim = (z, off, n = 60) => Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, q = t < Math.PI ? 1 : -1, u = (1 - Math.cos(t)) / 2, a = Math.PI * 2 / n * .5, g = v => { const Q = v % (Math.PI * 2), U = (1 - Math.cos(Q)) / 2, s = Q < Math.PI ? 1 : -1; return [c(U) + s * hw(U, s), y(U)]; }, p = g(t), A = g(t + Math.PI * 2 - a), B = g(t + a), l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [p[0] - (B[1] - A[1]) / l * off * -1 * -1, p[1] + (B[0] - A[0]) / l * off, (typeof z == 'function' ? z(u) : z) + sp(u) * (typeof z == 'function' ? 1 : .8)]; });
    return { S, nor, rim, hs, H, y, c, hw, sp };
  }
  const U_ = (n, a = 0, b = 1) => Array.from({ length: n + 1 }, (_, i) => lerp(a, b, (1 - Math.cos(i / n * Math.PI)) / 2));
  /** 밑창: 바닥에서 위로 올라가는 테. 층마다 [높이 비율, 밖으로 나온 정도, 색] */
  function sole(k, L, lay, w, bed) {
    for (let i = 0; i < lay.length - 1; i++) { const [a, p, col] = lay[i], [b, q] = lay[i + 1], z = f => u => L.hs(u) * f, m = lerp(p, q, .5) + .0012; k.grid([L.rim(z(a), p), L.rim(z(lerp(a, b, .2)), lerp(p, m, .7)), L.rim(z(lerp(a, b, .5)), m), L.rim(z(lerp(a, b, .8)), lerp(q, m, .7)), L.rim(z(b), q)], col, { ring: 1, w }); }
    const cap = (f, off, col, up) => { const R = L.rim(u => L.hs(u) * f, off), n = R.length, a = [], b = [], m = []; for (let i = 0; i <= n / 2; i++) { a.push(R[i]); b.push(R[(n - i) % n]); m.push(R[i].map((x, j) => (x + R[(n - i) % n][j]) / 2)); } k.grid([a, m, b], col, { w, ink: 0, flip: up }); };
    cap(0, lay[0][1], lay[0][2], 0); cap(1, lay[lay.length - 1][1], bed || lay[lay.length - 2][2], 1);
  }
  /** 겉면. u0(f): 어디서부터 덮는지(슬리퍼는 발등부터) */
  function upper(k, L, col, { w = 0, u0 = null, n = 40, m = 24, u1 = 1 } = {}) { k.grid(Array.from({ length: m + 1 }, (_, j) => { const f = Math.sin((j / m * 2 - 1) * Math.PI / 2); return U_(n).map(t => L.S(lerp(u0 ? u0(f) : 0, u1, t), f)); }), col, { w }); }
  /** 덧댄 조각: (a, b) 0~1 을 겉면의 자리로 바꾸는 함수 */
  function patch(k, L, fn, col, { w = 0, d = .0016, n = 14, m = 8, ink = .0008, ed = 1 } = {}) {      // ed: 가장자리를 겉면 속으로 넣음(2 뒤꿈치 끝은 빼고, 3 앞코 끝은 빼고)
    const R = Array.from({ length: m + 1 }, (_, j) => Array.from({ length: n + 1 }, (_, i) => { const [u, f] = fn(i / n, j / m); return L.S(u, f, ed && (i == 0 && ed != 2 || j == 0 || i == n && ed != 3 || j == m) ? -.0008 : d); }));
    let s = 0; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const p = R[j][i], a = V3(...R[j][i + 1]).sub(V3(...p)), b = V3(...R[j + 1][i]).sub(V3(...p)); s += a.cross(b).dot(V3(...L.nor(...fn((i + .5) / n, (j + .5) / m)))); } k.grid(R, col, { w, ink, flip: s < 0 });
  }
  const line = (k, L, pts, r, col, o = {}) => k.cord(pts.map(([u, f]) => L.S(u, f, o.d ?? r * .5)), r, col, { nor: pts.map(([u, f]) => L.nor(u, f)), ...o });
  const arc = (fn, n = 18) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  /** 발목이 들어가는 자리의 테 */
  function collar(k, z, r, col, o = {}) { k.cord(Array.from({ length: 28 }, (_, i) => { const a = i / 28 * Math.PI * 2, s = Math.sin(a); return [-.004 + Math.cos(a) * (o.rx || .046), .016 - s * (o.ry || .052), z + (o.dip || .006) * Math.cos(a * 2) * -1 + s * (o.fr || .004)]; }), r, col, { close: 1, w: o.w || 0 }); }
  /** 양말 신은 발. z: 발판 높이. toe, heel: 앞코와 뒤꿈치의 색 */
  function sock(k, z, col, toe, { rib = 1, thin = 0 } = {}) {
    const L = last({ y0: .068, y1: -.160 + thin, s: [[0, .001], [1, .001]], W: [[0, .038], [.35, .038], [.70, .047], [1, .044]], H: [[0, .066], [.30, .098], [.46, .078], [.72, .052], [1, .040]], spring: .002, t0: .72, box: .92, h0: .78 }), up = { ...L, S: (u, f, d) => { const p = L.S(u, f, d); p[2] += z; return p; } }, A = RGB(col), B = RGB(toe), G = U_(40);
    k.grid(Array.from({ length: 25 }, (_, j) => { const f = Math.sin((j / 24 * 2 - 1) * Math.PI / 2); return G.map(t => up.S(t, f)); }), (j, i) => { const u = G[i], f = Math.sin((j / 24 * 2 - 1) * Math.PI / 2); return u > .86 || u < .17 - .10 * (1 - Math.abs(f)) ? B : A; });
    const R = L.rim(() => z + .001, -.002, 40), a = [], b = []; for (let i = 0; i <= 20; i++) { a.push(R[i]); b.push(R[(40 - i) % 40]); } k.grid([a, b], col, { ink: 0, flip: 1 });
    line(k, up, arc(t => [.862, -.96 + t * 1.92]), .0011, '#' + new THREE.Color(toe).multiplyScalar(.72).getHexString(), { ink: 0 });
    const rows = []; for (let j = 0; j <= 14; j++) { const q = j / 14; rows.push(Array.from({ length: 48 }, (_, i) => { const w = i / 48 * Math.PI * 2, r = 1 + (rib && j > 2 ? .022 * Math.cos(i / 48 * Math.PI * 48) : 0); return [-.006 + Math.cos(w) * lerp(.039, .036, q) * r, .018 + Math.sin(w) * lerp(.046, .039, q) * r, z + lerp(.050, .118, q)]; })); } k.grid(rows, col, { ring: 1, ink: .0016 });
  }
  const dark = (c, q = .7) => '#' + new THREE.Color(c).multiplyScalar(q).getHexString();
  /** 벗어 놓은 신의 속: 발목 자리에 어두운 깔창 */
  function hollow(k, z, c) { const R = r => Array.from({ length: 28 }, (_, i) => { const a = i / 28 * Math.PI * 2; return [-.004 + Math.cos(a) * .044 * r, .016 - Math.sin(a) * .050 * r, z + (r < 1 ? .0010 : 0)]; }); k.grid([R(1), R(.5), R(.02)], dark(c, .22), { ring: 1, ink: 0, flip: 1 }); }
  const N_ = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  /** t 를 k 에 옮겨 담음. s -1 은 거울처럼 */
  function merge_(k, t, s, M) {
    const b = k.P.length / 3, d = k.iP.length / 3, v = V3(), put = (A, B, dir) => { for (let i = 0; i < A.length; i += 3) { v.set(s * A[i], A[i + 1], A[i + 2]); dir ? v.transformDirection(M) : v.applyMatrix4(M); B.push(v.x, v.y, v.z); } }, ix = (A, B, n) => { for (let i = 0; i < A.length; i += 3) s > 0 ? B.push(A[i] + n, A[i + 1] + n, A[i + 2] + n) : B.push(A[i + 1] + n, A[i] + n, A[i + 2] + n); };
    put(t.P, k.P); put(t.N, k.N, 1); for (const n of ['C', 'H', 'iC']) for (const x of t[n]) k[n].push(x); put(t.iP, k.iP); ix(t.I, k.I, b); ix(t.iI, k.iI, d);
  }
  const MAKE = {
    /** 벗어 놓은 한 켤레 */
    pair(k, { of, ...o }) { const t = new Kit(); MAKE[of](t, o); for (const s of [1, -1]) { const b = k.P.length / 3, d = k.iP.length / 3, x = v => v.map((q, i) => i % 3 ? q : s * q + s * .075); k.P.push(...x(t.P)); k.N.push(...t.N.map((q, i) => i % 3 ? q : s * q)); k.C.push(...t.C); k.H.push(...t.H); k.iP.push(...x(t.iP)); k.iC.push(...t.iC); const f = (I, n) => { for (let i = 0; i < I.length; i += 3) s > 0 ? k_(I[i] + n, I[i + 1] + n, I[i + 2] + n) : k_(I[i + 1] + n, I[i] + n, I[i + 2] + n); }; let to = k.I; const k_ = (...a) => to.push(...a); f(t.I, b); to = k.iI; f(t.iI, d); } },
    /** 맨발. 엄지발가락이 안쪽(-x) */
    bare(k, { c = '#f3c9a5' }) {
      const L = last({ y0: .068, y1: -.142, s: [[0, .001], [1, .001]], W: [[0, .032], [.35, .033], [.72, .046], [1, .040]], H: [[0, .066], [.30, .096], [.46, .072], [.74, .044], [1, .026]], spring: .002, t0: .84, box: .90, h0: .80 }), S = RGB(c), pink = [S[0], S[1] * .80, S[2] * .76], mx = (t) => S.map((x, i) => lerp(x, pink[i], t));
      k.grid(Array.from({ length: 25 }, (_, j) => { const f = Math.sin((j / 24 * 2 - 1) * Math.PI / 2); return U_(40).map(t => L.S(t, f)); }), (j, i) => mx(i < 7 ? .5 : 0)); const R = L.rim(() => .001, -.002, 40), a = [], b = []; for (let i = 0; i <= 20; i++) { a.push(R[i]); b.push(R[(40 - i) % 40]); } k.grid([a, b], c, { ink: 0, flip: 1 });
      const egg = (x, y, z, rx, ry, rz, col, ink) => k.grid(Array.from({ length: 11 }, (_, j) => { const p = j / 10 * Math.PI; return Array.from({ length: 16 }, (_, i) => { const q = i / 16 * Math.PI * 2; return [x + Math.sin(p) * Math.cos(q) * rx, y - Math.cos(p) * ry, z + Math.sin(p) * Math.sin(q) * rz]; }); }), col, { ring: 1, ink, flip: 1 });
      for (const [x, y, r, l] of [[-.0290, -.140, .0150, .029], [-.0045, -.143, .0105, .022], [.0130, -.137, .0100, .021], [.0285, -.128, .0094, .019], [.0410, -.115, .0088, .017]]) { egg(x, y, r * .94, r, l, r * .90, mx(.38), .0016); egg(x, y - l * .52, r * 1.52, r * .58, l * .30, r * .26, [S[0], S[1] * .92, S[2] * .90], .0005); }
      const rows = []; for (let j = 0; j <= 14; j++) { const q = j / 14; rows.push(Array.from({ length: 40 }, (_, i) => { const w = i / 40 * Math.PI * 2, b_ = .0035 * Math.max(0, Math.abs(Math.cos(w)) - .75) * 4 * Math.exp(-(((q - .35) / .2) ** 2)); return [-.006 + Math.cos(w) * (lerp(.036, .0335, q) + b_), .018 + Math.sin(w) * lerp(.043, .037, q), lerp(.046, .118, q)]; })); } k.grid(rows, c, { ring: 1, ink: .0016 });
    },
    sock(k, { sock: c = '#d9d5ca', toe }) { sock(k, 0, c, toe || dark(c, .78)); },
    /** 운동화. c 몸, a 덧댐, l 끈, so 밑창, strap 찍찍이 */
    sneaker(k, { c = '#eceae4', a = '#5b7391', l = '#fbfaf6', so = '#fbf8f0', line: ln = '#8b94a0', strap, sock: q = '#d9d5ca', wide = 1, empty: E }) {
      const L = last({ s: [[0, .034], [.45, .028], [1, .022]], W: [[0, .042 * wide], [.35, .043 * wide], [.68, .055 * wide], [1, .052 * wide]], H: [[0, .092], [.22, .084], [.42, .100], [.62, .078], [.80, .062], [1, .058]], spring: .012, toe: 2.4 });
      sole(k, L, [[0, -.004, dark(ln, .8)], [.18, .002, so], [.74, .0045, so], [1, .0012, so]], 0);
      k.cord(L.rim(u => L.hs(u) * .60, .0052), .0011, ln, { close: 1, ink: 0 });
      upper(k, L, c); const T = (f0, f1) => (x, y) => { const f = lerp(f0, f1, y); return [f, f]; };
      patch(k, L, (x, y) => { const f = (y * 2 - 1) * .97, e = .845 - .05 * Math.abs(f) ** 2; return [lerp(e, .995, x), f]; }, a, { n: 10, m: 20, ed: 3 });      // 앞코
      patch(k, L, (x, y) => { const f = (y * 2 - 1) * .97; return [lerp(0, .20 + .10 * Math.abs(f) ** 2, x), f]; }, a, { n: 10, m: 20, ed: 2 });      // 뒤꿈치
      for (const s of [1, -1]) { patch(k, L, (x, y) => [lerp(.36, .54, x) + .13 * y, s * lerp(.96, .46, y)], a, { n: 6, m: 10 }); patch(k, L, (x, y) => [lerp(.59, .63, x) + .06 * y, s * lerp(.96, .62, y)], ln, { n: 3, m: 8 }); }      // 옆 덧댐
      patch(k, L, (x, y) => [lerp(.40, .765, x), (y * 2 - 1) * lerp(.36, .22, x)], dark(c, .90), { n: 14, m: 8, d: .0010 });      // 혀
      if (strap) { for (const [u, h] of [[.50, .075], [.655, .062]]) { patch(k, L, (x, y) => [u + (x - .5) * h * 1.7 + .02 * y, lerp(-.80, .66, y)], strap, { n: 6, m: 18, d: .0046, ink: .0012 }); patch(k, L, (x, y) => [u + .02 + (x - .5) * h * 1.2, lerp(.46, .60, y)], dark(strap, .82), { n: 5, m: 5, d: .0056 }); } }
      else {
        for (const s of [1, -1]) patch(k, L, (x, y) => [lerp(.42, .775, x), s * (lerp(.34, .22, x) + y * .13)], a, { n: 14, m: 4, d: .0026 });
        for (let i = 0; i < 5; i++) { const u = .475 + i * .066, w = lerp(.42, .30, i / 4); line(k, L, arc(t => [u + (i % 2 ? 1 : -1) * .010 * (t - .5), lerp(-w, w, t)], 12), .0034, l, { r2: .0022, d: .0036 }); for (const s of [1, -1]) if (i < 4) line(k, L, arc(t => [u + .066 * t, s * lerp(w, -w * .8, t)], 12), .0026, l, { r2: .0018, d: .0022 }); }
        for (const s of [1, -1]) line(k, L, arc(t => [.44 + .075 * Math.sin(t * Math.PI * 2) * .5 + .05 * t, s * (.06 + .40 * Math.sin(t * Math.PI))], 16), .0024, l, { d: .006 }); }      // 리본
      collar(k, .090, .0082, dark(c, .86)); if (E) hollow(k, .090, c); else sock(k, .012, q, q, { thin: .02 });
    },
    /** 구두. 낮은 굽과 앞코 재봉, 끈 */
    dress(k, { c = '#2a2627', so = '#191617', plain, sock: q = '#2c2b30', empty: E }) {
      const L = last({ y1: -.196, s: [[0, .022], [.34, .021], [.42, .012], [1, .010]], W: [[0, .038], [.35, .039], [.66, .049], [1, .044]], H: [[0, .086], [.22, .078], [.42, .094], [.62, .066], [.80, .048], [1, .045]], spring: .006, toe: 1.9, t0: .66, h0: .76 });
      sole(k, L, [[0, 0, so], [.6, .0026, so], [1, .0036, dark(c, 1.25)]], -1);
      k.grid([L.rim(u => 0, 0), L.rim(u => u < .36 ? .001 : .008, .0008)], so, { ring: 1, w: -1, ink: 0 });
      upper(k, L, c, { w: -1 });
      line(k, L, arc(t => [.795 + .018 * Math.cos((t - .5) * Math.PI), -.97 + 1.94 * t], 26), .0012, dark(c, 1.9), { ink: 0, w: -1 }); line(k, L, arc(t => [.812 + .018 * Math.cos((t - .5) * Math.PI), -.97 + 1.94 * t], 26), .0009, dark(c, .55), { ink: 0, w: -1 });
      if (plain) { patch(k, L, (x, y) => [lerp(.52, .62, x), (y * 2 - 1) * .86], dark(c, 1.35), { n: 6, m: 18, w: -1, d: .0024 }); patch(k, L, (x, y) => [lerp(.555, .585, x), (y * 2 - 1) * .22], dark(c, .6), { n: 3, m: 6, w: -1, d: .0034 }); line(k, L, arc(t => [.60 + .17 * Math.sin(t * Math.PI), (t * 2 - 1) * .72], 24), .0018, dark(c, 1.7), { ink: 0, w: -1 }); }
      else { for (const s of [1, -1]) patch(k, L, (x, y) => [lerp(.36, .70 - .05 * y, x), s * lerp(.07, .60, y)], dark(c, 1.18), { n: 12, m: 7, w: -1, d: .0022 }); for (let i = 0; i < 4; i++) { const u = .49 + i * .052; line(k, L, arc(t => [u, lerp(-.27, .27, t)], 10), .0022, dark(c, .8), { d: .0034, ink: .0008 }); } for (const s of [1, -1]) line(k, L, arc(t => [.475 + .04 * Math.sin(t * Math.PI), s * (.04 + .34 * Math.sin(t * Math.PI))], 14), .0017, dark(c, .8), { d: .0050, ink: .0008 }); }
      collar(k, .084, .0046, dark(c, .7), { w: -1 }); if (E) hollow(k, .084, c); else sock(k, .010, q, q, { thin: .02 });
    },
    /** 여성용 낮은 구두: 발등이 드러남 */
    flat(k, { c = '#2a2627', so = '#191617', sock: q = '#3a383d', empty: E, worn: w_, hl }) {
      const L = last({ y1: -.184, s: [[0, .020], [.32, .019], [.42, .010], [1, .009]], W: [[0, .038], [.35, .039], [.68, .049], [1, .045]], H: [[0, .064], [.25, .052], [.5, .066], [.68, .062], [.82, .051], [1, .046]], spring: .005, toe: 2, h0: .78 }), e = f => .66 - .60 * Math.abs(f) ** 1.7;
      sole(k, L, [[0, 0, so], [.7, .0024, so], [1, .0010, dark(c, 1.2)]], -1, '#c9b49a'); const f0 = .56; if (hl) { const R = L.rim(() => 0, -.0015), q_ = [...R.slice(-11), ...R.slice(0, 12)], g = p => -(p[1] - L.y(.74)) * Math.tan(hl * Math.PI / 180), a = q_.map(p => [p[0], p[1], .004]), b = q_.map(p => { const v = [p[0] * .84 - .0006, L.y(.10) + (p[1] - L.y(.10)) * .84, 0]; v[2] = g(v); return v; }); k.grid([a, b, b.map(() => { const v = [0, L.y(.12), 0]; v[2] = g(v); return v; })], so, { ring: 1, w: -1 }); }
      for (const s of [1, -1]) k.grid(Array.from({ length: 9 }, (_, j) => U_(26, 0, .76).map(u => L.S(u, s * lerp(1, f0 + (1 - f0) * 0 - .22 * sm(.52, .76, u), j / 8)))), c, { w: -1, flip: s > 0 }); upper(k, L, c, { w: -1, u0: f => .66 + .07 * Math.abs(f) });
      line(k, L, [...arc(t => [lerp(.01, .60, t), f0 - .02 * t], 14), ...arc(t => [.60 + .09 * Math.sin(t * Math.PI), lerp(f0 - .02, -f0 + .02, t)], 14).slice(1), ...arc(t => [lerp(.60, .01, t), -f0 + .02 * (1 - t)], 14).slice(1)], .0026, dark(c, .75), { w: -1, d: .0012 }); patch(k, L, (x, y) => [lerp(.70, .745, x), (y * 2 - 1) * .24], dark(c, 1.6), { n: 4, m: 6, w: -1, d: .003 }); if (w_) { const R = f => L.rim(u => L.hs(u) * f, .0030).slice(1, 13); k.grid([R(.02), R(.30), R(.52)], (j, i) => { const t = (1 - j / 2) * Math.sin(i / 11 * Math.PI); return RGB(so).map((x, q) => lerp(x, RGB('#a99a86')[q], t)); }, { ink: 0 }); } if (!E) sock(k, .011, q, q, { rib: 0, thin: .014 });
    },
    /** 작업화: 두꺼운 고무 밑창, 발목까지 올라온 가죽 */
    work(k, { c = '#8a5c3a', so = '#4b3b30', l = '#d8c096', sock: q = '#8d8a80', empty: E }) {
      const L = last({ s: [[0, .032], [.36, .030], [.44, .024], [1, .022]], W: [[0, .044], [.35, .045], [.68, .057], [1, .055]], H: [[0, .104], [.22, .100], [.42, .110], [.60, .084], [.80, .070], [1, .066]], spring: .010, toe: 2.6 });
      sole(k, L, [[0, 0, so], [.72, .0040, so], [1, .0052, '#c9a878']], 0); for (let i = 0; i < 60; i += 3) { const p = L.rim(u => L.hs(u) * .06, .0036)[i], r = L.rim(u => L.hs(u) * .42, .0050)[i]; k.cord([p, r], .0022, dark(so, .6), { ink: 0, k: 5, up: [0, 1, .3] }); }
      upper(k, L, c, { w: -1 }); patch(k, L, (x, y) => { const f = (y * 2 - 1) * .97; return [lerp(.80 - .05 * f * f, .995, x), f]; }, dark(c, .84), { n: 10, m: 20, w: -1 }); patch(k, L, (x, y) => { const f = (y * 2 - 1) * .97; return [lerp(0, .19 + .10 * f * f, x), f]; }, dark(c, .84), { n: 10, m: 20, w: -1, ed: 2 }); patch(k, L, (x, y) => [lerp(.38, .73, x), (y * 2 - 1) * .24], dark(c, .72), { n: 14, m: 6, d: .001 });
      for (const s of [1, -1]) patch(k, L, (x, y) => [lerp(.36, .74, x), s * lerp(.24, .46, y)], dark(c, 1.14), { n: 14, m: 4, d: .0026, w: -1 }); for (let i = 0; i < 5; i++) { const u = .45 + i * .062; line(k, L, arc(t => [u + (i % 2 ? .008 : -.008) * (t - .5), lerp(-.33, .33, t)], 10), .0032, l, { d: .004 }); }
      collar(k, .108, .0085, dark(c, .66)); if (E) hollow(k, .108, c); else sock(k, .012, q, q, { thin: .02 });
    },
    /** 집에서 신는 슬리퍼: 발등을 덮고 뒤꿈치는 열림 */
    home(k, { c = '#6f8791', a = '#d9cdb4', so = '#b59c78', sock: q = '#d9d5ca', empty: E }) {
      const L = last({ y0: .092, y1: -.190, s: [[0, .018], [1, .018]], W: [[0, .046], [.35, .047], [.70, .058], [1, .056]], H: [[0, .06], [.44, .108], [.62, .092], [.80, .077], [1, .070]], spring: .004, toe: 2.5 }), e = f => .47 + .055 * Math.cos(f * Math.PI / 2) - .03 * Math.abs(f);
      sole(k, L, [[0, -.001, so], [.5, .0026, a], [1, .0010, a]], 0, a); upper(k, L, c, { u0: e }); line(k, L, arc(t => { const f = (t * 2 - 1) * .985; return [e(f), f]; }, 26), .0062, a, { r2: .0050, d: 0 });
      patch(k, L, (x, y) => [lerp(.64, .74, x), (y * 2 - 1) * .985], dark(c, .84), { n: 6, m: 22, d: .0012 }); for (const u of [.632, .748]) line(k, L, arc(t => [u, (t * 2 - 1) * .985], 24), .0012, a, { ink: 0 }); if (!E) sock(k, .018, q, dark(q, .8));
    },
    /** 아버지의 실내화: 뒤축이 있고 발등을 찍찍이로 여밈. 뒤축 없는 슬리퍼는 걸음이 끌리는 사람에게 위험하므로 */
    indoor(k, o) { MAKE.sneaker(k, { c: '#8f8a80', a: '#77736b', so: '#e9e2d2', ln: '#a79f90', strap: '#5f6470', wide: 1.05, ...o }); },
    /** 병원 실내화: 구멍 난 고무 신, 뒤가 트임 */
    clog(k, { c = '#3f5678', sock: q = '#e9e6de', empty: E }) {
      const L = last({ y0: .090, y1: -.190, s: [[0, .026], [.4, .024], [1, .022]], W: [[0, .046], [.35, .047], [.70, .059], [1, .058]], H: [[0, .06], [.42, .104], [.62, .094], [.80, .082], [1, .076]], spring: .008, toe: 2.6 }), e = f => .43 + .075 * Math.cos(f * Math.PI / 2);
      sole(k, L, [[0, -.001, dark(c, .8)], [.45, .0036, c], [1, .0020, c]], -1, dark(c, .86)); upper(k, L, c, { u0: e, w: -1 }); line(k, L, arc(t => { const f = (t * 2 - 1) * .985; return [e(f), f]; }, 26), .0046, dark(c, .88), { d: 0, w: -1 });
      for (const [u, n, w] of [[.62, 4, .36], [.70, 5, .44], [.78, 4, .38], [.85, 3, .28]]) for (let i = 0; i < n; i++) { const f = lerp(-w, w, i / (n - 1)); patch(k, L, (x, y) => { const a = x * Math.PI * 2; return [u + Math.cos(a) * y * .017, f + Math.sin(a) * y * .070]; }, dark(c, .34), { n: 12, m: 2, d: .0009, ed: 0, ink: 0 }); }
      if (!E) sock(k, .022, q, dark(q, .84));
    },
    /** 마당에서 끌고 나가는 고무 슬리퍼: 앞이 트이고 발등에 넓은 띠 */
    slide(k, { c = '#8a5a6a', so = '#6b4853', sock: q = '#d9c9c4' }) {
      const L = last({ y0: .088, y1: -.188, s: [[0, .024], [.4, .020], [1, .016]], W: [[0, .045], [.35, .046], [.70, .057], [1, .055]], H: [[0, .06], [.44, .100], [.62, .086], [.80, .070], [1, .060]], spring: .005, toe: 2.4 });
      sole(k, L, [[0, 0, so], [1, .0020, so]], -1, dark(so, 1.25)); upper(k, L, c, { u0: f => .50 + .04 * Math.cos(f * Math.PI / 2), u1: .80, w: -1 }); for (const [e, d] of [[f => .50 + .04 * Math.cos(f * Math.PI / 2), 0], [() => .80, 0]]) line(k, L, arc(t => { const f = (t * 2 - 1) * .985; return [e(f), f]; }, 24), .0034, dark(c, .84), { d, w: -1 }); for (const u of [.62, .68, .74]) line(k, L, arc(t => [u, (t * 2 - 1) * .8], 20), .0012, dark(c, .74), { ink: 0, w: -1 }); sock(k, .018, q, dark(q, .82));
    },
    /** 아버지의 오래된 작업화 한 짝. worn: 밑창이 한쪽만 닳음(왼발). 가죽의 색은 자리마다 달리해 까짐과 주름과 먼지를 그림 */
    oldboot(k, { worn, c = '#7d5434' }) {
      const h3 = (a, b, e = 0) => { const f = v => v - Math.floor(v); return f(Math.sin(a * 127.1 + b * 311.7 + e * 74.7) * 43758.5); }, ns = (x, y, e = 0) => { const a = Math.floor(x), b = Math.floor(y), s = v => v * v * (3 - 2 * v), u = s(x - a), v = s(y - b); return lerp(lerp(h3(a, b, e), h3(a + 1, b, e), u), lerp(h3(a, b + 1, e), h3(a + 1, b + 1, e), u), v); }, fb = (x, y, e = 0) => ns(x, y, e) * .6 + ns(x * 2.3, y * 2.3, e + 3) * .4, mx = (a, b, t) => a.map((x, i) => lerp(x, b[i], clamp(t, 0, 1)));
      const sd = worn ? 5 : 1, BA = RGB(c), DK = RGB(dark(c, .52)), RAW_ = RGB('#c4a07a'), DU = RGB('#b3a283'), RUB = RGB('#4a3a2e'), RUB2 = RGB('#7a6a58'), s0 = worn ? .020 : .040;
      const L = last({ s: worn ? [[0, .018], [.36, .020], [.46, .019], [1, .016]] : [[0, .042], [.36, .040], [.46, .034], [1, .030]], W: [[0, .045], [.35, .046], [.68, .059], [1, .057]], H: (worn ? [[0, .086], [.22, .086], [.42, .096], [.60, .072], [.80, .060], [1, .055]] : [[0, .108], [.22, .108], [.42, .116], [.60, .088], [.80, .074], [1, .068]]), spring: worn ? .016 : .010, toe: 2.7 });
      // 밑창: 바깥 홈과 바닥 무늬. 닳은 쪽은 무늬가 거의 지워짐
      const n = 96, hz = (u, f) => L.hs(u) * f, lay = [[0, .0002], [.10, .0044], [.60, .0052], [.72, .0036], [.78, .0062], [1, .0050]];
      k.grid(lay.map(([f, o]) => L.rim(u => hz(u, f), o, n)), (j, i) => { const u = (1 - Math.cos(i / n * Math.PI * 2)) / 2, g = fb(u * 14, j * .8 + i * .03, sd); return j > 3 ? mx(RGB('#b08d62'), RUB, .25 + g * .5) : mx(RUB, RUB2, (g - .35) * 1.5 + (j < 2 ? .25 : 0)); }, { ring: 1, ink: .0018 });
      const cap = (f, o, col, up) => { const R = L.rim(u => hz(u, f), o, n), rows = [0, .25, .5, .75, 1].map(t => Array.from({ length: n / 2 + 1 }, (_, i) => R[i].map((x, q) => lerp(x, R[(n - i) % n][q], t)))); k.grid(rows, col, { ink: 0, flip: up }); };
      cap(0, .0002, (j, i) => mx(RUB, worn ? RGB('#a8977e') : RUB2, worn ? .35 + .8 * Math.exp(-(((i / 48 - .78) / .16) ** 2)) + .7 * Math.exp(-(((i / 48 - .12) / .12) ** 2)) * (j > 1 ? 1 : .4) : .15 + .3 * h3(i, j)), 0); cap(1, .0050, '#b08d62', 1);
      if (!worn) for (let i = 1; i < 48; i += 2) { const a = Math.round(i / 48 * n), P = L.rim(u => hz(u, .07), .0050, n)[a % n], Q = L.rim(u => hz(u, .52), .0062, n)[a % n]; k.cord([P, Q], .0024, dark('#4a3a2e', .55), { ink: 0, k: 5, up: [0, 1, .3] }); }
      const lug = (u, x0, x1, sk, h) => { const y = L.y(u), c0 = L.c(u), w = L.hw(u, 1) * .9, z = L.sp(u) * .8; k.cord([[c0 + x0 * w, y - sk, z - h * .3], [c0 + (x0 + x1) / 2 * w, y, z - h * .3], [c0 + x1 * w, y - sk, z - h * .3]], .0052, worn ? '#6d5d4c' : '#392c23', { r2: h, k: 6, up: [0, 0, 1], ink: worn ? 0 : .0008 }); };
      for (let i = 0; i < 9; i++) { const u = [.05, .13, .21, .29, .53, .62, .71, .80, .89][i]; for (const s of [1, -1]) { if (worn && (s > 0 || i > 5 || i < 2)) continue; lug(u, s * .10, s * .92, .010, worn ? .0010 : .0042); } }
      for (let i = 0; i < 40; i++) { const u = (1 - Math.cos((i + .5) / 40 * Math.PI * 2)) / 2; if (h3(i, 4, sd) < .16) continue; const a = Math.round((i + .5) / 40 * n) % n, W_ = L.rim(u => hz(u, 1) + .0008, .0026, n), P = W_[a], Q = W_[(a + 1) % n]; k.cord([P, Q], .0011, '#e2cfa6', { ink: 0, k: 5 }); }      // 밑창을 꿰맨 실
      // 겉가죽
      const cre = (u, f) => { let d = 0; for (const [c0, b, w] of [[.655, .030, .010], [.692, -.022, .009], [.622, .018, .008], [.725, .012, .007]]) d += Math.exp(-(((u - c0 - b * Math.cos(f * 2.4) - .010 * ns(f * 5, c0 * 40, sd)) / w) ** 2)); return Math.min(1, d) * (1 - sm(.62, .95, Math.abs(f))); }, lea = (u, f) => { const af = Math.abs(f), g = fb(u * 20, f * 9, sd), G2 = fb(u * 46, f * 22, sd + 9); let q = mx(BA, DK, (g - .42) * 1.1); q = mx(q, RAW_, (sm(.83, .97, u + (G2 - .5) * .16) * .85 + sm(.72, .82, G2) * .5) * (worn ? 1 : .8)); q = mx(q, DK, cre(u, f) * .85); return mx(q, DU, sm(.74, 1.0, af + (g - .5) * .22) * .62); };
      const m = 56, nu = 84, uu = U_(nu); k.grid(Array.from({ length: m + 1 }, (_, j) => { const f = Math.sin((j / m * 2 - 1) * Math.PI / 2); return uu.map(u => L.S(u, f, -.0034 * cre(u, f) + .0016 * (fb(u * 9, f * 5, sd) - .5) * sm(0, .1, u) * (1 - sm(.95, 1, u)))); }), (j, i) => lea(uu[i], Math.sin((j / m * 2 - 1) * Math.PI / 2)), { ink: .0018 });
      for (const e of [0, .014]) for (const [a, b] of [[.815 + e, -.055], [.215 + e, .095]]) line(k, L, arc(t => { const f = (t * 2 - 1) * .97; return [a + b * f * f, f]; }, 34), .0010, '#d9c196', { ink: 0, d: .0010 }); line(k, L, arc(t => { const f = (t * 2 - 1) * .97; return [.808 - .055 * f * f, f]; }, 34), .0017, dark(c, .55), { ink: 0, d: .0006 });
      // 목: 앞이 트인 가죽. 한쪽으로 조금 주저앉음
      const zb = worn ? .066 : .086, zt = worn ? .182 : .206, gp = .34, A0 = t => lerp(gp, Math.PI * 2 - gp, t), ln = worn ? .012 : -.004, H_ = 26, nA = 72;
      const sh = (t, v, d = 0) => { const a = A0(t), wr = .0040 * Math.sin(v * 15 + 1.4 * Math.sin(a * 2 + sd)) * (1 - sm(.70, .95, v)) * sm(.05, .25, v) * (.5 + .5 * Math.cos(a)), r = 1 + d / .046, zz = lerp(zb, zt, v) - .010 * v * Math.cos(a) * -1 * .6 - .008 * v * ns(a * 1.4, 2, sd), rx = lerp(.0375, .0460, sm(0, .38, v)) + .0025 * v + wr, ry = lerp(.0500, .0540, sm(0, .5, v)) + wr; return [-.004 + Math.sin(a) * rx * r + ln * v * v, lerp(.014, .018, v) - Math.cos(a) * ry * r, zz]; };
      const rowsO = Array.from({ length: H_ + 1 }, (_, j) => Array.from({ length: nA + 1 }, (_, i) => sh(i / nA, j / H_))), leS = (j, i) => { const v = j / H_, t = i / nA, g = fb(t * 22, v * 8, sd + 2), G2 = fb(t * 50, v * 18, sd + 4); let q = mx(BA, DK, (g - .42) * 1.15 + .25 * Math.max(0, -Math.sin(v * 15 + 1.4 * Math.sin(A0(t) * 2 + sd))) * (1 - v)); q = mx(q, RAW_, sm(.70, .84, G2) * .55 + sm(.93, 1, v) * .35); return q; };
      k.grid(rowsO, leS, { ink: .0018 }); k.grid(rowsO.map((r, j) => r.map((_, i) => sh(i / nA, j / H_, -.0046))), (j, i) => mx(RGB('#5a4432'), RGB('#2a1f18'), 1 - j / H_), { ink: 0, flip: 1 }); for (const i of [0, 1]) k.cord(N_(H_, v => sh(i, v, -.002)), .0032, dark(c, .74), { k: 7, ink: .0010, nor: null });
      k.cord(Array.from({ length: 50 }, (_, i) => sh(i / 49, 1, -.002)), .0074, dark(c, .60), { k: 10, ink: .0014, r2: .0085 }); for (const v of [.86, .895]) k.cord(Array.from({ length: 50 }, (_, i) => sh(i / 49, v, .0012)), .0009, '#d9c196', { ink: 0, k: 5 });
      k.cord([sh(.5, .28, .002), sh(.5, .62, .003), sh(.5, .95, .002)], .0060, dark(c, .72), { r2: .0022, k: 8, ink: .0008, up: [0, 1, 0] }); { const p = sh(.5, .97, .0); k.cord(N_(12, t => [p[0] + .001, p[1] + .004 + .016 * Math.sin(t * Math.PI), p[2] - .012 + .040 * t - .012 * Math.sin(t * Math.PI)]), .0062, '#a48a62', { r2: .0014, up: [1, 0, 0], ink: .001 }); }      // 뒤 고리
      // 깔창과 혀
      k.grid([1, .55, .02].map(r => Array.from({ length: 28 }, (_, i) => { const a = i / 28 * Math.PI * 2; return [-.004 + Math.cos(a) * .036 * r, .016 - Math.sin(a) * .047 * r, zb + .002]; })), '#1f1713', { ring: 1, ink: 0, flip: 1 });
      const tg = (x, y) => { const v = y, w = lerp(.017, .025, v), X = (x * 2 - 1), lean = worn ? .020 : .008, yy = -.0345 + ln * .2 * v - (lean + .010) * sm(.80, 1.02, v) + .013 * X * X * (1 - .6 * sm(.85, 1, v)) - .001 * Math.sin(v * 9); return [-.004 + X * w + ln * v * v * .8, yy, lerp(zb + .016, zt + .018 - (worn ? .006 : 0), v) - .008 * X * X * v]; }; k.grid(N_(16, y => N_(12, x => tg(x, y))), (j, i) => mx(RGB(dark(c, .82)), DK, fb(i * .5, j * .4, sd) * .9 - .2), { ink: .0014 }); k.grid(N_(16, y => N_(12, x => { const p = tg(x, y); return [p[0], p[1] + .004, p[2]]; })), '#4a382a', { ink: 0, flip: 1 }); k.cord([...N_(16, y => tg(0, y)), ...N_(12, x => tg(x, 1)).slice(1), ...N_(16, y => tg(1, 1 - y)).slice(1)], .0032, dark(c, .62), { k: 7, ink: .001 });
      // 구멍쇠와 끈
      const eye = (s, v) => { const t = s > 0 ? .030 : .970, p = sh(t, v, .0030); return p; }, lc = '#b89a66', ring = (p, nr) => k.cord(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2, u = V3(0, 0, 1).cross(V3(...nr)).normalize(), v = V3(...nr).cross(u); return p.map((x, q) => x + (u.getComponent(q) * Math.cos(a) + v.getComponent(q) * Math.sin(a)) * .0042); }), .0015, '#a08a56', { close: 1, k: 6, ink: .0006 });
      const vam = [.470, .528, .586].map(u => [L.S(u, .30, .0032), L.S(u, -.30, .0032), L.nor(u, .3), L.nor(u, -.3), L.S(u, 0, .0060)]), sha = [.34, .52, .70].concat(worn ? [] : [.86]).map(v => [eye(1, v), eye(-1, v)]); for (const [a, b, na, nb] of vam) { ring(a, na); ring(b, nb); } for (const [a, b] of sha) { ring(a, [.5, -.85, 0]); ring(b, [-.5, -.85, 0]); }
      const HO = [...vam.slice().reverse().map(v => [v[0], v[1], v[4]]), ...sha.map(([a, b]) => [a, b, [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - .012, (a[2] + b[2]) / 2]])], lace = (a, b, md, r = .0030) => k.cord(N_(12, t => { const w = 4 * t * (1 - t); return a.map((x, q) => lerp(lerp(x, b[q], t), md[q], w * .62)); }), r, lc, { r2: .0022, k: 7, ink: .0008 });
      lace(HO[0][0], HO[0][1], HO[0][2]); for (let i = 0; i < HO.length - 1; i++) { const md = [0, 1, 2].map(q => (HO[i][2][q] + HO[i + 1][2][q]) / 2); lace(HO[i][0], HO[i + 1][1], md); lace(HO[i][1], HO[i + 1][0], md.map((x, q) => q == 1 ? x - .0022 : x)); }
      for (const s of [0, 1]) { const p = HO[HO.length - 1][s], q = s ? -1 : 1, fl = -.0 + s0 * .1 + .004; k.cord(new THREE.CatmullRomCurve3([p, [p[0] + q * .012, p[1] - .020, p[2] - .006], [p[0] + q * .030, p[1] - .030, p[2] - .050], [p[0] + q * .040, p[1] - .034, lerp(p[2], fl, .72)], [p[0] + q * .050, p[1] - .052, fl], [p[0] + q * .062, p[1] - .078, fl]].map(v => V3(...v))).getPoints(40).map(v => v.toArray()), .0029, lc, { r2: .0022, k: 7, ink: .0008 }); }
      // 톱밥
      for (let i = 0; i < 16; i++) { const u = .60 + .34 * h3(i, 1, sd), f = (h3(i, 2, sd) * 2 - 1) * .55, r = .0022 + .0026 * h3(i, 3, sd); patch(k, L, (x, y) => [u + (x - .5) * r * 9, f + (y - .5) * r * 14], i % 3 ? '#e0bf88' : '#cda66a', { n: 2, m: 2, d: .0020, ed: 0, ink: 0 }); }
    },
    /** 왼쪽 밑창만 닳은 한 켤레 */
    oldpair(k) { for (const s of [1, -1]) { const t = new Kit(); MAKE.oldboot(t, { worn: s > 0 }); merge_(k, t, s, new THREE.Matrix4().makeTranslation(s * .076, (s > 0 ? .030 : .046), 0).multiply(new THREE.Matrix4().makeRotationZ(s > 0 ? .13 : -.05))); } },
    /** 겨울 털신: 검은 고무 밑창에 발목까지 털을 두름 */
    tul(k, { c = '#4b3d44', f = '#d8c9ab', so = '#2b2628', sock: q = '#d9c0bd', empty: E }) {
      const L = last({ s: [[0, .026], [.4, .022], [1, .019]], W: [[0, .043], [.35, .044], [.68, .056], [1, .053]], H: [[0, .088], [.22, .082], [.42, .096], [.62, .080], [.80, .066], [1, .061]], spring: .009, toe: 2.4 }), F = RGB(f), h = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return v - Math.floor(v); };
      sole(k, L, [[0, 0, so], [.6, .0040, so], [1.35, .0026, so]], -1); upper(k, L, c); line(k, L, arc(t => [.70 + .10 * Math.sin(t * Math.PI), -.97 + 1.94 * t], 24), .0016, dark(c, .6), { ink: 0 });
      for (const [z, r, o] of [[.090, .0135, 0], [.106, .0125, 3]]) { const n = 40, m = 10; k.grid(Array.from({ length: n + 1 }, (_, i) => { const a = i % n / n * Math.PI * 2; return Array.from({ length: m }, (_, j) => { const w = j / m * Math.PI * 2, g = r + .0045 * h(i % n + o, j), R = 1 + Math.cos(w) * g / .048; return [-.004 + Math.cos(a) * .046 * R, .016 - Math.sin(a) * .052 * R, z + Math.sin(w) * g]; }); }), (i, j) => F.map(x => x * (.74 + .4 * h(i % n + o, j + 7))), { ring: 1, ink: .0012 }); }
      if (E) hollow(k, .094, f); else sock(k, .012, q, q, { thin: .02 });
    },
    /** 고무신 */
    gomu(k, { c = '#a9adb0', sock: q = '#a7a9aa' }) { MAKE.flat(k, { c, so: dark(c, .8), sock: q }); },
  };
  /** 누가 무엇을 신는지. o 밖, i 방 안, s 양말 색 */
  const BK = '#2c2b30', SN = (c, a, l, s) => ['sneaker', { c, a, ...(l ? { l } : {}), ...(s || {}) }], DR = ['dress', {}], FL = ['flat', {}];
  const WHO = {
    me: { o: SN('#e9e6df', '#54688a'), i: ['home', { c: '#6b8290' }], s: '#c9ccd0' }, me_s: { o: DR, s: BK }, me18: { o: SN('#dfe0e2', '#3f4d68'), s: '#e6e3da' }, me27: { o: SN('#4a5264', '#2f3542', '#f2efe6'), s: '#8b919c' }, kid: { o: SN('#d8484a', '#f1eee6'), s: '#f0ede4' }, bro: { o: SN('#e2a23c', '#f1eee6'), s: '#dfe6ea' }, tod: { o: SN('#f0ede6', '#e9a9a0'), s: '#fbf6ea' },
    dad: { o: ['work', {}], s: '#8d8a80' }, olddad: { o: ['work', { c: '#7d5638' }], w: ['sneaker', { c: '#7b8087', a: '#5d6168', so: '#f3efe6', strap: '#4c5059', wide: 1.06 }], i: ['indoor', {}], s: '#b9b3a6' }, mom: { o: ['slide', {}], w: ['flat', { c: '#7a5644' }], s: '#d9c0bd' }, oldmom: { o: ['slide', { c: '#7c6a86', so: '#5a4d63' }], w: ['flat', { c: '#5e4a56' }], s: '#cfc3cb' },
    hj: { o: DR, s: BK }, ds: { o: DR, s: BK }, dj: { o: ['dress', { plain: 1 }], s: BK }, mk: { o: DR, s: BK }, bg: { o: ['dress', { c: '#4a3428', plain: 1 }], s: BK }, sb: { o: DR, s: BK }, po: { o: ['work', { c: '#2b2c31', so: '#1c1c20', l: '#2b2c31' }], s: BK }, gu: { o: FL, s: BK }, ng: { o: FL, s: BK }, yg: { o: FL, s: BK }, js: { o: FL, s: BK }, gm: { o: FL, s: '#efece4' }, staff: { o: ['flat', { c: '#3a3f4c' }], s: '#55586a' },
    dr: { o: ['clog', { c: '#eef0ee' }], s: '#7d8796' }, nu: { o: ['clog', { c: '#e9f1ef' }], s: '#f4f4f0' }, su: { o: ['gomu', {}], s: '#a7a9aa' },
  };
  const C = {}, FLOOR = /^(sleep|floor|fanning|kneel|bow|cover|laid)$/;
  function get(kind, o, side) { const key = kind + side + JSON.stringify(o); return C[key] ??= (() => { const k = new Kit(); MAKE[kind](k, o); return k.done(side); })(); }
  const skin_ = w => '#' + new THREE.Color(...RAW[w.raw].palm.skin).getHexString();
  function pick(w) {
    const q = WHO[w.id] || { o: DR, s: BK }, black = /^(jrye|binso|binso2|hwajang|gobyeol|sugol|bongan|ipgwan|lobby|anjok)$/.test(era), s = { sock: q.s }, P_ = PLACE[era]; if (w.wear) { const v = w.wear; return Array.isArray(v) ? [v[0], { ...s, ...v[1] }] : v == 'bare' ? ['bare', { c: skin_(w) }] : v == 'sock' ? ['sock', s] : v == 'out' ? [(q.w || q.o)[0], { ...s, ...(q.w || q.o)[1] }] : [v, s]; }
    const home = !P_.box && era != 'gyeot', hall = /^binso/.test(era), out = home ? (FLOOR.test(w.act) ? groundZ(w.x, w.y) : w.zt) < -.2 || !w.moving && w.act == 'idle' && groundZ(w.x, w.y) < -.2 : hall ? groundZ(w.x, w.y) < -.03 : !!(P_.out || P_.hard || /^(yeong|seong)$/.test(era));
    if (out) { const v = w.co && q.o[0] == 'slide' ? ['tul', w.id == 'oldmom' ? { c: '#5a4d63' } : {}] : !home && q.w || q.o; return [v[0], { ...s, ...v[1] }]; }
    if (/^(gyeot|final|bam)$/.test(era) && q.i && !FLOOR.test(w.act)) return [q.i[0], { ...s, ...q.i[1] }];
    return era == 'e87' && w.B ? ['bare', { c: skin_(w) }] : ['sock', s];      // 여름날에는 집에서 맨발
  }
  /** 블렌더의 발을 지우고 바짓단을 조금 올림 */
  function bare(R, parts) {
    const id = R.h.bones?.map(b => b[0]); if (!id) return parts; const F = [id.indexOf('foot.L'), id.indexOf('foot.R')], T = ['shin.L', 'shin.R'].map(n => id.indexOf(n));
    for (const { g } of parts) { const I = g.attributes.skinIndex?.array, W = g.attributes.skinWeight?.array, p = g.attributes.position.array, x = g.index.array; if (!I) continue; const n = p.length / 3, on = new Uint8Array(n); for (let i = 0; i < n; i++) { let f = 0, t = 0; for (let j = 0; j < 4; j++) { if (F.includes(I[i * 4 + j])) f += W[i * 4 + j]; if (T.includes(I[i * 4 + j])) t += W[i * 4 + j]; } if (f > 200) on[i] = 1; else if (t > 100 && p[i * 3 + 2] < .125) p[i * 3 + 2] = .089 + (p[i * 3 + 2] - .062) * .57; } for (let t = 0; t < x.length; t += 3) if (on[x[t]] && on[x[t + 1]] && on[x[t + 2]]) x[t + 1] = x[t + 2] = x[t]; g.index.needsUpdate = true; }
    return parts;
  }
  /** 인물마다 매 순간: 신을 것이 바뀌었으면 갈아 신김 */
  function tick(w) {
    const key = [era, w.id, w.co, w.wear, w.act, w.zt < -.2, FLOOR.test(w.act) && groundZ(w.x, w.y) < -.2, w.moving ? 1 : 0, era[0] == 'b' ? groundZ(w.x, w.y) : 0].join(); if (w.shK == key) return; w.shK = key; const [kind, o] = pick(w), k2 = kind + JSON.stringify(o); if (w.shoe == k2) return; w.shoe = k2; w.shM?.forEach(m => m.removeFromParent()); w.shM = [];
    w.fp = null; for (const [s, q] of [['L', 1], ['R', -1]]) { const hd = w.rest.find(b => b[0] == 'foot.' + s)[1]; for (const { g, k } of get(kind, q < 0 && o?.odd ? { ...o, ...o.odd } : o, q)) { const m = new THREE.Mesh(g, mat(k, true)); m.position.set(q * .112 - hd[0], -hd[1], -hd[2]); m.castShadow = m.receiveShadow = k == 'lit'; m.frustumCulled = false; w.B['foot.' + s].add(m); w.shM.push(m); } }
  }
  /** 벗어 놓은 신발. i_shoe0~3 은 이 모양으로 바꿈 */
  const ITEM = { i_velcro: ['pair', { of: 'sneaker', c: '#7b8087', a: '#5d6168', so: '#f3efe6', strap: '#4c5059', wide: 1.06, empty: 1 }], i_shoe0: ['dress', { empty: 1 }], i_shoe1: ['dress', { c: '#6d4a33', plain: 1, empty: 1 }], i_shoe2: SN('#b9bfc6', '#7b8794', 0, { empty: 1 }), i_shoe3: ['flat', { c: '#7a4460', empty: 1 }], i_shoes: ['oldpair', {}], i_shoes__mom: ['pair', { of: 'flat', c: '#5e4a56', empty: 1, worn: 1 }] };
  return { tick, bare, get, pick, MAKE, WHO, ITEM, Kit };
})();
