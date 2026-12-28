// 포대기에 싸인 갓난아기. 예전 모형은 둥근 덩어리에 얼굴만 붙어 있어 새로 만듦.
// 등을 대고 누운 자리: 머리 +x, 얼굴 +z. sign.js 의 bare 가 i_baby 를 읽을 때 부름
function baby_() {
  const V = (...a) => new THREE.Vector3(...a), L = [], G = [], ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const col = c => { const q = new THREE.Color(c); return [q.r, q.g, q.b]; }, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const CLOTH = col('#f3e6cd'), FOLD = col('#d8c4a2'), HEM = col('#9fbccb'), SKIN = col('#f7cdac'), PINK = col('#ee9f88'), HAIR = col('#3a2f2c');
  /** 면 하나. f(u,v) 자리, c 색(값이나 함수), ink 테두리 굵기(0이면 없음), back 안쪽 면 */
  const skin = (f, nu, nv, c, { ink = .0026, back = 0, to = L } = {}) => {
    const P = [], N = [], C = [], I = [], e = .002; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const u = Math.min(1 - e, Math.max(e, i / nu)), v = j / nv, p = f(i / nu, v), n = f(u + e, v).sub(f(u - e, v)).cross(f(u, v + e).sub(f(u, v - e))).normalize();
      P.push(p.x, p.y, p.z); N.push(n.x, n.y, n.z); C.push(...(typeof c == 'function' ? c(i / nu, v, p) : c)); if (i && j) { const a = (i - 1) * (nv + 1) + j - 1, b = a + nv + 1; I.push(a, b, b + 1, a, b + 1, a + 1); }
    }
    let q = 0, m = [0, 0, 0], n = P.length; for (let i = 0; i < n; i++) m[i % 3] += P[i] * 3 / n; for (let i = 0; i < n; i++) q += (P[i] - m[i % 3]) * N[i];   // 면이 바깥을 보게 맞춤
    if (q < 0 != !!back) { for (let i = 0; i < n; i++) N[i] = -N[i]; for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]]; }
    to.push({ P, N, C, I, ink });
  };
  /** 가는 줄(포대기 단, 눈, 입) */
  const line = (pts, r, c, { ink = 0, to = L } = {}) => { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 5, r, 8), n = g.attributes.position.count, o = { P: [...g.attributes.position.array], N: [...g.attributes.normal.array], C: [], I: [...g.index.array], ink }; for (let i = 0; i < n; i++) o.C.push(...c); to.push(o); for (const p of [pts[0], pts.at(-1)]) ball(p, [r, r, r], c, { ink, to, n: 6 }); };
  const ball = (p, r, c, { n = 14, ...o } = {}) => skin((u, v) => { const a = u * Math.PI, b = v * Math.PI * 2; return V(p.x + r[0] * Math.sin(a) * Math.cos(b), p.y + r[1] * Math.sin(a) * Math.sin(b), p.z - r[2] * Math.cos(a)); }, n, n * 2, c, o);
  // 몸: 발치가 좁고 엉덩이와 가슴이 도톰함. 한쪽 자락이 비스듬히 겹침
  const edge = u => .16 + .36 * u, wrap = (u, v) => { let d = ((v - edge(u)) % 1 + 1) % 1; return .0075 * ss(0, .012, d) * (1 - ss(.10, .62, d)); };
  const body = (u, v, g = 0) => { const a = v * Math.PI * 2, x = -.225 + .335 * (1 - Math.cos(u * Math.PI)) / 2, R = Math.pow(Math.max(0, Math.sin(u * Math.PI)), .62) * (.060 + .030 * ss(.10, .62, u)), cr = .0022 * Math.sin(a * 3 + u * 9) * ss(.15, .4, u) * (1 - ss(.6, .9, u)), r = R + (wrap(u, v) + cr) * ss(0, .16, u) * (1 - ss(.84, 1, u)) + g; return V(x, Math.cos(a) * r * 1.04, Math.sin(a) * r * .96 + .055 * (u - .55) ** 2); };
  skin((u, v) => body(u, -v), 44, 72, (u, v) => { const d = ((-v - edge(u)) % 1 + 2) % 1; return mix(CLOTH, FOLD, .55 * ss(.90, 1, d)); });
  line(Array.from({ length: 13 }, (_, i) => { const u = .10 + .76 * i / 12; return body(u, edge(u) + .012, .0004); }), .0026, HEM);
  for (const [u0, u1, v0, v1] of [[.22, .52, .335, .420], [.30, .66, .400, .515], [.16, .40, .270, .325], [.44, .74, .520, .600], [.58, .80, .200, .285]]) line(Array.from({ length: 7 }, (_, i) => { const t = i / 6, u = u0 + (u1 - u0) * t; return body(u, v0 + (v1 - v0) * t + .012 * Math.sin(t * Math.PI), -.0004); }), .0013, FOLD);   // 천이 당겨진 주름
  // 머리
  const H = V(.142, 0, .026), r0 = .069, at = (up, side, r = r0) => { const x = up, y = side, z = Math.sqrt(Math.max(0, 1 - x * x - y * y)); return V(H.x + x * r, H.y + y * r, H.z + z * r); };
  const cheek = d => Math.max(0, 1 - Math.hypot(d.x + .34, Math.abs(d.y) - .47, d.z - .80) / .52);
  skin((u, v) => { const a = u * Math.PI, b = v * Math.PI * 2, d = V(Math.sin(a) * Math.cos(b), Math.sin(a) * Math.sin(b), -Math.cos(a)), q = cheek(d); return V(H.x + d.x * r0 * 1.02, H.y + d.y * r0, H.z + d.z * r0).addScaledVector(d, q * q * .008); }, 34, 48, (u, v, p) => { const d = p.clone().sub(H).normalize(), q = cheek(d); return mix(SKIN, PINK, .62 * ss(.25, .85, q)); });
  // 배냇머리: 정수리에서 이마로 얇게
  const ax = V(.90, 0, .12).normalize(), a1 = V(0, 1, 0), a2 = V().crossVectors(ax, a1);
  skin((u, v) => { const b = v * Math.PI * 2, w = (55 + 4 * Math.sin(b * 2 + .8) + 2.2 * Math.sin(b * 7)) * Math.PI / 180 * u, d = ax.clone().multiplyScalar(Math.cos(w)).addScaledVector(a1, Math.sin(w) * Math.cos(b)).addScaledVector(a2, Math.sin(w) * Math.sin(b)); return H.clone().addScaledVector(d, r0 + .0045 * (1 - u ** 4)); }, 14, 64, HAIR, { ink: 0 });
  // 포대기 모자: 뒤통수와 옆을 감싸고 얼굴은 열림
  const bx = V(.30, 0, -1).normalize(), b2 = V().crossVectors(bx, a1), hood = (u, v, r) => { const b = v * Math.PI * 2, w = u * (104 + 6 * Math.cos(b * 2)) * Math.PI / 180, d = bx.clone().multiplyScalar(Math.cos(w)).addScaledVector(a1, Math.sin(w) * Math.cos(b)).addScaledVector(b2, Math.sin(w) * Math.sin(b)); return H.clone().addScaledVector(d, r + .0016 * Math.sin(b * 7) * u); };
  skin((u, v) => hood(u, v, .084), 22, 56, CLOTH); skin((u, v) => hood(u, v, .079), 22, 56, FOLD, { back: 1, ink: 0 });
  line(Array.from({ length: 41 }, (_, i) => hood(1, i / 40, .0815)), .0042, HEM, { ink: .0018 });
  // 감은 눈, 코, 입
  const EYE = col('#4a3428'), LIP = col('#c9705f');
  for (const s of [-1, 1]) line([[-.10, .20], [-.155, .27], [-.175, .36], [-.155, .45], [-.10, .52]].map(([a, b]) => at(a, s * b, r0 + .0012)), .0016, EYE, { to: G });
  ball(at(-.30, 0, r0 + .001), [.0075, .0085, .0065], mix(SKIN, PINK, .35), { ink: 0, n: 10 });
  line([[-.50, -.12], [-.535, 0], [-.50, .12]].map(([a, b]) => at(a, b, r0 + .0024)), .0021, LIP, { to: G });
  // 포대기 밖으로 나온 주먹
  const F = V(.050, -.022, .088); ball(F, [.0165, .0185, .0125], SKIN, { n: 14, ink: .002 }); for (let i = 0; i < 4; i++) { const y = F.y - .0125 + i * .0082; line([V(F.x + .004, y, F.z + .0115), V(F.x + .0135, y, F.z + .0095), V(F.x + .0175, y, F.z + .0005)], .0043, mix(SKIN, PINK, .10 + .10 * (i % 2)), { ink: .0009 }); }
  line([V(F.x - .004, F.y - .0165, F.z + .006), V(F.x + .006, F.y - .0190, F.z + .0095), V(F.x + .0135, F.y - .0130, F.z + .0135)], .0046, SKIN, { ink: .0009 });
  const pack = (Q, ink) => { const P = [], N = [], C = [], I = []; for (const q of Q) { if (ink && !q.ink) continue; const o = P.length / 3; for (let i = 0; i < q.P.length; i++) { P.push(q.P[i] + (ink ? q.N[i] * q.ink : 0)); N.push(q.N[i]); } C.push(...q.C); for (let i = 0; i < q.I.length; i += 3) ink ? I.push(o + q.I[i], o + q.I[i + 2], o + q.I[i + 1]) : I.push(o + q.I[i], o + q.I[i + 1], o + q.I[i + 2]); }
    const g = new THREE.BufferGeometry(), a = (k, x) => g.setAttribute(k, new THREE.Float32BufferAttribute(x, 3)); a('position', P); a('normal', N); a('color', C); g.setIndex(I); return g; };
  return [{ g: pack(L), k: 'lit' }, { g: pack(G), k: 'glow' }, { g: pack(L, 1), k: 'ink' }];
}
