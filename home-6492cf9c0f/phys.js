// 다녀왔습니다: 작은 물리. 구르고 튀는 것, 밟으면 날리는 낙엽과 꽃잎, 바람에 흔들리는 빨래, 매달린 것, 빗방울 자국, 눈 위의 발자국, 연기
const PHYS = (() => {
  const G = 9.8, dummy = new THREE.Object3D(), qR = Q4(), ax = V3(), cc = new THREE.Color();
  const home = () => !PLACE[era].box && era != 'gyeot', open_ = (x, y) => home() ? region(x, y) == 'yard' : !!PLACE[era].out;
  const walkers = () => PEOPLE.filter(p => p.on);
  /** 사람이 지난 순간부터 얼마나 움직였는지 */
  function speeds(dt) { for (const p of PEOPLE) { const f = p.on && p.px_ !== undefined && Math.hypot(p.x - p.px_, p.y - p.py_) < .4; p.vx_ = f ? (p.x - p.px_) / dt : 0; p.vy_ = f ? (p.y - p.py_) / dt : 0; p.px_ = p.x; p.py_ = p.y; } }
  // 바람: 이따금 한 번씩 세게 붊
  const wind = { x: .25, y: 0, g: 0, t: 4 }; function blow(dt) { wind.t -= dt; if (wind.t < 0) { wind.t = rnd(6, 13); wind.g = 1; } wind.g = Math.max(0, wind.g - dt * .45); const a = performance.now() / 1000; wind.x = (.22 + wind.g * 1.7) * (1 + .3 * Math.sin(a * 1.3)); wind.y = (.10 + wind.g * .5) * Math.sin(a * .7); }

  // ---------- 구르고 튀는 것 ----------
  const SHAPE = {
    ball: [.095, k => { FAR.blob(k, 0, 0, 0, .095, .095, .095, '#d9574a', .006); FAR.cyl(k, 0, 0, -.022, .0965, .044, '#f7f0de', 0, .0965, 24); }, .62],
    marble: [.024, k => FAR.blob(k, 0, 0, 0, .024, .024, .024, ['#5a9ab0', '#7fb06a', '#d9a24a'][n_++ % 3], .003), .45],
    gam: [.052, k => { FAR.blob(k, 0, 0, 0, .056, .056, .049, '#f08a24', .005); FAR.box(k, 0, 0, .044, .05, .05, .008, '#6f7a45', 0); }, .28],
    cone: [.036, k => { FAR.blob(k, 0, 0, 0, .032, .032, .042, '#8a5f40', .004); FAR.blob(k, 0, 0, -.008, .036, .036, .022, '#73503a', 0); }, .3],
    can: [.04, k => FAR.cyl(k, 0, 0, -.055, .038, .11, '#c4553a', .004, .038, 14), .4],
    chip: [.03, k => FAR.box(k, 0, 0, -.022, .075, .05, .044, '#e0b57c', .004), .25],
    yarn: [.075, k => { FAR.blob(k, 0, 0, 0, .075, .075, .075, '#c97f8a', .005); FAR.cyl(k, 0, 0, -.012, .077, .024, '#b06a76', 0, .077, 20); }, .15],
    gyul: [.04, k => { FAR.blob(k, 0, 0, 0, .042, .042, .037, '#f29a2e', .004); FAR.box(k, 0, 0, .034, .012, .012, .008, '#6f8a45', 0); }, .3],
  };
  let n_ = 0, B = [], hush = 0;
  /** 구르는 물건을 놓음. v: 처음 빠르기 */
  function loose(id, kind, x, y, z = 0, v = [0, 0, 0]) { const [r, make, e] = SHAPE[kind], k = FAR.kit(); make(k); take(id); const o = FAR.done(k); scene.add(o); PROPS[id] = o; const b = { id, o, kind, r, e, x, y, z: (z || groundZ(x, y)) + r, vx: v[0], vy: v[1], vz: v[2], still: 0 }; o.position.set(x, y, b.z); if (kind == 'chip') o.rotation.z = rnd(0, 6); else o.rotation.set(rnd(0, 6), rnd(0, 6), 0); B.push(b); return b; }
  const inBlock = (x, y, r) => blocks.find(q => x > q[0] - r && x < q[1] + r && y > q[2] - r && y < q[3] + r);
  function roll(dt) {
    hush -= dt; const W = walkers(); B = B.filter(b => PROPS[b.id] === b.o);
    for (const b of B) {
      for (const p of W) { const dx = b.x - p.x, dy = b.y - p.y, d = Math.hypot(dx, dy), R = .15 + b.r, sp = Math.hypot(p.vx_, p.vy_); if (d < R && b.z < p.z + .5) { const nx = d > .01 ? dx / d : 1, ny = d > .01 ? dy / d : 0; b.x = p.x + nx * R; b.y = p.y + ny * R; if (sp > .2) { const k = 1.15 + .25 * Math.random(); b.vx = p.vx_ * k + nx * .5; b.vy = p.vy_ * k + ny * .5; b.vz = Math.max(b.vz, sp * .32); if (hush < 0) { hush = .35; sfx('soft', .22); } } b.still = 0; } }
      if (b.still > .6) continue;
      for (let i = 0; i < 2; i++) {
        const h = dt / 2, ox = b.x, oy = b.y; b.vz -= G * h; b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h; const g = groundZ(b.x, b.y), Q = PLACE[era].box, hit = inBlock(b.x, b.y, b.r);
        if (hit || b.z - b.r < g - .1) { const fx = inBlock(ox, b.y, b.r) || b.z - b.r < groundZ(ox, b.y) - .1, fy = inBlock(b.x, oy, b.r) || b.z - b.r < groundZ(b.x, oy) - .1; if (!fx) { b.x = ox; b.vx *= -b.e; } else if (!fy) { b.y = oy; b.vy *= -b.e; } else { b.x = ox; b.y = oy; b.vx *= -b.e; b.vy *= -b.e; } }
        if (Q) { if (b.x < Q[0] || b.x > Q[1]) { b.x = clamp(b.x, Q[0], Q[1]); b.vx *= -b.e; } if (b.y < Q[2] || b.y > Q[3]) { b.y = clamp(b.y, Q[2], Q[3]); b.vy *= -b.e; } }
        const f = groundZ(b.x, b.y) + b.r; if (b.z < f) { b.z = f; if (b.vz < -.5) { b.vz *= -b.e; if (hush < 0 && b.vz > .7) { hush = .3; sfx('soft', .16); } } else b.vz = 0; const q = Math.exp(-h * (b.kind == 'chip' ? 5 : b.kind == 'can' ? 1.6 : 1.1)); b.vx *= q; b.vy *= q; }
      }
      for (const c of B) if (c != b) { const dx = c.x - b.x, dy = c.y - b.y, d = Math.hypot(dx, dy), R = b.r + c.r; if (d < R && d > 1e-4 && Math.abs(c.z - b.z) < R) { const nx = dx / d, ny = dy / d, u = (b.vx - c.vx) * nx + (b.vy - c.vy) * ny; b.x -= nx * (R - d) / 2; b.y -= ny * (R - d) / 2; c.x += nx * (R - d) / 2; c.y += ny * (R - d) / 2; if (u > 0) { const m = b.r ** 3, n = c.r ** 3, j = u * 1.7 / (1 / m + 1 / n); b.vx -= nx * j / m; b.vy -= ny * j / m; c.vx += nx * j / n; c.vy += ny * j / n; c.still = 0; b.hitAt = c.hitAt = 1; } } }
      const v = Math.hypot(b.vx, b.vy); if (v < .04 && Math.abs(b.vz) < .1) b.still += dt; else b.still = 0; if (v > .01) { ax.set(-b.vy / v, b.vx / v, 0); if (b.kind == 'chip') b.o.rotation.z += v * dt * 4; else b.o.quaternion.premultiply(qR.setFromAxisAngle(ax, v * dt / b.r)); }
      b.o.position.set(b.x, b.y, b.kind == 'chip' ? b.z - .008 : b.z);
    }
  }

  // ---------- 낙엽과 꽃잎 ----------
  let LT = null; const KIND = { leaf: ['#d98a3a', '#c4653a', '#b9a04a', '#a8553a'], petal: ['#f7d3da', '#f4c6cf', '#fbe6ea'] };
  function litter(kind, n, box) {
    LT?.m.removeFromParent(); LT?.m.geometry.dispose(); LT?.m.dispose(); LT = null; if (!kind) return; if (slow > 1) n >>= 1; const s = kind == 'leaf' ? 1 : .55, g = new THREE.BufferGeometry(), P = [0, -.062, .004, .034, 0, .012, 0, .062, .004, -.034, 0, .012, 0, 0, 0].map(v => v * s);
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Array(5).fill([0, 0, 1]).flat(), 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(Array(15).fill(1), 3)); g.setIndex([0, 1, 4, 1, 2, 4, 2, 3, 4, 3, 0, 4]);
    const mt = mat('lit', false, null, 'leaf'); mt.side = THREE.DoubleSide; const m = new THREE.InstancedMesh(g, mt, n); m.frustumCulled = false; m.receiveShadow = true; scene.add(m);
    const p = Array.from({ length: n }, (_, i) => { let x, y, t = 0; do { x = rnd(box[0], box[1]); y = rnd(box[2], box[3]); } while ((!open_(x, y) || inBlock(x, y, .03)) && ++t < 20); m.setColorAt(i, cc.set(KIND[kind][i % KIND[kind].length])); return { x, y, z: groundZ(x, y) + .012 + i * 2e-5, a: rnd(0, 6), b: 0, c: 0, vx: 0, vy: 0, vz: 0, fly: 0, dirty: 1 }; }); LT = { m, p, kind, box, next: 0 };
  }
  const toss = (q, vx, vy, vz) => { q.vx = vx; q.vy = vy; q.vz = vz; q.fly = 1; };
  function leaves(dt) {
    if (!LT) return; const W = walkers().filter(p => Math.hypot(p.vx_, p.vy_) > .3), light = LT.kind == 'petal' ? .8 : 1; let ch = 0;
    LT.p.forEach((q, i) => {
      if (!q.fly) { for (const p of W) { const dx = q.x - p.x, dy = q.y - p.y; if (dx * dx + dy * dy < .085 && Math.random() < dt * 16) { const s = Math.hypot(p.vx_, p.vy_); toss(q, p.vx_ * .55 + rnd(-.4, .4), p.vy_ * .55 + rnd(-.4, .4), rnd(.4, .8) + s * .28); } } if (!q.fly && wind.g > .7 && Math.random() < dt * .5) toss(q, wind.x * .8, wind.y, rnd(.25, .7)); }
      if (q.fly) {
        const k = Math.exp(-dt * 2.2); q.vx = wind.x * .55 + (q.vx - wind.x * .55) * k; q.vy = wind.y * .5 + (q.vy - wind.y * .5) * k; q.vz = Math.max(q.vz - G * .32 * dt, -.55 * light); q.b += dt * 5.2; q.c += dt * 3.6; q.a += dt * 1.4; q.x += (q.vx + Math.sin(q.b) * .22) * dt; q.y += (q.vy + Math.cos(q.c) * .16) * dt; q.z += q.vz * dt;
        const e = LT.box; if (q.x < e[0]) q.x = e[1]; if (q.x > e[1]) q.x = e[0]; if (q.y < e[2] || q.y > e[3] || home() && region(q.x, q.y) != 'yard') { q.y = clamp(q.y, e[2], e[3]); q.vy *= -.5; if (home() && region(q.x, q.y) != 'yard') q.y -= dt * 2; }
        const g = groundZ(q.x, q.y) + .012 + i * 2e-5; if (q.z < g && q.vz < 0) { q.z = g; q.fly = 0; q.b = q.c = 0; } q.dirty = 1;
      }
      if (q.dirty) { dummy.position.set(q.x, q.y, q.z); dummy.rotation.set(q.fly ? Math.sin(q.b) * 1.1 : .08 * Math.sin(q.a * 9), q.fly ? Math.sin(q.c) * 1.1 : .08 * Math.cos(q.a * 7), q.a); dummy.scale.setScalar(1); dummy.updateMatrix(); LT.m.setMatrixAt(i, dummy.matrix); q.dirty = 0; ch = 1; }
    }); if (ch) LT.m.instanceMatrix.needsUpdate = true;
  }
  /** 하늘에서 떨어지던 잎이 땅에 닿으면 그 자리에 쌓임. 오래된 것부터 자리를 옮김 */
  function land(x, y, kind) { if (LT?.kind != kind || !open_(x, y) || x < LT.box[0] || x > LT.box[1] || y < LT.box[2] || y > LT.box[3]) return; const q = LT.p[LT.next++ % LT.p.length]; if (q.fly || hero && Math.hypot(q.x - hero.x, q.y - hero.y) < 5) return; q.x = x; q.y = y; q.z = groundZ(x, y) + .012; q.a = rnd(0, 6); q.dirty = 1; }

  // ---------- 바람에 흔들리는 천 ----------
  let CL = []; const lineZ = x => 1.50 - .14 * (1 - ((x - .9) / 1.85 - 1) ** 2);
  /** 빨랫줄에 천을 걺. shirt: 소매가 있는 옷 */
  function cloth(x0, w, h, c, o = {}) {
    const nx = o.shirt ? 10 : 7, ny = o.shirt ? 8 : 7, P = [], on = (i, j) => !o.shirt || i > 1 && i < nx - 2 || j < 4, at = (i, j) => j * nx + i;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = x0 + w * (i / (nx - 1) - .5) + (o.shirt && (i < 2 || i > nx - 3) ? (i < 2 ? .02 : -.02) * j : 0), z = lineZ(x) - .012 - h * j / (ny - 1); P.push({ x, y: -6.2 + rnd(-.01, .01), z, ox: x, oy: -6.2, oz: z, pin: j == 0 && (o.shirt ? i > 1 && i < nx - 2 : 1), on: on(i, j) }); }
    const L_ = [], F = [], E = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { if (!on(i, j)) continue; const a = at(i, j), add = (b, k = 1) => L_.push([a, b, Math.hypot(P[a].x - P[b].x, P[a].z - P[b].z), k]); if (i + 1 < nx && on(i + 1, j)) add(at(i + 1, j)); if (j + 1 < ny && on(i, j + 1)) add(at(i, j + 1)); if (i + 1 < nx && j + 1 < ny && on(i + 1, j + 1) && on(i + 1, j) && on(i, j + 1)) { add(at(i + 1, j + 1), .4); F.push(a, at(i, j + 1), at(i + 1, j), at(i + 1, j), at(i, j + 1), at(i + 1, j + 1)); } if (i + 2 < nx && on(i + 2, j)) add(at(i + 2, j), .25); }
    const cell = (i, j) => i >= 0 && j >= 0 && i + 1 < nx && j + 1 < ny && on(i, j) && on(i + 1, j) && on(i, j + 1) && on(i + 1, j + 1); for (let j = -1; j < ny; j++) for (let i = -1; i < nx; i++) { if (cell(i, j) != cell(i, j - 1) && i >= 0 && i + 1 < nx && j >= 0) E.push(at(i, j), at(i + 1, j)); if (cell(i, j) != cell(i - 1, j) && j >= 0 && j + 1 < ny && i >= 0) E.push(at(i, j), at(i, j + 1)); }
    const g = new THREE.BufferGeometry(), pa = new THREE.BufferAttribute(new Float32Array(P.length * 3), 3), K = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { cc.set(o.stripe && i % 3 == 1 ? o.stripe : c); K.push(cc.r, cc.g, cc.b); } g.setAttribute('position', pa); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(F);
    const mt = mat('lit', false, null, 'cloth'); mt.side = THREE.DoubleSide; const grp = new THREE.Group(), m = new THREE.Mesh(g, mt), eg = new THREE.BufferGeometry(); eg.setAttribute('position', pa); eg.setIndex(E); const ln = new THREE.LineSegments(eg, new THREE.LineBasicMaterial({ color: '#4a3428' })); m.castShadow = m.receiveShadow = true; m.frustumCulled = ln.frustumCulled = false; grp.add(m, ln);
    const pegs = [], kt = FAR.kit(); for (const t of o.shirt ? [-.18, .18] : [-.42, .42]) FAR.box(kt, x0 + w * t, -6.2, lineZ(x0 + w * t) - .05, .022, .04, .08, '#d9a24a', .004); grp.add(FAR.done(kt));
    if (o.buttons) for (let j = 1; j < 6; j++) { const b = new THREE.Mesh(new THREE.CircleGeometry(.0135, 10), new THREE.MeshBasicMaterial({ color: o.buttons[(j - 1) % o.buttons.length], side: THREE.DoubleSide })); b.rotation.x = Math.PI / 2; grp.add(b); pegs.push([b, at(4, j), at(5, j)]); }
    scene.add(grp); const q = { grp, g, pa, P, L: L_, pegs }; CL.push(q); for (let i = 0; i < 50; i++) sway(q, 1 / 60, []); return q;
  }
  function sway(c, dt, W) {
    const w = performance.now() / 1000, D = .985; for (const p of c.P) { if (p.pin || !p.on) continue; const vx = (p.x - p.ox) * D, vy = (p.y - p.oy) * D, vz = (p.z - p.oz) * D; p.ox = p.x; p.oy = p.y; p.oz = p.z; const u = Math.sin(w * 2.1 + p.x * 3 + p.z * 2) * .6 + Math.sin(w * 3.7 + p.x * 5) * .4; p.x += vx + wind.x * .10 * u * dt * dt; p.y += vy + (wind.x * (.55 + u * .9) + wind.y) * dt * dt * 2.2; p.z += vz - G * dt * dt;
      for (const h of W) { const dx = p.x - h.x, dy = p.y - h.y, d = Math.hypot(dx, dy); if (d < .2 && p.z < h.z + h.sc * 1.6) { const k = (.2 - d) / (d || 1); p.x += dx * k; p.y += (Math.abs(dy) < .01 ? .02 : dy) * k; } } }
    for (let i = 0; i < (slow > 1 ? 2 : 4); i++) for (const [a, b, l, k] of c.L) { const p = c.P[a], q = c.P[b], dx = q.x - p.x, dy = q.y - p.y, dz = q.z - p.z, d = Math.hypot(dx, dy, dz) || 1, e = (d - l) / d * k * (p.pin || q.pin ? 1 : .5); if (!p.pin) { p.x += dx * e; p.y += dy * e; p.z += dz * e; } if (!q.pin) { q.x -= dx * e; q.y -= dy * e; q.z -= dz * e; } }
  }
  function cloths(dt) { if (!CL.length || Math.abs(C.t.x - 2.7) > 9) return; const W = walkers().filter(p => Math.abs(p.y + 6.2) < .6); for (const c of CL) { sway(c, Math.min(dt, 1 / 40), W); c.P.forEach((p, i) => c.pa.setXYZ(i, p.x, p.y, p.z)); c.pa.needsUpdate = true; c.g.computeVertexNormals(); for (const [b, i, j] of c.pegs) { const p = c.P[i], q = c.P[j]; b.position.set((p.x + q.x) / 2, (p.y + q.y) / 2 - .008, (p.z + q.z) / 2); } } }

  // ---------- 매달린 것 ----------
  const HANG = { i_mobile: .33 };
  function hang(dt) {
    for (const k in PROPS) { const o = PROPS[k], top = HANG[o.name]; if (!top) continue; const s = o.sw ??= (() => { for (const c of o.children) c.position.z -= top; o.position.z += top * o.scale.z; return { a: 0, b: 0, va: 0, vb: 0, t: 0, vt: 0, y: o.rotation.z }; })();
      for (const p of walkers()) { const d = Math.hypot(p.x - o.position.x, p.y - o.position.y), v = Math.hypot(p.vx_ || 0, p.vy_ || 0); if (d < .8 && v > .3) { s.va += p.vy_ * dt * .8; s.vb += p.vx_ * dt * .8; s.vt += dt * .8; } }
      s.va += (-12 * s.a - .5 * s.va + .05 * Math.sin(performance.now() / 900)) * dt; s.vb += (-12 * s.b - .5 * s.vb) * dt; s.vt += (-.5 * s.t - .25 * s.vt) * dt; s.a += s.va * dt; s.b += s.vb * dt; s.t += s.vt * dt; o.rotation.set(s.a, s.b, s.y + s.t); }
  }
  /** 손으로 툭 건드림 */
  const nudge = (id, k = 1) => { const s = PROPS[id]?.sw; if (s) { s.va += .9 * k; s.vb += .5 * k; s.vt += 2.4 * k; } };

  // ---------- 빗방울 자국, 발자국 ----------
  let RP = null, FP = null; const flat = (g, c, op, n) => { const m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false }), n); m.frustumCulled = false; m.count = n; dummy.scale.setScalar(0); dummy.updateMatrix(); for (let i = 0; i < n; i++) m.setMatrixAt(i, dummy.matrix); scene.add(m); return m; };
  function rain(dt) {
    const on = WX.kind == 'rain'; if (!on) { if (RP) { RP.m.removeFromParent(); RP = null; } return; }
    RP ??= { m: flat(new THREE.RingGeometry(.82, 1, 18), '#f4fafc', .55, 90), p: Array.from({ length: 90 }, () => ({ t: rnd(0, 1), x: 0, y: 0, s: 0 })), i: 0 };
    RP.p.forEach((q, i) => { q.t += dt * (q.big ? 1.5 : 2.4); if (q.t > 1) { q.t = 0; q.big = 0; q.x = C.t.x + rnd(-6, 6); q.y = C.t.y + rnd(-4, 5); q.s = open_(q.x, q.y) && !inBlock(q.x, q.y, 0) ? rnd(.04, .10) : 0; } dummy.position.set(q.x, q.y, groundZ(q.x, q.y) + .014); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(q.s * Math.sqrt(q.t) * (1 - Math.max(0, q.t - .8) * 5)); dummy.updateMatrix(); RP.m.setMatrixAt(i, dummy.matrix); }); RP.m.instanceMatrix.needsUpdate = true;
  }
  const SNOW = { e25: 1, e97: 1 };
  function tracks() {
    if (!SNOW[era]) { if (FP) { FP.m.removeFromParent(); FP = null; } return; }
    FP ??= { m: flat(new THREE.CircleGeometry(1, 14), '#8797b6', .72, 160), i: 0 };
    for (const p of walkers()) { if (!p.moving || region(p.x, p.y) != 'yard') { p.st_ = undefined; continue; } const n = Math.floor(p.phase / Math.PI); if (p.st_ === n) continue; const f = p.st_ !== undefined; p.st_ = n; if (!f) continue; const a = rad(p.yaw), s = (n % 2 ? 1 : -1) * .062 * p.sc; dummy.position.set(p.x + Math.cos(a) * s, p.y + Math.sin(a) * s, FAR.snowZ(p.x, p.y) + .007); dummy.rotation.set(0, 0, a); dummy.scale.set(.042 * p.sc, .088 * p.sc, 1); dummy.updateMatrix(); FP.m.setMatrixAt(FP.i++ % 160, dummy.matrix); FP.m.instanceMatrix.needsUpdate = true; }
  }
  function splash(w) { if (RP && open_(w.x, w.y)) for (let i = 0; i < 2; i++) { const q = RP.p[RP.i++ % 90]; q.t = i * .2; q.big = 1; q.x = w.x + rnd(-.04, .04); q.y = w.y + rnd(-.04, .04); q.s = .2 - i * .07; } }

  // ---------- 향 연기와 국의 김 ----------
  let SM = null; const RISE = { i_incense: [0, 0, .16, 1], i_soup: [0, 0, .08, .75], i_bap: [0, 0, .06, .6], i_coil: [-.044, .025, .035, .7, .45] };
  function smoke(dt) {
    const E = []; for (const k in PROPS) { const o = PROPS[k], r = RISE[o.name]; if (r) E.push([o.position.x + r[0], o.position.y + r[1], o.position.z + r[2] * o.scale.z, r[3], r[4]]); } if (era.startsWith('binso') && !noInc(J().rite)) E.push([-2.1, .8, .52, 1]);
    if (!E.length) { if (SM) SM.m.visible = false; return; }
    const N = 72; if (!SM) { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); SM = { m: flat(new THREE.PlaneGeometry(2, 2), '#ffffff', .20, N), p: Array.from({ length: N }, () => ({ t: Math.random() })) }; SM.m.material.map = new THREE.CanvasTexture(c); } SM.m.visible = true; const W = walkers();
    SM.p.forEach((q, i) => { const e = E[i % E.length]; q.t += dt * .34; if (q.t > 1 || q.x === undefined || Math.abs(q.x - e[0]) > 1.5 || Math.abs(q.y - e[1]) > 1.5) { q.t = q.x === undefined ? q.t % 1 : 0; q.x = e[0]; q.y = e[1]; q.z = e[2] + q.t * .5; q.vx = q.vy = 0; }
      const a = performance.now() / 1000; q.vx += (Math.sin(a * 1.1 + q.z * 6) * .5 * q.t * q.t - q.vx * 1.4) * dt; q.vy += (Math.cos(a * .8 + q.z * 5) * .10 * q.t - q.vy * 1.4) * dt; for (const p of W) { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < .7) { q.vx += p.vx_ * dt * .9; q.vy += p.vy_ * dt * .9; } }
      q.x += q.vx * dt; q.y += q.vy * dt; q.z += dt * .20 * e[3]; dummy.position.set(q.x, q.y, q.z); dummy.quaternion.copy(cam.quaternion); dummy.scale.setScalar((.016 + q.t * .055) * (q.t > .75 ? (1 - q.t) * 4 : 1) * (e[4] ? i % 3 ? 0 : e[4] : 1)); dummy.updateMatrix(); SM.m.setMatrixAt(i, dummy.matrix); }); SM.m.instanceMatrix.needsUpdate = true;
  }

  // ---------- 장소마다 놓아 둠 ----------
  const YARD = [-9.3, 9, -7.9, -2.75], some = (kind, n, x, y, dx, dy, z) => { for (let i = 0; i < n; i++) loose('ph_' + kind + i, kind, x + rnd(-dx, dx), y + rnd(-dy, dy), z); };
  const SET = {
    e79: () => { some('chip', 6, 5.6, -1.1, 1.8, .6); for (let i = 0; i < 4; i++) cloth(1.35 + i * .72, .46, .62, '#fbf7ec'); },      // 1979년: 삶아 넌 기저귀
    e80: () => { litter('petal', 90, YARD); cloth(1.5, .5, .62, '#dfe3e6'); cloth(2.4, .44, .5, '#f3d9b0'); cloth(3.6, .6, .55, '#d98a7c'); },
    e86: () => { litter('leaf', 110, YARD); loose('ph_ball', 'ball', -6.3, -6.7); some('marble', 7, -3.3, -7.0, .35, .25); some('chip', 6, 5.6, -1.1, 1.8, .6); cloth(1.5, .5, .62, '#dfe3e6', { shirt: 1 }); cloth(2.25, .42, .55, '#6d7f92'); cloth(3.95, .44, .62, '#d98a7c'); },
    e87: () => { loose('ph_ball', 'ball', -6.3, -6.7); some('marble', 7, -3.3, -7.0, .35, .25); some('chip', 6, 5.6, -1.1, 1.8, .6); cloth(1.5, .5, .62, '#eceee9', { shirt: 1 }); cloth(2.3, .42, .50, '#6d86a6'); cloth(3.6, .46, .60, '#e9d9a8', { shirt: 1 }); },
    e14: () => { some('chip', 3, 5.6, -1.1, 1.8, .6); cloth(1.6, .5, .6, '#dfe3e6', { shirt: 1 }); cloth(2.5, .44, .55, '#c9b7a0'); },
    e91: () => some('chip', 6, 5.6, -1.1, 1.8, .6), e97: () => some('chip', 5, 5.6, -1.1, 1.8, .6),
    e06: () => { litter('petal', 80, YARD); some('chip', 4, 5.6, -1.1, 1.8, .6); cloth(1.5, .5, .6, '#dfe3e6', { shirt: 1 }); cloth(2.4, .44, .55, '#8f9f7a'); cloth(3.6, .6, .5, '#e6c9a0', { stripe: '#c98a7a' }); },
    e23: () => { litter('leaf', 150, YARD); some('gam', 6, -5.2, -5.9, 1.2, .8); const b = ['#c4553a', '#3f6f8c', '#f1e3b8', '#4a3a34', '#7fa45c']; ['#dfe3e6', '#c9742c', '#8fa0b0', '#cdb48a'].forEach((c, i) => cloth(1.36 + i * .74, .60, .58, c, { shirt: 1, buttons: b.slice(i).concat(b) })); },
    san: () => { litter('petal', 130, [-10, 10, -1.7, 4]); loose('ph_ball', 'ball', 3.4, .3); some('cone', 4, -4, .3, 3, .3); },
    sup: () => { litter('leaf', 80, [-9, 9, -3.4, 3]); some('cone', 9, 0, -1.2, 7, 1); }, gyomun: () => some('can', 1, 1.6, .2, .5, .3), jandi: () => some('cone', 3, -3, -1.4, 4, .4), myo: () => some('cone', 5, 0, -1.6, 6, .6),
  };
  function reset() { B = []; litter(); for (const c of CL) { c.grp.removeFromParent(); c.g.dispose(); } CL = []; if (FP) { FP.m.removeFromParent(); FP = null; } n_ = 0; SET[era]?.(); }
  return { loose, nudge, land, litter, cloth, reset, splash, wind, get bodies() { return B; }, get leaves() { return LT?.p || []; }, toss, step(dt) { if (dt <= 0) return; speeds(dt); blow(dt); roll(dt); leaves(dt); cloths(dt); hang(dt); rain(dt); tracks(); smoke(dt); } };
})();
