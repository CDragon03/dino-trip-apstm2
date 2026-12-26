// 다녀왔습니다: 아버지의 눈에서 물건과 사람이 톱밥으로 흩어짐
const h3_ = (x, y, z) => { const f = v => v - Math.floor(v); x = f(x * .3183 + .1) * 17; y = f(y * .3183 + .1) * 17; z = f(z * .3183 + .1) * 17; return f(x * y * z * (x + y + z)); };
/** world.js 의 셰이더와 같은 무늬 */
const n3_ = (x, y, z) => { const a = Math.floor(x), b = Math.floor(y), c = Math.floor(z), s = v => v * v * (3 - 2 * v), u = s(x - a), v = s(y - b), w = s(z - c), e = (i, j) => lerp(h3_(a, b + i, c + j), h3_(a + 1, b + i, c + j), u); return lerp(lerp(e(0, 0), e(1, 0), v), lerp(e(0, 1), e(1, 1), v), w); };
const SAW = new THREE.Color('#d09a58'), LAMP_ = new THREE.Color('#fff0d8'), lit_ = new THREE.Color();
/** o: 그룹이나 인물(Who). s: 다 흩어지는 데 걸리는 초, n: 가루 수, from: 먼저 흩어지는 쪽, wind: 날리는 쪽. 끝나면 끝남. 바닥에 떨어진 가루는 장면이 끝날 때까지 남음 */
function crumble(o, { s = 3.4, n = 2600, from = [1, 0, .5], wind = [.55, -.05, .2], fall = .4, floor, back } = {}) {
  const who = o instanceof Who ? o : null, root = who ? who.root : o, M_ = []; root.updateMatrixWorld(true);
  root.traverse(m => { if (m.isMesh && m.visible && m.geometry.attributes.position) M_.push(m); }); if (opt.calm) { n = Math.round(n / 3); s *= 1.3; }
  const d = V3(...from).normalize().negate(), ink = m => m.material.color?.getHexString() == '4a3428', body = M_.filter(m => m.material.userData?.again && !ink(m)), tot = body.reduce((a, m) => a + m.geometry.attributes.position.count, 0), Pt = [], v = V3(); let lo = 1e9, hi = -1e9;
  for (const m of body) { const c = m.geometry.attributes.position.count, k = Math.ceil(n * c / tot); for (let i = 0; i < k; i++) { const j = Math.floor(Math.random() * c), a = m.geometry.attributes.color; m.getVertexPosition(j, v); v.applyMatrix4(m.matrixWorld); const e = v.dot(d); lo = Math.min(lo, e); hi = Math.max(hi, e); Pt.push({ p: v.clone(), c: a ? new THREE.Color(a.getX(j), a.getY(j), a.getZ(j)) : SAW.clone() }); } }
  const len = Math.max(.05, hi - lo), g = { p: { value: 1e-4 }, q: { value: new THREE.Vector4(d.x / len, d.y / len, d.z / len, lo / len) } }, gi = { p: { value: 1e-4 }, q: g.q }, was = M_.map(m => [m, m.material, m.castShadow]);
  for (const m of M_) if (m.material.userData?.again) m.material = m.material.userData.again(ink(m) ? gi : g);
  const z0 = floor ?? (who ? who.z : groundZ(root.position.x, root.position.y)) + .012, Z = Pt.map(({ p, c }) => ({ x: p.x, y: p.y, z: p.z, c, at: clamp((p.x * d.x + p.y * d.y + p.z * d.z - lo) / len, 0, 1) * .6 + n3_(p.x * 30, p.y * 30, p.z * 30) * .2 + n3_(p.x * 8, p.y * 8, p.z * 8) * .2, t: -1, k: rnd(.5, 1.5), a: rnd(0, 6), f: Math.random() < fall, w: rnd(.6, 1.5) }));
  const im = new THREE.InstancedMesh(new THREE.CircleGeometry(.0068, 5), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), Z.length), O = new THREE.Object3D(), col = new THREE.Color(); im.frustumCulled = false; O.scale.setScalar(0); O.updateMatrix(); Z.forEach((_, i) => { im.setMatrixAt(i, O.matrix); im.setColorAt(i, SAW); }); scene.add(im);
  const clean = () => { off(); im.removeFromParent(); im.geometry.dispose(); im.material.dispose(); for (const [m, a, c] of was) { if (m.material !== a) m.material.dispose(); m.material = a; m.castShadow = c; m.visible = true; } };
  if (back) { root.visible = true; g.p.value = gi.p.value = 1.2; for (const [m, a] of was) { m.castShadow = false; if (!a.userData?.again) m.visible = false; } }
  let t = 0, fin, over = 0; const done = new Promise(r => fin = r);
  const off = during(dt => {
    dt *= timeK; t += dt;
    if (back) {      // 떠돌던 가루가 제자리로 돌아와 모양이 됨
      if (over) return; const p = g.p.value = Math.max(1e-4, 1.02 - t / s), gl_ = U.glow.value; gi.p.value = p + .02; for (const [m, a] of was) if (!a.userData?.again) m.visible = p < .25;
      Z.forEach((q, i) => { const u = ((1.02 - q.at) * s - t) / (1.1 + q.w * .6), on_ = u > 0 && u < 1; O.position.set(q.x + (wind[0] * q.w * 1.7 + Math.sin(q.a + t * 1.6) * .14) * u, q.y + (wind[1] * q.w * 1.7 + Math.cos(q.a + t * 1.3) * .12) * u, q.z + (wind[2] * q.w * 1.7 - .25 * q.k) * u * u); O.rotation.set(q.a + u * 5, q.a * 2 + u * 4, q.a); O.scale.setScalar(on_ ? q.k * Math.min(1, (1 - u) * 5) : 0); O.updateMatrix(); im.setMatrixAt(i, O.matrix); im.setColorAt(i, col.copy(SAW).lerp(q.c, clamp(1 - u * 1.6, 0, 1)).multiply(gl_)); });
      im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; if (p <= 1e-4) { over = 1; clean(); fin(); } return;
    }
    const p = g.p.value = Math.min(1.02, 1e-4 + t / s); gi.p.value = p + Math.min(.14, p * 2);      // 윤곽선이 먼저 지워져야 속이 검게 비치지 않음 if (p > .55) for (const [m] of was) m.castShadow = false; for (const [m, a] of was) if (!a.userData?.again) m.visible = p < .35;
    if (over && t > s + 6) return; const gl_ = lit_.copy(U.glow.value).lerp(LAMP_, Math.min(1, Math.max(LAMPS.maru.intensity, LAMPS.an.intensity) / 10));
    Z.forEach((q, i) => {
      if (q.t < 0) { if (q.at > p) return; q.t = 0; } if (q.rest) return; q.t += dt; const e = Math.min(1, q.t / 1.1), life = q.f ? 9 : 2.4 + q.w * 1.6;
      q.x += (wind[0] * q.w * e + Math.sin(q.a + q.t * 2.1) * .11) * dt * (q.f ? .45 : 1); q.y += (wind[1] * q.w * e + Math.cos(q.a + q.t * 1.7) * .09) * dt; q.z += (q.f ? -.34 * e * q.w : wind[2] * q.w * e + Math.sin(q.a * 2 + q.t * 1.3) * .06) * dt;
      if (q.f && q.z <= z0) { q.z = z0; q.rest = 1; O.rotation.set(0, 0, q.a); } else O.rotation.set(q.a + q.t * 2.2, q.a * 2 + q.t * 1.6, q.a);
      O.position.set(q.x, q.y, q.z); O.scale.setScalar(q.k * (q.f ? 1 : clamp((life - q.t) / 1.2, 0, 1))); O.updateMatrix(); im.setMatrixAt(i, O.matrix); im.setColorAt(i, col.copy(q.c).lerp(SAW, Math.min(.85, .25 + q.t * .9)).multiply(gl_));
    });
    im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true;
    if (!over && p >= 1.02) { over = 1; if (who) who.hide(); else root.visible = false; fin(); }
  });
  tmp.push(() => { clean(); if (!who) root.visible = true; }); done.undo = clean; return done;
}
/** 톱밥이 모여 물건이나 사람이 됨 */
const gather = (o, q) => crumble(o, { ...q, back: 1 });
/** 이름이 글자째로 흩어짐. p: 세상의 자리 */
function unname(t, p, s = 2.6, back) {
  const e = el('div', 'unname' + (back ? ' back' : '')); [...tr(t)].forEach((c, i) => { const b = el('span', '', c == ' ' ? '\u00a0' : c); b.style.cssText = `--x:${rnd(2, 7).toFixed(1)}cqw;--y:${rnd(-4, 1.5).toFixed(1)}cqw;--r:${rnd(-70, 90).toFixed(0)}deg;animation-delay:${(.7 + i * .22 + rnd(0, .25)).toFixed(2)}s;animation-duration:${s}s`; e.append(b); }); $('#stage').append(e);
  const off = during(() => { const [x, y] = project(...p); e.style.left = clamp(x, .12, .88) * 100 + '%'; e.style.top = clamp(y, .1, .7) * 100 + '%'; }), end = () => { off(); e.remove(); }; tmp.push(end); return wait((s + 1.2) * 1000).then(end);
}
