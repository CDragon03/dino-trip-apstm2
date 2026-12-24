// 세 게임이 같이 쓰는 틀: 화면, 빛, 효과음, 튀는 조각, 떠오르는 글자, 기록, 시작과 끝 화면
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { actor, loadCast } from './cast.js';
export const $ = i => document.getElementById(i), lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rand = (a, b) => a + Math.random() * (b - a), pick = l => l[Math.random() * l.length | 0], sm = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), ease = (dt, k) => 1 - Math.exp(-dt * k);
export const PHONE = matchMedia('(pointer:coarse)').matches, SHOT = location.search === '?shot', BAKE = location.search === '?bake'; if (SHOT) document.body.classList.add('shot');

export function stage({ fov = 28, span = 9, sun: sc = 0xfff0d8, sunI = 2.3, sky = 0xe6f3ff, ground = 0xe6c09a, hemiI = .9, env = .42, shadow = true, expo = .98, onResize } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: true, preserveDrawingBuffer: SHOT }); renderer.setPixelRatio(Math.min(devicePixelRatio, PHONE ? 1.75 : 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = expo;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(fov, 1, .1, 400); scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = env;
  const hemi = new THREE.HemisphereLight(sky, ground, hemiI), sun = new THREE.DirectionalLight(sc, sunI); sun.castShadow = shadow; sun.shadow.mapSize.setScalar(PHONE ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 1, far: 60 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .035; sun.shadow.radius = 4; scene.add(hemi, sun, sun.target);
  const K = { renderer, scene, camera, hemi, sun, wide: false, render: () => renderer.render(scene, camera) };
  K.resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; K.wide = camera.aspect >= 1.15; document.body.classList.toggle('wide', K.wide); if (onResize) onResize(K); camera.updateProjectionMatrix(); };
  addEventListener('resize', () => { K.resize(); K.render(); });
  // 메뉴에서 그림이 들어갈 빈 자리: 화면 좌표 -1~1 의 가운데와 크기
  K.gap = () => { const a = $('title').getBoundingClientRect(), b = $('menu').getBoundingClientRect(), y0 = a.bottom, y1 = K.wide ? innerHeight : b.top; if (SHOT) return { x: 0, y: 0, h: 1 }; return { x: K.wide ? (a.left + a.width / 2) / innerWidth * 2 - 1 : 0, y: 1 - (y0 + y1) / innerHeight, h: (y1 - y0) / innerHeight }; };
  // 대상(가운데 c, 높이 h)이 그 빈 자리에 꼭 차게 카메라를 놓는다
  K.frame = (c, h, up = .12) => { const g = K.gap(), t = Math.tan(camera.fov * Math.PI / 360), vh = h / Math.max(.22, g.h * .96), d = vh / 2 / t; const ox = -g.x * vh * camera.aspect / 2, oy = -g.y * vh / 2; return { p: V(c.x + ox, c.y + oy + d * up, c.z + d), l: V(c.x + ox, c.y + oy, c.z) }; };
  return K;
}

// ---------- 소리: 모두 힉스필드로 만든 audio/<폴더>/*.mp3 ----------
let ac = null; const raw = {}, buf = {};
export const actx = () => { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); for (const n in raw) raw[n].then(b => b && ac.decodeAudioData(b, d => { buf[n] = d; }, () => {})); } if (ac.state === 'suspended') ac.resume(); return ac; };
export const sounds = (dir, names) => { for (const n of names) raw[n] = fetch(`audio/${dir}/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null); };
export function sfx(n, vol = .6, rate = 1, t0 = 0) { if (!ac) return; const a = actx(); if (!buf[n]) return; const s = a.createBufferSource(), g = a.createGain(); s.buffer = buf[n]; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g).connect(a.destination); s.start(a.currentTime + t0); }
export const SC = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24], up = n => Math.pow(2, SC[clamp(n, 0, SC.length - 1)] / 12);

// ---------- 튀는 조각과 떠오르는 글자 ----------
const DOT = new THREE.SphereGeometry(.09, 10, 8);
export const STAR = (() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? .1 : .22; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2 }); })();
const starM = new THREE.MeshBasicMaterial({ color: 0xffe04a }), confM = [0xff5a4a, 0xffd23c, 0x5ac46a, 0x5aa9ff, 0xff8fd0].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: .5 }));
export function effects(K) {
  let fx = [], pops = [], timers = []; const _a = V();
  const E = {
    bit(g, m, p, v, o = {}) { if (fx.length > 160) return; const q = new THREE.Mesh(g, m); q.position.copy(p); K.scene.add(q); fx.push({ m: q, v, t: 0, life: o.life || .7, g: o.g ?? 16, s: o.s || 1, w: rand(-9, 9), grow: o.grow }); },
    dust(p, n = 8, m) { for (let i = 0; i < n; i++) { const a = i / n * 6.283; E.bit(DOT, m, p.clone(), V(Math.cos(a) * rand(1, 2.4), rand(.6, 1.8), Math.sin(a) * rand(.6, 1.6)), { g: 3, life: rand(.35, .6), s: rand(1.2, 2.6) }); } },
    stars(p, n = 7, k = 1) { for (let i = 0; i < n; i++) { const a = i / n * 6.283; E.bit(STAR, starM, p.clone(), V(Math.cos(a) * 3.4 * k, Math.sin(a) * 2.6 * k + 1.6, rand(0, 1.5)), { g: 7, life: .55, s: .9 * k }); } },
    confetti(p, n = 24, k = 1) { for (let i = 0; i < n; i++) E.bit(DOT, pick(confM), p.clone(), V(rand(-4, 4) * k, rand(4, 9) * k, rand(-2, 3) * k), { g: 14, life: rand(.8, 1.4), s: rand(1, 1.9) }); },
    pop(p, text, color = '#fff', size = 1) { if (SHOT) return; const el = document.createElement('div'); el.className = 'pop ol'; el.textContent = text; el.style.color = color; el.style.fontSize = `calc(var(--u)*${6.4 * size})`; document.body.appendChild(el); pops.push({ el, p: p.clone(), t: 0, w: el.offsetWidth }); },
    big(a, b = '', c = '#fff') { const e = $('big'); e.classList.remove('on'); void e.offsetWidth; e.innerHTML = a + (b ? `<small>${b}</small>` : ''); e.style.color = c; e.classList.add('on'); },
    after(t, f) { timers.push({ t, f }); },
    clear() { for (const q of fx) K.scene.remove(q.m); for (const q of pops) q.el.remove(); fx = []; pops = []; timers = []; },
    tick(dt) {
      for (const q of timers) q.t -= dt; const due = timers.filter(q => q.t <= 0); timers = timers.filter(q => q.t > 0); for (const q of due) q.f();
      for (const q of fx) { q.t += dt; q.v.y -= q.g * dt; q.m.position.addScaledVector(q.v, dt); q.m.rotation.z += q.w * dt; q.m.scale.setScalar(q.s * Math.max(.001, 1 - (q.t / q.life) ** 3)); if (q.t >= q.life) K.scene.remove(q.m); } fx = fx.filter(q => q.t < q.life);
    },
    draw(dt) { for (const q of pops) { q.t += dt; _a.copy(q.p); _a.y += q.t * 1.1; _a.project(K.camera); const x = clamp((_a.x + 1) / 2 * innerWidth, q.w / 2 + 8, innerWidth - q.w / 2 - 8), y = clamp((1 - _a.y) / 2 * innerHeight, innerHeight * .2, innerHeight * .94), s = q.t < .12 ? lerp(.4, 1.15, q.t / .12) : 1; q.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${s.toFixed(2)})`; q.el.style.opacity = clamp((.9 - q.t) * 5, 0, 1); if (q.t > .9) q.el.remove(); } pops = pops.filter(q => q.t <= .9); },
  };
  return E;
}

