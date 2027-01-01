// 다녀왔습니다: '아무 일도 없던 여름날'과 '쌀 한 포대'의 물건과 몸짓. 선풍기, 수박, 모기향, 아이스크림, 돗자리, 여름 홑이불, 쌀 포대
const SUMMER = (() => {
  const Kit = SHOES.Kit, TAU = Math.PI * 2, { box, rev, tube } = SALIM, N = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n, i)), RGB = c => Array.isArray(c) ? c : new THREE.Color(c).toArray(), fc = c => () => c, sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mx = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
  const disc = (k, x, y, z, r, col, o = {}) => rev(k, x, y, z, [[r, 0], [r * .92, .0015], [0, .0018]], col, { ink: 0, ...o });
  const egg = (k, x, y, z, rx, ry, rz, col, ink = .0006) => k.grid(N(8, a => Array.from({ length: 12 }, (_, i) => { const p = a * Math.PI, q = i / 12 * TAU; return [x + Math.sin(p) * Math.cos(q) * rx, y - Math.cos(p) * ry, z + Math.sin(p) * Math.sin(q) * rz]; })), col, { ring: 1, ink, flip: 1 });
  const MINT = '#9dc4a6', DARK = '#6f9a7c', CREAM = '#ece3cc', HUB = .300;      // 선풍기 목의 높이
  // 낡은 자국. old 0: 1987년(몇 해 쓴 것), 1: 2025년(같은 선풍기에 먼지와 녹이 더 쌓임)
  const DUST = RGB('#b3a996'), YEL = RGB('#c9b878'), RUST = RGB('#8a5a3c'), rnd_ = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
  /** 윗면에 붙은 얼룩이나 까진 자리. 둘레가 고르지 않은 얇은 조각 */
  const spot = (k, x, y, z, rx, ry, col, s = 1) => k.grid([1, 0].map(q => Array.from({ length: 14 }, (_, i) => { const a = i / 14 * TAU, r = q * (.70 + .42 * rnd_(i + s * 17)); return [x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r, z]; })), col, { ring: 1, ink: 0 });
  /** 철망에 엉긴 먼지 뭉치 */
  const lint = (k, x, y, z, r, s) => egg(k, x, y, z, r * (.7 + rnd_(s)), r * .55, r * (.6 + .6 * rnd_(s + 3)), mx(DUST, RGB('#8f867a'), rnd_(s + 5) * .6), 0);
  const MAKE = {
    /** 옛집 천장. 업혀서 올려다볼 때만 놓음 */
    ceil(k) { for (let i = 0; i < 26; i++) box(k, -9.0 + i * .46, 0, 0, .456, 3.0, .02, i % 2 ? '#cdbb9a' : '#c6b492', { b: .002, ink: 0 }); for (let i = 0; i < 9; i++) box(k, -8.8 + i * 1.38, 0, -.045, .07, 3.0, .06, '#7a5637', { b: .006, ink: .002 }); rev(k, 0, -.10, -.075, [[.0, 0], [.15, .004], [.17, .020], [.17, .034], [0, .036]], '#e9e3d2', { n: 30 }); },
    /** 연두색 탁상 선풍기의 받침. 앞에 누름단추 넷, 맨 오른쪽이 회전 단추 */
    fan_base(k, { old = 0 }) {
      const body = mx(RGB(MINT), YEL, .20 + old * .22), ivory = mx(RGB(CREAM), RGB('#c2a564'), .25 + old * .40); box(k, 0, .012, .020, .200, .232, .036, (x, y, z) => mx(mx(body, RGB('#6d6a50'), z < .012 ? .35 : 0), DUST, z > .030 && y > -.02 ? .16 + old * .50 : 0), { b: .012 });
      for (const [x, y, a, b, s] of [[-.066, .092, .014, .008, 1], [.074, .048, .008, .013, 2], [-.082, -.012, .006, .010, 3], [.040, .108, .010, .005, 4]]) { spot(k, x, y, .0384, a * (1.25 + old * .3), b * (1.25 + old * .3), '#d8d2b8', s); spot(k, x, y, .0387, a, b, old ? RUST : '#7a6a58', s); } spot(k, .052, .078, .0382, .030, .022, mx(body, YEL, .55), 7); spot(k, -.050, .050, .0382, .024, .030, mx(body, YEL, .45), 8); if (old) for (let i = 0; i < 9; i++) lint(k, lerp(-.085, .085, rnd_(i)), lerp(.0, .115, rnd_(i + 40)), .0395, .0045, i); box(k, 0, .012, .005, .188, .220, .010, '#4c5a50', { b: .003 });
      box(k, 0, -.070, .044, .150, .058, .012, fc(ivory), { b: .004 }); [-.052, -.018, .016].forEach((x, i) => box(k, x, -.070, .054, .026, .030, .014, fc(i ? mx(RGB('#f6f1e2'), RGB('#a88a58'), .22 + old * .3) : mx(RGB('#cf6a55'), RGB('#7d4a3e'), .15 + old * .35)), { b: .003, ink: .0014 })); box(k, .054, -.070, .052, .026, .030, .010, '#7f9fb4', { b: .003, ink: .0014 });
      rev(k, 0, .030, .036, [[.052, 0], [.050, .010], [.034, .024], [.024, .044], [.021, .080], [.020, HUB - .075], [.026, HUB - .066], [.027, HUB - .046], [.016, HUB - .040], [0, HUB - .040]], (j, i) => mx(body, DUST, j < 4 ? .20 + old * .45 : .06 + old * .15 * rnd_(i)), { n: 28 }); rev(k, 0, .030, HUB - .044, [[.030, 0], [.032, .006], [.030, .014], [0, .015]], DARK, { n: 24 });
    },
    /** 머리: 모터와 철망. 원점은 목이 꺾이는 자리, 바람은 -y 쪽 */
    fan_head(k, { old = 0 }) {
      const body = mx(RGB(MINT), YEL, .20 + old * .22);
      rev(k, 0, .100, .030, [[0, 0], [.022, .002], [.040, .012], [.050, .032], [.053, .070], [.053, .100], [.046, .118], [0, .119]], (j, i) => mx(body, DUST, (i / 32 < .10 || i / 32 > .90 || Math.abs(i / 32 - .5) < .10 ? .12 : .02) + old * .30 * rnd_(i + j * 7)), { ax: [0, -1, 0], n: 32 }); rev(k, 0, .102, .030, [[.012, 0], [.012, .006], [0, .007]], '#e9e2cf', { ax: [0, 1, 0], n: 16 }); for (let i = 0; i < 5; i++) box(k, 0, .052 - i * .011, .0835, .046, .004, .003, DARK, { b: .001, ink: 0 }); box(k, 0, .012, .004, .034, .050, .030, DARK, { b: .006 });
      tube(k, [[0, .030, .082], [0, .044, .108], [0, .066, .108], [0, .078, .080]], .0055, CREAM, { n: 24 });      // 들고 다니는 손잡이
      const C = [0, -.058, .030], R = .148, W = mx(RGB('#d3d9d4'), old ? RUST : DUST, old ? .45 : .30), ring = (r, y, t) => k.cord(Array.from({ length: 56 }, (_, i) => { const a = i / 56 * TAU; return [C[0] + Math.cos(a) * r, y, C[2] + Math.sin(a) * r]; }), t, W, { close: 1, up: [0, 1, 0], k: 6, ink: .0008 });
      ring(R, C[1], .0042); ring(R * .97, C[1] - .012, .0018); ring(.100, C[1] - .034, .0013); ring(.100, C[1] + .024, .0013); ring(.062, C[1] - .042, .0013);
      for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, c = Math.cos(a), s = Math.sin(a), p = (r, y) => [C[0] + c * r, C[1] + y, C[2] + s * r]; k.cord([p(.026, -.045), p(.062, -.042), p(.100, -.034), p(.130, -.020), p(R, -.002)], .00115, W, { k: 4, ink: 0, up: [0, 1, 0] }); if (i % 2) k.cord([p(.048, .026), p(.100, .024), p(.132, .015), p(R, .002)], .00115, W, { k: 4, ink: 0, up: [0, 1, 0] }); }
      for (let i = 0; i < (old ? 190 : 80); i++) {      // 철망 줄을 따라 낀 먼지. 바깥 테두리와 고리 둘레에 많음
        const a = Math.floor(rnd_(i) * 40) / 40 * TAU, f = i % 3 ? -1 : 1, e = rnd_(i + 90), r0 = e < .5 ? lerp(.122, .138, rnd_(i + 7)) : e < .75 ? .097 : lerp(.055, .115, rnd_(i + 7)), l = lerp(.006, .016, rnd_(i + 21)), y = r => f < 0 ? r < .062 ? -.0425 : r < .1 ? lerp(-.042, -.034, (r - .062) / .038) : r < .13 ? lerp(-.034, -.020, (r - .1) / .03) : lerp(-.020, -.002, (r - .13) / .018) : r < .1 ? .0245 : r < .132 ? lerp(.024, .015, (r - .1) / .032) : lerp(.015, .002, (r - .132) / .016);
        k.cord([0, .35, .7, 1].map(u => { const r = Math.min(.147, r0 + l * u); return [C[0] + Math.cos(a) * r, C[1] + y(r), C[2] + Math.sin(a) * r]; }), (old ? .0027 : .0020) * (.75 + .5 * rnd_(i + 31)), mx(DUST, RGB('#8f867a'), rnd_(i + 5) * .5), { k: 5, ink: 0, up: [0, 1, 0] }); }
      if (old) for (let i = 0; i < 7; i++) { const a = -1.9 + i * .22 + rnd_(i) * .1, r = R * (.92 + .05 * rnd_(i + 2)), p = [C[0] + Math.cos(a) * r, C[1] - .010, C[2] + Math.sin(a) * r]; tube(k, [p, [p[0] + .003, p[1] - .002, p[2] - .010 - rnd_(i) * .012], [p[0] - .002, p[1], p[2] - .018 - rnd_(i) * .022]], .0011, DUST, { n: 8, k: 4, ink: 0 }); }
      rev(k, C[0], C[1] - .040, C[2], [[.028, 0], [.027, .006], [.018, .010], [0, .011]], body, { ax: [0, -1, 0], n: 28 }); rev(k, C[0], C[1] - .0505, C[2], [[.013, 0], [.012, .001], [0, .0014]], CREAM, { ax: [0, -1, 0], n: 20, ink: 0 });
    },
    /** 파란 날개 셋. 원점은 축 */
    fan_blade(k, { old = 0 }) {
      const c = mx(RGB('#5f9ec9'), YEL, .06 + old * .16), d = RGB('#4a83ad'), grime = (j, i) => { const e = Math.max(sm(3.2, 0, j), sm(8.2, 10, j) * .6, sm(7.4, 9, i) * .8), n = .65 + .5 * rnd_(i * 13 + j * 5); return mx(mx(d, c, clamp(i / 6, 0, 1)), DUST, clamp(e * n * (.85 + old * .3) + old * .34 * n, 0, .95)); }; for (let b = 0; b < 3; b++) { const rows = N(10, v => N(9, u => { const r = lerp(.018, .126, u), w = lerp(.30, .60, Math.sin(Math.min(1, u * 1.25) * Math.PI / 2)) * (1 - .30 * sm(.80, 1, u)), a = b / 3 * TAU + (v * 2 - 1) * w + u * .25; return [Math.cos(a) * r, (v - .5) * lerp(.030, .024, u), Math.sin(a) * r]; })); k.grid(rows, grime, { ink: 0 }); k.grid(rows, grime, { ink: 0, flip: 1 }); }
      rev(k, 0, .012, 0, [[.022, 0], [.022, .018], [.014, .026], [0, .027]], '#dfe7e6', { ax: [0, -1, 0], n: 24 });
    },
    /** 수박 반 통. 자른 면이 위 */
    melon(k) {
      const G = RGB('#3f7a45'), D = RGB('#1f4a2b'), R = .150; k.grid(N(16, a => Array.from({ length: 72 }, (_, i) => { const p = a * Math.PI / 2, q = i / 72 * TAU; return [Math.sin(p) * Math.cos(q) * R, Math.sin(p) * Math.sin(q) * R, R * .94 * (1 - Math.cos(p))]; })), (j, i) => mx(G, D, sm(.35, .75, .5 + .5 * Math.sin(i / 72 * TAU * 9 + Math.sin(j * 1.3 + i * .4) * .55))), { ring: 1, ink: .0022, flip: 1 });
      const top = R * .94, red = RGB('#e0483f'), pale = RGB('#f2a08c'), white = RGB('#eef0cf'), S = [0, .30, .55, .70, .80, .885, .925, .965, 1.0]; k.grid(S.map(r => Array.from({ length: 48 }, (_, i) => { const q = i / 48 * TAU; return [Math.cos(q) * R * r, Math.sin(q) * R * r, top - .010 * (1 - r ** 6) + .003 * Math.sin(q * 5 + r * 9) * (1 - r)]; })), j => S[j] > .98 ? G : S[j] > .90 ? white : S[j] > .84 ? pale : red, { ring: 1, ink: 0, flip: 1 });
      for (let i = 0; i < 34; i++) { const r = i < 11 ? .40 : i < 22 ? .60 : .74, q = i * 2.399, a = [Math.cos(q) * R * r, Math.sin(q) * R * r]; egg(k, a[0], a[1], top - .009 * (1 - r ** 6) + .002, .0040, .0060, .0022, '#2a1c17', 0); }
    },
    /** 세모로 자른 수박 한 쪽. 껍질이 아래 */
    slice(k, { bite = 0 }) {
      const R = .118, t = .015, G = RGB('#3f7a45'), white = RGB('#eef0cf'), red = RGB('#e0483f'), pale = RGB('#f2a08c'), S = [.02, .25, .5, .70, .80, .87, .93, .965, 1], A = N(18, u => lerp(-.62, .62, u)), cut = a => bite ? .42 + .055 * Math.abs(Math.sin(a * 9)) : 0, P = (r, a, y) => { const q = Math.max(r, cut(a)) * R; return [Math.sin(a) * q, y, R - Math.cos(a) * q]; }, col = j => S[j] > .98 ? G : S[j] > .92 ? white : S[j] > .85 ? pale : red;
      k.grid(S.map(r => A.map(a => P(r, a, -t))), col, { ink: 0, flip: 1 }); k.grid(S.map(r => A.map(a => P(r, a, t))), col, { ink: 0 }); k.grid([-1, -.4, .4, 1].map(y => A.map(a => { const p = P(1, a, y * t); p[2] -= .004 * (1 - y * y); return p; })), G, { ink: .0018 }); k.grid([-1, 1].map(y => A.map(a => P(.02, a, y * t))), red, { ink: 0, flip: 1 });
      for (const s of [-1, 1]) k.grid(S.map(r => [-1, 1].map(y => P(r, s * .62, y * t))), col, { ink: 0, flip: s > 0 });
      [[.60, -.35], [.66, .05], [.60, .40], [.74, -.15], [.75, .28]].concat(bite ? [] : [[.40, -.2], [.42, .22]]).filter(q => q[0] > (bite ? .62 : 0)).forEach(([r, a]) => { for (const y of [-1, 1]) { const p = P(r, a, y * (t + .0006)); egg(k, p[0], p[1], p[2], .0036, .0018, .0055, '#2a1c17', 0); } });
    },
    seed(k) { egg(k, 0, 0, .004, .0070, .0100, .0042, '#2a1c17', .0008); },
    /** 양은 쟁반 */
    tray(k) { rev(k, 0, 0, 0, [[0, .012], [.170, .012], [.196, .016], [.212, .027], [.220, .028], [.219, .023], [.200, .006], [.175, .001], [0, .001]], (j, i) => mx(RGB(j < 2 ? '#c3c5bf' : '#d2d3cc'), RGB('#8f8a7e'), .10 + .34 * rnd_(i * 3 + j)), { n: 48, flip: 1 }); for (const [x, y, a, b, s] of [[-.09, .05, .022, .012, 3], [.10, -.06, .016, .020, 5], [.02, .12, .026, .009, 9]]) spot(k, x, y, .0126, a, b, '#a9a79e', s); },
    /** 모기향: 양철 받침 위의 초록 소용돌이. 탄 자리는 재가 되어 동그랗게 남음 */
    coil(k) {
      rev(k, 0, 0, 0, [[0, .002], [.070, .002], [.078, .010], [.081, .010], [.079, .001], [0, 0]], '#b9b4a6', { n: 40, flip: 1 }); tube(k, [[0, 0, .003], [0, 0, .020], [.004, .004, .032]], .0022, '#8f8a7c', { n: 14 });
      const at = (u, d = 0) => { const a = u * TAU * 3.1, r = lerp(.008, .062, u); return [Math.cos(a) * r, Math.sin(a) * r, .034 - d]; }, cut = .78; tube(k, N(110, u => at(u * cut)), .0042, '#4f8a5a', { n: 150, k: 7, r2: .0032 }); tube(k, N(3, u => at(cut + u * .012)), .0043, '#e8692f', { n: 6, k: 7 });
      tube(k, N(34, u => at(cut + .014 + u * (1 - cut - .014), .026 * sm(.0, .5, u))), .0036, '#a9a7a0', { n: 60, k: 7 });      // 떨어지지 않고 남은 재
    },
    /** 막대 아이스크림. melt: 녹아 흐른 만큼 */
    ice(k, { c = '#f4ead2', melt = 0, bite = 0 }) {
      box(k, 0, 0, .036, .011, .0036, .084, '#d9b884', { b: .0016, ink: .0010 }); const H = .098 - melt * .018 - bite * .030, W = (z) => .0225 * (z > .78 && !bite ? Math.sqrt(Math.max(0, 1 - ((z - .78) / .22) ** 2)) : 1) * (1 + melt * .10 * Math.sin(z * 9)), C = RGB(c), rows = N(18, z => Array.from({ length: 28 }, (_, i) => { const q = i / 28 * TAU, co = Math.cos(q), si = Math.sin(q), e = .62; const x = Math.sign(co) * Math.abs(co) ** e * Math.max(.002, W(z)), y = Math.sign(si) * Math.abs(si) ** e * .0105 * (z > .9 && !bite ? Math.sqrt(Math.max(.05, 1 - ((z - .9) / .1) ** 2)) : 1); return [x, y, .066 + z * H - melt * .012 * Math.max(0, Math.sin(q * 3 + 1)) * (1 - z) + (bite && z == 1 ? .004 * Math.sin(q * 4) : 0)]; }));
      rows.unshift(rows[0].map(() => [0, 0, .066])); rows.push(rows.at(-1).map(p => [0, 0, p[2] - (bite ? .004 : 0)])); k.grid(rows, (j) => mx(C, C.map(x => x * .86), sm(6, 0, j)), { ring: 1, ink: .0014 });
      if (melt) for (const [x, y, l] of [[-.012, -.009, .026], [.006, -.010, .040], [.015, .004, .020]]) { tube(k, [[x, y, .076], [x, y - .001, .070 - l * .5], [x, y - .001, .066 - l]], .0030, c, { n: 10, k: 7, ink: .0010 }); egg(k, x, y - .001, .064 - l, .0042, .0042, .0055, c, .0010); }
    },
    /** 돗자리 */
    mat(k) { const W = 1.50, D = .86, B = RGB('#d9bd84'), E = RGB('#a5473c'), G = RGB('#4f7a58'), xs = N(100, u => u); k.grid([0, .02, .05, .06, .10, .11, .14, .86, .89, .90, .94, .95, .98, 1].map(v => xs.map(u => [(u - .5) * W, (v - .5) * D, .006 + .0012 * Math.sin(u * 240)])), (j, i) => [0, 13, 1, 12].includes(j) ? E : [3, 4, 9, 10].includes(j) ? G : mx(B, RGB('#a98a55'), .12 + .22 * rnd_(i * 7 + j)).map(x => x * (i % 2 ? .93 : 1.02)), { ink: 0 }); for (let i = 0; i < 26; i++) { const e = i % 2 ? 1 : -1, y = lerp(-.42, .42, rnd_(i + 9)); tube(k, [[e * W / 2, y, .005], [e * (W / 2 + .012 + .016 * rnd_(i)), y + .010 * (rnd_(i + 4) - .5), .006]], .0013, '#c4a468', { n: 5, k: 4, ink: 0 }); } box(k, 0, 0, .002, W, D, .004, '#b89a62', { b: 0, ink: .0014 }); },
    /** 쌀 20킬로: 흰 마대에 초록 줄 둘. 원점은 가운데, 넓은 쪽이 x, 앞이 -y */
    ssal(k) {
      const G = RGB('#3f8a56'), B = RGB('#f0ece0'), n = 72; const rows = N(40, v => Array.from({ length: n }, (_, i) => sackP(i / n * TAU, v))); k.grid(rows, (j) => { const v = j / 40; return v > .105 && v < .155 || v > .185 && v < .205 || v > .795 && v < .815 || v > .845 && v < .895 ? G : B.map(x => x * (j % 2 ? .975 : 1)); }, { ring: 1, ink: .0026 });
      for (const v of [.985, .015]) k.cord(N(30, u => { const p = sackP(Math.PI + u * Math.PI, v); return [p[0], p[1] - .0015, p[2]]; }), .0022, '#c9564a', { k: 5, ink: 0, up: [0, 1, 0] });      // 재봉한 실
    },
  };
  // ---------- 쌀 포대의 겉 ----------
  const SW = .205, SH = .300, SD = .082;
  /** a 둘레(파이에서 2파이 사이가 앞), v 아래에서 위로. 위아래 끝은 납작하게 박혀 귀가 나옴 */
  function sackP(a, v, d = 0) {
    const e = Math.min(v, 1 - v), th = sm(0, .20, e), w = SW * (1 - .050 * th + .012 * Math.sin(v * 7)), t = lerp(.0035, SD * (1 + .16 * (1 - v)), Math.sqrt(th)), c = Math.cos(a), s = Math.sin(a), q = lerp(.30, .74, th);
    const f = Math.sign(s) * Math.abs(s) ** q * (t + d) + .0035 * Math.sin(v * 21 + a * 4) * th, x = Math.sign(c) * Math.abs(c) ** (q * .9 + .08) * (w + d * .5); return [x, f, (v - .5) * 2 * (SH + (1 - th) * .010 * Math.abs(c) ** 3)];
  }
  /** 바닥에 세워 놓은 포대: 박음질한 밑단은 깔리고, 쌀이 밑으로 내려와 배가 퍼지며 키가 조금 줆 */
  const sat = p => {
    const v = clamp(p[2] / (2 * SH) + .5, 0, 1), th = sm(0, .20, Math.min(v, 1 - v)), t = lerp(.0035, SD * (1 + .16 * (1 - v)), Math.sqrt(th)), h = v * 2 * SH, low = Math.exp(-(((h - .10) / .15) ** 2)), T = SD * (1.10 + .42 * low - .12 * sm(.62, .95, v)), to = h < .3 ? T : lerp(t, T, .5 * (1 - sm(.78, 1, v)));
    const f = clamp(Math.abs(p[1]) / Math.max(t, .006), 0, 1), r = sm(0, .06, h), edge = lerp(.86, 1, sm(.03, .115, h)), y = p[1] + Math.sign(p[1]) * f * r * (to * edge - t), x = p[0] * lerp(.90, 1, sm(.02, .10, h)) * (1 + .055 * low - .02 * sm(.5, 1, v)), z = -SH + .003 + .75 * h * sm(.03, .16, h) + .25 * Math.max(0, h - .04) - .018 * sm(.6, 1, v) + .002 * h;
    return [x, y, Math.max(-SH + .002, z)];
  };
  /** 두 모양 사이를 오갈 수 있게 퍼진 모양을 함께 적어 둠 */
  function settle(g) {
    if (g.morphAttributes.position) return; const p = g.attributes.position.array, n = p.length / 3, D = new Float32Array(n * 3), N_ = new Float32Array(n * 3), N0 = g.attributes.normal, q = V3(), a = V3(), b = V3(), e = .002;
    for (let i = 0; i < n; i++) { const o = [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]], s = sat(o); for (let j = 0; j < 3; j++) D[i * 3 + j] = s[j] - o[j]; if (!N0) continue;
      q.set(N0.getX(i), N0.getY(i), N0.getZ(i)); a.set(-q.y, q.x, 0); if (a.lengthSq() < .01) a.set(1, 0, 0); a.addScaledVector(q, -a.dot(q)).normalize(); b.crossVectors(q, a); const at = u => V3(...sat([o[0] + u.x * e, o[1] + u.y * e, o[2] + u.z * e])).sub(V3(...s)), m = at(a).cross(at(b)); if (m.lengthSq() > 1e-16) m.normalize(); else m.copy(q); N_[i * 3] = m.x - q.x; N_[i * 3 + 1] = m.y - q.y; N_[i * 3 + 2] = m.z - q.z; }
    g.morphTargetsRelative = true; g.morphAttributes.position = [new THREE.Float32BufferAttribute(D, 3)]; if (N0) g.morphAttributes.normal = [new THREE.Float32BufferAttribute(N_, 3)];
  }
  const MATS = {};
  /** 앞면의 글씨와 벼 이삭. 상표는 넣지 않음 */
  function print_() {
    return MATS.ssal ??= (() => { const t = board('ssal', 512, 640, (x, W, H) => {
      x.fillStyle = '#f0ece0'; x.fillRect(0, 0, W, H); word_(x, '쌀', W / 2, 236, 300, 230, '#2f7a48', 'center', 700, '"DoHyeon",'); word_(x, '20kg', W / 2, 540, 300, 78, '#3a4a40', 'center', 700, '"DoHyeon",');
      for (const s of [-1, 1]) { x.save(); x.translate(W / 2 + s * 34, 470); x.scale(s, 1); x.strokeStyle = '#b58a34'; x.lineWidth = 6; x.beginPath(); x.moveTo(-20, 16); x.quadraticCurveTo(90, 10, 176, -120); x.stroke(); x.fillStyle = '#d9a83c'; for (let i = 0; i < 9; i++) { const u = .28 + i * .085, a = (1 - u) ** 2 * -20 + 2 * u * (1 - u) * 90 + u * u * 176, b = (1 - u) ** 2 * 16 + 2 * u * (1 - u) * 10 - u * u * 120, r = -.4 - u * .7; for (const q of [-1, 1]) { x.save(); x.translate(a, b); x.rotate(r + q * .5); x.beginPath(); x.ellipse(15, q * 5, 17, 7.5, 0, 0, TAU); x.fill(); x.restore(); } } x.restore(); }
    }); return new THREE.MeshToonMaterial({ map: t, gradientMap: RAMP, polygonOffset: true, polygonOffsetFactor: -2 }); })();
  }
  function patch_() {
    return MATS.patch ??= (() => { const P = [], U_ = [], I = [], a = 20, b = 24; for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) { const u = i / a, v = j / b, th = Math.PI + Math.acos(clamp(1 - 2 * lerp(.12, .88, u), -1, 1)); P.push(...sackP(th, lerp(.22, .78, v), .0016)); U_.push(u, v); if (i < a && j < b) { const q = j * (a + 1) + i; I.push(q, q + 1, q + a + 2, q, q + a + 2, q + a + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U_, 2)); g.setIndex(I); g.computeVertexNormals(); return g; })();
  }
  const sack = id => { const o = PROPS[id]; o.rotation.order = 'ZYX'; const m = new THREE.Mesh(patch_(), print_()); m.receiveShadow = true; o.add(m); const M_ = []; o.traverse(q => { if (q.isMesh) { settle(q.geometry); q.updateMorphTargets(); M_.push(q); } }); o.sit = v => { for (const q of M_) q.morphTargetInfluences[0] = v; }; return o; };

  // ---------- 선풍기 ----------
  let discM = null;
  /** 바닥에 선풍기를 놓음. yaw 는 받침의 방향, turn 은 머리만 돌린 각도, on 은 도는지. wire: 콘센트 자리 */
  function fan(id, x, y, yaw = 0, { on = 0, turn = 0, wire, z = 0, old = 0 } = {}) {
    const s_ = old ? '__old' : '', o = put(id, 'fan_base' + s_, x, y, z, yaw), h = model('i_fan_head' + s_), b = model('i_fan_blade' + s_); h.position.set(0, .030, HUB); h.rotation.order = 'ZYX'; b.position.set(0, -.058, .030); h.add(b); o.add(h);
    const m = new THREE.Mesh(new THREE.CircleGeometry(.124, 40), discM ??= new THREE.MeshBasicMaterial({ color: '#8fc0de', transparent: true, opacity: .34, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = Math.PI / 2; m.position.set(0, -.062, .030); h.add(m);
    if (wire) { const c = Math.cos(rad(yaw)), s = Math.sin(rad(yaw)), A = [x - .125 * s, y + .125 * c], B = wire, k = new Kit(), mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], nx = -(B[1] - A[1]), ny = B[0] - A[0]; tube(k, [[A[0], A[1], z + .014], [lerp(A[0], B[0], .25) + nx * .10, lerp(A[1], B[1], .25) + ny * .10, z + .006], [mid[0] - nx * .08, mid[1] - ny * .08, z + .006], [lerp(A[0], B[0], .92), lerp(A[1], B[1], .92), z + .007], [B[0], B[1], z + .05], [B[0], B[1], B[2]]], .0042, '#4a4640', { n: 70, k: 6, ink: 0 }); box(k, B[0], B[1], B[2] + .012, .026, .026, .034, '#efe9da', { b: .005 }); const g = new THREE.Group(); for (const { g: q, k: n } of k.done(1)) { const e = new THREE.Mesh(q, mat(n, false, null, 'prop')); e.castShadow = n != 'ink'; e.receiveShadow = n != 'ink'; g.add(e); } scene.add(g); PROPS[id + '_w']?.removeFromParent(); PROPS[id + '_w'] = g; }
    const F = { o, h, on, turn, to: turn, sp: on ? 1 : 0, neck: V3() }; during(dt => { F.sp += ((F.on ? 1 : 0) - F.sp) * (1 - Math.exp(-dt * (F.on ? 1.6 : .8))); b.rotation.y += F.sp * 21 * dt; m.visible = F.sp > .35; F.turn += clamp(F.to - F.turn, -dt * 70, dt * 70); h.rotation.z = rad(F.turn); }); return F;
  }
  /** 선풍기 머리의 자리를 세상 좌표로. 머리 뒤쪽 손잡이와 목 */
  const neckAt = (F, x = 0, y = .070, z = .062) => { F.h.updateWorldMatrix(true, false); return F.h.localToWorld(V3(x, y, z)); };

  // ---------- 여름 홑이불 ----------
  const FOLK = () => Object.values(P);
  /** 누운 사람 위에 덮은 얇은 이불. (x, y) 는 가운데, y0 발치 쪽. S.wind 0~1: 발치 끝이 들려 나부끼는 만큼 */
  function sheet(id, x, y, { w = .74, l = .86, k = .75, h = .25, z = .125, c = '#eef0ea', s = '#6f9ac4', knee = .10 } = {}) {
    const A = 40, B = 44, g = new THREE.BufferGeometry(), P = new Float32Array((A + 1) * (B + 1) * 3), C = [], I = [], base = RGB(c), st = RGB(s); for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const u = i / A, q = Math.abs(((u * 9) % 1) - .5) < .16 ? st : base; C.push(...q); if (i < A && j < B) { const a = j * (A + 1) + i; I.push(a, a + 1, a + A + 2, a, a + A + 2, a + A + 1); } }
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('hd', new THREE.BufferAttribute(new Float32Array((A + 1) * (B + 1) * 4), 4)); g.setIndex(I); g.computeVertexNormals();
    const M = mat('lit', true, null, 'sheet'); M.side = THREE.DoubleSide; const m = new THREE.Mesh(g, M); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); PROPS[id] = m; m.userData.cov = { x, y }; const S = { wind: 0, at: 0, m };
    const hump = (a, b) => { const t = 1 - b, r = Math.exp(-((a / (.150 * k / .75)) ** 2)), kn = Math.exp(-(((b - .56) / .20) ** 2)) * knee, bd = lerp(.60, 1, sm(.35, 1, b)), side = sm(.5 * w, .5 * w - .13, Math.abs(a)); return (h * bd * .80 * r + kn * Math.exp(-((a / .16) ** 2)) + .010 * Math.sin(a * 26 + b * 5) * side) * lerp(.50, 1, sm(0, .16, b)); };
    /* 요와 누운 몸이 얇은 이불을 뚫지 않게, 자리를 잡은 뒤 한 번 그 높이를 재어 그 위로 덮음 */
    const U = 20, W_ = 22, low = new Float32Array((U + 1) * (W_ + 1)).fill(-9); let age = 0;
    const fit = () => {
      const top = z + .34, at = (i, j) => j * (U + 1) + i, v = V3(), flat = [], near = o => Math.hypot(o.position.x - x, o.position.y - y) < 1;
      for (const o of Object.values(PROPS)) if (o != m && o.visible && o.name == 'i_blanket' && near(o)) { o.updateMatrixWorld(true); o.traverse(q => q.isMesh && q.userData.k != 'ink' && flat.push(q)); }
      const r = new THREE.Raycaster(); r.far = .6; for (let j = 0; j <= W_; j++) for (let i = 0; i <= U; i++) { r.set(V3(x + (i / U - .5) * w, y + (j / W_ - .5) * l, top), V3(0, 0, -1)); const q = r.intersectObjects(flat, false)[0]; if (q) low[at(i, j)] = q.point.z; }
      for (const p of FOLK()) if (p.on && p.act == 'sleep' && Math.hypot(p.x - x, p.y - y) < .6) { p.root.updateMatrixWorld(true); p.root.traverse(q => { if (!q.isSkinnedMesh || !q.visible) return; q.skeleton.update(); const n = q.geometry.attributes.position.count; for (let e = 0; e < n; e++) { q.getVertexPosition(e, v).applyMatrix4(q.matrixWorld); const i = Math.round(((v.x - x) / w + .5) * U), j = Math.round(((v.y - y) / l + .5) * W_); if (i >= 0 && j >= 0 && i <= U && j <= W_ && v.z < top && v.z > low[at(i, j)]) low[at(i, j)] = v.z; } }); }
      const o = low.slice(); for (let j = 0; j <= W_; j++) for (let i = 0; i <= U; i++) for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if (o[at(i + a, j + b)] > low[at(i, j)] && i + a >= 0 && i + a <= U) low[at(i, j)] = o[at(i + a, j + b)];
    };
    const under = (u, b) => { const X = Math.min(U - 1e-4, u * U), Y = Math.min(W_ - 1e-4, b * W_), i = X | 0, j = Y | 0, k = j * (U + 1) + i; return lerp(lerp(low[k], low[k + 1], X - i), lerp(low[k + U + 1], low[k + U + 2], X - i), Y - j) + .014; };
    let t = 0; const upd = dt => { t += dt; if (age < 4 && ++age == 4) fit(); S.at += (S.wind - S.at) * (1 - Math.exp(-dt * 3.2)); const W = S.at; for (let j = 0, n = 0; j <= B; j++) for (let i = 0; i <= A; i++, n += 3) { const u = i / A, b = j / B, a = (u - .5) * w, e = sm(.42, 0, b), fl = W * e, wv = Math.sin(t * 9 - b * 9 + a * 5) * .5 + Math.sin(t * 13.7 + a * 11) * .3; P[n] = x + a + .012 * Math.sin(b * 11 + a * 4); P[n + 1] = y + (b - .5) * l + fl * (.070 * e + .02 * wv); P[n + 2] = Math.max(z + Math.max(.006, hump(a, b)), under(u, b)) + fl * (.105 * e + .034 * wv * e) + W * .010 * Math.sin(t * 8 - b * 14); } g.attributes.position.needsUpdate = true; g.computeVertexNormals(); }; upd(0); during(upd); return S;
  }

  // ---------- 입 벌린 얼굴 ----------
  /** 아아아. 0 이면 다문 입 */
  function gape(w, v) { let m = w.gape_; if (!m) { if (!v) return; const k = new Kit(); egg(k, 0, 0, 0, .026, .010, .020, '#7a2f2c', 0); egg(k, 0, -.0060, -.0085, .015, .0055, .0070, '#d67a72', 0); m = w.gape_ = new THREE.Group(); for (const { g, k: n } of k.done(1)) if (n != 'ink') m.add(new THREE.Mesh(g, mat(n, true))); w.B.head.add(m); const f = FACE_[w.id] || [0, -.186, .022]; m.position.set(...f); } m.visible = v > .02; m.scale.set(.75 + .25 * v, 1, Math.max(.05, v)); }
  const FACE_ = {};

  for (const n in MAKE) { SHOES.MAKE['su_' + n] = MAKE[n]; SHOES.ITEM['i_' + n] = ['su_' + n, {}]; }
  for (const n of ['fan_base', 'fan_head', 'fan_blade']) SHOES.ITEM['i_' + n + '__old'] = ['su_' + n, { old: 1 }];
  Object.assign(SHOES.ITEM, { i_slice__bite: ['su_slice', { bite: 1 }], i_ice__melt: ['su_ice', { c: '#f4ead2', melt: 1 }], i_ice__pink: ['su_ice', { c: '#f0b3ae' }], i_ice__green: ['su_ice', { c: '#c5dba0' }], i_ice__half: ['su_ice', { bite: 1 }] });

  // ---------- 몸짓 ----------
  const V = (w, p) => w.root.worldToLocal(p.clone()), D = (w, d) => V3(...d).applyQuaternion(qB.copy(w.root.quaternion).invert());
  /** 허리를 낮춘 만큼 다리를 굽힘. c 0 서 있음, 1 깊이 쪼그림. 발은 제자리에 */
  const squat = (w, c, wide = .13) => { const r = Math.round(clamp(c, 0, 1) * 40) / 40, lift = -.31 * r; return { lift, t: legs_(w, 'sq' + r + wide, { L: [[lerp(.085, wide, r), lerp(.02, -.075, r), .078 - lift], [.45, -1, .25], [.22 * r, -1, 0], [0, 0, 1]], R: [[-lerp(.085, wide, r), lerp(.02, -.075, r), .078 - lift], [-.45, -1, .25], [-.22 * r, -1, 0], [0, 0, 1]] }) }; };
  Object.assign(ACTS, {
    /** 업고 걸음. 두 손은 뒤로 돌려 아이의 허벅지를 받침 */
    piggy(w, t) { const m = w.moving, a = m ? ACTS.walk(w, t, {}) : { t: {} }; return { k: m ? 24 : 8, lift: a.lift, t: { ...a.t, 'uparm.L': undefined, 'uparm.R': undefined, spine: [17, 0, m ? a.t.spine[2] * .4 : 0], chest: [4, 0, 0], neck: [-6, 0, 0], head: [-5, 0, m ? 0 : Math.sin(t * .6) * 3] }, hands: { L: [.150, .120, .660, [-.75, .45, .10], V3(1, .35, -.2), [-.1, .3, 1], 'cup'], R: [-.150, .120, .660, [.75, .45, .10], V3(-1, .35, -.2), [.1, .3, 1], 'cup'] } }; },
    /** 업힌 아이. o.on: 업어 준 사람 */
    ride(w, t, o) { const s = Math.sin(t * .9); return { k: 9, z: o.z, tilt: 12, shut: o.open ? undefined : 1, t: { 'thigh.L': [-72, 0, 34], 'thigh.R': [-72, 0, -34], 'shin.L': [62, 0, 0], 'shin.R': [62, 0, 0], 'foot.L': [22, 0, 0], 'foot.R': [22, 0, 0], spine: [8, 0, 0], chest: [4, 0, 0], neck: [10, 0, 14], head: [12, 10, 26 + s] }, hands: { L: [.135, -.46, .985, [-.45, -.50, -.72], V3(.9, 0, .3), [-.1, .8, -.4], 'soft'], R: [-.135, -.46, .985, [.45, -.50, -.72], V3(-.9, 0, .3), [.1, .8, -.4], 'soft'] } }; },
    /** 선풍기 곁에 책상다리로 앉아 오른손으로 머리를 잡고 돌림. o.fan */
    fanning(w, t, o) { const b = Math.sin(t * 1.3), p = V(w, neckAt(o.fan, 0, .078, .074)), f = D(w, [0, 0, -1]); return { z: groundZ(w.x, w.y) - .463 * w.sc, k: 14, t: { ...cross_(w), spine: [9 + b, 0, 0], chest: [4, 0, clamp(p.x * 40, -14, 14)], neck: [5, 0, 0], head: [7, 0, 0] }, hands: { L: KNEE_(w, .19, -.205, .700).L, R: [p.x - .012, p.y + .060, p.z + .040, [.12, -.86, -.50], V3(-.8, .35, -.5), [.1, -.42, -1], 'cup'] } }; },
    /** 툇마루에 걸터앉아 아이스크림을 먹음 */
    lick(w, t, o) { const b = Math.sin(t * 1.5), c = (t / (o.T || 4.6) + (o.ph || 0)) % 1, e = o.wait ? 0 : sm(.10, .30, c) - sm(.52, .76, c), a = ACTS.sit(w, t, { ...o, swing: o.swing }), M = w.root.worldToLocal(w.B.head.localToWorld(V3(0, -.190, -.018))), p = V3(-.105, -.335, .905).lerp(V3(M.x - .022, M.y - .060, M.z - .155 / w.sc), e); if (o.swing) for (const s of ['L', 'R']) a.t['shin.' + s] = [Math.min(64, a.t['shin.' + s][0]) - 9, 0, 0]; a.t.head = [4 + e * 7 + (o.down || 0), 0, b * 2]; a.hands = o.wait ? LAP_() : { R: [p.x, p.y, p.z, [.42, -.80, lerp(.12, .30, e)], V3(-.7, .5, -.8), [.90, .30, .20], 'pinch'], L: LAP_().L }; return a; },
    /** 두 손을 정한 자리에 댐. o.L, o.R: 세상 좌표를 돌려주는 함수, o.low 낮춘 만큼, o.sp 허리 */
    grip(w, t, o) { const c = o.low || 0, q = w.moving ? ACTS.walk(w, t, {}) : squat(w, c, o.wide), s = o.shake ? Math.sin(t * 31) * .6 * o.shake : 0, H = {}; for (const k of ['L', 'R']) if (o[k]) { const p = V(w, o[k]()), i = k == 'L' ? 1 : -1; H[k] = [p.x, p.y, p.z, o.F ? [o.F[0] * i, o.F[1], o.F[2]] : [-.10 * i, -.80, -.55], V3(i * .9, .5, -.35), o.N ? [o.N[0] * i, o.N[1], o.N[2]] : [-i, .1, .2], o.g || 'ring']; } return { k: o.k || 16, lift: q.lift, t: { ...q.t, spine: [(o.sp ?? 22) + s, 0, o.tw || 0], chest: [(o.ch ?? 6), 0, 0], neck: [o.nk ?? 4, 0, 0], head: [(o.hd ?? 6) + s, 0, 0], 'uparm.L': STAND['uparm.L'], 'uparm.R': STAND['uparm.R'], 'forearm.L': STAND['forearm.L'], 'forearm.R': STAND['forearm.R'] }, hands: H }; },
    /** 빈손을 바지에 문지름 */
    wipe(w, t) { const s = Math.sin(t * 2.5), b = Math.sin(t * 1.1), H = (i, r) => [i * .150, -.098 + r * .10, .600 + r, [-.10 * i, .02, -1], V3(i, .9, 0), [-.42 * i, 1, 0], 'flat']; return { k: 12, t: { spine: [7 + b * .6, 0, 0], chest: [4, 0, 0], neck: [14, 0, 0], head: [17, 0, 0] }, hands: { L: H(1, s * .048), R: H(-1, -s * .042) } }; },
    /** 선풍기 앞에 쪼그려 얼굴을 내밂 */
    squatfan(w, t, o) { const q = squat(w, .98, .12); return { lift: q.lift, k: 9, t: { ...q.t, spine: [20, 0, 0], chest: [6, 0, 0], neck: [-6, 0, 0], head: [-6 + Math.sin(t * 1.3) * 1.5, 0, 0] }, hands: { L: [.110, -.330, .640, [-.35, -.85, -.35], V3(1, .3, -.3), [-.1, .35, -1], 'knee'], R: [-.110, -.330, .640, [.35, -.85, -.35], V3(-1, .3, -.3), [.1, .35, -1], 'knee'] } }; },
    /** 수박을 두 손으로 들고 먹음. o.e 입으로 가져간 만큼 */
    munch(w, t, o) { const a = ACTS.sit(w, t, o), e = o.e ?? sm(.1, .3, (t / 4) % 1) - sm(.6, .8, (t / 4) % 1), M = w.root.worldToLocal(w.B.head.localToWorld(V3(0, -.185, -.02))), z = lerp(.90, M.z - .075, e), y = lerp(-.33, M.y - .055, e); a.t.head = [4 + e * 9, 0, 0]; a.hands = { L: [.082, y, z, [-.35, -.60, .55], V3(1, .3, -.6), [-1, -.2, .2], 'cup'], R: [-.082, y, z, [.35, -.60, .55], V3(-1, .3, -.6), [1, -.2, .2], 'cup'] }; w.mun = [y, z]; return a; },
  });
  const KEEP = /^(walker|tiller|piggy|grip)$/;

  // ---------- 눈꺼풀과 손으로 하는 일 ----------
  /** 눈이 감기는 화면. v 1 다 뜸, 0 감음. 위아래에서 둥글게 내려옴 */
  let LID = null; function lids(v) { if (!LID) { if (v >= 1) return; LID = el('div', 'lids'); LID.append(el('i'), el('i')); $('#cv').after(LID); tmp.push(() => { LID?.remove(); LID = null; }); } LID.style.setProperty('--v', clamp(v, 0, 1)); }
  /** 둥근 단추 하나. 누르고 있는 동안을 셈. tick(누름, dt)이 참을 돌려주면 끝남. force: 시험할 때 누른 셈으로 침 */
  function press_({ ask, sub, p, tick }) {
    busy++; return new Promise(fin => {
      const d = $('#dial'), k = el('button', 'palm hold'), w = el('div', 'palmsay'); let down = 0, v = 0, auto = 0, end = 0; w.append(el('p', '', ask), el('small', '', sub)); d.className = 'on'; d.replaceChildren(k, w); d.hidden = false;
      const up = () => down = 0; k.onpointerdown = e => { e.preventDefault(); k.focus({ preventScroll: true }); k.setPointerCapture(e.pointerId); down = 1; }; k.onpointerup = k.onpointercancel = k.onblur = up; k.onclick = e => e.stopPropagation();
      k.onkeydown = e => { if (e.code == 'KeyE' || e.code == 'Space' || e.key == 'Enter') { e.preventDefault(); e.stopPropagation(); down = 1; } }; k.onkeyup = up;
      const off = during(dt => { if (end) return; const [x, y] = project(...p); k.style.left = clamp(x, .1, .9) * 100 + '%'; k.style.top = clamp(y, .14, .70) * 100 + '%'; k.classList.toggle('down', !!down); const r = tick(!!down || auto > performance.now(), dt * timeK, x => { v = x; k.style.setProperty('--v', x); }); if (r !== undefined && r !== false) { end = 1; off(); d.hidden = true; d.className = ''; d.replaceChildren(); d.set = null; busy--; fin(r); } });
      d.set = () => { auto = performance.now() + 90; if (d.val() >= .9) auto = 0; }; d.val = () => Math.min(v, .49); k.style.setProperty('--v', 0); k.focus({ preventScroll: true }); if (PICK) { const t0 = performance.now(); d.set = () => { auto = performance.now() - t0 < 900 ? performance.now() + 90 : 0; }; }
    });
  }
  /** 후. 길게 누를수록 세게. 놓을 때의 세기 0~1 */
  const puff = o => { let v = 0; return press_({ ...o, sub: '길게 누를수록 멀리', tick(on, dt, set) { if (on) { v = Math.min(1, v + dt / 1.5); set(v); o.hold?.(v); } else if (v > .02) return Math.max(.12, v); } }); };
  /** 실눈. 누르고 있으면 조금씩 뜨이고 놓으면 감김. seen(뜬 만큼) */
  const peek = o => { let v = 0, best = 0, idle = 0; return press_({ ...o, sub: '누르고 있으면 보이고, 놓으면 감긴다', tick(on, dt, set) { v = clamp(v + (on ? dt / 3.4 : -dt / .9), 0, 1); best = Math.max(best, v); idle = on ? 0 : idle + dt; set(v); o.seen(v); if (!on && v == 0 && idle > (best >= 1 ? 2.6 : 11)) return best; } }); };

  /** 아이를 등에 업힘. 업은 사람을 따라 움직임 */
  function carryOn(d, c) { c.stop(); c.lock_ = d.lock_ = 1; c.do('ride'); const off = during(() => { const a = rad(d.yaw), b = .232 * d.sc; c.x = d.x - Math.sin(a) * b; c.y = d.y + Math.cos(a) * b; c.yaw = d.yaw; c.yawTo = undefined; c.ox = d.ox; c.oy = d.oy; c.opt.z = d.root.position.z + .640 * d.sc - .500 * c.sc + .10; c.z = c.zt = c.opt.z; }); return () => { off(); c.lock_ = d.lock_ = 0; }; }
  /** 여름 감나무의 잎을 무성하게. 이미 있는 잎을 하나씩 떼어 그 둘레에 여러 장 더 놓음 */
  function lush(o) {
    const m = o.children.find(m => m.material.type == 'MeshToonMaterial'), a = m.geometry.attributes, I = m.geometry.index.array, n = a.position.count, U_ = Int32Array.from({ length: n }, (_, i) => i), f = i => { while (U_[i] != i) i = U_[i] = U_[U_[i]]; return i; };
    for (let t = 0; t < I.length; t += 3) { U_[f(I[t])] = f(I[t + 1]); U_[f(I[t + 1])] = f(I[t + 2]); }
    const L_ = {}, T = {}; for (let i = 0; i < n; i++) { const x = a.position.getX(i), y = a.position.getY(i), z = a.position.getZ(i), r = a.color.getX(i), g = a.color.getY(i), b = a.color.getZ(i); if (z > .75 && Math.hypot(x + 5.4, y + 5.3) < 1.7 && g > r * 1.15 && g > b * 1.3) (L_[f(i)] ??= []).push(i); } for (let t = 0; t < I.length; t += 3) (T[f(I[t])] ??= []).push(I[t], I[t + 1], I[t + 2]);
    const P = [], N = [], C_ = [], X = [], q = new THREE.Quaternion(), e = new THREE.Euler(), p = V3(0, 0, 0); let s = 0; const R = () => rnd_(++s * 1.37);
    for (const k in L_) { const v = L_[k]; if (v.length > 400) continue; const c = V3(0, 0, 0); for (const i of v) c.add(p.fromBufferAttribute(a.position, i)); c.divideScalar(v.length);
      for (let j = 0; j < 4; j++) { const M = {}, z = 1.05 + R() * .5, d = V3((R() - .5) * .46, (R() - .5) * .46, (R() - .5) * .30), t = .72 + R() * .42; q.setFromEuler(e.set((R() - .5) * 1.1, (R() - .5) * 1.1, R() * TAU)); for (const i of v) { M[i] = P.length / 3; p.fromBufferAttribute(a.position, i).sub(c).multiplyScalar(z).applyQuaternion(q).add(c).add(d); P.push(p.x, p.y, p.z); p.fromBufferAttribute(a.normal, i).applyQuaternion(q); N.push(p.x, p.y, p.z); C_.push(a.color.getX(i) * t * (.9 + .3 * R()), a.color.getY(i) * t, a.color.getZ(i) * t); } for (const i of T[k] || []) if (M[i] !== undefined) X.push(M[i]); } }
    if (!P.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C_, 3)); g.setIndex(X); const w = new THREE.Mesh(g, m.material); w.castShadow = m.castShadow; w.receiveShadow = true; o.add(w); return [Object.keys(L_).length, X.length / 3];
  }
  /** 문기둥 맨 위 눈금: 다 자란 해인의 키 */
  function grown(o) { const k = new Kit(); box(k, 2.555, -.233, 1.690, .006, .056, .008, '#4b302a', { b: .0005, ink: 0 }); box(k, 2.555, -.236, 1.718, .006, .036, .014, '#8f4a3a', { b: .0005, ink: 0 }); for (const { g, k: n } of k.done(1)) if (n != 'ink') o.add(new THREE.Mesh(g, mat(n))); }
  return { grown, lush, squat, lids, puff, peek, fan, neckAt, sheet, sack, gape, carryOn, KEEP, sackP, SW, SH, SD, MAKE };
})();
