// 다녀왔습니다: 「둘이서」(2010년 봄)와 「스무 살」(1973년 봄)의 간판, 신발, 머리, 몸짓
const OUT = (() => {
  const B = board, F = (x, c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); }, W = (x, t, X, Y, w, s, c = '#3a2f28', ff = '"Jua",') => word_(x, t, X, Y, w, s, c, 'center', 400, ff);
  const sign = (k, w, h, t, sub, bg, fg, kind, age) => B('ou' + k, 1900, Math.round(1900 * h / w), (x, a, b) => PRT.shop(x, a, b, k, t, sub, bg, fg, age, kind));
  // ---------- 신발. 1973년 스무 살들은 흰 양말에 낮은 구두 ----------
  Object.assign(SHOES.WHO, {
    hn73: { o: ['flat', { c: '#4a3a34' }], s: '#e8d9bd' },
    ji: { o: ['flat', { c: '#7a3f34', so: '#4a2c22' }], s: '#fbf7ee' }, ys: { o: ['flat', { c: '#3a2c28' }], s: '#e8d9bd' }, mj: { o: ['flat', { c: '#2c2b30' }], s: '#fbf7ee' },
    ph: { o: ['dress', { plain: 1 }], s: '#2c2b30' }, hn: { o: ['sneaker', { c: '#e9e6df', a: '#8a9a7c' }], s: '#e6e3da' }, sg: { o: ['slide', { c: '#5f7a6a', so: '#3f5348' }], s: '#d9c0bd' },
  });
  // ---------- 가게 간판. 이름은 모두 지어낸 것 ----------
  const faces = [0, 1, 2].map(i => { const c = document.createElement('canvas'), x = (c.width = 264, c.height = 364, c.getContext('2d')), g = x.createLinearGradient(0, 0, 264, 364); g.addColorStop(0, '#cfc6b4'); g.addColorStop(1, '#8f8778'); x.fillStyle = g; x.fillRect(0, 0, 264, 364); const E = (c, a, b, u, v, r = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(a, b, u, v, r, 0, 7); x.fill(); }, H = '#3d362f', K = '#e2d6c2';
    if (i == 1) E(H, 132, 148, 82, 96); E(['#4a443c', '#efe8da', '#6f675b'][i], 132, 372, 118, 118); E(K, 132, 238, 25, 48); E(H, 132, 130, 70, 78); E(K, 132, 156, 59, 72); if (i == 0) E(H, 132, 88, 60, 26); if (i == 1) { E(H, 104, 92, 44, 26, -.4); E(H, 164, 92, 40, 26, .4); } if (i == 2) { E(H, 118, 88, 58, 24, -.15); E(H, 66, 128, 9, 30); E(H, 198, 128, 9, 30); } for (const s of [-1, 1]) { E(H, 132 + s * 24, 158, 5, 7); x.fillStyle = H; x.fillRect(132 + s * 24 - 12, 138, 24, 3.5); } x.strokeStyle = '#8a6f60'; x.lineWidth = 4; x.beginPath(); x.arc(132, 180, 20, .5, 2.64); x.stroke(); if (i == 0) { x.fillStyle = '#efe8da'; x.beginPath(); x.moveTo(104, 268); x.lineTo(160, 268); x.lineTo(132, 330); x.fill(); x.fillStyle = '#2f2a26'; x.fillRect(127, 280, 10, 60); } return c; });
  const cover = (x, i, a, b, s) => { const C = [['#d9705a', '#f3e2b8'], ['#4f7f8a', '#f0cf8a'], ['#e2b23c', '#8a3f36'], ['#7d9a72', '#f6efdc'], ['#8a5a78', '#f0c39a'], ['#46536b', '#e9b8a8'], ['#f0e2c4', '#b9402f'], ['#c98a5a', '#3a4a5a']][i % 8]; F(x, C[0], a, b, s, s); x.save(); x.beginPath(); x.rect(a, b, s, s); x.clip(); x.fillStyle = C[1];
    if (i % 4 == 0) { x.beginPath(); x.arc(a + s * .5, b + s * .56, s * .27, 0, 7); x.fill(); for (let k = 0; k < 4; k++) F(x, C[0], a, b + s * (.58 + k * .07), s, s * .025); } else if (i % 4 == 1) for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(a, b + s * (.5 + k * .1)); for (let u = 0; u <= 12; u++) x.lineTo(a + s * u / 12, b + s * (.46 + k * .11 + .05 * Math.sin(u * 1.1 + k))); x.lineWidth = s * .035; x.strokeStyle = C[1]; x.stroke(); }
    else if (i % 4 == 2) for (let k = 0; k < 7; k++) { x.save(); x.translate(a + s * .5, b + s * .56); x.rotate(k * .9); x.beginPath(); x.ellipse(0, -s * .19, s * .08, s * .17, 0, 0, 7); x.fill(); x.restore(); } else { x.beginPath(); x.moveTo(a + s * .16, b + s * .82); x.lineTo(a + s * .44, b + s * .34); x.lineTo(a + s * .60, b + s * .60); x.lineTo(a + s * .70, b + s * .48); x.lineTo(a + s * .90, b + s * .82); x.fill(); x.beginPath(); x.arc(a + s * .74, b + s * .30, s * .08, 0, 7); x.fill(); }
    F(x, C[1], a + s * .10, b + s * .08, s * (.4 + .05 * (i % 5)), s * .055); x.restore(); x.strokeStyle = '#4a3428'; x.lineWidth = 3; x.strokeRect(a, b, s, s); };
  SIGN.w_gil73 = () => [
    [-8.4, 1.972, 2.11, 3.30, .39, sign('yj', 3.30, .39, '새봄 양장점', '맞춤 · 수선', '#f0e2c4', '#8a3f4a', 0, .35)], [-4.5, 1.972, 2.01, 3.10, .39, sign('gd', 3.10, .39, '한길 양화점', '구두 맞춤', '#dfe3d2', '#3f5a4a', 1, .45)],
    [-.6, 1.972, 2.11, 3.30, .39, sign('rc', 3.30, .39, '은방울 레코드', '전축 · 음반', '#f6dfa8', '#a8432f', 0, .25)], [3.55, 1.972, 1.96, 3.50, .39, sign('ss', 3.50, .39, '읍내 쌀집', '쌀 · 보리 · 콩', '#e6e0c8', '#3f6b46', 1, .65)],
    [8.2, 1.972, 2.21, 3.40, .39, sign('sj', 3.40, .39, '무지개 사진관', '증명 · 기념 · 가족', '#e4e8ea', '#2f4a6b', 0, .4)],
    [-1.15, 2.052, 1.07, 1.88, 1.02, B('rcwin', 1504, 816, x => { F(x, '#f4e0ae', 0, 0, 1504, 816); W(x, '새로 나온 음반', 752, 74, 900, 96, '#a8432f'); for (let i = 0; i < 10; i++) cover(x, i, 46 + i % 5 * 290, 146 + (i / 5 | 0) * 332, 254); })],
    [7.65, 2.052, 1.13, 1.78, .94, B('sjwin', 1424, 752, x => { F(x, '#ece0c2', 0, 0, 1424, 752); W(x, '기념사진 찍어 드립니다', 712, 66, 1200, 78, '#2f4a6b'); faces.forEach((im, i) => { const w = 300, h = 400, X = 70 + i * 440, Y = 170 + (i % 2) * 40; F(x, '#6f4a34', X - 22, Y - 22, w + 44, h + 44); F(x, '#f6f0e0', X, Y, w, h); x.drawImage(im, X + 18, Y + 18, w - 36, h - 36); }); })],
    [-4.95, 1.688, .28, 1.2, .24, B('gdprice', 960, 192, x => { PRT.paper(x, 960, 192, '#fbf3dc', 'gdp', .4); W(x, '맞춤 구두', 480, 104, 860, 130, '#3f5a4a'); })],
  ];
  SIGN.w_sijang = () => [
    [-8.5, .917, 2.42, 3.48, .46, sign('vg', 3.48, .46, '푸른 채소', '나물 · 과일', '#e6efd8', '#2f6b3f', 2, .2)], [-4.55, .917, 2.42, 3.38, .46, sign('sh', 3.38, .46, '편한 신발', '구두 · 운동화 · 장화', '#e4ecf2', '#2f4a7a', 2, .25)], [-.70, .917, 2.42, 3.38, .46, sign('gr', 3.38, .46, '오복 그릇', '그릇 · 냄비 · 반찬통', '#f6e6da', '#a8432f', 1, .3)],
    [3.10, .917, 2.42, 3.38, .46, sign('ch', 3.38, .46, '나무와 의자', '의자 · 상 · 서랍장', '#e9d9b8', '#5a3622', 1, .35)], [7.70, .917, 2.42, 5.08, .46, sign('ns', 5.08, .46, '장터 국수', '잔치국수 · 비빔국수', '#f8e8c0', '#a8352f', 1, .3)],
    [7.70, 2.957, 1.72, 2.2, .62, B('nsmenu', 1540, 434, x => { PRT.paper(x, 1540, 434, '#fdf6e2', 'nsm', .4); [['잔치국수', '3,000원'], ['비빔국수', '3,500원'], ['삶은 계란', '500원']].forEach(([a, b], i) => { W(x, a, 270 + i * 500, 160, 420, 96, '#3a2f28'); W(x, b, 270 + i * 500, 300, 380, 80, '#a8352f'); }); })],
    ...[['애호박', -9.85], ['당근', -9.2], ['무', -8.55], ['가지', -7.9], ['참외', -7.25]].map(([t, x_], i) => [x_, .312, .27, .34, .15, B('vgp' + i, 340, 150, x => { PRT.paper(x, 340, 150, '#fbf6e6', t, .4); W(x, t, 170, 80, 300, 88, ['#3f6b2f', '#a8522f', '#4a5a3a', '#5a3a5a', '#8a6a1f'][i]); })]),
  ];
  SIGN.w_bus = () => [
    [1.42, 1.062, 1.96, .82, .20, B('busled', 820, 200, x => { F(x, '#1c242c', 0, 0, 820, 200); W(x, '이번 정류장', 410, 52, 700, 50, '#8fd0a0', '"DoHyeon",'); W(x, '중앙시장', 410, 132, 760, 96, '#ffb45a', '"DoHyeon",'); }), 1],
    ...[['봄맞이 꽃 축제', '#f7dfe4', '#a8436a'], ['책 읽는 버스', '#dfeaf2', '#2f4a7a'], ['손잡이를 꼭 잡으세요', '#f6efcf', '#8a4a1f']].map(([t, c, f], i) => [-2.0 + i * 1.2, 1.078, 1.96, .82, .28, B('busad' + i, 820, 280, x => { F(x, c, 0, 0, 820, 280); if (!i) for (let k = 0; k < 14; k++) { x.save(); x.translate(k * 63, k % 2 ? 34 : 250); for (let q = 0; q < 5; q++) { x.rotate(1.2566); x.fillStyle = '#eaa6b8'; x.beginPath(); x.ellipse(0, -14, 8, 14, 0, 0, 7); x.fill(); } x.restore(); } else { F(x, f + '55', 0, 0, 820, 22); F(x, f + '55', 0, 258, 820, 22); } W(x, t, 410, 146, 720, 100, f); })]),
  ];
  // ---------- 사진관의 배경 천. 붓으로 그린 호수와 산, 난간 ----------
  SIGN.w_sajin = () => [...[0, 1, 2].map(k => [-2.35 + (k % 2) * .16 + .0088, .62 + k * .28 - .0152, 1.00, .165, .205, faceT(k), 0, 30]), [0, 1.400, 1.30, 2.80, 1.74, B('sjback', 1400, 870, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#a9b4ae'); g.addColorStop(.5, '#cfcbb4'); g.addColorStop(1, '#a9a898'); x.fillStyle = g; x.fillRect(0, 0, w, h); const r = PRT.rnd(73);
    for (let i = 0; i < 160; i++) { x.globalAlpha = .05; x.fillStyle = r() < .5 ? '#f4efdc' : '#7f8a86'; x.beginPath(); x.ellipse(r() * w, r() * h * .55, 60 + r() * 150, 16 + r() * 34, 0, 0, 7); x.fill(); } x.globalAlpha = 1;
    [[.52, .13, '#93a3a0', 1.7], [.57, .09, '#7f938c', 3.1], [.61, .05, '#738a7c', 5.3]].forEach(([y, a, c, f]) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let u = 0; u <= 60; u++) x.lineTo(w * u / 60, h * (y - a * Math.abs(Math.sin(u / 60 * Math.PI * f + f)) - .012 * Math.sin(u * 1.7))); x.lineTo(w, h); x.fill(); });
    F(x, '#b9c4ba', 0, h * .63, w, h * .17); for (let i = 0; i < 70; i++) { x.globalAlpha = .22; F(x, r() < .5 ? '#e4e6d6' : '#8fa39c', r() * w, h * (.64 + r() * .15), 40 + r() * 170, 3); } x.globalAlpha = 1; F(x, '#a3a58c', 0, h * .79, w, h * .21);
    for (const s of [0, 1]) for (let i = 0; i < 90; i++) { const q = r(); x.globalAlpha = .55; x.fillStyle = ['#5f7560', '#728a6a', '#4f6454'][i % 3]; x.beginPath(); x.ellipse((s ? w - 60 : 60) + (r() - .5) * 330 * (1 - q * .5), h * (.12 + q * .55), 26 + r() * 30, 14 + r() * 14, r() * 3, 0, 7); x.fill(); } x.globalAlpha = 1;
    x.strokeStyle = '#d9d4bd'; x.lineWidth = 15; x.beginPath(); x.moveTo(0, h * .80); x.lineTo(w, h * .80); x.stroke(); x.lineWidth = 9; for (let i = 0; i < 21; i++) { x.beginPath(); x.moveTo(w * i / 20, h * .80); x.quadraticCurveTo(w * i / 20 + 13, h * .87, w * i / 20, h * .95); x.stroke(); } x.lineWidth = 13; x.beginPath(); x.moveTo(0, h * .955); x.lineTo(w, h * .955); x.stroke();
    const v = x.createRadialGradient(w / 2, h * .5, h * .35, w / 2, h * .5, w * .62); v.addColorStop(0, '#a9a89800'); v.addColorStop(1, '#8f8e80'); x.fillStyle = v; x.fillRect(0, 0, w, h);
  })]];
  function faceT(k) { return B('face' + k, 264, 364, x => x.drawImage(faces[k], 0, 0)); }
  // ---------- 젊은 사람은 허리와 목을 펴고 섬 ----------
  /** 치마 입은 사람: 바지로 만든 다리를 맨다리 굵기로 줄이고, 앉으면 치마가 무릎 위로 내려앉게 함 */
  const SKIRT = { ji: [[.40, .08, .05], [.11, .03, .02]], mj: [[.07, .09, .14], [.04, .03, .03]] }, near_ = (a, b, e = .012) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < e * 3;
  function skirt(w, on) {
    const K = SKIRT[w.id]; if (!K) return;
    w.sk_ ??= (() => { const L = [], leg = z => z < .27 ? lerp(.60, .74, clamp((z - .10) / .17, 0, 1)) : z < .36 ? .74 : lerp(.74, .52, clamp((z - .36) / .10, 0, 1)); w.root.traverse(m => { const g = m.geometry, s = m.isSkinnedMesh && g.attributes.skinIndex; if (!s) return; const p = g.attributes.position, c = g.attributes.color, I = []; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), b = s.getX(i), C = [c.getX(i), c.getY(i), c.getZ(i)]; if (!(z < .74)) continue; if ((b == 0 || b == 9 || b == 16) && z > .30 && K.some(k => near_(C, k))) { I.push(i, p.getX(i), p.getY(i), z); continue; } if (g.legs_ || z > .56 || !(b == 9 || b == 10 || b == 16 || b == 17)) continue; const q = b < 12 ? 1 : -1, x0 = q * .092, y0 = .012, dark = C[0] > .5 && C[0] < .62, f = dark ? 0 : leg(z); p.setXYZ(i, x0 + (p.getX(i) - x0) * f, y0 + (p.getY(i) - y0) * f, z); } g.legs_ = 1; p.needsUpdate = true; if (I.length) L.push([p, I]); }); return { L, on: 0 }; })();
    if (w.sk_.on == on) return; w.sk_.on = on; for (const [p, I] of w.sk_.L) { for (let k = 0; k < I.length; k += 4) { const [i, x, y, z] = [I[k], I[k + 1], I[k + 2], I[k + 3]], u = on ? clamp((.70 - z) / .30, 0, 1) : 0, v = u * u * (3 - 2 * u); p.setXYZ(i, x * lerp(1, .80, v), .004 + (y - .004) * lerp(1, .60, v), z); } p.needsUpdate = true; }
  }
  const YOUNG = /^(ji|ys|mj|hn|hn73|ph)$/; for (const k of ['idle', 'walk', 'sit']) { const f = ACTS[k]; ACTS[k] = (w, t, o) => { const q = f(w, t, o); skirt(w, k == 'sit' ? 1 : 0); if (YOUNG.test(w.id)) { const a = n => q.t[n] = [...(q.t[n] || [0, 0, 0])]; a('spine')[0] -= 5; a('chest')[0] -= 4; a('neck')[0] -= 9; a('head')[0] += 9; } return q; }; }
  const at_ = (w, n) => w.rest.find(b => b[0] == n)[1];
  /** 몸 좌표로 지은 것(머리카락, 목에 맨 스카프)을 뼈에 얹음 */
  const on = (w, key, m, bone) => { w.on_ ??= {}; w.on_[key]?.removeFromParent(); w.on_[key] = null; if (!m) return; const o = model('i_' + m, true), h = at_(w, bone); o.position.set(-h[0], -h[1], -h[2]); w.B[bone].add(o); return w.on_[key] = o; };
  const hair = (w, i) => on(w, 'hair', 'jihair' + i, 'head'), scarf = (w, m) => on(w, 'scarf', m && 'wscarf' + m, 'chest');
  // ---------- 몸짓 ----------
  const phone_ = ACTS.phone, V_ = (w, p) => w.root.worldToLocal(V3(...p));
  Object.assign(ACTS, {
    /** 앉아서도 전화를 받음 */
    phone(w, t, o) { const q = phone_(w, t, o); return o.seat ? { ...q, z: (o.gz ?? groundZ(w.x, w.y)) + o.seat - .503 * w.sc, t: sit_(q.t, w, o), hands: { L: q.hands.L, R: LAP_().R } } : q; },
    /** 앉아 졸다가 옆 사람 어깨에 기댐. o.v 기댄 만큼, o.side 기대는 쪽(1 왼쪽) */
    doze(w, t, o) { const b = Math.sin(t * 1.1), v = o.v ?? 1, q = o.side || 1; return { k: 2.4, z: (o.gz ?? groundZ(w.x, w.y)) + o.seat - .503 * w.sc, shut: 1, t: sit_({ spine: [6 + b, q * 7 * v, 0], chest: [4, q * 6 * v, 0], neck: [8, q * 9 * v, 0], head: [10, q * 14 * v, 0] }, w, o), hands: LAP_() }; },
    /** 소리 내어 웃음. o.seat 앉아서, o.lean 옆으로 기우는 쪽 */
    laugh(w, t, o) { skirt(w, o.seat ? 1 : 0); const s = Math.sin(t * 15) * (.6 + .4 * Math.sin(t * 2.1)), r = Math.sin(t * 1.7 + (o.lean || 0)) * .5 + .5, q = o.lean || 0, T = { spine: [lerp(-2, 12, r) + s * 2, q * 5, 0], chest: [2 + s * 1.4, q * 4, 0], neck: [lerp(-12, 2, r), q * 4, 0], head: [lerp(-10, 2, r) + s * 1.8, q * 6, 0] }; return { k: 9, shut: o.shut ?? 1, lift: o.seat ? 0 : Math.abs(s) * .004, ...(o.seat ? { z: (o.gz ?? groundZ(w.x, w.y)) + o.seat - .503 * w.sc, t: sit_(T, w, o), hands: LAP_() } : { t: T, ...(o.at ? { hands: { [o.hand || 'R']: [...V_(w, o.at()).toArray(), , , , 'soft'] } } : {}) }) }; },
    /** 굽 있는 신발을 신고 섬 */
    heels(w, t) { const q = ACTS.idle(w, t); return { ...q, lift: .021, t: { ...q.t, 'foot.L': [11, 0, 0], 'foot.R': [11, 0, 0] } }; },
    /** 거울을 보며 두 손으로 머리를 매만짐 */
    comb(w, t) { const s = Math.sin(t * 3.2), h = w.root.worldToLocal(w.B.head.localToWorld(V3(0, 0, .05))); return { t: { spine: [2, 0, 0], neck: [3, 0, 0], head: [4, 0, s * 3] }, hands: { R: [-.165, h.y + .02, h.z + .035 + s * .018, [.28, .10, 1], V3(-1, .1, -.3), [1, -.1, .1], 'soft'], L: [.165, h.y + .02, h.z + .035 - s * .018, [-.28, .10, 1], V3(1, .1, -.3), [-1, -.1, .1], 'soft'] } }; },
    /** 목에 스카프를 맴 */
    knot(w, t) { const s = Math.sin(t * 2.6); return { t: { neck: [4, 0, 0], head: [8, 0, 0] }, hands: { R: [-.055 - s * .012, -.215, 1.045 + s * .010, [.62, -.10, .70], V3(-1, .2, -.5), [.1, 1, 0], 'pinch'], L: [.055 + s * .012, -.215, 1.045 - s * .010, [-.62, -.10, .70], V3(1, .2, -.5), [-.1, 1, 0], 'pinch'] } }; },
    /** 사진기를 두 손으로 얼굴 앞에 듦. 사진기는 OUT.cam 이 붙임 */
    snap(w, t, o) { const h = w.root.worldToLocal(w.B.head.localToWorld(V3(0, -.27, .035))), z = h.z - (o.low || 0); return { t: { spine: [3, 0, 0], neck: [3, 0, 0], head: [2, 0, 0] }, hands: { R: [-.105, h.y + .055, z - .060, [.42, -.62, .66], V3(-.8, .5, -.8), [.9, -.1, .3], 'pinch'], L: [.105, h.y + .055, z - .060, [-.42, -.62, .66], V3(.8, .5, -.8), [-.9, -.1, .3], 'pinch'] } }; },
  });
  /** 작은 사진기. 얼굴 앞에서 손과 함께 움직임. 돌려주는 함수를 부르면 치움 */
  const cam = w => { const o = model('i_digicam', true); w.root.add(o); o.scale.setScalar(1.25 / w.sc); const f = during(() => { const h = w.root.worldToLocal(w.B.head.localToWorld(V3(0, -.27, .035))); o.position.set(0, h.y, h.z - .03 - (w.opt.low || 0)); }), off = () => { f(); o.removeFromParent(); }; tmp.push(off); return off; };
  /** 숟가락 대신 젓가락 끝을 정한 자리에 댐. at 이 null 이면 원래대로 떠먹음 */
  const chop = (w, at) => { if (!at) { delete w.scoop_; return; } w.scoop_ = function () { const m = this.ml; if (!m) return [-.12, -.40, .86]; const d = m.d = V3(.20, -.62, -.75).normalize(), L = .115 * m.k * 1.1 / this.sc; m.e = 0; return [...V_(this, at()).addScaledVector(d, -L).add(V3(-.018, .052, .012)).toArray(), , , , 'pinch']; }; };
  /** 창밖으로 흘러가는 봄 길. v 초속 몇 미터 */
  const road = () => { const L_ = [0, 1, 2].map(i => put('bv' + i, 'busview', -24 + i * 24, 1.35, -.35)), s = { v: 5 }; let x = 0; during(dt => { x = (x + s.v * dt * timeK) % 24; L_.forEach((o, i) => o.position.x = -24 + i * 24 - x + 12); const b = Math.sin(performance.now() * .009) * .0016 * Math.min(1, s.v / 3); for (const w of PEOPLE) if (w.on) w.root.position.z += b; }); return s; };
  /** 앞서거니 뒤서거니 걷는 사람. ahead: 주인공보다 몇 미터 앞, y 걷는 줄 */
  const lead = (w, ahead, y, [a, b]) => { let t = 0; return during(dt => { t -= dt; if (busy && !w.moving) { w.look = { x: hero.x, y: hero.y, h: 1.2 }; return; } const x = clamp(hero.x + ahead, a, b), d = Math.abs(w.x - x); if (t <= 0 && d > (hero.moving ? .35 : .9)) { t = .35; w.look = null; w.go(x, y, d > 2.4); } else if (!w.moving && !hero.moving) { w.face_(hero.x, hero.y); w.look = { x: hero.x, y: hero.y, h: 1.2 }; } }); };
  /** 지금 화면을 사진기 화면처럼 잠깐 보여 주기만 함(남기지 않음) */
  const peep = async () => { const src = await snapshot(), f = $('#flash'); f.replaceChildren(Object.assign(el('img'), { src })); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); sfx('click', .6); await sleep(2300); };
  // ---------- 흑백 사진 ----------
  /** 화면 그림을 오래된 흑백 사진으로 바꿈 */
  const bw = async (src, soft) => { const i = new Image(); i.src = src; await i.decode(); const c = el('canvas'), W_ = 900, H_ = 666, x = (c.width = W_, c.height = H_, c.getContext('2d')), r = W_ / H_, w = Math.min(i.width, i.height * r), h = w / r; x.filter = `grayscale(1) contrast(1.06) brightness(1.04) blur(${soft || .6}px)`; x.drawImage(i, (i.width - w) / 2, (i.height - h) / 2, w, h, 0, 0, W_, H_); x.filter = 'none'; x.globalCompositeOperation = 'multiply'; x.fillStyle = '#f3e8d2'; x.fillRect(0, 0, W_, H_); x.globalCompositeOperation = 'source-over'; const g = x.createRadialGradient(W_ / 2, H_ / 2, H_ * .45, W_ / 2, H_ / 2, W_ * .66); g.addColorStop(0, '#0000'); g.addColorStop(1, '#4a3a2a55'); x.fillStyle = g; x.fillRect(0, 0, W_, H_); const q = PRT.rnd(9); for (let k = 0; k < 26; k++) { x.fillStyle = q() < .7 ? '#fff8' : '#4a3a2a55'; x.fillRect(q() * W_, q() * H_, 1 + q() * 2, 1 + q() * 9); } x.strokeStyle = '#fff6'; x.lineWidth = 2; x.beginPath(); x.moveTo(W_ * .86, 0); x.lineTo(W_, H_ * .17); x.stroke(); return c; };
  /** 손에 드는 작은 사진. 앞은 그림, 뒤는 만년필 글씨 */
  const print = c => { const o = model('i_photobw', true), T = q => { const t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }, add = (q, y, w, h, r) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T(q) })); m.rotation.set(Math.PI / 2, r, 0); m.position.y = y; o.add(m); }; add(c, -.0032, .0945, .0700, 0);
    const b = el('canvas'), x = (b.width = 945, b.height = 700, b.getContext('2d')); F(x, '#efe8d8', 0, 0, 945, 700); W(x, tr('1973년 봄'), 472, 270, 760, 104, '#2c3f63', '"Grandma",'); W(x, tr('영숙, 정임, 미자'), 472, 440, 800, 92, '#2c3f63', '"Grandma",'); add(b, .0032, .0945, .0700, Math.PI); o.name = 'i_paper_bw'; return o; };
  return { hair, scarf, on, faces, cam, chop, road, lead, peep, bw, print };
})();