export const record = (k, d) => { let r = { ...d }; try { r = Object.assign(r, JSON.parse(localStorage[k] || '{}')); } catch (e) { /* 처음 */ } return { r, save() { try { localStorage[k] = JSON.stringify(r); } catch (e) { /* 저장 못 해도 진행 */ } } }; };
export const screen = m => { $('menu').classList.toggle('hide', m !== 'menu'); $('title').classList.toggle('hide', m !== 'menu'); $('over').classList.toggle('hide', m !== 'over'); $('hud').classList.toggle('off', m !== 'play'); };
export const fmt = n => Math.round(n).toLocaleString();

// 안내 그림은 미리 만들어 둔 파일(boot/이름.webp)을 쓴다. 주소에 ?bake 를 붙이면 새로 찍어 window.__bake 에 담는다
export const art = (n, make) => { if (!BAKE) return `boot/${n}.webp`; return (window.__bake ||= {})[n] = make(); };

// 레벨 고르기: 가 본 곳까지만 고를 수 있다. free 는 처음부터 열려 있는 칸(끝없이 하기)
export function picker(names, reach, { unit = '레벨', free = '', peek = 0 } = {}) {
  const N = names.length, max = N + (free ? 1 : 0), top = clamp(reach, 1, N); let cur = top; const el = $('lv'), ar = q => `<svg viewBox="0 0 24 24"><path d="M${q ? '8 4l9 8-9 8' : '16 4l-9 8 9 8'}" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  el.innerHTML = `<button class="ar" aria-label="앞 ${unit}">${ar(0)}</button><div class="nm"><b></b><span></span><div class="dt">${names.map(() => '<i></i>').join('')}${free ? '<i class="fr"></i>' : ''}</div></div><button class="ar" aria-label="다음 ${unit}">${ar(1)}</button>`;
  const [L, R] = el.querySelectorAll('.ar'), draw = () => { const f = cur > N, lock = !f && cur > top; el.querySelector('b').textContent = f ? free : unit === '층' ? `${cur}층` : `${unit} ${cur}`; el.querySelector('span').innerHTML = f ? '목표 없이' : lock ? peek ? `${names[cur - 1]} <svg viewBox="0 0 20 22" role="img" aria-label="잠김" style="width:.8em;height:.88em;vertical-align:-.06em"><path d="M5.5 10V7a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="2" y="9.5" width="16" height="11.5" rx="3" fill="currentColor"/></svg>` : '아직 잠겨 있어요' : names[cur - 1]; el.classList.toggle('lock', lock); L.disabled = cur <= 1; R.disabled = cur >= max; el.querySelectorAll('i').forEach((o, i) => { o.className = (i < top ? 'on' : '') + (i === cur - 1 ? ' now' : '') + (i >= N ? ' fr' : ''); }); };
  L.onclick = () => { cur = Math.max(1, cur - 1); draw(); }; R.onclick = () => { cur = Math.min(max, cur + 1); draw(); }; draw(); return { get at() { return cur; }, get v() { return cur > N ? cur : Math.min(cur, top); } };
}

