// 다녀왔습니다: 풀밭의 풀과 나무의 잎. 장소 모양의 색을 보고 풀빛 바닥에는 풀을, 잎 뭉치 겉에는 잎과 꽃잎을 심음
const LEAF = (() => {
  const OUT = { san: 1, sup: 1, jandi: 1, myo: 1, gyomun: 1 }, MADE = {}, M = new THREE.Matrix4(), Q = Q4(), Q2 = Q4(), UP = V3(0, 0, 1), P = V3(), N = V3(), SC = V3(), C_ = new THREE.Color(); let on = [];
  const rng = s => () => (s = Math.imul(s ^ s >>> 15, 1 | s) + 0x6D2B79F5 | 0, ((s ^ s >>> 14) >>> 0) / 4294967296);
  const geo = (p, c, ix, nz) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c.flatMap(v => [v, v, v]), 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(p.map((_, i) => i % 3 == 2 ? 1 : 0), 3)); g.setIndex(ix); return g; };
  const BLADE = (() => { const p = [], c = [], ix = []; for (let i = 0; i < 7; i++) { const a = i * 2.4, q = .018 + i * .007, x = Math.cos(a) * q, y = Math.sin(a) * q, w = .008, l = .066 + (i % 3) * .026, bx = Math.cos(a * 2.3) * .022, by = Math.sin(a * 2.3) * .022, n = p.length / 3; p.push(x - w, y, 0, x + w, y, 0, x + bx, y + by, l); c.push(.70, .70, 1.34); ix.push(n, n + 1, n + 2); } return geo(p, c, ix); })();
  const CARD = geo([-.030, 0, 0, -.012, -.019, .006, .016, -.018, .009, .034, 0, .012, .016, .018, .009, -.012, .019, .006], [.90, .98, 1.04, 1.10, 1.04, .98], [0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 5]);
  const isG = (r, g, b) => g > r * 1.03 && g > b * 1.3, isP = (r, g, b) => r > .55 && r > g * 1.10 && b > g * .98;
  /** 심을 자리 목록 L: [x,y,z, 방향 nx,ny,nz, 색 r,g,b, 크기] */
  function plant(L, g, key, R) {
    const m = new THREE.InstancedMesh(g, mat('lit', false, null, key), L.length); m.receiveShadow = key == 'grass'; m.frustumCulled = false; m.material.side = THREE.DoubleSide;
    L.forEach((q, i) => { N.set(q[3], q[4], q[5]); Q.setFromUnitVectors(UP, N); if (key == 'leaf') Q.multiply(Q2.setFromEuler(E_.set((R() - .5) * 1.15, (R() - .5) * 1.15, R() * 6.28))); else Q.multiply(Q2.setFromAxisAngle(UP, R() * 6.28)); m.setMatrixAt(i, M.compose(P.set(q[0], q[1], q[2]), Q, SC.setScalar(q[9]))); const v = .86 + R() * .26; m.setColorAt(i, C_.setRGB(q[6] * v * (.96 + R() * .08), q[7] * v, q[8] * v)); });
    m.userData.n = L.length; scene.add(m); return m;
  }
  /** 잎 뭉치의 겉은 짙게 눌러 잎 사이의 그늘이 되게 하고, 뭉치에 둘린 선은 지움 */
  function soft_(n, all) {
    const H = .12, on = new Set(), key = (x, y, z) => (Math.round(x / H) + 500) * 1e6 + (Math.round(y / H) + 500) * 1e3 + Math.round(z / H);
    for (const { g } of all) { const p = g.attributes.position.array, c = g.attributes.color; for (let i = 0; i < p.length / 3; i++) { const r = c.getX(i), q = c.getY(i), b = c.getZ(i); if (p[i * 3 + 2] > 1 && (isG(r, q, b) || isP(r, q, b))) { on.add(key(p[i * 3], p[i * 3 + 1], p[i * 3 + 2])); c.setXYZ(i, r * .74, q * .70, b * .76); } } c.needsUpdate = true; }
    for (const { g, k } of geos('w_' + n)) if (k == 'ink') { const p = g.attributes.position.array, ix = g.index.array; for (let t = 0; t < ix.length; t += 3) { let h = 0; for (let j = 0; j < 3; j++) { const v = ix[t + j] * 3; if (p[v + 2] > 1 && on.has(key(p[v], p[v + 1], p[v + 2]))) h++; } if (h > 1) ix[t + 1] = ix[t + 2] = ix[t]; } g.index.needsUpdate = true; }
  }
  function scan(n) {      // 장소 하나
    const R = rng(77), grass = [], leaf = [], gr = [], S_ = .1, busy_ = new Set(), all = geos('w_' + n).filter(q => q.k == 'lit');
    for (const { g } of all) {
      const p = g.attributes.position.array, c = g.attributes.color, ix = g.index.array, A = V3(), B = V3(), C = V3(), at = (v, i) => v.fromArray(p, i * 3);
      for (let t = 0; t < ix.length; t += 3) {
        at(A, ix[t]); at(B, ix[t + 1]); at(C, ix[t + 2]); const r = c.getX(ix[t]), gg = c.getY(ix[t]), b = c.getZ(ix[t]); N.crossVectors(P.subVectors(B, A), SC.subVectors(C, A)); const ar = N.length() / 2; if (ar < 1e-7) continue; N.multiplyScalar(.5 / ar);
        const zm = (A.z + B.z + C.z) / 3, green = isG(r, gg, b);
        if (n == 'myo' && green && zm > .01 && zm < .7 && N.z > .12 && ar > .0004) { gr.push([A.toArray(), B.toArray(), C.toArray(), N.toArray(), [r, gg, b], ar * 1.6, 1]); continue; }
        if (green && N.z > .93 && zm > -.3 && zm < .3 && ar > .002) { gr.push([A.toArray(), B.toArray(), C.toArray(), N.toArray(), [r, gg, b], ar]); continue; }
        if (zm > 1 && (green || isP(r, gg, b))) { if (ar > .08 || Math.max(Math.abs(N.x), Math.abs(N.y)) > .9995) continue; let k = ar * 900; k = Math.floor(k) + (R() < k % 1 ? 1 : 0); for (let i = 0; i < k; i++) { let u = R(), v = R(); if (u + v > 1) { u = 1 - u; v = 1 - v; } leaf.push([A.x + (B.x - A.x) * u + (C.x - A.x) * v, A.y + (B.y - A.y) * u + (C.y - A.y) * v, A.z + (B.z - A.z) * u + (C.z - A.z) * v, N.x, N.y, N.z, r, gg, b, .95 + R() * 1.15]); } continue; }
        if (Math.min(A.z, B.z, C.z) > .5 || Math.max(A.z, B.z, C.z) < -.04) continue;      // 땅에 놓인 다른 것이 차지한 칸
        const x0 = Math.floor(Math.min(A.x, B.x, C.x) / S_), x1 = Math.floor(Math.max(A.x, B.x, C.x) / S_), y0 = Math.floor(Math.min(A.y, B.y, C.y) / S_), y1 = Math.floor(Math.max(A.y, B.y, C.y) / S_), sm = (x1 - x0) * (y1 - y0) < 16, D = (B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y);
        for (let i = x0; i <= x1; i++) for (let j = y0; j <= y1; j++) { if (!sm) { if (Math.abs(D) < 1e-9) break; const x = (i + .5) * S_ - A.x, y = (j + .5) * S_ - A.y, u = (x * (C.y - A.y) - (C.x - A.x) * y) / D, v = ((B.x - A.x) * y - x * (B.y - A.y)) / D; if (u < -.01 || v < -.01 || u + v > 1.01) continue; } busy_.add(i * 10007 + j); }
      }
    }
    soft_(n, all);
    const tot = gr.reduce((a, q) => a + q[5], 0), den = Math.min(85, 15000 / Math.max(1, tot));
    for (const [A, B, C, n_, c, ar, up] of gr) { let k = ar * den; k = Math.floor(k) + (R() < k % 1 ? 1 : 0); for (let i = 0; i < k; i++) { let u = R(), v = R(); if (u + v > 1) { u = 1 - u; v = 1 - v; } const x = A[0] + (B[0] - A[0]) * u + (C[0] - A[0]) * v, y = A[1] + (B[1] - A[1]) * u + (C[1] - A[1]) * v, z = A[2] + (B[2] - A[2]) * u + (C[2] - A[2]) * v; if (n == 'myo' && (Math.abs(x) < .54 && Math.abs(y - .9) < 1.14 || Math.hypot((x - 2.30) / .64, (y - 1.15) / 1.02) < 1)) continue; if (!up && busy_.has(Math.floor(x / S_) * 10007 + Math.floor(y / S_)) || Math.abs(x) > 12) continue; grass.push([x, y, z - .004, ...n_, ...c, .75 + R() * .75]); } }
    // 차례를 섞어 두면 느린 기기에서 앞쪽 일부만 그려도 고르게 성김
    const mix = L => { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1));[L[i], L[j]] = [L[j], L[i]]; } return L; };
    return [grass.length && plant(mix(grass), BLADE, 'grass', R), leaf.length && plant(mix(leaf).slice(0, 42000), CARD, 'leaf', R)].filter(Boolean);
  }
  /** 먼 배경의 나무. k.leaf: [x,y,z,rx,ry,rz,색] */
  function far(L) {
    const R = rng(5), out = []; for (const [x, y, z, a, b, c, col] of L) { C_.set(col); const [r, g, bl] = [C_.r, C_.g, C_.b]; for (let i = 0; i < 520; i++) { const t = R() * 6.28, h = R() * 2 - 1, q = Math.sqrt(1 - h * h), X = Math.cos(t) * q, Y = Math.sin(t) * q; N.set(X / a, Y / b, h / c).normalize(); out.push([x + X * a, y + Y * b, z + h * c, N.x, N.y, N.z, r, g, bl, (1.35 + R() * 1.5) * Math.max(1, a / .6)]); } }
    return out.length ? plant(out, CARD, 'leaf', R) : null;
  }
  /** 봉분과 그 둘레에 입힌 풀. 장면이 바뀌면 치움 */
  function turf(X, Y, K) {
    const R = rng(41), L = [], c = [.36, .47, .19], { R: rr, hz } = MOUND;
    for (let i = 0; i < 5200; i++) { const a = R() * 6.2832, r = rr(a) * Math.sqrt(R()) * .995, x = Math.cos(a) * r, y = Math.sin(a) * r, z = hz(r, a), e = .02, X_ = x + e, Y_ = y + e, dx = (hz(Math.hypot(X_, y), Math.atan2(y, X_)) - z) / e, dy = (hz(Math.hypot(x, Y_), Math.atan2(Y_, x)) - z) / e; N.set(-dx * .8, -dy * .8, 1).normalize(); const v = .8 + R() * .45; L.push([X + x * K, Y + y * K, z * K - .006, N.x, N.y, N.z, c[0] * v, c[1] * v, c[2] * v, .45 + R() * .55]); }
    for (let i = 0; i < 4000; i++) { const x = -1.75 + R() * 4.8, y = -.75 + R() * 3.2, d = Math.hypot(x - X, y - Y); if (d < rr(Math.atan2(y - Y, x - X)) * K * .97 || !(x > -.7 && x < 3.05 && y > -.45 && y < 2.3 || d < 1.5)) continue; const v = .85 + R() * .4; L.push([x, y, -.004, 0, 0, 1, c[0] * v, c[1] * v, c[2] * v, .7 + R() * .75]); }
    const m = plant(L, BLADE, 'grass', R); m.userData.tmp = 1; on = [...on, m];
  }
  return {
    far, turf,
    show(era) { for (const m of on) { m.visible = false; if (m.userData.tmp) { m.removeFromParent(); m.dispose(); } } on = OUT[era] ? MADE[era] ??= PLACE[era].sets.flatMap(scan) : []; for (const m of on) m.visible = true; },
    /** 느린 기기에서는 성기게 */
    thin(o) { for (const m of on) m.count = Math.floor(m.userData.n * o); },
  };
})();
