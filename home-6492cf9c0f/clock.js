// 다녀왔습니다: 벽시계의 바늘과 벽 달력. 장면의 시각과 그 해 그 달에 맞춤
// 모형에 박힌 바늘은 1시 58분에 멈춰 있었고 달력은 어느 해에나 같은 그림이었으므로, 걷어 내고 새로 만듦
const CLOCK = window.CLOCK = (() => {
  const TAU = Math.PI * 2;
  /** 시계가 걸린 곳: [x, 판 앞면의 y, z, 판 반지름, 생김새] */
  const ON = { i_clock: [0, -.031, 0, .132, 'old'], w_gyeot: [.95, 1.530, 1.85, .122, 'new'], w_final: [.95, 1.530, 1.85, .122, 'new'], w_jinryo: [2.25, 1.550, 1.85, .146, 'clinic'] };
  const HOUSE = /^e\d\d$/, YEAR = { e79: 1979, e80: 1980, e86: 1986, e87: 1987, e91: 1991, e97: 1997, e06: 2006, e14: 2014, e23: 2023, e24: 2024, e25: 2025 };
  /** 때만 정해진 장면에서 쓸 시각 */
  const USUAL = { dawn: [5, 50], day: [14, 10], dusk: [18, 10], night: [21, 40], home: [19, 30], spring: [10, 20], snow: [15, 0], rain: [15, 30], sleet: [22, 0], hall: [10, 40], hallnight: [3, 30] };
  const DEAD = 9 * 3600 + 2 * 60 + 17;       // 비운 옛집의 시계가 멎은 시각
  let T = 0, from = 0, gap = 0, k = 1, dur = 0, fresh = 0, dead = 0, weak = 0, tw = 0, age = 0, fits = [];
  /** 모형에 새겨진 눈금과 바늘을 걷어 냄: 판 앞에 떠 있는 세모만 */
  function bare(name, parts) {
    const c = ON[name]; if (!c) return parts; const r2 = (c[3] - .001) ** 2;
    for (const p of parts) { const P = p.g.attributes.position, I = p.g.index.array, out = [], In = i => P.getY(i) < c[1] - .0003 && P.getY(i) > c[1] - .013 && (P.getX(i) - c[0]) ** 2 + (P.getZ(i) - c[2]) ** 2 < r2; for (let i = 0; i < I.length; i += 3) if (!(In(I[i]) && In(I[i + 1]) && In(I[i + 2]))) out.push(I[i], I[i + 1], I[i + 2]); if (out.length != I.length) p.g.setIndex(out); }
    return parts;
  }
  const FACE = { old: ['#f7f0dc', '"MaruBuri",', '#2f2722'], new: ['#fbf8f0', '"DoHyeon",', '#3b3a3c'], clinic: ['#fcfcfa', '"DoHyeon",', '#23262b'] };
  /** 시계판. 옛집 것은 해가 갈수록 누렇게 바램 */
  const dial = (kind, a) => board('dial_' + kind + a, 512, 512, x => {
    const [bg, ff, ink] = FACE[kind], C = 256; x.clearRect(0, 0, 512, 512); x.save(); x.beginPath(); x.arc(C, C, 254, 0, TAU); x.clip(); const g = x.createRadialGradient(C, C, 60, C, C, 256), m = a / 5; g.addColorStop(0, mix_(bg, '#e6cb8c', m * .8)); g.addColorStop(.75, mix_(bg, '#d8b56c', m * .9)); g.addColorStop(1, mix_(bg, '#b98f48', .10 + m * .8)); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    if (a > 2) for (let i = 0; i < 26; i++) { x.fillStyle = '#7a5a2a' + (i % 3 ? '14' : '24'); x.beginPath(); x.arc(C + Math.cos(i * 2.4) * (150 + i * 37 % 95), C + Math.sin(i * 2.4) * (150 + i * 37 % 95), 1.5 + i % 4 * 1.4, 0, TAU); x.fill(); }
    x.strokeStyle = ink; x.globalAlpha = .55; x.lineWidth = 2.5; x.beginPath(); x.arc(C, C, 234, 0, TAU); x.stroke(); x.globalAlpha = 1;
    for (let i = 0; i < 60; i++) { const w = i / 60 * TAU, big = i % 5 == 0, r0 = big ? 212 : 224; x.lineWidth = big ? 9 : 3; x.beginPath(); x.moveTo(C + Math.sin(w) * r0, C - Math.cos(w) * r0); x.lineTo(C + Math.sin(w) * 234, C - Math.cos(w) * 234); x.stroke(); }
    x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `${kind == 'old' ? 700 : 400} ${kind == 'old' ? 60 : 56}px ${ff}sans-serif`; for (let i = 1; i < 13; i++) { const w = i / 12 * TAU; x.fillText(String(i), C + Math.sin(w) * 178, C - Math.cos(w) * 178 + 3); } x.restore();
  });
  const mix_ = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
  const G = {}, M = {};
  /** 바늘 하나. 끝으로 갈수록 가늘고 뒤로 꼬리가 조금 나옴 */
  const hand = (n, len, w, tail, h) => G[n] ??= (() => { const s = new THREE.Shape(); s.moveTo(-w * .7, -tail); s.lineTo(w * .7, -tail); s.lineTo(w, len * .1); s.lineTo(w * .55, len * .93); s.lineTo(0, len); s.lineTo(-w * .55, len * .93); s.lineTo(-w, len * .1); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }); g.rotateX(Math.PI / 2); return g; })();
  const mt = (n, f) => M[n] ??= f();
  const lit = c => mt(c, () => new THREE.MeshToonMaterial({ color: c, gradientMap: SOFT }));
  const shade = () => mt('shade', () => new THREE.MeshBasicMaterial({ color: '#2a1d10', transparent: true, opacity: .20, depthWrite: false }));
  /** 모형에 판과 바늘을 붙임. 자식은 모두 한 겹으로 둠(redress 가 그렇게 치움) */
  function fit(o, name) {
    const c = ON[name]; if (!c) return; const [cx, cy, cz, r, kind] = c, g = new THREE.Group(), q = r / .132, st = name == 'i_clock' && era == 'bam' ? 'new' : kind; g.position.set(cx, cy, cz);
    const disc = new THREE.Mesh(G.disc ??= new THREE.CircleGeometry(1, 48).rotateX(Math.PI / 2), null), a = st == 'old' ? age : 0; disc.scale.setScalar(r - .001); disc.position.y = -.0008; disc.material = mt('dial' + st + a, () => new THREE.MeshToonMaterial({ map: dial(st, a), gradientMap: SOFT })); disc.receiveShadow = true; g.add(disc);
    const col = st == 'old' ? '#33261f' : '#2b2c30', add = (geo, y, m) => { const e = new THREE.Mesh(geo, m); e.position.y = y; e.scale.set(q, 1, q); g.add(e); return e; };
    const hG = hand('h', .066, .0056, .016, .0016), mG = hand('m', .101, .0042, .020, .0014), sG = hand('s', .106, .0013, .030, .0008);
    const S = [add(hG, -.0012, shade()), add(mG, -.0014, shade())]; S.forEach((e, i) => { e.position.x = .0022 + i * .001; e.position.z = -.0030 - i * .001; });
    const H = [add(hG, -.0034, lit(col)), add(mG, -.0058, lit(col)), add(sG, -.0080, lit('#b5382c'))]; add(G.pin ??= new THREE.CylinderGeometry(.0062, .0062, .0085, 18), -.0052, lit(col));
    o.add(g); fits.push({ g, H, S }); turn(fits.at(-1));
  }
  function turn(f) { const t = T, jit = weak ? Math.max(0, Math.sin(tw * TAU)) ** 12 * .075 : 0, s = Math.floor(t) % 60, fr = t % 1, sec = (s - (dead ? 0 : fr < .09 ? 1 - fr / .09 * 1.12 : fr < .15 ? -.12 * (1 - (fr - .09) / .06) : 0)) / 60 * TAU + jit; const h = t / 43200 * TAU, m = t / 3600 * TAU; f.H[0].rotation.y = f.S[0].rotation.y = h; f.H[1].rotation.y = f.S[1].rotation.y = m; f.H[2].rotation.y = sec; }
  const norm = s => ((s % 43200) + 43200) % 43200;
  /** 시각을 맞춤. sec 를 주면 그동안 바늘이 앞으로 빨리 감김 */
  function at(h, m = 0, sec = 0) { if (dead) return; const to = norm(h * 3600 + m * 60 + 4); if (!sec) { T = to; k = 1; } else { from = T; gap = norm(to - T); k = 0; dur = sec; } fits.forEach(turn); }
  const WALL = { bam: [.95, 1.46, 1.85] };
  function show(n) {
    fits = fits.filter(f => { let p = f.g; while (p.parent) p = p.parent; return p === scene; }); dead = n == 'e25'; weak = 0; k = 1; fresh = 1; const y = YEAR[n] || 0; age = !y ? 0 : y < 1985 ? 0 : y < 1990 ? 1 : y < 1995 ? 2 : y < 2000 ? 3 : y < 2010 ? 4 : 5; if (dead) T = DEAD;
    if (RAW.i_clock) { if (YEAR[n]) put('clock', 'clock', 1.95, 1.46, 1.7); else if (WALL[n]) put('clock', 'clock', ...WALL[n]); }
  }
  function mood_(n) { if (!fresh) return; fresh = 0; at(...(USUAL[n] || [10, 20])); }
  function tick(dt) { if (dead) { if (!weak) return; tw += dt; } else if (k < 1) { k = Math.min(1, k + dt / dur); T = norm(from + gap * (k * k * (3 - 2 * k))); } else T = norm(T + dt); fits.forEach(turn); }
  return { bare, fit, show, mood: mood_, tick, at, WALL, weak: v => { weak = v; tw = 0; fits.forEach(turn); }, get now() { return [T / 3600 | 0, (T % 3600) / 60 | 0, T % 60 | 0]; }, get age() { return age; } };
})();

