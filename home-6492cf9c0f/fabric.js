'use strict';
/** 천과 흙으로 된 물건: 외투, 작업복, 배냇저고리, 수건, 보자기, 꾸러미, 유골함 보, 대야, 흙, 톱밥, 봉분.
 *  블렌더의 뭉툭한 덩어리 대신 주름, 솔기, 올, 결을 하나하나 지음. 크기와 놓이는 기준점은 옛 모양과 같음 (걸이가 달린 옷은 z 0 위가 못걸이) */
/** 봉분의 생김새. 자락이 땅으로 부드럽게 흘러내림. R 둘레의 반지름, hz 높이 */
const MOUND = (() => {
  const R = a => 1.10 * (1 + .016 * Math.sin(a * 3 + 1) + .010 * Math.sin(a * 7)), sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  return { R, hz: (r, a) => { const t = clamp(r / R(a), 0, 1), x = Math.cos(a) * r, y = Math.sin(a) * r; return .66 * (1 - t ** 2.3) ** (1 + .75 * sm(.5, 1, t)) + .012 * (Math.sin(x * 7 + 1) * Math.sin(y * 6 + 2) + .5 * Math.sin(x * 17 + y * 13)) * (1 - t ** 4); } };
})();
const FABRIC = (() => {
  const TAU = Math.PI * 2, RGB = c => Array.isArray(c) ? c : new THREE.Color(c).toArray(), N = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n, i)), sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const h3 = (a, b, e = 0) => { const v = Math.sin(a * 127.1 + b * 311.7 + e * 74.7) * 43758.5; return v - Math.floor(v); }, ns = (x, y, e = 0) => { const a = Math.floor(x), b = Math.floor(y), s = v => v * v * (3 - 2 * v), u = s(x - a), v = s(y - b); return lerp(lerp(h3(a, b, e), h3(a + 1, b, e), u), lerp(h3(a, b + 1, e), h3(a + 1, b + 1, e), u), v); }, fb = (x, y, e = 0) => ns(x, y, e) * .6 + ns(x * 2.3, y * 2.3, e + 3) * .4;
  const mx = (a, b, t) => a.map((x, i) => lerp(x, b[i], clamp(t, 0, 1))), mul = (a, q) => a.map(x => x * q), dk = (c, q) => '#' + new THREE.Color(c).multiplyScalar(q).getHexString(), nz = (y, x = 0, z = 0) => [x, y, z], curve = (P, n) => new THREE.CatmullRomCurve3(P.map(v => V3(...v))).getPoints(n).map(v => v.toArray());
  const button = (k, p, n, c, r = .0105) => { const u = V3(...n).normalize(), q = p.map((x, i) => x + u.getComponent(i) * .0055), a = Math.abs(u.z) > .8 ? V3(1, 0, 0) : V3(0, 0, 1), s = V3().crossVectors(u, a).normalize(), t = V3().crossVectors(s, u); k.cord([p, q], r, c, { k: 18, ink: .0009, up: [a.x, a.y, a.z] }); for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const o = q.map((v, i) => v + s.getComponent(i) * x * r * .3 + t.getComponent(i) * y * r * .3); k.cord([o, o.map((v, i) => v + u.getComponent(i) * .0006)], r * .13, dk(c, .35), { k: 6, ink: 0, up: [a.x, a.y, a.z] }); } };
  /** 못걸이 판과 옷걸이. 옷에서 떼면(offPeg) 이 부분만 사라짐 */
  function peg(k) {
    const w = (j, i) => mul(RGB('#9a5a33'), .82 + .3 * ns(i * .9, j * 6)); for (const [y, f] of [[-.012, 0], [.004, 1]]) k.grid(N(3, z => N(24, x => [lerp(-.075, .075, x), y, lerp(.040, .086, z)])), w, { ink: f ? 0 : .0014, flip: f }); k.cord([[-.075, -.004, .063], [.075, -.004, .063]], .0235, '#8d5230', { r2: .0085, k: 4, ink: .001, up: [0, 1, 0] });
    k.cord(curve([[0, -.012, .066], [0, -.034, .062], [0, -.046, .066], [0, -.050, .078]], 14), .0050, '#c9a24e', { k: 10, ink: .0009, up: [1, 0, 0] }); k.cord(curve([[0, -.050, .020], [.004, -.040, .050], [.0, -.030, .072], [-.008, -.028, .066]], 18), .0024, '#5d5a58', { k: 7, ink: .0005, up: [1, 0, 0] });
  }
  /** 옷걸이에 걸린 윗옷. o.top 어깨 반너비, hem 밑단 반너비, len 길이 */
  function garment(k, o) {
    const { c, top = .182, hem = .205, len = .765, ry = .046, col, cuffZ = -.500 } = o, yc = -.049, Z = t => lerp(-.016, -len, t), nA = 100, nZ = 60;
    const RX = z => z > -.105 ? lerp(top, .062, sm(-.105, -.012, z) ** .75) : lerp(top, hem, sm(-.12, -len, z) ** .8) - .010 * Math.sin(sm(-.12, -len, z) * Math.PI), RY = z => ry * lerp(.50, 1, sm(-.014, -.14, z)) * lerp(1, 1.12, sm(-.3, -len, z));
    const F = (a, z, d = 0) => { const s = Math.sin(a), q = Math.cos(a), g = sm(-.10, -len, z), dr = (.0095 * Math.sin(a * 9 + .6) + .0055 * Math.sin(a * 17 + 2)) * g * (1 - .55 * sm(.93, 1, q)) + .0030 * Math.sin(z * 38 + a * 3) * sm(-.03, -.14, z) * (1 - g), x = Math.sign(s) * Math.abs(s) ** .72 * (RX(z) + d * Math.abs(s) + dr * .4); return [x, yc - Math.sign(q) * Math.abs(q) ** .80 * (RY(z) + dr) - Math.sign(q) * d * Math.abs(q) ** .5, z + .006 * Math.sin(a * 2 + 1) * g]; };
    const shade = (a, z) => { const g = sm(-.10, -len, z); return .86 + .14 * (.5 + .5 * Math.sin(a * 9 + .6)) * g + .10 * (1 - g); };
    k.grid([...N(nZ, t => N(nA - 1, (_, i) => F(i / nA * TAU, Z(t)))), N(nA - 1, (_, i) => F(i / nA * TAU, -len, -.006))].map((r, j) => j > nZ ? r.map(p => [p[0] * .97, lerp(yc, p[1], .9), p[2] + .012]) : r), (j, i) => j > nZ ? mul(RGB(c), .3) : col(F(i / nA * TAU, Z(j / nZ)), shade(i / nA * TAU, Z(j / nZ)), i / nA, j / nZ), { ring: 1, ink: .0020, flip: 1 });
    k.grid([N(nA - 1, (_, i) => { const p = F(i / nA * TAU, -len, -.006); return [p[0] * .97, lerp(yc, p[1], .9), p[2] + .012]; }), N(nA - 1, () => [0, yc, -len + .05])], mul(RGB(c), .22), { ring: 1, ink: 0, flip: 1 });
    const arm = s => { const P = curve([[s * (top - .075), yc + .002, -.092], [s * (top - .018), yc, -.112], [s * (top + .024), yc - .001, -.172], [s * (top + .050), yc - .006, -.290], [s * (top + .056), yc - .010, cuffZ]], 60), R = (t, w) => { const e = Math.exp(-(((t - .50) / .16) ** 2)); return lerp(.057, .040, t) * lerp(.62, 1, sm(0, .16, t)) * (1 + .10 * sm(.93, 1, t)) + .0022 * e * Math.sin(t * 58 + 3 * Math.sin(w + 1) + 5 * ns(t * 9, 1)) * (.5 + .5 * Math.sin(w * 1 + 2)) + .0022 * Math.sin(w * 3 + t * 9); }, at = (i, w, d = 0) => { const p = P[i], a = P[Math.max(0, i - 1)], b = P[Math.min(60, i + 1)], t = V3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), u = V3().crossVectors(V3(0, 1, 0), t).normalize(), v = V3().crossVectors(t, u), r = R(i / 60, w) + d; return [p[0] + (u.x * Math.cos(w)) * r + v.x * Math.sin(w) * r * .82, p[1] + u.y * Math.cos(w) * r + v.y * Math.sin(w) * r * .82, p[2] + u.z * Math.cos(w) * r + v.z * Math.sin(w) * r * .82]; };
      const m = 36, rows = [N(m - 1, () => P[0]), ...N(60, (_, i) => N(m - 1, (_, j) => at(i, j / m * TAU))), N(m - 1, (_, j) => at(58, j / m * TAU, -.006))]; k.grid(rows, (j, i) => { if (j > 61) return mul(RGB(c), .3); const t = clamp((j - 1) / 60, 0, 1), w = i / m * TAU, e = Math.exp(-(((t - .5) / .16) ** 2)); return col(rows[j][i], .96 + .05 * e * Math.sin(t * 58 + 3 * Math.sin(w + 1) + 5 * ns(t * 9, 1)), i / m, t, s); }, { ring: 1, ink: .0020 }); k.grid([N(m - 1, (_, j) => at(58, j / m * TAU, -.006)), N(m - 1, () => P[52])], mul(RGB(c), .2), { ring: 1, ink: 0 }); return { at, P }; };
    const A = [arm(1), arm(-1)], front = (x, z, d = .002) => { let a = 0; for (let i = 0; i < 14; i++) { const p = F(a, z, d); a += (x - p[0]) / (RX(z) * 1.6); a = clamp(a, -1.5, 1.5); } return F(a, z, d); }, run = (L, r, cc, q = {}) => k.cord(L.map(([x, z, d]) => front(x, z, d)), r, cc, { nor: L.map(() => nz(-1)), k: 7, ink: 0, ...q });
    const panel = (f, n, m, cc, d = .004, ink = .0012) => { const G = N(m, y => N(n, x => { const [X, Zz] = f(x, y), e = Math.min(x, 1 - x, y, 1 - y); return front(X, Zz, e < .001 ? .0006 : d); })); const p = G[0][0], q = G[0][1], r = G[1][0], f_ = (q[0] - p[0]) * (r[2] - p[2]) - (q[2] - p[2]) * (r[0] - p[0]) < 0; k.grid(G, cc, { ink, flip: f_ }); };
    return { F, A, front, run, panel, yc, RX, RY, len };
  }
  const stitch = (g, L, c, d = .0045) => { const P = L.map(([x, z]) => [x, z, d]); for (let i = 0; i < P.length - 1; i += 2) g.run([P[i], P[i + 1]], .0009, c, { k: 5 }); };

  const MAKE = {
    /** 종이 상자. 너비 s, 깊이와 높이 .8s, 바닥이 z 0. 윗날개 두 장이 가운데(x 방향)에서 만나고 테이프가 그 이음매를 덮으며 옆면으로 접혀 내려감.
     *  tape 0 일자, 1 십자(앞뒤는 바닥까지), 2 H형(양 끝 모서리까지). e 씨앗, mark 취급 표시 */
    carton(k, { s = .42, tape = 0, e = 1, mark = 1, c = '#c4955f' } = {}) {
      const X = s / 2, Y = s * .4, H = s * .8, R = .007, B = RGB(c), tw = clamp(s * .068, .021, .028), Q = N(4, t => t * Math.PI / 2);
      const kraft = (u, v, q = 1) => mul(B, q * (.95 + .05 * fb(u * 22, v * 22, e) + .035 * h3(Math.round(u * 260), 3, e)));
      const ring = (z, d) => { const L = []; for (const [sx, sy, a0] of [[1, -1, -Math.PI / 2], [1, 1, 0], [-1, 1, Math.PI / 2], [-1, -1, Math.PI]]) { for (const a of Q) L.push([sx * (X - R) + Math.cos(a0 + a) * (R - d), sy * (Y - R) + Math.sin(a0 + a) * (R - d), z]); const nx = sx > 0 ? (sy < 0 ? 0 : -2 * (X - R)) : (sy > 0 ? 0 : 2 * (X - R)), ny = sx > 0 ? (sy < 0 ? 2 * (Y - R) : 0) : (sy > 0 ? -2 * (Y - R) : 0), p = L[L.length - 1]; for (let i = 1; i < 10; i++) L.push([p[0] + nx * i / 10, p[1] + ny * i / 10, z]); } return L; };
      const zs = [[0, .002], [.003, 0], ...N(12, t => [lerp(.012, H - R - .004, t), 0]), ...Q.map(a => [H - R + Math.sin(a) * R, R * (1 - Math.cos(a)) * .98])], G = zs.map(([z, d]) => ring(z, d));
      k.grid(G, (j, i) => { const p = G[j][i], ed = Math.min(X - Math.abs(p[0]) + Y - Math.abs(p[1]), .02) / .02; return mx(kraft(p[0] + p[1] * 1.7, p[2], .90 + .10 * sm(0, .10, p[2]) - (j == 14 ? .10 : 0)), RGB('#dcb27c'), (1 - ed) * .28 + (j > 15 ? .25 : 0)); }, { ring: 1, ink: .0022 });
      for (const sy of [1, -1]) {      // 윗날개: 이음매 쪽이 아주 조금 뜸
        const T = N(10, t => N(20, x => { const y = lerp(Y - R, .0012, t), xx = lerp(-(X - R), X - R, x); return [xx, sy * y, H + .0012 * sm(.55, 1, t) * (.4 + .6 * ns(x * 3, sy, e))]; })); k.grid(T, (j, i) => j == 10 ? mul(B, .42) : kraft(T[j][i][0], T[j][i][1], 1.03 - (j == 9 ? .10 : 0)), { ink: 0, flip: sy > 0 });
      }
      const TP = RGB('#e6cfa3'), GL = RGB('#f6e8c8');
      /** 띠: 점 P 를 따라 n 쪽으로 뜨고 w 쪽으로 벌어짐. rag 끝을 톱니로 뜯은 자국 */
      const strip = (P, w, hw, lift, o = {}) => {
        const U = [-1, -.93, -.6, -.2, 0, .2, .6, .93, 1], m = P.length - 1, G = P.map(([p, n], j) => U.map((u, i) => { const f = i == 0 || i == 8 ? .0003 : lift + .0005 * ns(j * .8, i * .9, e + 5), g = j && j < m ? 0 : ((i % 2) * .0045 + .003 * h3(i, j, e)), d = j ? P[m][0].map((x, q) => (x - P[m - 1][0][q])) : P[0][0].map((x, q) => (x - P[1][0][q])), l = Math.hypot(...d) || 1; return p.map((x, q) => x + n[q] * (j && j < m ? f : .0006) + w[q] * u * hw * (o.wd ? o.wd(j / m) : 1) - d[q] / l * g); }));
        const a = V3(...P[1][0]).sub(V3(...P[0][0])), fl = a.cross(V3(...w)).dot(V3(...P[0][1])) > 0;
        k.grid(G, (j, i) => { const ee = i == 0 || i == 8 || j == 0 || j == m; let q = mx(mul(B, 1.05), TP, .74 + .12 * ns(j * .5, i, e)); q = mx(q, GL, .55 * sm(.60, .85, ns(j * .33 + i * .25, i * .2, e + 9))); if (o.seam && i == 4) q = mul(q, .90); return ee ? mul(q, .66) : q; }, { ink: 0, flip: fl });
      };
      /** 옆면 → 윗면 → 옆면으로 감기는 길. ax 0 이면 x 방향, 1 이면 y 방향. dn 옆면으로 내려온 길이 */
      const over = (ax, at, a, b) => { const L = ax ? Y : X, P = [], p = (u, z, nu, nz) => P.push([ax ? [at, u, z] : [u, at, z], ax ? [0, nu, nz] : [nu, 0, nz]]); const n1 = Math.max(3, Math.round(a / .03)), n2 = Math.max(3, Math.round(b / .03)); for (let i = 0; i < n1; i++) p(-L, H - R - a * (1 - i / n1), -1, 0); for (const t of Q) p(-L + R - R * Math.cos(t), H - R + R * Math.sin(t), -Math.cos(t), Math.sin(t)); for (let i = 1; i < 16; i++) p(lerp(-L + R, L - R, i / 16), H + .0010, 0, 1); for (const t of Q) p(L - R + R * Math.sin(t), H - R + R * Math.cos(t), Math.sin(t), Math.cos(t)); for (let i = 1; i <= n2; i++) p(L, H - R - b * i / n2, 1, 0); return P; };
      const v = q => .9 + .25 * h3(q, 7, e), dn = clamp(H * .24, .05, .09); strip(over(0, .003 * (h3(1, 2, e) - .5), dn * v(1), dn * v(2)), [0, 1, 0], tw, .0022, { seam: 1 });
      for (const sx of [1, -1]) strip(N(4, t => [[sx * X, 0, lerp(dn * .75 * v(3 + sx), .0015, t)], [sx, 0, 0]]), [0, 1, 0], tw, .0020);      // 밑에서 올라온 테이프
      if (tape == 1) { const at = X * .10 * (h3(4, 4, e) - .5); strip(over(1, at, H - R - .003, H - R - .003), [1, 0, 0], tw, .0036); }
      if (tape == 2) for (const sx of [1, -1]) {      // 양 끝 모서리: 반은 윗면, 반은 옆면. 끝은 앞뒤 면으로 돌려 붙임
        const h = tw * .95, f = Y + tw * 1.1, prof = [[-h, 0, 0, 1], [-h * .5, 0, 0, 1], ...Q.map(t => [-R + R * Math.sin(t), -R + R * Math.cos(t), Math.sin(t), Math.cos(t)]), [0, -h * .6, 1, 0], [0, -h, 1, 0]];
        for (const [z0, up] of [[H, 1], [0, -1]]) {
          const pf = up > 0 ? prof : [[0, h, 1, 0], [0, h * .5, 1, 0], [0, .002, 1, 0]], M = N(14, t => pf.map(([x, z, nx, nz], i) => { const o = i == 0 || i == pf.length - 1 && up > 0 ? .0004 : .0038; return [sx * (X + x + nx * o), lerp(-(Y - .001), Y - .001, t), z0 + z + nz * o + (up > 0 ? .0008 : 0)]; }));
          k.grid(M, (j, i) => mul(mx(mul(B, 1.05), TP, .76 + .14 * ns(j * .7, i, e + 2)), i == 0 || (up > 0 && i == pf.length - 1) ? .66 : 1), { ink: 0, flip: sx < 0 });
          for (const sy of [1, -1]) { const a = N(4, t => [[sx * (X - .002 - tw * 1.15 * t), sy * Y, up > 0 ? H - .003 - h * .5 : h * .5 + .002], [0, sy, 0]]); strip(a, [0, 0, 1], h * .5, .0030); }
        }
      }
      if (mark) {      // 위쪽 화살표 둘과 유리잔
        const y = -Y - .0009, z = H * .70, u = s * .052, x0 = X * .56, ik = '#6e4a2c', L = P => k.cord(P.map(([a, b]) => [x0 + a * u, y, z + b * u]), .0013, ik, { ink: 0, k: 5, r2: .0005, up: [0, -1, 0] });
        for (const a of [-1.15, -.45]) { L([[a, -.7], [a, .7]]); L([[a - .28, .30], [a, .75], [a + .28, .30]]); } L([[-1.5, -.95], [-.1, -.95]]); L([[.45, .75], [.50, .15], [.80, -.10], [1.10, .15], [1.15, .75], [.45, .75]]); L([[.80, -.10], [.80, -.80]]); L([[.50, -.85], [1.10, -.85]]);
      }
    },
    /** 아버지가 겨울마다 입으시던 모직 외투. 소매 끝과 주머니 언저리가 닳아 반질반질함 */
    coat(k) {
      const c = '#5f4f42', B = RGB(c), SH = RGB('#a08a72'), PILL = RGB('#7b6a5b'); peg(k);
      const wool = (p, q) => mul(B, q * (.90 + .20 * h3(Math.round(p[0] * 900), Math.round(p[2] * 900), Math.round(p[1] * 300)))), g = garment(k, { c, col: (p, q, u, v, s) => { let r = mx(wool(p, q), PILL, sm(.70, .92, fb(p[0] * 60, p[2] * 60, 2)) * .5); if (s) r = mx(r, SH, sm(.86, 1, v) * .75); else r = mx(r, SH, (Math.exp(-(((Math.abs(p[0]) - .115) / .035) ** 2) - (((p[2] + .455) / .022) ** 2))) * (p[1] < -.05 ? .55 : 0) + sm(.975, 1, v) * .35); return r; } });
      const { run, panel } = g, dkc = dk(c, .48); run(N(40, t => [.026, lerp(-.205, -.757, t), .0010]), .0019, dkc); stitch(g, N(60, t => [.014, lerp(-.215, -.752, t)]), dk(c, 1.35), .0020);
      for (const s of [1, -1]) {      // 깃과 아랫깃
        panel((x, y) => { const z = lerp(-.030, -.215, y), o = lerp(.066, .010, y ** .9) * (s > 0 ? 1 : 1), w = (y < .42 ? lerp(.052, .070, y / .42) : lerp(.082, .012, (y - .42) / .58)); return [s * (o + w * x), z - .012 * x * (1 - y)]; }, 8, 26, (j, i) => mul(B, (j > 9 && j < 12 ? .52 : .80) * (.92 + .16 * h3(i, j))), .0095, .0016);
        run([[s * .118, -.1065, .0105], [s * .062, -.1120, .0105]], .0016, dkc);
        panel((x, y) => { const X = s * lerp(.070, .160, x); return [X, lerp(-.440, -.488, y) + .006 * x]; }, 10, 6, (j, i) => mx(mul(B, .96), SH, j > 3 ? .42 : .08), .0070, .0014); stitch(g, N(22, t => [s * lerp(.075, .155, t), -.481 + .006 * t]), dk(c, 1.4), .0082);
      }
      k.cord(Array.from({ length: 40 }, (_, i) => { const a = i / 40 * TAU; return [Math.sin(a) * .066, -.049 - Math.cos(a) * .030, -.026 - .010 * Math.cos(a)]; }), .0150, '#4a3528', { close: 1, k: 12, r2: .011, ink: .0016 });
      k.grid(N(6, t => Array.from({ length: 40 }, (_, i) => { const a = i / 40 * TAU, r = lerp(1, .15, t); return [Math.sin(a) * .058 * r, -.049 - Math.cos(a) * .024 * r, -.032 - .03 * t]; })), '#2c211b', { ring: 1, ink: 0 });
      for (const z of [-.245, -.345, -.445, -.545]) button(k, g.front(0, z, .0015), g.front(0, z, .01).map((x, i) => x - g.front(0, z, 0)[i]), '#2a211c', .0118);
      for (const A of g.A) for (const i of [53, 56]) button(k, A.at(i, 4.35, .001), nz(-1, .1), '#2a211c', .0075);
      run([[.050, -.300, .003], [.105, -.292, .003]], .0036, dk(c, .55), { r2: .0014, ink: .0008 });
    },
    /** 비 맞은 작업복: 왼쪽 어깨와 소매는 젖어 짙고, 오른쪽에는 마른 톱밥이 붙어 있음 */
    overalls(k) {
      const c = '#74879a', B = RGB(c), W = RGB('#38495c'), FA = RGB('#a3b1bd'); peg(k); const wet = p => { const e = (fb(p[0] * 26, p[2] * 26, 4) - .5) * .13; return sm(.012, .040, p[0] + e * .5) * sm(-.30, -.235, p[2] + e); };
      const g = garment(k, { c, top: .150, hem: .160, len: .572, ry: .043, cuffZ: -.430, col: (p, q, u, v, s) => { let r = mul(B, q * (.93 + .13 * h3(Math.round(p[0] * 700 + p[2] * 700), Math.round(p[1] * 200)))); r = mx(r, FA, sm(.62, .9, fb(p[0] * 30, p[2] * 30, 7)) * .45 + (s && v > .45 && v < .56 ? .25 : 0) + sm(.97, 1, v) * .4); const w = s ? (s > 0 ? 1 - sm(.60, .80, v + (fb(p[0] * 40, p[2] * 30) - .5) * .3) : 0) : wet(p); return mx(r, W, w * .88); } });
      const { run, panel } = g, cw = p => wet(p) > .5 ? dk(c, .62) : c, st = '#e3d6b4'; run(N(30, t => [.022, lerp(-.075, -.566, t), .001]), .0018, dk(c, .5)); stitch(g, N(50, t => [.012, lerp(-.080, -.562, t)]), st, .0022); stitch(g, N(50, t => [-.024, lerp(-.080, -.562, t)]), st, .0022);
      for (const s of [1, -1]) {
        panel((x, y) => [s * lerp(.010, lerp(.082, .064, y), x), lerp(-.030, -.092, y) - .010 * x * (1 - y) - .016 * (1 - Math.abs(x * 2 - 1)) * y], 8, 8, (j, i) => mx(mul(B, 1.04), W, s > 0 ? .8 : 0), .0090, .0014);
        panel((x, y) => [s * lerp(.045, .118, x), lerp(-.225, -.315, y) - (y > .8 ? .012 * (1 - Math.abs(x * 2 - 1)) : 0)], 8, 8, (j, i) => mul(mx(B, W, s > 0 ? .28 * (1 - j / 8) : 0), .97), .0042); panel((x, y) => [s * lerp(.043, .120, x), lerp(-.220, -.248, y) - .008 * (1 - Math.abs(x * 2 - 1)) * y], 8, 4, (j, i) => mx(mul(B, 1.05), W, s > 0 ? .45 : 0), .0075); stitch(g, N(14, t => [s * lerp(.048, .115, t), -.224]), st, .0085); stitch(g, N(40, t => t < .3 ? [s * .049, lerp(-.252, -.309, t / .3)] : t < .7 ? [s * lerp(.049, .114, (t - .3) / .4), -.310 - .010 * (1 - Math.abs((t - .5) * 5))] : [s * .114, lerp(-.309, -.252, (t - .7) / .3)]), st, .0052);
        panel((x, y) => [s * lerp(.040, .135, x), lerp(-.420, -.535, y)], 8, 8, mul(B, .98), .0040); stitch(g, N(44, t => t < .3 ? [s * .044, lerp(-.424, -.530, t / .3)] : t < .7 ? [s * lerp(.044, .131, (t - .3) / .4), -.531] : [s * .131, lerp(-.530, -.424, (t - .7) / .3)]), st, .0050); button(k, g.front(s * .081, -.249, .0080), nz(-1), '#d9d2bd', .0060);
      }
      for (const z of [-.125, -.205, -.345, -.435, -.520]) button(k, g.front(-.006, z, .0015), nz(-1), '#d9d2bd', .0080);
      { const p = g.front(-.075, -.205, .003), q = g.front(-.070, -.242, .003); k.grid(N(3, y => N(4, x => [lerp(p[0] - .016, p[0] + .024, x) + .004 * y, lerp(p[1], q[1], y) - .001, lerp(p[2] - .004 * x, q[2], y)])), RGB('#f4ecd6'), { ink: .0010, flip: 1 }); }      // 가슴 주머니에 접어 넣은 종이
      k.cord(Array.from({ length: 36 }, (_, i) => { const a = i / 36 * TAU; return [Math.sin(a) * .060, -.049 - Math.cos(a) * .026, -.024 - .008 * Math.cos(a)]; }), .0105, dk(c, .86), { close: 1, k: 10, ink: .0014 }); k.grid(N(5, t => Array.from({ length: 36 }, (_, i) => { const a = i / 36 * TAU, r = lerp(1, .15, t); return [Math.sin(a) * .054 * r, -.049 - Math.cos(a) * .021 * r, -.028 - .03 * t]; })), '#33404c', { ring: 1, ink: 0 });
      for (let i = 0; i < 120; i++) { const x = -.004 - .150 * h3(i, 1) ** .8, z = -.075 - .45 * h3(i, 2), p = g.front(x, z, .0016), a = h3(i, 3) * 3.1, l = .0022 + .0050 * h3(i, 4); k.cord([[p[0] - Math.cos(a) * l, p[1], p[2] - Math.sin(a) * l], [p[0] + Math.cos(a) * l, p[1] - .001, p[2] + Math.sin(a) * l]], .0017, ['#ecc98f', '#d7a765', '#f3dcae'][i % 3], { r2: .0008, k: 5, ink: i % 3 ? 0 : .0005, nor: [nz(-1), nz(-1)] }); }
      for (let i = 0; i < 9; i++) { const p = g.front(.050 + .09 * h3(i, 5), -.10 - .15 * h3(i, 6), .001); k.cord([p, [p[0], p[1] - .0035, p[2] - .002]], .0024, '#a9bccb', { k: 7, ink: 0, up: [1, 0, 0] }); }      // 맺힌 빗물
    },
    /** 배냇저고리: 깃 없이 여며 실끈으로 묶는 갓난아기 옷. 펴 놓은 모양 */
    babycloth(k) {
      const c = '#f3ead6', B = RGB(c), ST = RGB('#c9a35e'), RX = y => lerp(.082, .098, sm(.05, -.09, y)) * (y > .066 ? 1 - .45 * sm(.066, .092, y) : 1), top = (x, y) => { const r = RX(y), q = clamp(1 - (x / r) ** 4, 0, 1) ** .5, e = clamp(1 - (Math.abs(y + .003) / .096) ** 8, 0, 1) ** .5; return .007 + .0145 * q * e + .0016 * Math.sin(x * 70 + y * 40) * q + .0010 * Math.sin(y * 130 + x * 30) * q; };
      const col = (p) => { const s = Math.exp(-(((p[0] - .060) / .017) ** 2) - (((p[1] - .040) / .013) ** 2)) * (.6 + .6 * ns(p[0] * 300, p[1] * 300)); return mx(mul(B, .95 + .07 * ((Math.round(p[0] * 520) + Math.round(p[1] * 520)) % 2) - .05 * h3(Math.round(p[0] * 200), Math.round(p[1] * 200))), ST, s * .8); };
      const G = N(56, v => N(56, u => { const y = lerp(-.099, .088, v), x = (u * 2 - 1) * RX(y); return [x, y, top(x, y)]; })); k.grid(G, (j, i) => col(G[j][i]), { ink: .0014 }); k.grid(G.map(r => r.map(p => [p[0], p[1], .004])), mul(B, .7), { ink: 0, flip: 1 });
      for (const s of [1, -1]) { const m = 26, P = N(24, t => [s * lerp(.066, .184, t), lerp(.044, .018, t), .0165]), R = [...P.map((p, i) => Array.from({ length: m }, (_, j) => { const a = j / m * TAU, t = i / 24, w = lerp(.040, .031, t), wr = 1 + .06 * Math.sin(t * 40 + a * 2) * sm(0, .3, t); return [p[0] + s * .22 * Math.cos(a) * w, p[1] + Math.cos(a) * w, Math.max(.004, p[2] + Math.sin(a) * .0125 * wr)]; }))]; R.push(R[24].map(p => [p[0] - s * .010, lerp(P[24][1], p[1], .86), lerp(.0165, p[2], .75)])); k.grid(R, (j, i) => j > 24 ? mul(B, .5) : col(R[j][i]), { ring: 1, ink: .0014, flip: s < 0 }); for (let i = 0; i < 9; i++) { const a = .25 + i / 9 * 2.6, a2 = a + .16, f = q => [P[21][0] + s * .22 * Math.cos(q) * .032, P[21][1] + Math.cos(q) * .032, .0165 + Math.sin(q) * .0138]; k.cord([f(a), f(a2)], .0007, '#cfc3a8', { ink: 0, k: 5 }); } }
      const over = (x, y) => [x, y, top(x, y) + .0024], edge = N(40, t => { const y = lerp(.086, -.092, t); return over(lerp(-.026, .060, sm(0, .62, t)), y); }), ed2 = N(16, t => over(lerp(.030, .016, t), lerp(.088, .050, t))); k.cord(edge, .0030, '#fffaf0', { r2: .0014, ink: .0009 }); k.cord(ed2, .0030, '#fffaf0', { r2: .0014, ink: .0009 }); for (let i = 1; i < 39; i += 2) k.cord([edge[i], edge[i + 1]].map(p => [p[0] - .006, p[1], p[2] - .0008]), .0008, '#cdbf9f', { ink: 0, k: 5 });
      k.grid(N(6, t => N(20, u => { const a = lerp(-1.25, 1.25, u), r = .031 * lerp(1, .3, t); return [Math.sin(a) * r, .090 - Math.cos(a) * r * .85, .0200 - .008 * t]; })), mul(B, .55), { ink: 0, flip: 0 });
      const red = '#c8523f', kn = [.052, -.020, .0262]; k.cord(curve([over(.004, -.006), over(.030, -.014), kn], 14), .0016, red, { k: 7, ink: .0004 }); for (const L of [[kn, [.066, -.008, .031], [.080, -.012, .027], [.070, -.022, .026], kn], [kn, [.040, -.034, .031], [.030, -.046, .027], [.044, -.044, .026], kn], [kn, [.066, -.034, .0245], [.070, -.058, .0225], [.076, -.082, .0190]], [kn, [.056, -.040, .0245], [.052, -.066, .0230], [.058, -.090, .0195]]]) k.cord(curve(L, 22), .0015, red, { k: 7, ink: .0004 }); k.cord([[kn[0] - .003, kn[1], kn[2] + .001], [kn[0] + .003, kn[1], kn[2] + .001]], .0036, dk(red, .9), { k: 9, ink: .0005 });
      for (let i = 0; i < 13; i++) { const x = .078 + (h3(i, 1) - .5) * .034, y = .036 + (h3(i, 2) - .5) * .036, a = h3(i, 3) * 3.1, l = .0022 + .002 * h3(i, 4), z = Math.max(top(x, y), .0165 + .0115) + .0006; k.cord([[x - Math.cos(a) * l, y - Math.sin(a) * l, z], [x + Math.cos(a) * l, y + Math.sin(a) * l, z + .0006]], .0008, ['#c08a48', '#dcb170'][i % 2], { ink: 0, k: 5 }); }
    },
    /** 반으로 접은 수건: 올이 도톨도톨하고 끝에 줄무늬와 술 */
    towel(k) {
      const B = RGB('#f1e7d2'), S1 = RGB('#6f93a8'), S2 = RGB('#b9ccd3'), at = (x, z, f, l) => { const e = Math.min(1, (.181 - Math.abs(x)) / .008), r = Math.sqrt(clamp((-.005 - z) / .016, 0, 1)); return [x * (1 + .012 * Math.sin(z * 21 + l)), f * ((.0065 + l * .0055) * r * (.55 + .45 * Math.sqrt(clamp(e, 0, 1))) + .0011 * h3(Math.round(x * 420), Math.round(z * 420), l)) + .0042 * Math.sin(x * 19 + z * 6) * sm(-.02, -.35, z), z]; };
      const col = (x, z, l) => { const q = -.415 + (l ? .018 : 0) - z, b = -q; let r = mul(B, .86 + .20 * h3(Math.round(x * 420), Math.round(z * 420), l)); if (b > .040 && b < .056 || b > .078 && b < .082 || b > .014 && b < .018) r = mul(S1, .92 + .12 * h3(Math.round(x * 500), 3)); else if (b > .056 && b < .078) r = mul(S2, .95 + .08 * ((Math.round(x * 260)) % 2)); return r; };
      for (const [f, l, zb] of [[-1, 1, -.397], [1, 0, -.415], [-1, 0, -.415], [1, 1, -.397]]) { if (f > 0 && l) continue; const G = N(96, v => N(84, u => at((u * 2 - 1) * .181, lerp(-.005, zb, v), f, l))); k.grid(G, (j, i) => col((i / 42 - 1) * .181, lerp(-.005, zb, j / 96), l), { ink: .0015, flip: f < 0 }); k.cord(N(40, u => { const p = at((u * 2 - 1) * .180, zb, f, l); return [p[0], p[1] - f * .002, p[2]]; }), .0034, '#e2d5ba', { r2: .0026, k: 7, ink: .0008 }); }
      for (const s of [1, -1]) k.cord(N(50, t => { const p = at(s * .180, lerp(-.012, -.396, t), -1, 1); return [p[0], p[1] * .7, p[2]]; }), .0036, '#e2d5ba', { r2: .0050, k: 8, ink: .0008 });
    },
    /** 빨랫줄에 걸어 말리는 보자기: 줄 너머로 조금 넘기고 집게로 물림 */
    cloth(k) {
      const B = RGB('#cf6680'), E = RGB('#a8445f'), Y = RGB('#f2cb63'), f = (x, z, d = 0) => { const g = sm(-.02, -.42, z); return [x * (1 - .035 * g * Math.sin((-z) * 7)), -.004 + .0125 * Math.sin(x * 34 + z * 5) * g + .0060 * Math.sin(x * 71 + 1) * g + .003 * Math.sin(z * 26 + x * 9) - d, z - .010 * (1 - (x / .24) ** 2) * sm(-.02, 0, z) - .007 * g * Math.cos(x * 34 + 1)]; };
      const col = (x, z) => { const e = Math.min(.24 - Math.abs(x), z + .445), u = ((x + .24) / .080) % 1 - .5, v = ((-z) / .080) % 1 - .5, m = Math.abs(u) + Math.abs(v), sh = .88 + .16 * (.5 + .5 * Math.sin(x * 34 + z * 5)); let r = m < .17 ? Y : m < .22 ? E : B; if (e < .030) r = e > .022 ? Y : E; return mul(r, sh * (.96 + .06 * ((Math.round(x * 400) + Math.round(z * 400)) % 2))); };
      for (const s of [1, -1]) { const G = N(110, v => N(120, u => { const p = f((u * 2 - 1) * .24, lerp(-.008, -.443, v)); return [p[0], p[1] + s * .0012, p[2]]; })); k.grid(G, (j, i) => mul(col((i / 60 - 1) * .24, lerp(-.008, -.443, j / 110)), s > 0 ? .82 : 1), { ink: s > 0 ? .0018 : .0018, flip: s < 0 }); }
      const G = N(14, v => N(120, u => { const x = (u * 2 - 1) * .238, a = clamp(v * 3, 0, 1) * Math.PI, z = v < .333 ? -.012 + .005 * Math.sin(a) : lerp(-.012, -.070 - .010 * Math.sin(x * 18), (v - .333) / .667), p = f(x, z); return [p[0], p[1] + (v < .333 ? .001 + .009 * (1 - Math.cos(a)) / 2 : .010 + .003 * Math.sin(x * 40)), p[2]]; })); k.grid(G, (j, i) => mul(col((i / 60 - 1) * .24, -.03 - j * .003), .92), { ink: .0014 }); k.grid(G.map(r => r.map(p => [p[0], p[1] - .0014, p[2]])), mul(B, .8), { ink: 0, flip: 1 });
      for (const x of [-.150, .150]) for (const y of [-.0100, .0125]) { const p = f(x, -.020); k.cord([[p[0], y - .001, .016], [p[0] + .001, y - (y < 0 ? .002 : -.002), -.046]], .0062, y < 0 ? '#d9a566' : '#c48f52', { r2: .0044, k: 8, ink: .0010, up: [0, 1, 0] }); }
    },
    bundle(k, o = {}) { wrap(k, { rx: .124, ry: .096, h: .096, c: '#cf6680', e: '#a8445f', y: '#f2cb63', ...o }); },
    urnbox(k) { wrap(k, { rx: .131, ry: .131, h: .262, c: '#e4d8c0', e: '#d8c9aa', box: 1, ear: 1.05 }); },
    /** 붉은 고무 대야 */
    basin(k) {
      const c = '#b8503f', B = RGB(c), prof = [[.000, .004], [.150, .004], [.168, .006], [.176, .014], [.186, .040], [.196, .066], [.198, .070], [.196, .074], [.206, .100], [.212, .112], [.222, .118], [.228, .119], [.230, .114], [.228, .107], [.226, .105]], inn = [[.222, .1185], [.206, .112], [.198, .098], [.186, .062], [.172, .024], [.160, .015], [.120, .0125], [.060, .012], [.000, .012]], n = 96, w = a => 1 + .006 * Math.sin(a * 2 + 1) + .003 * Math.sin(a * 5), rows = P => P.map(([r, z]) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return [Math.cos(a) * r * w(a), Math.sin(a) * r * w(a), z]; }));
      const cc = q => (j, i) => mx(mul(B, q * (.94 + .10 * fb(i * .7, j * 1.7))), RGB('#d9a48f'), sm(.66, .86, fb(i * .25, j * .9, 5)) * .5 + (h3(i, j, 9) > .94 ? .4 : 0)); k.grid(rows(prof), cc(1), { ring: 1, ink: .0020, w: -1, flip: 0 }); k.grid(rows(inn), (j, i) => mul(cc(.90)(j, i), 1 - .22 * sm(1, 5, j)), { ring: 1, ink: 0, w: -1, flip: 0 });
      for (const r of [.050, .090, .130]) k.cord(Array.from({ length: 60 }, (_, i) => { const a = i / 60 * TAU; return [Math.cos(a) * r, Math.sin(a) * r, .0125]; }), .0022, dk(c, .84), { close: 1, r2: .0012, k: 6, ink: 0 });
      for (const s of [1, -1]) k.cord(curve([[s * .222, -.050, .108], [s * .246, -.030, .104], [s * .250, 0, .103], [s * .246, .030, .104], [s * .222, .050, .108]], 24), .0095, dk(c, .92), { r2: .0055, k: 10, ink: .0014 });
      k.grid([.183, .12, .06, 0].map((r, j) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return [Math.cos(a) * r * w(a), Math.sin(a) * r * w(a), .058 + .0006 * Math.sin(a * 6 + j)]; })), (j, i) => mx(RGB('#7fa9b1'), RGB('#cfe3e3'), [.15, .35, .55, .40][j] + .12 * Math.sin(i / n * TAU * 3 + j)), { ring: 1, ink: 0, w: -1 });
    },
    /** 한 줌 흙 */
    soil(k) { heap(k, { r: .052, h: .042, z: -.004, c: ['#6b4528', '#8f6140', '#43291a'], am: .20, pk: 1.25 }); for (let i = 0; i < 150; i++) { const a = h3(i, 1) * TAU, r = .058 * h3(i, 2) ** .62, s = .0009 + .0036 * h3(i, 3) ** 3, z = -.0035 + .042 * Math.max(0, 1 - r / .052) ** .86; ball(k, [Math.cos(a) * r, Math.sin(a) * r, z], s, ['#5a3920', '#8f6340', '#744b2b', '#a3805c', '#3f281a'][i % 5], i); } },
    /** 톱밥과 말린 대팻밥 */
    sawdust(k) {
      heap(k, { r: .098, h: .040, z: -.003, c: ['#e3bb80', '#f3d9a8', '#c99a5c'], am: .16 }); for (let i = 0; i < 150; i++) { const a = h3(i, 1) * TAU, r = .104 * h3(i, 2) ** .5, z = -.001 + .041 * Math.max(0, 1 - (r / .098) ** 2) ** .9, b = h3(i, 3) * 3.1, l = .0024 + .0045 * h3(i, 4), x = Math.cos(a) * r, y = Math.sin(a) * r; k.cord([[x - Math.cos(b) * l, y - Math.sin(b) * l, z], [x + Math.cos(b) * l, y + Math.sin(b) * l, z + .003 * (h3(i, 5) - .3)]], .0013, ['#f6e0b4', '#cfa063', '#e8c48a', '#b98849'][i % 4], { r2: .0007, k: 5, ink: 0 }); }
      for (let i = 0; i < 26; i++) {
        const a = i * 2.4 + .4, r = .098 * h3(i, 7) ** .55, z = .008 + .038 * Math.max(0, 1 - (r / .098) ** 2), R = .0055 + .0060 * h3(i, 8), W = .007 + .009 * h3(i, 10), ax = V3(h3(i, 9) - .5, h3(i, 11) - .5, .15 + .75 * h3(i, 12)).normalize(), u = V3(0, 1, .3).cross(ax).normalize(), v = V3().crossVectors(ax, u), T = .75 + .75 * h3(i, 13), o = V3(Math.cos(a) * r, Math.sin(a) * r, z), b3 = ['#efcf98', '#e2b877', '#f6dfb0'][i % 3];
        const G = N(28, t => N(5, w => { const q = t * TAU * T, rr = R * (1 - .30 * t), e = (w - .5) * W * (1 - .35 * sm(.8, 1, t) * h3(i, Math.round(w * 5))) + t * .003; return o.clone().addScaledVector(u, Math.cos(q) * rr).addScaledVector(v, Math.sin(q) * rr).addScaledVector(ax, e).toArray(); })), cl = q => (j, l) => mul(RGB(b3), q * (.88 + .18 * h3(l, i))); k.grid(G, cl(1), { ink: .0005 }); k.grid(G, cl(.74), { ink: 0, flip: 1 });
      }
    },
    /** 떼를 입힌 봉분. snow 눈이 얇게 앉음 */
    mound(k) {
      const { R, hz } = MOUND, n = 144, m = 52, c0 = RGB('#667f42'), c1 = RGB('#8ba255'), c2 = RGB('#7d9a4c'), soil = RGB('#6b5138');
      // 뗏장을 층층이 돌려 입힌 자국. 층마다 반 장씩 어긋나고 틈으로 흙이 비침
      const sod = (a, t) => { const j = Math.floor(t * 6.5), q = 26 - j * 3, u = a / TAU * q + (j % 2) * .5 + .12 * Math.sin(j * 5), f = Math.min(Math.abs(u - Math.round(u)) / q * 26, Math.abs(t * 6.5 - Math.round(t * 6.5)) * .9); return [f, h3(Math.floor(u), j)]; };
      const G = N(m, t => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, r = R(a) * (1 - t) ** .9; return [Math.cos(a) * r, Math.sin(a) * r, hz(r, a) - (t ? 0 : .012)]; }));
      k.grid(G, (j, i) => { const [x, y] = G[j][i], [f, e] = sod(i / n * TAU, 1 - j / m), r = mx(mx(c0, c1, fb(x * 9, y * 9) * 1.2 - .1), c2, e * .7); return mx(r, soil, sm(.10, .02, f) * .55 * sm(.4, .6, fb(x * 5 + 2, y * 5))); }, { ring: 1, ink: 0 });
    },
    /** 파 놓은 자리: 벽에 흙 층이 보이고 바닥으로 갈수록 어두움 */
    pit(k, { X = .474, Y = 1.074, D = 1.30 } = {}) {
      const P = []; const side = (a, b, n) => { for (let i = 0; i < n; i++) P.push([lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]); }; side([-X, -Y], [X, -Y], 24); side([X, -Y], [X, Y], 54); side([X, Y], [-X, Y], 24); side([-X, Y], [-X, -Y], 54);
      const top = RGB('#5c5140'), mid = RGB('#84705a'), low = RGB('#6a5a4c'), col = (z, u, e) => { const d = -z * 1.3 / D + .05 * (ns(u * 6, 1, 3) - .5), r = d < .13 ? top : mx(mid, low, sm(.4, .8, d)); return mul(r, (.80 + .40 * fb(u * 22, z * 26, e)) * lerp(1, .22, sm(.05, 1.1, -z * 1.3 / D))); };
      const rows = N(34, t => P.map(([x, y], i) => { const z = -D * t, b = .016 * (fb(i * .5, z * 13, 4) - .2) * sm(0, .06, t); return [x + Math.sign(x) * (Math.abs(x) > X - .001 ? b : 0), y + Math.sign(y) * (Math.abs(y) > Y - .001 ? b : 0), z + .004]; }));
      k.grid(rows, (j, i) => col(rows[j][i][2], P[i][0] + P[i][1] * 1.3, 2), { ring: 1, ink: 0, flip: 0 });
      k.grid(N(20, v => N(10, u => [lerp(-X - .02, X + .02, u), lerp(-Y - .02, Y + .02, v), -D + .02 * fb(u * 9, v * 18)])), mul(low, .2), { ink: 0 });
      // 가장자리에 흘린 흙
      const m = P.length, lip = N(4, t => P.map(([x, y], i) => { const w = .035 + .055 * fb(i * .35, 2, 6), q = t * w, nx = Math.abs(x) > X - .001 ? Math.sign(x) : 0, ny = Math.abs(y) > Y - .001 ? Math.sign(y) : 0; return [x + nx * q, y + ny * q, .003 + .014 * Math.sin(t * Math.PI) * (.5 + fb(i * .7, t * 3, 8))]; })); k.grid(lip, (j, i) => mul(mid, .72 + .4 * h3(i, j, 5)), { ring: 1, ink: 0, flip: 1 });
    },
    /** 파낸 흙더미와 꽂아 둔 삽 */
    /** 유골을 묻는 작은 구덩이. 너비 50, 깊이 60센티미터(국립 수목장림 안내의 크기) */
    pit2(k) { MAKE.pit(k, { X: .250, Y: .250, D: .60 }); },
    dirt2(k) { MAKE.dirt(k, 1); },
    dirt(k, bare) {
      const c0 = RGB('#84705a'), c1 = RGB('#6a5846'), c2 = RGB('#a08c72'), n = 110, m = 46, R = a => 1 + .10 * Math.sin(a * 2 + 1) + .07 * Math.sin(a * 5) + .05 * Math.sin(a * 9 + 2), hz = (x, y, t) => { const s = 1 - t; return .50 * (1 - t ** 1.35) ** 1.15 + .10 * (fb(x * 4 + 3, y * 4 + 1, 2) - .5) * sm(0, .3, s) + .045 * (fb(x * 13, y * 13, 5) - .5) * sm(0, .12, s); };
      const G = N(m, q => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, t = 1 - q, x = Math.cos(a) * R(a) * t * .60, y = Math.sin(a) * R(a) * t * .98; return [x, y, Math.max(-.004, hz(x, y, t))]; }));
      k.grid(G, (j, i) => { const [x, y] = G[j][i], f = fb(x * 9 + 2, y * 9 + 5, 3); return mul(mx(mx(c1, c0, f * 1.6 - .1), c2, sm(.62, .85, fb(x * 21, y * 21, 7)) * .7), .84 + .32 * h3(i, j, 2)); }, { ring: 1, ink: 0 });
      for (let i = 0; i < 230; i++) { const a = h3(i, 1) * TAU, t = .30 + .95 * h3(i, 2) ** .6, x = Math.cos(a) * R(a) * t * .60, y = Math.sin(a) * R(a) * t * .98, r = .008 + .026 * h3(i, 3) ** 3; ball(k, [x, y, (t < 1 ? hz(x, y, t) : 0) + r * .25], r, mul(mx(c1, c2, h3(i, 4)), .85 + .3 * h3(i, 5)), i); }
      if (bare) return; const A = [.16, -.30, .22], B = [.40, -.62, 1.16], at = t => A.map((v, i) => lerp(v, B[i], t)); k.cord([at(.12), at(.5), at(1)], .0155, '#b99a72', { k: 12, ink: .0016 }); k.cord([at(.02), at(.22)], .021, '#5f6468', { k: 12, ink: .0014 }); const e = at(1.0); k.cord([[e[0] - .055, e[1] - .035, e[2]], [e[0] + .055, e[1] + .035, e[2]]], .015, '#4c5054', { k: 10, ink: .0014 });
      const bl = f => N(8, t => N(8, u => { const w = (u - .5) * .20 * (1 - .55 * sm(.72, 1, t)), p = at(.06 - .30 * t); return [p[0] + w * .85, p[1] + w * .53 - .012 * (1 - (u * 2 - 1) ** 2) + f * .003, p[2]]; })); for (const f of [0, 1]) k.grid(bl(f), (j, i) => mul(RGB('#7d8286'), .85 + .2 * h3(i, j)), { ink: .0014, flip: f });
    },
    /** 관 위에 길게 덮은 명정. 붉은 천에 흰 글씨 자리만 보임 */
    myflat(k) {
      const c = RGB('#a8352f'), F = (u, v) => { const x = (u - .5) * .44, y = (v - .5) * 1.72; return [x + .006 * Math.sin(v * 9), y, .006 + .007 * fb(u * 5, v * 14, 3) + .004 * Math.sin(v * 21 + u * 3)]; };
      k.grid(N(70, v => N(18, u => F(u, v))), (j, i) => mul(c, .88 + .16 * fb(i * .3, j * .22, 5)), { ink: .0016 });
    },
    /** 상석: 받침돌 둘 위에 얹은 화강암 판 */
    sangseok(k) {
      const g0 = RGB('#a3a7a8'), g1 = RGB('#85898c'), g2 = RGB('#c3c5c4'), sp = (e) => (j, i) => { const v = h3(i, j, e); return mul(v < .16 ? g1 : v > .86 ? g2 : g0, .95 + .08 * ns(i * .3, j * .3, e)); };
      const slab = (x, y, w, d, z0, z1, e, b = .010) => { const nx = Math.round(w / .012), ny = Math.round(d / .012), nzz = Math.max(2, Math.round((z1 - z0) / .012)), X = u => x + (u - .5) * w, Y = v => y + (v - .5) * d;
        k.grid(N(ny, v => N(nx, u => [lerp(X(0) + b, X(1) - b, u), lerp(Y(0) + b, Y(1) - b, v), z1])), sp(e), { ink: 0 });
        const L = []; for (let i = 0; i < nx; i++) L.push([X(i / nx), Y(0), 0, 1]); for (let i = 0; i < ny; i++) L.push([X(1), Y(i / ny), -1, 0]); for (let i = 0; i < nx; i++) L.push([X(1 - i / nx), Y(1), 0, -1]); for (let i = 0; i < ny; i++) L.push([X(0), Y(1 - i / ny), 1, 0]);
        const cl = (p, q) => [clamp(p[0], X(0) + q, X(1) - q), clamp(p[1], Y(0) + q, Y(1) - q)];
        k.grid([...N(nzz, t => L.map(p => [...cl(p, 0), lerp(z0, z1 - b, t)])), L.map(p => [...cl(p, b), z1])], sp(e + 3), { ring: 1, ink: .0030 }); };
      for (const s of [-1, 1]) slab(s * .30, 0, .13, .30, -.02, .115, 7 + s); slab(0, 0, .92, .44, .112, .215, 2);
    },
  };
  function ball(k, p, r, c, e) { const m = 8; k.grid(N(5, (t) => Array.from({ length: m }, (_, i) => { const a = i / m * TAU, b = (t - .5) * Math.PI, q = r * (.78 + .44 * h3(i, Math.round(t * 5), e)) ; return [p[0] + Math.cos(a) * Math.cos(b) * q, p[1] + Math.sin(a) * Math.cos(b) * q, p[2] + Math.sin(b) * q * .8]; })), RGB(c), { ring: 1, ink: r > .003 ? .0006 : 0 }); }
  /** 소복한 더미 */
  function heap(k, { r, h, z, c, am, pk }) { const [a0, a1, a2] = c.map(RGB), n = 72, m = 22, R = a => r * (1 + am * .45 * (fb(Math.cos(a) * 3 + 5, Math.sin(a) * 3 + 5) - .5) * 2), G = [...N(m, t => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, q = R(a) * (1 - t), x = Math.cos(a) * q, y = Math.sin(a) * q; return [x, y, z + h * Math.max(0, 1 - (1 - t) ** (pk || 2.1)) ** .95 + h * am * (fb(x / r * 7 + 9, y / r * 7 + 9) - .5) * 1.6 * sm(0, .15, t)]; }))]; k.grid([Array.from({ length: n }, () => [0, 0, z - .001]), G[0]], a2, { ring: 1, ink: 0 }); k.grid(G, (j, i) => { const [x, y] = G[j][i], f = fb(x / r * 15 + 3, y / r * 15 + 3); return mul(f < .5 ? mx(a2, a0, f * 2) : mx(a0, a1, f * 2 - 1), .9 + .2 * h3(i, j)); }, { ring: 1, ink: .0010 }); }
  /** 네모난 것을 보자기로 싸서 위에서 묶은 꾸러미 */
  function wrap(k, { rx, ry, h, c, e, y: yl, box, two, ear = 1 }) {
    const B = RGB(c), E = RGB(e), Y = yl && RGB(yl), n = box ? 200 : 360, zt = h + .022, mS = box ? 28 : 60, sq = (a, p) => { const x = Math.cos(a), y = Math.sin(a), l = (Math.abs(x) ** p + Math.abs(y) ** p) ** (1 / p); return [x / l, y / l]; }, fold = (a, t) => { const d = Math.abs(((a + Math.PI / 4) % (Math.PI / 2)) - Math.PI / 4); return (.0022 * Math.sin(a * 13 + 2 * Math.sin(a * 3)) + .0034 * Math.sin(a * 24 + 1)) * t + .004 * Math.exp(-((d / .12) ** 2)) * t; };
    const side = N(mS, t => { const z = lerp(.002, h, t), g = .985 + .015 * Math.sin(t * Math.PI), p = lerp(box ? 11 : 6, box ? 9 : 5, t), q = t < .08 ? .97 + .03 * t / .08 : 1; return Array.from({ length: n }, (_, i) => { const a = i / n * TAU, s = sq(a, p), f = fold(a, .03 + .80 * sm(.72, 1, t)) + .0014 * Math.sin(z * 60 + a * 3) * Math.sin(t * Math.PI); return [s[0] * (rx * g * q + f), s[1] * (ry * g * q + f), z]; }); });
    const roof = N(22, t => { const p = lerp(box ? 9 : 5, 2, sm(0, .8, t)); return Array.from({ length: n }, (_, i) => { const a = i / n * TAU, s = sq(a, p), r = lerp(1, .10, t ** .92), f = fold(a, .7 + 1.3 * sm(0, .5, t)) * (1 - .55 * sm(.6, 1, t)), ed = Math.sqrt(clamp(t / .10, 0, 1)); return [s[0] * (rx * r + f), s[1] * (ry * r + f), h + (box ? .006 : .010) * ed + (zt - h - .004) * t ** 3 + f * .9 * sm(.05, .3, t)]; }); }).slice(1);
    const all = [...side, ...roof], shade = (a, t) => .84 + .20 * (.5 + .5 * Math.sin(a * 24 + 1)) * t + .16 * (1 - t);
    k.grid(all, (j, i) => { const a = i / n * TAU, t = clamp(j / mS, 0, 1), [x, y, z] = all[j][i]; let r = B; if (Y) { const w = Math.abs(x / rx) > Math.abs(y / ry) ? y : x, u = (((w / .050) % 1) + 1) % 1 - .5, v = (((z / .050 + .30) % 1) + 1) % 1 - .5, m = Math.abs(u) + Math.abs(v); if (j <= mS) r = m < .19 ? Y : m < .27 ? E : B; } return mul(r, lerp(1, shade(a, 1), sm(.5, 1, t)) * (.97 + .04 * ((i + j) % 2)) * (j > mS ? lerp(1, .74, sm(mS + 8, mS + 22, j)) : 1)); }, { ring: 1, ink: .0020 }); k.grid([Array.from({ length: n }, () => [0, 0, .001]), all[0]], mul(B, .6), { ring: 1, ink: 0 });
    // 모서리에서 매듭으로 모이는 자락
    for (let q = 0; q < 4; q++) { const a = Math.PI / 4 + q * Math.PI / 2, s = sq(a, box ? 7 : 4); for (const d of [-1, 1]) k.cord(curve([[s[0] * rx * .985, s[1] * ry * .985, h - .012], [s[0] * rx * .86 - d * s[1] * .010, s[1] * ry * .86 + d * s[0] * .010, h + .011], [s[0] * rx * .45 - d * s[1] * .010, s[1] * ry * .45 + d * s[0] * .010, h + .014], [s[0] * .014, s[1] * .014, zt]], 24), .0034, dk(c, .93), { r2: .0030, k: 7, ink: .0004 }); }
    // 매듭과 귀
    const kn = (z, r, w) => { for (const [a, t] of [[.5, .5], [2.1, -.5]]) k.cord(Array.from({ length: 26 }, (_, i) => { const q = i / 26 * TAU; return [Math.cos(q) * Math.cos(a) * r * 1.25, Math.cos(q) * Math.sin(a) * r * 1.05, z + Math.sin(q) * r * .72 + t * .002]; }), w, dk(c, .97), { close: 1, r2: w * .8, k: 12, ink: .0014, up: [Math.sin(a), -Math.cos(a), 0] }); };
    kn(zt + .006, .0150, .0125); const zk = two ? zt + .024 : zt + .010; if (two) kn(zt + .022, .0105, .0085);
    const leaf = (a, l, w, lift, drop) => { const u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]], G = N(22, t => N(12, x => { const X = x * 2 - 1, W = w * Math.sin(Math.min(1, t * 1.18 + .10) * Math.PI * .60) * (1 - sm(.62, 1.0, t) * .96) + .004, r = .010 + l * t, z = zk + lift * Math.sin(t * Math.PI * .62) - drop * t * t + .010 * Math.cos(X * 5.2 + a) * sm(0, .35, t) * (1 - .5 * t) + .012 * X * X * (1 - t); return [u[0] * r + v[0] * W * X, u[1] * r + v[1] * W * X, z]; })), cl = (j, i) => { const X = Math.abs(i / 6 - 1), t = j / 22, ed = X > .80 || t > .90; return mul(ed && !box ? E : (Y && ((X > .60 && X < .80) || (t > .82 && t <= .90))) ? Y : box && ed ? E : B, (.86 + .16 * Math.cos((i / 6 - 1) * 5.2 + a)) * (.80 + .20 * sm(0, .2, t))); }; k.grid(G, cl, { ink: .0014, flip: 1 }); k.grid(G.map(r => r.map(p => [p[0], p[1], p[2] - .0018])), (j, i) => mul(cl(j, i), .84), { ink: .0014 }); };
    leaf(.30, .092 * ear, .030 * ear, .034, .030); leaf(Math.PI + .22, .096 * ear, .031 * ear, .036, .026); leaf(-.95, .062 * ear, .021 * ear, .012, .024); leaf(Math.PI - .85, .066 * ear, .022 * ear, .013, .026);
    if (two) for (let i = 0; i < 16; i++) { const a = h3(i, 1) * TAU, r = .010 + .022 * h3(i, 2), b = h3(i, 3) * 3, p = [Math.cos(a) * r, Math.sin(a) * r, zt + .006 + .014 * h3(i, 4)]; k.cord([p, [p[0] + Math.cos(b) * .004, p[1] + Math.sin(b) * .004, p[2] + .001]], .0011, ['#edcb92', '#c99a5c'][i % 2], { ink: 0, k: 5 }); }      // 매듭 사이에 낀 톱밥
  }
  for (const n in MAKE) { SHOES.MAKE['g_' + n] = MAKE[n]; SHOES.ITEM['i_' + n] = ['g_' + n, {}]; }
  SHOES.ITEM.i_bundle__two = ['g_bundle', { two: 1 }]; SHOES.ITEM.i_mound__snow = ['g_mound', {}];
  SHOES.ITEM.i_suitcase = ['g_carton', { s: .42, tape: 0, e: 4, mark: 0 }]; SHOES.ITEM.i_suitcase__cross = ['g_carton', { s: .42, tape: 1, e: 5 }]; SHOES.ITEM.i_suitcase__h = ['g_carton', { s: .42, tape: 2, e: 6 }];
  // ---------- 방에 구워져 있던 상자를 새 상자로 ----------
  /** [x, y, 크기, 돌림(라디안), 바닥 높이, 테이프] */
  const BOXES = {
    w_e25: [[-1.75, .85, .46, .2, 0, 0], [-1.25, 1.05, .36, -.3, 0, 2], [-1.72, .85, .32, .5, .37, 1], [-4.9, .8, .44, .1, 0, 1], [-4.35, .95, .36, -.4, 0, 0], [-7.2, .95, .40, .3, 0, 0]],
    w_e06: [[-8.6, 1.1, .4, .2, 0, 2], [-8.15, 1.15, .34, -.2, 0, 0]],
    w_jachwi: [[-2.05, .30, .36, .1, 0, 0], [-2.05, .30, .32, -.1, .29, 1]],
  };
  function boxes(name, parts) {
    if (/^w_(myo|sup|jandi)$/.test(name)) for (const { g } of parts) {      // 벽처럼 서 있던 납작한 산. 먼 배경(far.js)의 산과 나무가 대신함
      const p = g.attributes.position.array, I = g.index.array, K = [], hole = i => { const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2]; return name == 'w_myo' && z > -.5 && z < .5 && (x > -.56 && x < .56 && y > -.26 && y < 2.06 && z > -.004 && z < .06 || x > .58 && x < 2.35 && y > -.35 && y < 2.2); }; for (let t = 0; t < I.length; t += 3) if (Math.min(p[I[t] * 3 + 1], p[I[t + 1] * 3 + 1], p[I[t + 2] * 3 + 1]) < 8.6 && !(hole(I[t]) && hole(I[t + 1]) && hole(I[t + 2]))) K.push(I[t], I[t + 1], I[t + 2]);
      if (K.length < I.length) g.setIndex(new THREE.BufferAttribute(new Uint32Array(K), 1));
    }
    const L = BOXES[name]; if (!L) return parts;
    for (const { g } of parts) {
      const p = g.attributes.position.array, I = g.index.array, K = [], hit = new Int8Array(p.length / 3).fill(-1);
      for (let i = 0; i < hit.length; i++) L.some(([x, y, s, a, z], n) => { const X = p[i * 3] - x, Y = p[i * 3 + 1] - y, h = p[i * 3 + 2] - z, C = Math.cos(a), D = Math.sin(a), e = .010; if (Math.abs(X * C + Y * D) < s / 2 + e && Math.abs(Y * C - X * D) < s * .4 + e && h > -.008 && h < s * .8 + .012) { hit[i] = n; return 1; } });
      for (let t = 0; t < I.length; t += 3) { const [a, b, c] = [I[t], I[t + 1], I[t + 2]], n = hit[a], z = n < 0 ? 0 : L[n][4]; if (n >= 0 && hit[b] >= 0 && hit[c] >= 0 && Math.max(p[a * 3 + 2], p[b * 3 + 2], p[c * 3 + 2]) > z + .004) continue; K.push(a, b, c); }      // 바닥은 남김
      if (K.length < I.length) g.setIndex(new THREE.BufferAttribute(new Uint32Array(K), 1));
    }
    const k = new SHOES.Kit();
    L.forEach(([x, y, s, a, z, tape], n) => { const b = k.P.length, d = k.iP.length, C = Math.cos(a), D = Math.sin(a); MAKE.carton(k, { s, tape, e: n * 3 + x, mark: n % 2 == 0, c: ['#c4955f', '#bd8d58', '#cb9d68'][n % 3] }); for (const [A, f, m] of [[k.P, b, 1], [k.iP, d, 1], [k.N, b, 0]]) for (let i = f; i < A.length; i += 3) { const u = A[i], v = A[i + 1]; A[i] = u * C - v * D + m * x; A[i + 1] = u * D + v * C + m * y; A[i + 2] += m * z; } });
    return [...parts, ...k.done(1)];
  }
  return { MAKE, boxes };
})();
/** 유골을 묻는 작은 자리. st 0 파 놓음, 1 메움 */
function nook(x, y, st, dx = .62, dy = .22) {
  for (const k of ['h', 'hd', 'fi']) take(k); U.pit.value.set(x, y, st ? 0 : .246, .246);
  if (!st) { put('h', 'pit2', x, y, .004); put('hd', 'dirt2', x + dx, y + dy, .002, 20, .40); } else put('fi', 'dirt2', x, y, .0, 0).scale.set(.50, .31, .13);
}
/** 산소의 새 자리. 0 파 놓음, 1 봉분을 올림, 2 비석과 상석까지 세움 */
function plot(st) {
  const X = 0, Y = .9, K = 1.12; for (const k of ['pit', 'dirt', 'mo', 'st', 'ss']) { take(k); extra.delete('plot' + k); } U.pit.value.set(0, .9, st ? 0 : .468, 1.068);
  if (!st) { put('pit', 'pit', 0, .9, 0); put('dirt', 'dirt', 2.30, 1.15, 0); }
  else { put('mo', 'mound', X, Y, 0, 0, K); extra.set('plotmo', [-.98, .98, -.10, 2.0]); LEAF.turf(X, Y, K); if (st > 1) { put('st', 'stone', -1.34, -.66, 0, 0, 1); put('ss', 'sangseok', 0, -.60, 0); extra.set('plotss', [-.48, .48, -.84, -.30]); extra.set('plotst', [-1.60, -1.08, -.82, -.50]); } }
  rebuild();
}
