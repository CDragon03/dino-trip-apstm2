// 다녀왔습니다: 일하는 손에 들리는 것. 뒤집개, 국자, 칼과 도마, 수세미와 접시, 펜, 빨래, 걸레, 사포
// 도구의 끝이 닿을 자리(팬, 냄비, 도마, 종이)를 먼저 정하고, 거기서 거꾸로 손목 자리를 구함
const TOOLS = (() => {
  const Kit = SHOES.Kit, { box, rev, tube } = SALIM, TAU = Math.PI * 2, N = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n, i));
  // ---------- 모양. 손에 쥐는 것은 원점이 쥔 자리, +y 가 끝, +z 가 등 ----------
  const wood = '#9a6a42', steel = '#c3c8ca';
  const MAKE = {
    turner(k) {
      tube(k, [[0, -.075, 0], [0, 0, .001], [0, .050, 0]], .0092, wood, { k: 12 }); rev(k, 0, .050, 0, [[.0094, 0], [.0094, .012], [.005, .016], [0, .016]], '#8d9294', { ax: [0, 1, 0], n: 12, ink: .001 });
      tube(k, [[0, .060, 0], [0, .110, .002], [0, .150, .010], [0, .172, .004]], .0044, steel, { k: 8 });
      for (const x of [-.0285, -.0095, .0095, .0285]) box(k, x, .212, 0, .0125, .068, .0030, steel, { b: 0, ink: .0012 }); box(k, 0, .176, 0, .070, .016, .0032, steel, { b: 0, ink: .0012 }); box(k, 0, .250, 0, .070, .014, .0030, steel, { b: 0, ink: .0012 });
    },
    ladle(k) {
      tube(k, [[0, -.085, 0], [0, 0, 0], [0, .045, 0]], .0085, wood, { k: 12 }); tube(k, [[0, .040, 0], [0, .120, .002], [0, .190, .006], [0, .212, .020]], .0044, steel, { k: 8 });
      rev(k, 0, .232, .022, [[.001, -.030], [.018, -.027], [.030, -.016], [.0355, 0], [.0330, 0], [.027, -.014], [.016, -.023], [.001, -.026]], steel, { ax: [0, .55, .83], n: 20 });
    },
    knife(k) {
      box(k, 0, -.020, .004, .015, .098, .024, '#6b4630', { b: .006 }); for (const y of [-.045, -.005]) rev(k, .0078, y, .004, [[.0035, 0], [.003, .001], [0, .0012]], '#c9c2b0', { ax: [1, 0, 0], n: 8, ink: 0 });
      const Z = [[.030, .014, -.008], [.040, .015, -.030], [.100, .015, -.030], [.150, .013, -.026], [.178, .002, -.016], [.184, -.006, -.010]], L = Z.flatMap(([y, a, b], i) => i < 5 ? N(2, t => { const q = Z[i + 1]; return [lerp(y, q[0], t * .999), lerp(a, q[1], t), lerp(b, q[2], t)]; }) : []);
      k.grid(L.map(([y, a, b]) => [[.0016, y, a], [.0014, y, lerp(a, b, .7)], [0, y, b], [-.0014, y, lerp(a, b, .7)], [-.0016, y, a]]), steel, { ring: 1, ink: .0013 });
    },
    /** 도마와 썰던 대파. 원점은 밑바닥 가운데 */
    board(k) {
      box(k, 0, 0, .010, .245, .165, .020, '#cfa873', { b: .007 }); for (const y of [-.045, .010, .052]) box(k, 0, y, .0203, .225, .0012, .0006, '#b98e5a', { b: 0, ink: 0 });
      for (const [y, c] of [[.012, 0], [.031, 1]]) { tube(k, [[-.112, y + .004, .030], [-.07, y, .030], [-.020, y, .030]], .0082, '#f1efdc', { k: 10 }); tube(k, [[-.190, y + .016, .026], [-.150, y + .010, .031], [-.108, y + .004, .030]], .0086, c ? '#5f9a4a' : '#6fa955', { k: 10, r2: .005 }); }
      const R = ((n = 77) => () => (n = n * 16807 % 2147483647) / 2147483647)(); for (let i = 0; i < 17; i++) rev(k, .030 + R() * .070, -.030 + R() * .075, .0205, [[.0035, 0], [.0078, 0], [.0078, .0048], [.0035, .0048]], R() < .5 ? '#7fb45f' : '#e9edcf', { n: 10, ink: .0009, ax: [R() * .5 - .25, R() * .5 - .25, 1] });
    },
    /** 국 냄비. 원점은 밑바닥 가운데 */
    pot(k, { c = '#c9b062', soup = '#8f9a5a' } = {}) {
      rev(k, 0, 0, 0, [[0, .001], [.082, 0], [.096, .006], [.102, .024], [.104, .100], [.110, .104], [.110, .108], [.099, .108], [.097, .084]], c, { n: 36 }); rev(k, 0, 0, .084, [[.0975, 0], [0, .0006]], soup, { n: 36, ink: 0 });
      for (const s of [1, -1]) tube(k, [[s * .102, -.030, .086], [s * .134, -.024, .088], [s * .140, 0, .088], [s * .134, .024, .088], [s * .102, .030, .086]], .0062, '#3c3633', { k: 8 });
      const R = ((n = 91) => () => (n = n * 16807 % 2147483647) / 2147483647)(); for (let i = 0; i < 12; i++) { const a = R() * TAU, r = .015 + R() * .06, b = R() * TAU, x = Math.cos(a) * r, y = Math.sin(a) * r; tube(k, [[x, y, .085], [x + Math.cos(b) * .014, y + Math.sin(b) * .014, .0875], [x + Math.cos(b + .5) * .028, y + Math.sin(b + .5) * .028, .085]], .0042, R() < .5 ? '#3f5a34' : '#54733f', { k: 6, ink: .0008 }); }
    },
    /** 미역을 담가 둔 그릇 */
    soak(k) {
      rev(k, 0, 0, 0, [[0, .001], [.050, 0], [.060, .006], [.100, .058], [.104, .060], [.100, .063], [.092, .052]], '#dfe3e4', { n: 32 }); rev(k, 0, 0, .050, [[.0905, 0], [0, .0006]], '#5d7048', { n: 32, ink: 0 });
      const R = ((n = 53) => () => (n = n * 16807 % 2147483647) / 2147483647)(); for (let i = 0; i < 20; i++) { const a = R() * TAU, r = R() * .055, b = R() * TAU, x = Math.cos(a) * r, y = Math.sin(a) * r, h = .050 + R() * .016; tube(k, [[x - Math.cos(b) * .022, y - Math.sin(b) * .022, .049], [x, y, h], [x + Math.cos(b + .6) * .024, y + Math.sin(b + .6) * .024, .050]], .0062, R() < .5 ? '#2f4a2a' : '#456a38', { k: 6, ink: .0010 }); }
    },
    plate(k) { rev(k, 0, 0, 0, [[0, .002], [.038, 0], [.044, .003], [.078, .013], [.080, .0155], [.076, .0165], [.044, .008], [.036, .0055], [0, .005]], '#f3f1e8', { n: 36 }); rev(k, 0, 0, .0137, [[.0665, -.0006], [.0700, .0012]], '#7f9fb4', { n: 36, ink: 0 }); },
    sponge(k) { box(k, 0, 0, 0, .046, .074, .022, '#e5c04a', { b: .006 }); box(k, 0, 0, -.0135, .047, .075, .007, '#5f8a52', { b: .003 }); const R = ((n = 19) => () => (n = n * 16807 % 2147483647) / 2147483647)(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = .002 + R() * .0045; rev(k, Math.cos(a) * .028, Math.sin(a) * .042, -.014, N(6, t => [Math.sin(t * Math.PI) * r + .0002, -Math.cos(t * Math.PI) * r]), '#fbfdfb', { n: 10, ink: 0 }); } },
    pen(k) { rev(k, 0, -.078, 0, [[0, 0], [.0044, .001], [.0046, .010], [.0046, .124], [.0040, .128]], '#eeece4', { ax: [0, 1, 0], n: 10, ink: .0010 }); rev(k, 0, .046, 0, [[.0048, 0], [.0046, .006], [.0016, .020], [.0008, .024], [0, .024]], '#2f2f36', { ax: [0, 1, 0], n: 10, ink: .0008 }); rev(k, 0, -.082, 0, [[0, 0], [.0044, .001], [.0049, .004], [.0049, .012]], '#2f2f36', { ax: [0, 1, 0], n: 10, ink: .0008 }); },
    pencil(k) { rev(k, 0, -.078, 0, [[0, 0], [.0044, .001], [.0046, .006], [.0046, .128]], '#c9873a', { ax: [0, 1, 0], n: 6, ink: .0010 }); rev(k, 0, .050, 0, [[.0046, 0], [.0016, .015]], '#e6c795', { ax: [0, 1, 0], n: 10, ink: .0006 }); rev(k, 0, .065, 0, [[.0017, 0], [0, .006]], '#2c2a2c', { ax: [0, 1, 0], n: 8, ink: 0 }); },
    /** 구겨 쥔 천. a 가로, b 세로, h 두께 */
    lump(k, { c = '#e9e4d8', s = '#8fa9bf', a = .105, b = .062, h = .040 } = {}) {
      const n = 40, m = 14, C = new THREE.Color(c).toArray(), S = new THREE.Color(s).toArray(), W = (t, v) => 1 + .13 * Math.sin(t * 5 + v * 7) + .09 * Math.sin(t * 9 - v * 11) + .05 * Math.sin(t * 17 + v * 3);
      k.grid(N(m, v => N(n - 1, (_, i) => { const t = i / n * TAU, p = (v - .5) * Math.PI, r = Math.cos(p), q = W(t, v); return [Math.cos(t) * r * a * q, Math.sin(t) * r * b * q, Math.sin(p) * h * (1 + .22 * Math.sin(t * 7 + v * 5))]; })), (j, i) => { const d = .84 + .20 * Math.sin(i / n * TAU * 9 - j * .8); return (i % 10 < 2 ? S : C).map(x => x * d); }, { ring: 1, ink: .0022 });
    },
    /** 앉아서 글을 쓰는 작은 나무 상. 원점은 바닥 가운데, 상판 높이 .29 */
    desk(k) {
      box(k, 0, 0, .279, .60, .38, .022, '#a8703f', { b: .007 }); for (const y of [-.11, .005, .12]) box(k, 0, y, .2903, .57, .0014, .0006, '#8a5932', { b: 0, ink: 0 });
      for (const y of [-.155, .155]) box(k, 0, y, .247, .50, .016, .042, '#8f5c34', { b: .003 }); for (const x of [-.255, .255]) { box(k, x, 0, .247, .016, .30, .042, '#8f5c34', { b: .003 }); for (const y of [-.155, .155]) box(k, x, y, .134, .034, .034, .268, '#8f5c34', { b: .005 }); }
    },
    sand(k) { box(k, 0, 0, .012, .085, .050, .020, '#c79a63', { b: .004 }); box(k, 0, 0, .0012, .088, .053, .0030, '#8a5b3c', { b: 0, ink: .0012 }); for (const s of [1, -1]) box(k, 0, s * .0262, .0085, .088, .0022, .016, '#a06c48', { b: 0, ink: .0008 }); },
  };
  for (const n in MAKE) { SHOES.MAKE['tl_' + n] = MAKE[n]; SHOES.ITEM['i_tl' + n] = ['tl_' + n, {}]; }
  SHOES.ITEM.i_tllump__rag = ['tl_lump', { c: '#b9c2c4', s: '#8d9a9e', a: .105, b: .078, h: .024 }];

  // ---------- 손 ----------
  const V = (w, p) => w.root.worldToLocal(p.clone()), D = (w, d) => V3(...d).normalize().applyQuaternion(w.root.quaternion.clone().invert());
  const PIN = [.012, -.030, -.082], RING = [.026, -.004, -.072];      // 손에서 본 쥔 자리: 집었을 때, 쥐었을 때
  /** 쥔 자리 G(인물 안쪽)에서 손목 자리를 구함 */
  const grip = (s, G, F, Nn, g, P) => {      // 왼손과 오른손 모두 손바닥 쪽이 n, 손끝 쪽이 f, 새끼손가락 쪽(+y)이 e
    const f = V3(...F).normalize(), n = V3(...Nn); n.addScaledVector(f, -n.dot(f)).normalize(); const e = n.clone().cross(f).multiplyScalar(s == 'L' ? -1 : 1);
    const p = G.clone().addScaledVector(n, -P[0]).addScaledVector(e, -P[1]).addScaledVector(f, P[2]); return [p.x, p.y, p.z, f.toArray(), 0, n.toArray(), g];
  };
  const held = (w, s, P) => w.B['hand.' + s].localToWorld(V3(s == 'L' ? -P[0] : P[0], P[1], P[2]));
  /** 쥔 자리에서 끝을 향해 놓음. up 은 도구의 등이 볼 쪽(세상) */
  const aim = (o, G, T, up) => { const d = T.clone().sub(G).normalize(), u = up.clone().addScaledVector(d, -up.dot(d)).normalize(); o.position.copy(G); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(d.clone().cross(u), d, u)); };
  const fwd = w => { const a = rad(w.yaw); return V3(Math.sin(a), -Math.cos(a), 0); }, left = w => { const a = rad(w.yaw); return V3(Math.cos(a), Math.sin(a), 0); };
  const near = (w, re, r) => Object.values(PROPS).find(o => re.test(o.name) && Math.hypot(o.position.x - w.x, o.position.y - w.y) < r);
  /** 바로 아래 면의 높이 */
  const floorAt = (p, skip) => { const L = []; scene.traverseVisible(m => { if (m.isMesh && !m.isSkinnedMesh && !m.isInstancedMesh && m.userData.k != 'ink' && m.geometry.attributes.position && !m.material.transparent && m.parent != skip) L.push(m); }); const r = new THREE.Raycaster(p.clone().setZ(p.z + .25), V3(0, 0, -1), 0, .8), h = r.intersectObjects(L, false)[0]; return h ? h.point.z : p.z - .05; };
  const Z = V3(0, 0, 1), TOP = .710, BURN = [-.553, 1.215, .806];

  /** 갈래마다: init 처음 들 때, hands 손 자리, put 손에 맞춰 놓기 */
  const KIND = {
    turn: { m: ['turner'], init(w, t) { const p = PROPS.pan; p.updateMatrixWorld(true); let b = 0, e = V3(); const v = V3(); p.traverse(m => { const q = m.geometry?.attributes.position; if (q) for (let i = 0; i < q.count; i += 3) { v.fromBufferAttribute(q, i).applyMatrix4(m.matrixWorld); const d = Math.hypot(v.x - p.position.x, v.y - p.position.y); if (d > b) { b = d; e.copy(v); } } }); t.C = p.position.clone(); t.E = e.lerp(t.C.clone().setZ(e.z), .22); t.H = e.clone().sub(t.C).setZ(0).normalize(); },
      hands(w, t) { const c = w.t * 1.5, s = Math.sin(c), T = t.T = t.C.clone().add(V3(.018 + s * .030, .012 + Math.cos(c) * .022, .034 + .012 * Math.max(0, Math.sin(c * 2)))), d = t.d = fwd(w).multiplyScalar(.50).addScaledVector(left(w), .48).addScaledVector(Z, -.62).normalize(); const G = V(w, T.clone().addScaledVector(d, -.252));
        return { R: grip('R', G, [.34, -.86, -.30], [.40, .10, -.90], 'ring', RING), L: grip('L', V(w, t.E), D(w, t.H.clone().negate().multiplyScalar(.5).add(fwd(w)).toArray()).toArray(), [0, .1, -1], 'ring', [RING[0], RING[1], RING[2]]) }; },
      put(w, t) { aim(t.o[0], held(w, 'R', RING), t.T, Z); } },
    soup: { m: ['ladle'], init(w, t) { const p = PROPS.sot || PROPS.tl_pot, s = t.far = w.opt.pot; t.C = s ? V3(...s) : p ? p.position.clone().setZ(p.position.z + .096) : put('tl_pot', 'tlpot', ...BURN) && V3(BURN[0], BURN[1], BURN[2] + .096); },
      hands(w, t) { const c = w.t * 2.1, r = t.far ? .07 : .040, T = t.T = t.C.clone().add(V3(Math.cos(c) * r, Math.sin(c) * r * .8, -.022)), d = fwd(w).multiplyScalar(.30).addScaledVector(left(w), .30).addScaledVector(Z, -1).normalize(), G = V(w, T.clone().addScaledVector(d, -.235));
        return { R: grip('R', G, [.30, -.92, -.05], [.75, .10, -.60], 'ring', RING), L: [.165, -.24, .815, [-.20, -.90, -.10], 0, [0, 0, -1], 'soft'] }; },
      put(w, t) { aim(t.o[0], held(w, 'R', RING), t.T, fwd(w).negate()); } },
    chop: { m: [], init(w, t) { const x = w.x + .045, y = 1.155; if (!PROPS.tl_board) put('tl_board', 'tlboard', x, y, TOP, 0); if (!PROPS.tl_knife) put('tl_knife', 'tlknife', x, y, TOP, 0, 1, true); t.C = PROPS.tl_board.position.clone(); t.K = PROPS.tl_knife; },
      hands(w, t) { const c = w.t * 7.2, rest = Math.sin(w.t * .55) > .86, up = rest ? 0 : Math.max(0, Math.sin(c)), T = t.T = t.C.clone().add(V3(.012, .070, .044 + up * .006)), G0 = t.C.clone().add(V3(.016, -.095, .056 + up * .034)), G = V(w, G0);
        return { R: grip('R', G, [.30, -.90, -.34], [.90, .18, -.35], 'ring', RING), L: grip('L', V(w, t.C.clone().add(V3(-.050, .018, .050))), [-.62, -.66, -.42], [-.30, .05, -1], 'cup', [.020, 0, -.100]) }; },
      put(w, t) { aim(t.K, held(w, 'R', RING), t.T, Z); } , end(t) { const k = t.K; if (!k.parent) return; k.position.copy(t.C).add(V3(.060, -.055, .0216)); k.rotation.set(0, Math.PI / 2, 1.2, 'ZYX'); } },
    dish: { m: ['plate', 'sponge'],
      hands(w, t) { const c = w.t * 3.6, P = t.P = V3(.030, -.365, .880), n = t.n = V3(-.30, .42, .86).normalize(), a = V3(1, 0, 0).addScaledVector(n, -n.x).normalize(), b = n.clone().cross(a), S = t.S = P.clone().addScaledVector(n, .030).addScaledVector(a, -.008 + Math.cos(c) * .024).addScaledVector(b, Math.sin(c) * .024);
        return { R: grip('R', S.clone().addScaledVector(n, .012), [.62, -.72, .06], n.clone().negate().toArray(), 'cup', [.030, 0, -.085]), L: grip('L', P.clone().addScaledVector(a, .018).addScaledVector(b, -.020).addScaledVector(n, -.020), [-.66, -.74, .04], [-.28, .36, .88], 'book', [.020, 0, -.095]) }; },
      put(w, t) { const q = w.root, k = (o, p, n) => { o.position.copy(q.localToWorld(p.clone())); o.quaternion.copy(q.quaternion).multiply(qB.setFromUnitVectors(Z, n)); }; k(t.o[0], t.P, t.n); k(t.o[1], t.S, t.n); } },
    pen: { m: ['pen'], init(w, t) { const p = near(w, /^i_pencil$/, .9); if (p) { t.m = ['pencil']; (t.hid = [p])[0].visible = false; } const g = near(w, /^i_ledger$/, .75); if (g && RAW.i_ledger_open) { (t.hid ??= []).push(g); g.visible = false; const o = t.book = model('i_ledger_open'), f = fwd(w); o.position.copy(g.position).setX(w.x + f.x * .46).setY(w.y + f.y * .46); o.rotation.z = rad(w.yaw); scene.add(o); } const q = w.root.localToWorld(V3(-.07, -.47, .80)); t.z = floorAt(q); },
      hands(w, t) { const a = (w.t * .22) % 1, s = Math.sin(w.t * 11), x = -.115 + Math.min(1, a * 1.25) * .075, T = t.T = w.root.localToWorld(V3(x + s * .003, -.465, 0)).setZ(t.z + .002 + (a > .8 ? .016 : .003 * Math.max(0, Math.cos(w.t * 11)))), G = V(w, T.clone().addScaledVector(V3(.16, -.34, -.92).normalize().applyQuaternion(w.root.quaternion), -.068));
        return { R: grip('R', G, [.46, -.66, -.46], [.52, .20, -.80], 'pinch', PIN), L: [.150, -.375, (t.z + .048 - w.z) / w.sc, [-.50, -.86, -.06], 0, [0, 0, -1], 'soft'] }; },
      put(w, t) { aim(t.o[0], held(w, 'R', PIN), t.T, fwd(w).negate()); } },
    mark: { m: ['pencil'], init(w, t) { const p = near(w, /^i_pencil$/, .9); if (p) (t.hid = [p])[0].visible = false; },
      hands() { return null; },
      put(w, t) { const G = held(w, 'R', PIN); aim(t.o[0], G, G.clone().add(fwd(w)).addScaledVector(Z, .45).addScaledVector(left(w), .30), Z); } },
    wash: { m: ['lump'],
      hands() { return null; },
      put(w, t) { const a = held(w, 'R', RING), b = held(w, 'L', RING), o = t.o[0]; o.position.copy(a).lerp(b, .5); o.position.z -= .016; o.rotation.set(.12 * Math.sin(w.t * 6), 0, Math.atan2(b.y - a.y, b.x - a.x)); } },
    rag: { m: ['lump__rag'], init(w, t) { t.z = groundZ(w.x, w.y); },
      hands(w, t) { const s = Math.sin(w.t * 4.6), z = (t.z + .034 - w.z - w.lf * w.sc) / w.sc; return { R: [-.075 + s * .085, -.455 - .020 * Math.cos(w.t * 4.6), z, [.10, -.92, -.20], 0, [0, -.1, -1], 'flat'], L: [.165, -.31, .690, [-.15, -.80, -.50], 0, [-.2, .6, -.7], 'soft'] }; },
      put(w, t) { const p = held(w, 'R', [.03, 0, -.075]), o = t.o[0]; o.position.set(p.x, p.y, t.z + .018).addScaledVector(fwd(w), -.012); o.rotation.z = rad(w.yaw) + .15 * Math.sin(w.t * 4.6); } },
    sand: { m: ['sand'], init(w, t) { const b = new THREE.Box3().setFromObject(PROPS.stool); t.C = b.getCenter(V3()).setZ(b.max.z); },
      hands(w, t) { const s = Math.sin(w.t * 5.2), T = t.T = t.C.clone().addScaledVector(fwd(w), -.005).addScaledVector(left(w), -.035 + s * .050), h = V(w, T.clone().setZ(T.z + .056)); return { R: [h.x, h.y + .075, h.z, [.06, -.97, -.16], 0, [0, -.15, -1], 'cup'], L: (q => [q.x, q.y + .080, q.z, [-.10, -.98, -.08], 0, [0, -.05, -1], 'flat'])(V(w, t.C.clone().addScaledVector(left(w), .105).setZ(t.C.z + .026))) }; },
      put(w, t) { const p = held(w, 'R', [.03, 0, -.085]), o = t.o[0]; o.position.set(p.x, p.y, t.C.z + .0005); o.rotation.z = rad(w.yaw); } },
  };
  /** 지금 몸짓에 맞는 것. 이미 든 것이 있거나 걷는 중이면 없음 */
  function kind(w) {
    const o = w.opt || {}, a = w.act; if (w.fresh || w.yawTo !== undefined || w.moving || w.held || w.arm || o.tool === 0) return ''; if (o.tool) return o.tool;
    if (a == 'cook') return o.pot ? 'soup' : Math.abs(w.y - .72) > .2 ? '' : w.x < -.3 ? PROPS.pan ? 'turn' : 'soup' : w.x < .2 ? 'chop' : 'dish';
    return a == 'measure' ? 'mark' : a == 'wash' ? 'wash' : a == 'floor' && o.write && !o.eat ? 'pen' : '';
  }
  function drop(w) { const t = w.tl; if (!t) return; t.o.forEach(o => o.removeFromParent()); t.book?.removeFromParent(); t.hid?.forEach(o => o.visible = true); KIND[t.k].end?.(t); w.tl = null; }
  return {
    drop, PIN,
    /** 오른손으로 숟가락이나 젓가락을 집음. G 쥔 자리, d 끝을 향한 쪽. 자루가 손등을 뚫지 않고 엄지와 검지 사이로 나감 */
    pinch(G, d) {      // 손 안에서 자루가 놓이는 쪽(손바닥, 새끼손가락, 손끝)을 정해 두고 그 쪽이 d 가 되게 손을 돌림
      const q = V3(.56, .50, .66).normalize(), a = V3(0, 0, 1).addScaledVector(q, -q.z).normalize(), b = q.clone().cross(a), u = V3(.5, -.95, .5); u.addScaledVector(d, -u.dot(d)).normalize(); const v = d.clone().cross(u).negate(), at = k => d.clone().multiplyScalar(q[k]).addScaledVector(u, a[k]).addScaledVector(v, b[k]).toArray();
      return grip('R', G, at('z'), at('x'), 'pinch', PIN);
    },
    /** 손 자리를 돌려줌. 없으면 undefined */
    hands(w) {
      const k = kind(w); if (w.tl && (w.tl.k != k || w.tl.opt != w.opt || w.tl.part != S.part)) drop(w); if (!k) return;
      if (!w.tl) { const t = w.tl = { k, m: KIND[k].m, o: [], opt: w.opt, part: S.part }; w.root.updateMatrixWorld(true); KIND[k].init?.(w, t); t.o = t.m.map(n => { const o = model('i_tl' + n, true); o.visible = false; scene.add(o); return o; }); }
      w.root.updateMatrixWorld(true); return KIND[k].hands(w, w.tl) || undefined;
    },
    place(w) { const t = w.tl; if (!t) return; w.root.updateMatrixWorld(true); KIND[t.k].put(w, t); for (const o of t.o) o.visible = true; },
  };
})();