const CAL = window.CAL = (() => {
  /** 해와 달: 빨간 날과 그 이름, 음력 초하루와 보름 */
  const DAYS = {
    198610: [{ 1: '국군의 날', 3: '개천절', 9: '한글날' }, { 4: '9.1', 18: '9.15' }], 198708: [{ 15: '광복절' }, { 9: '윤6.15', 24: '7.1' }], 199107: [{ 17: '제헌절' }, { 12: '6.1', 26: '6.15' }], 199712: [{ 25: '성탄절' }, { 14: '11.15', 30: '12.1' }], 200604: [{}, { 12: '3.15', 28: '4.1' }], 201409: [{ 7: '', 8: '추석', 9: '', 10: '대체 휴일' }, { 8: '8.15', 24: '9.1' }], 201604: [{}, { 7: '3.1', 21: '3.15' }],
    202310: [{ 3: '개천절', 9: '한글날' }, { 15: '9.1', 29: '9.15' }], 202404: [{}, { 9: '3.1', 23: '3.15' }], 202410: [{ 3: '개천절', 9: '한글날' }, { 3: '9.1', 17: '9.15' }], 202411: [{}, { 1: '10.1', 15: '10.15' }], 202504: [{}, { 12: '3.15', 28: '4.1' }], 202509: [{}, { 6: '7.15', 22: '8.1' }], 202510: [{ 3: '개천절', 5: '', 6: '추석', 7: '', 8: '대체 휴일', 9: '한글날' }, { 6: '8.15', 21: '9.1' }],
  };
  /** 달력이 걸린 곳 [x, 벽에서 본 앞면 y, z] */
  const ON = { w_e86: [-.92, 1.4675, 1.45], w_e97: [-.92, 1.4675, 1.45], w_e06: [-.92, 1.4675, 1.45], w_jachwi: [.78, 1.4675, 1.62], w_sangdam: [2.35, 1.5675, 1.5] };
  /** 장면에서 따로 말하지 않을 때의 달. 표시: 날짜: [종류, 글, 글씨 크기]. x 지운 동그라미, o 동그라미, O 꾹 누른 동그라미, t 글만 */
  const M86 = { 11: ['x', '돈'], 18: ['x'], 25: ['O'] };
  const USUAL = { e86: [1986, 10, M86], e87: [1987, 8], e91: [1991, 7, { 3: ['t', '해인 우산|없이 감', 27, '#6a665f'] }], e97: [1997, 12], e06: [2006, 4], e14: [2014, 9], e23: [2025, 10], e24: [2025, 9, { 16: ['t', '병원', 46] }], jachwi: [2006, 4, { 20: ['o', '마감', 52, '#c0392b'] }], sangdam: [2025, 10] };
  const GIVER = y => y < 1995 ? '풍년 쌀집' : y < 2003 ? '중앙 이발관' : '한마음 약국', DH = '"DoHyeon",', GR = '"Grandma",', BH = '"BlackHanSans",';
  const txt = (x, t, X, Y, s, al, c, ff, w = 9e3) => { x.fillStyle = c; x.textAlign = al; x.textBaseline = 'middle'; let k = s; do x.font = `400 ${k}px ${ff}sans-serif`; while (x.measureText(t).width > w && (k *= .94) > 6); x.fillText(t, X, Y); };
  const hand = (x, t, X, Y, s, c) => { x.save(); x.translate(X, Y); x.rotate(-.05); txt(x, t, 0, 0, s, 'center', c, GR); x.strokeStyle = c; x.lineWidth = s * .05; x.lineJoin = 'round'; x.strokeText(t, 0, 0); x.restore(); };
  const hill = (x, W, y, h, o, f, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, 400); for (let i = 0; i <= 60; i++) x.lineTo(i * W / 60, y - h * (.5 + .5 * Math.sin(i * f + o)) - Math.sin(i * f * 2.7 + o * 2) * h * .12); x.lineTo(W, 400); x.fill(); };
  const dot = (x, X, Y, r, c, ry = r) => { x.fillStyle = c; x.beginPath(); x.ellipse(X, Y, r, ry, 0, 0, 7); x.fill(); };
  /** 달력 위쪽의 철 그림. 봄 꽃길, 여름 연못, 가을 들, 겨울 마을 */
  function scenery(x, W, H, m) {
    let q = m * 97 + 13; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647, sky = (a, b) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, W, H); };
    for (let i = 0; i < 40; i++) rn(); const trunk = (X, Y, h, w, c) => { x.strokeStyle = c; x.lineCap = 'round'; for (const [a, b, d, e, t] of [[0, 0, 4, -h * .55, w], [4, -h * .5, -h * .28, -h * .92, w * .5], [4, -h * .5, h * .30, -h * .95, w * .5], [4, -h * .55, h * .04, -h * 1.05, w * .45]]) { x.lineWidth = t; x.beginPath(); x.moveTo(X + a, Y + b); x.quadraticCurveTo(X + (a + d) / 2 + 3, Y + (b + e) / 2, X + d, Y + e); x.stroke(); } };
    if (m > 2 && m < 6) { sky('#a9d3e6', '#f6ecd6'); hill(x, W, H * .74, 70, .4, .11, '#a8c4b2'); hill(x, W, H * .84, 46, 2, .15, '#8fb68a'); x.fillStyle = '#e6d3a4'; x.beginPath(); x.moveTo(W * .42, H); x.quadraticCurveTo(W * .60, H * .84, W * .49, H * .73); x.lineTo(W * .52, H * .73); x.quadraticCurveTo(W * .72, H * .86, W * .66, H); x.fill(); for (const [X, Y, h] of [[W * .16, H * .98, 150], [W * .86, H * .99, 170], [W * .34, H * .84, 80], [W * .70, H * .82, 74]]) { trunk(X, Y, h, h * .09, '#6b4a3c'); for (let i = 0; i < 90; i++) { const a = rn() * 6.3, r = Math.sqrt(rn()) * h * .46; dot(x, X + Math.cos(a) * r, Y - h * .92 + Math.sin(a) * r * .68, h * .045 + rn() * 4, ['#f6cfd6', '#fbe6ea', '#eeb2bf'][i % 3]); } } for (let i = 0; i < 40; i++) dot(x, rn() * W, H * (.3 + rn() * .7), 3, '#fbe3e8', 2); }
    else if (m > 5 && m < 9) { sky('#7fc0dd', '#e4f2e6'); for (const [X, Y, r] of [[.2, .22, 30], [.28, .17, 38], [.37, .23, 28], [.74, .30, 26], [.81, .26, 32]]) dot(x, X * W, Y * H, r * 1.5, '#ffffff', r * .8); hill(x, W, H * .66, 74, 1, .10, '#7fb09a'); hill(x, W, H * .70, 40, 3, .16, '#5f9a72'); x.fillStyle = '#8cc3c4'; x.fillRect(0, H * .69, W, H); for (let i = 0; i < 26; i++) { const Y = .73 + rn() * .27, s = 10 + (Y - .7) * 120; dot(x, rn() * W, Y * H, s, i % 2 ? '#5f9a6b' : '#76ad78', s * .32); } for (const [X, Y, s] of [[.22, .86, 1.2], [.52, .79, .8], [.74, .90, 1.4], [.90, .77, .7]]) for (const [a, h, c] of [[-20, 9, '#eaa3b4'], [20, 9, '#eaa3b4'], [-10, 16, '#f3c0ca'], [10, 16, '#f3c0ca'], [0, 19, '#fbdde2']]) { x.save(); x.translate(X * W, Y * H); x.rotate(a * .03); dot(x, 0, -h * s, 8 * s, c, 15 * s); x.restore(); } }
    else if (m > 8 && m < 12) { sky('#9ccbe0', '#f8e6c0'); hill(x, W, H * .66, 90, .8, .10, '#8aa79c'); hill(x, W, H * .72, 58, 2.4, .13, '#b98552'); hill(x, W, H * .76, 30, .3, .2, '#a3653a'); x.fillStyle = '#e2b858'; x.fillRect(0, H * .75, W, H); for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? '#d5a544' : '#ecc976'; const y = H * (.75 + .25 * (i / 9) ** 1.4); x.fillRect(0, y, W, 6 + i * 2); } for (let i = 0; i < 240; i++) { const Y = H * (.78 + rn() * .22); x.strokeStyle = i % 2 ? '#c08f34' : '#f4dc98'; x.lineWidth = 2; x.beginPath(); const X = rn() * W; x.moveTo(X, Y); x.quadraticCurveTo(X + 2, Y - 12, X + 9, Y - 14); x.stroke(); } trunk(W * .84, H * .98, 190, 15, '#5a4032'); for (let i = 0; i < 34; i++) { const a = rn() * 6.3, r = Math.sqrt(rn()) * 92; dot(x, W * .84 + Math.cos(a) * r, H * .50 + Math.sin(a) * r * .55, 10, i % 4 ? '#e8702a' : '#c9482a'); } }
    else { sky('#b9cddb', '#f4eee6'); hill(x, W, H * .66, 88, 1.4, .10, '#cfdbe2'); hill(x, W, H * .76, 46, 3, .14, '#e4ebee'); x.fillStyle = '#f7f8f6'; x.fillRect(0, H * .76, W, H); for (const [X, Y, s] of [[.24, .84, 1.25], [.50, .79, .8], [.72, .88, 1.4]]) { const a = X * W, b = Y * H; x.fillStyle = '#b98a62'; x.fillRect(a - 38 * s, b - 26 * s, 76 * s, 28 * s); x.fillStyle = '#ffd98a'; x.fillRect(a - 22 * s, b - 20 * s, 14 * s, 14 * s); x.fillRect(a + 6 * s, b - 20 * s, 14 * s, 14 * s); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(a - 52 * s, b - 24 * s); x.quadraticCurveTo(a, b - 74 * s, a + 52 * s, b - 24 * s); x.fill(); x.fillStyle = '#e9eef0'; x.fillRect(a - 52 * s, b - 27 * s, 104 * s, 5 * s); } for (let i = 0; i < 90; i++) dot(x, rn() * W, rn() * H, 1.5 + rn() * 2.5, '#ffffff'); }
  }
  /** 한 장. 폭 702, 높이 1002 */
  function sheet(x, W, H, y, m, K = {}) {
    PRT.paper(x, W, H, '#f8f1dd', 'cal' + y + m, y < 2000 ? .45 : .15); x.save(); x.beginPath(); x.rect(34, 40, W - 68, 294); x.clip(); x.translate(34, 40); scenery(x, W - 68, 294, m); x.restore(); x.strokeStyle = '#6b553040'; x.lineWidth = 2; x.strokeRect(34, 40, W - 68, 294); x.fillStyle = '#8a7a60'; x.fillRect(0, 0, W, 18); x.fillStyle = '#ffffff30'; x.fillRect(0, 3, W, 4);
    txt(x, String(m), 60, 392, 92, 'left', '#b5402f', BH); txt(x, String(y), W - 40, 376, 40, 'right', '#4a4038', DH); txt(x, tr(GIVER(y)), W - 40, 420, 32, 'right', '#3f6b46', '"Jua",', 380);
    const cw = 87, X0 = W / 2 - cw * 3, off = new Date(y, m - 1, 1).getDay(), n = new Date(y, m, 0).getDate(), rh = off + n > 35 ? 82 : 97, [red, lun] = DAYS[y * 100 + m] || [{}, {}];
    '일월화수목금토'.split('').forEach((d, i) => txt(x, d, X0 + i * cw, 464, 26, 'center', i ? i == 6 ? '#3f5f8f' : '#4a4038' : '#b5402f', DH)); x.fillStyle = '#8a7a60'; x.fillRect(34, 484, W - 68, 2);
    for (let r = 1; r * 7 < off + n; r++) { x.fillStyle = '#8a7a6030'; x.fillRect(34, 484 + r * rh, W - 68, 1.5); }
    for (let d = 1; d <= n; d++) { const p = d + off - 1, X = X0 + p % 7 * cw, Y = 522 + (p / 7 | 0) * rh, R = d in red; txt(x, String(d), X, Y, 44, 'center', R || p % 7 == 0 ? '#b5402f' : p % 7 == 6 ? '#3f5f8f' : '#3a322c', DH); if (K[d]?.[1] && K[d][0] != 'x') ; else if (red[d]) txt(x, red[d], X, Y + 34, 15, 'center', '#b5402f', DH, 80); else if (lun[d]) txt(x, '음 ' + lun[d], X, Y + 34, 15, 'center', '#8a7a68', DH);
      const k = K[d]; if (!k) continue; const [t, s, z = 34, c = '#3f4a66'] = k; if (t != 't') { const o = t[0] == 'O', oo = t == 'OO'; x.strokeStyle = '#c0392b'; x.lineCap = 'round'; x.globalAlpha = o ? .95 : .7; x.lineWidth = oo ? 8.5 : o ? 7 : 4.5; x.beginPath(); for (let i = 0, N = oo ? 118 : o ? 60 : 32; i <= N; i++) x.lineTo(X + Math.cos(i / 4.6) * (34 + i % 60 * .1 - (i > 59 ? 2 : 0)), Y - 2 + Math.sin(i / 4.6) * (32 + i % 9 * .3)); x.stroke(); if (t == 'x') { x.beginPath(); x.moveTo(X - 40, Y + 26); x.lineTo(X + 40, Y - 28); x.stroke(); } x.globalAlpha = 1; }
      if (s && t == 'x') { hand(x, s, X - 40, Y - 30, 34, '#6b5a50'); x.fillStyle = '#6b5a50'; x.fillRect(X - 58, Y - 31, 38, 3); } else if (s) s.split('|').forEach((q, i) => { x.font = `400 ${z}px ${GR}sans-serif`; const hw = x.measureText(q).width / 2 + 6; hand(x, q, clamp(X + (t == 'o' ? 8 : 0), 34 + hw, W - 34 - hw), Y + (t == 'o' ? 30 : (z > 40 ? 46 : 38) + i * z * .86), z, c); }); }
  }
  const page = (y, m, K) => board('cal_' + y + '_' + m + '_' + Object.entries(K || {}).join(';'), 702, 1002, (x, W, H) => sheet(x, W, H, y, m, K)), MT = {}; let now = [2025, 10], fits = {};
  const dress_ = () => { const t = page(...now), M = MT[t.uuid] ??= new THREE.MeshToonMaterial({ map: t, gradientMap: SOFT, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); for (const k in fits) fits[k].material = M; };
  /** 벽에 건 달력. o: 모형이 놓인 묶음 */
  function fit(o, name) { const c = ON[name]; if (!c) return; const g = new THREE.Group(), m = fits[name] = new THREE.Mesh(new THREE.PlaneGeometry(.238, .338)); m.rotation.x = Math.PI / 2; m.position.set(...c); m.receiveShadow = true; g.add(m); o.add(g); dress_(); }
  function at(y, m, K) { now = [y, m, K]; dress_(); }
  return { fit, at, page, sheet, M86, show: n => { if (USUAL[n]) at(...USUAL[n]); }, get now() { return now; } };
})();