// 안내 그림: 물건을 찍어 흰 테두리 스티커로 만든다
export function sticker(K, make, { ry = -.4, rx = .12, dark = '#6b2f17', size = 224, marks } = {}) {
  const R = K.renderer, W = 448, sc = new THREE.Scene(), g = make(), pr = R.getPixelRatio(), bg = K.scene.background; sc.environment = K.scene.environment; sc.environmentIntensity = .6; const l = new THREE.DirectionalLight(0xfff0d8, 2.2); l.position.set(-4, 7, 7); sc.add(new THREE.HemisphereLight(0xffffff, 0xf0d0b0, 1), l, g); g.rotation.set(rx, ry, 0); g.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(g), c = b.getCenter(V()), s = b.getSize(V()), d = Math.max(s.x, s.y) * .56 / Math.tan(8 * Math.PI / 180) + s.z / 2, cm = new THREE.PerspectiveCamera(16, 1, .1, 200); cm.position.set(c.x, c.y, c.z + d); cm.lookAt(c);
  const rt = new THREE.WebGLRenderTarget(W, W, { samples: 4, colorSpace: THREE.SRGBColorSpace }), old = R.shadowMap.enabled; void bg; R.setRenderTarget(null); R.setPixelRatio(1); R.setSize(W, W, false); const al = R.getClearAlpha(), cc = R.getClearColor(new THREE.Color()); void old; rt.dispose();
  // 투명 배경이 없는 캔버스라서 검정과 흰 배경으로 두 번 찍어 투명도를 구한다
  const grab = col => { sc.background = new THREE.Color(col); const tm = R.toneMapping; R.render(sc, cm); R.toneMapping = tm; const k = document.createElement('canvas'); k.width = k.height = W; const x = k.getContext('2d', { willReadFrequently: true }); x.drawImage(R.domElement, 0, 0); return [k, x.getImageData(0, 0, W, W)]; };
  const [k0, a0] = grab(0x000000), [, a1] = grab(0xffffff), o = a0.data, w = a1.data; const ref = w[0] || 255; for (let i = 0; i < o.length; i += 4) { const al2 = clamp(1 - (w[i + 1] - o[i + 1]) / ref, 0, 1); o[i + 3] = al2 * 255; if (al2 > .01) for (let j = 0; j < 3; j++) o[i + j] = Math.min(255, o[i + j] / al2); } k0.getContext('2d').putImageData(a0, 0, 0); R.setClearColor(cc, al); R.setPixelRatio(pr); K.resize();
  const B = 8, a = document.createElement('canvas'), x = a.getContext('2d'); a.width = a.height = size; x.drawImage(k0, B, B, size - B * 2, size - B * 2); if (marks) marks(x, size); const sil = document.createElement('canvas'), sx = sil.getContext('2d'); sil.width = sil.height = size; sx.drawImage(a, 0, 0); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = dark; sx.fillRect(0, 0, size, size);
  const f = document.createElement('canvas'), fc = f.getContext('2d'); f.width = f.height = size; for (let i = 0; i < 28; i++) { const t = i / 28 * 6.283; fc.drawImage(sil, Math.cos(t) * 5, Math.sin(t) * 5); } fc.drawImage(a, 0, 0); return f.toDataURL();
}

// DRAGON C 는 뼈로 움직인다. turn(뼈, 각도)
export async function dragon() {
  await loadCast(); const m = actor('dragon'), rig = {}, q = new THREE.Quaternion(), pq = new THREE.Quaternion(); m.updateMatrixWorld(true);
  m.traverse(o => { if (o.isBone) { o.parent.getWorldQuaternion(pq); const inv = pq.clone().invert(); rig[o.name] = { b: o, rest: o.quaternion.clone(), x: V(1, 0, 0).applyQuaternion(inv).normalize(), z: V(0, 0, 1).applyQuaternion(inv).normalize() }; } });
  const q2 = new THREE.Quaternion(); return { m, rig, turn(n, a = 0, b = 0) { const r = rig[n]; if (!r) return; q.setFromAxisAngle(r.x, a); if (b) q.premultiply(q2.setFromAxisAngle(r.z, b)); r.b.quaternion.copy(q).multiply(r.rest); } };
}
export function loop(K, update) { let last = performance.now(), nf = 0; K.renderer.setAnimationLoop(n => { const d = Math.max(0, Math.min((n - last) / 1000, .05)); last = n; if (window.__hold) return; update(d); K.render(); if (nf < 2 && ++nf === 2) window.Boot?.ready(); }); document.addEventListener('visibilitychange', () => Music.hold(document.hidden)); }
