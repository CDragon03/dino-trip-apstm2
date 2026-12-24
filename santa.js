// 달려라 루돌프: 크리스마스 이브 밤, 루돌프가 끄는 산타 썰매로 눈 마을을 옆으로 날며 굴뚝에 선물을 떨어뜨린다. (santa.html)
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
const $ = id => document.getElementById(id), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rand = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
const sm = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---------- 규칙 숫자 ----------
const TIME = 90, YMIN = 7.2, YMAX = 13.8, V0 = 9.5, V1 = 13.5, DASH_V = 11, DASH_T = .8, DASH_GAS = .34, NOISE = 10, QUIET = 11, GRAV = 24, FEVER_AT = 6, FEVER_T = 7, RATE = [10, 20, 32];
const COL = [{ c: '#e8384a', n: '빨강' }, { c: '#2f7dff', n: '파랑' }, { c: '#ffc41e', n: '노랑' }];

// ---------- 장면 ----------
const PHONE = matchMedia('(pointer:coarse)').matches;
const renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: PHONE, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 1, .5, 900); scene.fog = new THREE.Fog(0x33438f, 36, 330);
const hemi = new THREE.HemisphereLight(0x9db8ff, 0x6a6ac0, 1.25), moonL = new THREE.DirectionalLight(0xc6d6ff, 1.95), warm = new THREE.DirectionalLight(0xffb27a, .55);
moonL.castShadow = true; moonL.shadow.mapSize.setScalar(PHONE ? 1024 : 2048); Object.assign(moonL.shadow.camera, { left: -26, right: 30, top: 24, bottom: -14, near: 1, far: 110 }); moonL.shadow.bias = -.0006; moonL.shadow.normalBias = .05;
scene.add(hemi, moonL, moonL.target, warm, warm.target);
let composer = null; if (!PHONE) { composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })); composer.addPass(new RenderPass(scene, camera)); composer.addPass(new UnrealBloomPass(new THREE.Vector2(640, 360), .42, .55, .92)); composer.addPass(new OutputPass()); }
function resize() { renderer.setSize(innerWidth, innerHeight, false); if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(innerWidth, innerHeight); } camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();
const render = () => composer ? composer.render() : renderer.render(scene, camera);
if (PHONE) { $('hS').textContent = '선물'; $('hJ').textContent = '번쩍'; $('touch').classList.remove('hide'); document.body.classList.add('touchon'); }

// ---------- 소리 ----------
const sounds = {}; for (const n of ['ouch', 'yaho', 'hit', 'hoho', 'hoho2', 'bells', 'bells_fast', 'chime']) sounds[n] = { i: 0, a: [0, 1, 2].map(() => { const a = new Audio('audio/' + n + '.mp3'); a.preload = 'auto'; return a; }) };
const VOL = { ouch: .7, yaho: .9, hit: .5, hoho: .85, hoho2: .8, bells: .32, bells_fast: .38, chime: .5 };
function play(n) { const s = sounds[n], c = s.a[s.i++ % 3]; c.currentTime = 0; c.volume = VOL[n]; c.play().catch(() => {}); }
let ac = null; const actx = () => { if (!ac) ac = new AudioContext(); if (ac.state === 'suspended') ac.resume(); return ac; };
function tone(t0, f0, f1, dur, type, vol) { try { const a = actx(), t = a.currentTime + .01 + t0, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .02); } catch (e) {} }
function hiss(t0, dur, f, vol, q = 1.2) { try { const a = actx(), t = a.currentTime + .01 + t0, n = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = a.createBufferSource(), b = a.createBiquadFilter(), g = a.createGain(); s.buffer = n; b.type = 'bandpass'; b.Q.value = q; b.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); s.connect(b).connect(g).connect(a.destination); s.start(t); } catch (e) {} }
function twinkle() { play('bells_fast'); hiss(0, .5, 1500, .14, .6); [0, 4, 7, 12, 16].forEach((n, i) => { const f = 1047 * Math.pow(2, n / 12); tone(i * .045, f, f, .3, 'sine', .09); }); }     // 루돌프 번쩍: 방울, 바람, 올라가는 종소리
const snd = {
  bell: () => play('bells'),
  drop: () => tone(0, 900, 320, .3, 'sine', .12), inn: k => { const b = 523 * Math.pow(2, Math.min(k, 12) / 12); tone(0, 300, 120, .1, 'square', .1); [1, 1.26, 1.5, 2].forEach((m, i) => tone(.06 + i * .055, b * m, b * m, .24, 'triangle', .13)); },
  star: n => tone(0, 1050 + n % 10 * 70, 1500 + n % 10 * 70, .08, 'triangle', .09), miss: () => { hiss(0, .16, 600, .4); tone(0, 210, 90, .16, 'sine', .22); }, wrong: () => { tone(0, 330, 300, .16, 'square', .1); tone(.17, 240, 170, .32, 'square', .11); },
  wake: () => { tone(0, 700, 1250, .13, 'triangle', .16); tone(.14, 1250, 900, .18, 'triangle', .14); }, power: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(i * .07, f, f, .18, 'square', .07)), cnt: () => tone(0, 440, 445, .12, 'square', .07), go: () => tone(0, 880, 900, .3, 'square', .08),
};

// ---------- 하늘: 밤에서 새벽으로 ----------
const skyU = { dawn: { value: 0 }, t: { value: 0 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 40, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: skyU,
  vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 p;uniform float dawn,t;
  float h2(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);} float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
  void main(){float y=p.y; vec2 a=vec2(atan(p.x,-p.z),y);
    vec3 n=mix(vec3(.105,.15,.47),vec3(.035,.05,.23),smoothstep(-.02,.2,y)); n=mix(n,vec3(.012,.018,.1),smoothstep(.15,.55,y)); n+=vec3(.2,.13,.34)*exp(-abs(y-.01)*15.);
    vec3 d=mix(vec3(1.05,.47,.24),vec3(.78,.32,.48),smoothstep(0.,.13,y)); d=mix(d,vec3(.17,.23,.6),smoothstep(.1,.36,y));
    float w=ns(vec2(a.x*3.+t*.03,t*.05))*.09+.17, au=exp(-pow((y-w)*(y>w?9.:34.),2.))*(.45+.55*ns(vec2(a.x*26.,t*.35)))*smoothstep(.15,.7,ns(vec2(a.x*2.2-t*.02,7.)));
    n+=au*mix(vec3(.07,.75,.5),vec3(.4,.22,.85),smoothstep(0.,.13,y-w+.03))*.62;
    vec2 g=a*vec2(74.,74.),c=floor(g); float r=h2(c); vec2 o=fract(g)-.5-(vec2(h2(c+3.),h2(c+7.))-.5)*.7; float s=step(.8,r)*smoothstep(.13*(r-.6)*2.2,0.,length(o))*(.55+.45*sin(t*(1.+r*3.)+r*90.)); n+=s*vec3(.95,.97,1.1)*smoothstep(.02,.14,y);
    vec3 m=normalize(vec3(.2,.128,-1.)); float q=distance(p,m),R=.066; float cr=ns((p.xy-m.xy)*75.)*.14+ns((p.xy-m.xy)*30.)*.16; vec3 mo=vec3(1.25,1.2,.98)*(1.08-cr); vec3 base=mix(n,d,dawn); base+=vec3(.55,.6,.85)*exp(-q*9.)*.42*(1.-dawn*.7); base=mix(base,mix(mo,vec3(1.,.8,.75),dawn*.6),smoothstep(R,R-.0025,q)*(1.-dawn*.45));
    gl_FragColor=vec4(base,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }` })); sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);

// ---------- 땅과 배경 ----------
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .9, flatShading: true, ...o });
const mesh = (g, m, x = 0, y = 0, z = 0, sh = true) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = sh; return o; };
const TILE = 120, K = Math.PI * 2 / TILE;                                   // 땅은 120 마다 되풀이
const GH = (x, z) => { const b = sm(-9, -30, z), f = sm(5, 15, z); return (Math.sin(x * K * 2 + z * .09) * 1.5 + Math.sin(x * K * 5 + 1 - z * .13) * .8 + 1.6) * b * (1 + sm(-60, -190, z) * 1.1) + (Math.sin(x * K * 3) * .5 - 1.3) * f + Math.sin(x * K * 7 + z * .6) * .1; };
const ROAD = z => 30 + Math.sin(z * .055) * (5 + sm(-20, -120, z) * 9), offRoad = (x, z) => { const d = Math.abs(((x - ROAD(z)) % TILE + TILE) % TILE); return Math.min(d, TILE - d); };    // 마을에서 산으로 굽이져 멀어지는 길
const groundTex = (() => { const W = 1024, H = 2048, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), X = x => x / TILE * W, Y = z => (z + 218) / 240 * H; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); const path = off => { g.beginPath(); for (let z = -214; z <= -7; z += 2) g[z === -214 ? 'moveTo' : 'lineTo'](X(ROAD(z) + 60 + off), Y(z)); g.stroke(); }; g.lineCap = g.lineJoin = 'round';
  for (const [w, k] of [[6.4, '#dfe4ff'], [5, '#b9c3f0'], [4, '#97a4de']]) { g.lineWidth = X(w); g.strokeStyle = k; path(0); } g.lineWidth = X(.4); g.strokeStyle = '#7684c8'; path(-.9); path(.9);
  for (let z = -10; z > -200; z -= 7) for (const q of [-1, 1]) { const x = X(ROAD(z) + 60 + q * 3.2), y = Y(z), R = X(4.2), f = g.createRadialGradient(x, y, 0, x, y, R); f.addColorStop(0, 'rgba(255,190,110,.6)'); f.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = f; g.fillRect(x - R, y - R, R * 2, R * 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
const land = []; { const g = new THREE.PlaneGeometry(TILE, 240, 96, 130).rotateX(-Math.PI / 2).translate(0, 0, -98), p = g.attributes.position, c = [], a = new THREE.Color('#dfe9ff'), b = new THREE.Color('#93a4ea'), d = new THREE.Color('#fbf6ff'), q = new THREE.Color(); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = GH(x, z); p.setY(i, y); const e = GH(x + 1.5, z) - y; q.copy(a).lerp(e > 0 ? d : b, clamp(Math.abs(e) * 1.5, 0, 1)); c.push(q.r, q.g, q.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); const m = new THREE.MeshStandardMaterial({ vertexColors: true, map: groundTex, roughness: .82 }); for (let i = -2; i <= 2; i++) { const o = mesh(g, m); o.castShadow = false; o.base = i * TILE; o.per = TILE * 5; land.push(o); scene.add(o); } }
const wraps = [...land];                                                    // 화면을 벗어나면 앞으로 옮겨 놓는 것들
const wrapAdd = (o, x, per) => { o.base = x; o.per = per; wraps.push(o); scene.add(o); return o; };
function peak(w, h, s) { const g = new THREE.Group(), A = [0x5f72b8, 0x5266ac, 0x6c7cc4]; for (let j = 0; j < 3; j++) { const ww = w * [1, .72, .6][j], hh = h * [1, .7, .55][j], q = new THREE.ConeGeometry(ww, hh, 9, 5), p = q.attributes.position, c = [], a = new THREE.Color(A[j]), b = new THREE.Color(0xf2f6ff), n = new THREE.Color(); for (let k = 0; k < p.count; k++) { const an = Math.atan2(p.getZ(k), p.getX(k)), y = p.getY(k) / hh + .5, m = 1 + (Math.sin(an * 3 + s + y * 5) * .16 + Math.sin(an * 5 + s * 2) * .1) * (1 - y); p.setX(k, p.getX(k) * m); p.setZ(k, p.getZ(k) * m * .7); n.copy(a).lerp(b, y + Math.sin(an * 4 + s) * .1 > .48 ? 1 : 0); c.push(n.r, n.g, n.b); } q.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); q.computeVertexNormals(); g.add(mesh(q, peakM, [0, w * .75, -w * .8][j], hh / 2 - 3, j * 3, false)); } return g; }
const peakM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, flatShading: true });
// 산은 두 겹: 가운데 산은 낮고 또렷하게, 먼 산은 크지만 하늘빛에 잠기게
for (let i = 0; i < 14; i++) { const g = peak(rand(15, 23), rand(20, 31), i * 2.1); g.position.z = rand(-158, -182); wrapAdd(g, i * 34 + rand(-7, 7), 476); }
for (let i = 0; i < 12; i++) { const g = peak(rand(36, 52), rand(38, 54), i * 1.7 + 4); g.position.z = rand(-262, -286); wrapAdd(g, i * 56 + rand(-10, 10), 672); }
// 겹 사이에 깔리는 옅은 안개
const mists = [[-52, 9, .3], [-92, 13, .42], [-142, 18, .55], [-222, 30, .6]].map(([z, h, o]) => { const c = document.createElement('canvas'); c.width = 4; c.height = 64; const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 64); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.6, 'rgba(255,255,255,.8)'); q.addColorStop(1, '#fff'); g.fillStyle = q; g.fillRect(0, 0, 4, 64); const m = new THREE.Mesh(new THREE.PlaneGeometry(900, h), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, opacity: o, depthWrite: false, fog: false })); m.position.set(0, h / 2 - 1, z); m.renderOrder = 1; scene.add(m); return m; });
const snowN = PHONE ? 260 : 620, snowG = new THREE.BufferGeometry(), snowP = new Float32Array(snowN * 3), snowQ = Array.from({ length: snowN }, () => [rand(-26, 26), rand(-1, 19), rand(-26, 13), rand(1.2, 3), rand(0, 9)]);
const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, '#fff'); q.addColorStop(.35, 'rgba(255,255,255,.75)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
snowG.setAttribute('position', new THREE.BufferAttribute(snowP, 3)); const snow = new THREE.Points(snowG, new THREE.PointsMaterial({ map: dotTex, size: .26, transparent: true, opacity: .85, depthWrite: false, color: 0xe6eeff })); snow.frustumCulled = false; scene.add(snow);
const softTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 10; i++) q.addColorStop(i / 10, `rgba(255,255,255,${(Math.pow(1 - i / 10, 2.6)).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const glow = (c, s, o = .5) => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, color: c, fog: false, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending })); q.scale.setScalar(s); return q; };

// ---------- 모델 ----------
const loader = new GLTFLoader(), kit = {}, tpl = {}, rig = {};
const get = n => new Promise((res, rej) => loader.load('models/' + n + '.glb', g => res(g.scene), undefined, rej));
const sized = (m, h, rot = 0) => { m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.material.flatShading = true; o.material.needsUpdate = true; } }); const b = new THREE.Box3().setFromObject(m), k = h / (b.max.y - b.min.y); m.scale.setScalar(k); m.position.y = -b.min.y * k; m.rotation.y = rot; const g = new THREE.Group(); g.add(m); return g; };
const giftM = COL.map(c => new THREE.MeshStandardMaterial({ color: c.c, roughness: .45, emissive: c.c, emissiveIntensity: .22 })), rainM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .4, emissive: 0xff88ff, emissiveIntensity: .5 });
const roofM = COL.map(c => new THREE.MeshStandardMaterial({ color: c.c, roughness: .6, emissive: c.c, emissiveIntensity: .16 })), goldM = new THREE.MeshStandardMaterial({ color: 0xfff1b8, roughness: .3, emissive: 0xffb640, emissiveIntensity: .55 });
const winM = { sleep: new THREE.MeshStandardMaterial({ color: 0x1c2450, roughness: .3, emissive: 0x24327a, emissiveIntensity: .35 }), awake: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.25, .35) }), done: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.15, .62, .4) }) };
const bulbOn = ['#ff5a5a', '#ffd84a', '#5ac8ff'].map(c => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.7) })), bulbOff = new THREE.MeshStandardMaterial({ color: 0x56608c, roughness: .5 });
const santa = new THREE.Group(), noseM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.15, .012, .02) }); let arm = null, nose = null, noseG = null, noseL = null;
const sled = new THREE.Group(), dino = new THREE.Group(), team = []; scene.add(sled); let held = null, ring = null;
const kids = [], HAT = [V(-.08, .02, .04), 1.02];
const turn = (n, a) => { const r = rig[n]; if (r) r.b.quaternion.copy(_q.setFromAxisAngle(r.axis, a)).multiply(r.rest); }, _q = new THREE.Quaternion();
const noShadow = o => o.traverse(q => { q.castShadow = false; });
const ready = (async () => {
  const [set, dn] = await Promise.all(['santa', 'dino4'].map(get));
  for (const o of [...set.children]) { kit[o.name] = o; o.position.set(0, 0, 0); o.traverse(q => { if (q.isMesh) { q.castShadow = q.receiveShadow = true; if (q.material.name === 'lampG') q.material = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 1.35, .6) }); if (/^(lit|starT)$/.test(q.material.name)) q.material = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.2, .45) }); if (q.material.name === 'snow') { q.material.emissive.set(0x3a4c9c); q.material.emissiveIntensity = .22; } } }); }
  sled.add(kit.sleigh); const lg = glow(0xffc860, 3.2, .45); lg.position.set(2.4, 2.3, 0); sled.add(lg);
  dn.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; o.material = new THREE.MeshStandardMaterial({ map: o.material.map, flatShading: true, roughness: .85, emissive: 0x2f6a58, emissiveIntensity: .25 }); } });
  dn.updateMatrixWorld(true); const pq = new THREE.Quaternion(); dn.traverse(o => { if (o.isBone) { o.parent.getWorldQuaternion(pq); rig[o.name] = { b: o, rest: o.quaternion.clone(), axis: V(1, 0, 0).applyQuaternion(pq.clone().invert()).normalize() }; } });
  { const b = new THREE.Box3().setFromObject(dn), k = 2.2 / (b.max.y - b.min.y); dn.scale.setScalar(k); dn.position.y = -b.min.y * k; dino.add(dn); dino.rotation.y = Math.PI / 2 - .42; dino.position.set(-.5, 1.12, .12); sled.add(dino); dino.updateMatrixWorld(true); }
  { const h = kit.hat, hd = rig.head_end ? rig.head_end.b : rig.Head.b, wp = V(), ws = V(); hd.getWorldPosition(wp); hd.getWorldScale(ws); const holder = new THREE.Group(); rig.Head.b.attach(holder); rig.Head.b.updateMatrixWorld(true); const inv = rig.Head.b.matrixWorld.clone().invert(); const m = new THREE.Matrix4().compose(wp.clone().add(HAT[0]), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -.42, .2)), V(HAT[1], HAT[1], HAT[1])); inv.multiply(m).decompose(holder.position, holder.quaternion, holder.scale); holder.add(h); window.__hat = holder; }
  santa.add(kit.santa); arm = kit.santaArm; arm.position.set(.12, 1.18, .62); santa.add(arm); const arm2 = arm.clone(true); arm2.position.z = -.62; santa.add(arm2); santa.position.set(1.2, .98, 0); santa.rotation.y = -.3; sled.add(santa);
  for (let i = 0; i < 3; i++) { const w = new THREE.Group(), R = i === 2, b = R ? kit.deer : kit.deer.clone(true), legs = []; w.add(b); for (const [x, z] of [[.55, .26], [.55, -.26], [-.5, .26], [-.5, -.26]]) { const l = kit.deerLeg.clone(true); l.position.set(x, 1.12, z); w.add(l); legs.push(l); }
    if (R) { b.traverse(o => { if (o.isMesh && o.material.name === 'nose') { o.material = noseM; o.geometry = o.geometry.clone(); o.geometry.computeBoundingSphere(); const c = o.geometry.boundingSphere.center; nose = o; o.geometry.translate(-c.x, -c.y, -c.z); o.position.add(c); o.scale.setScalar(1.45); } }); noseG = glow(0xff1410, 3, .75); noseG.position.set(1.75, 2.26, 0); w.add(noseG); noseL = new THREE.PointLight(0xff3a28, 10, 16, 1.6); noseL.position.set(3.4, 1.5, 1.4); w.add(noseL); }
    w.scale.setScalar(R ? 1.04 : .92); w.position.set([5.0, 5.5, 8.0][i], -.05, [.62, -.72, 0][i]); w.userData.legs = legs; sled.add(w); team.push(w); }
  const rm = mat(0xffc83d), rein = (...a) => sled.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(a), 24, .035, 5), rm)); for (const q of [1, -1]) { rein(V(1.95, 2.0, q * .55), V(3.3, 1.75, q * .8), V(5.0, 1.55, q * 1.08), V(6.4, 1.65, q * .7), V(8.2, 1.75, q * .42)); }
  { const w = new THREE.Group(); w.add(kit.owl); for (const q of [1, -1]) { const l = kit.owlWing.clone(true); l.position.set(0, 1.02, q * .42); l.scale.z = q; w.add(l); } w.scale.setScalar(.98); w.traverse(o => { if (o.isMesh && /^owl/.test(o.material.name)) { o.material.emissive.set(0x5a6cc0); o.material.emissiveIntensity = .3; } }); tpl.owl = w; } kids.push(sized(kit.kidA, 2), sized(kit.kidB, 2));
  held = giftMesh(0); held.scale.setScalar(.95); sled.add(held);
  ring = new THREE.Mesh(new THREE.RingGeometry(.93, 1, 64), new THREE.MeshBasicMaterial({ color: 0xffa070, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); scene.add(ring);
  for (const q of [kit.xtree]) q.traverse(o => { if (o.isMesh && /^bulb/.test(o.material.name)) o.material = bulbOn['ABC'.indexOf(o.material.name[4])]; });
  for (let i = 0; i < 20; i++) { const big = i % 5 === 3, o = kit[big ? 'xtree' : 'pine'].clone(true), z = big ? rand(-10, -15) : rand(-9, -34); let x = i * 6 + rand(-2, 2); if (offRoad(x, z) < 5) x += 9; o.scale.setScalar(big ? rand(1.0, 1.3) : rand(.75, 1.35)); o.position.set(0, GH(x, z) - .15, z); o.rotation.y = rand(0, 6); if (z < -20) noShadow(o); if (big) { const g = glow(0xffd070, 7, .28); g.position.y = 3; o.add(g); } wrapAdd(o, x, TILE); }
  { const o = kit.xtree.clone(true), x = 62, z = -40; noShadow(o); o.scale.setScalar(3.1); o.position.set(0, GH(x, z) - .4, z); const g = glow(0xffd070, 9, .42); g.position.y = 3; o.add(g); wrapAdd(o, x, TILE * 2); }          // 마을 큰 트리
  { const o = kit.belfry.clone(true), x = 172, z = -52; noShadow(o); o.scale.setScalar(1.7); o.position.set(0, GH(x, z) - .5, z); const g = glow(0xffc870, 9, .3); g.position.set(0, 3, 1); o.add(g); wrapAdd(o, x, TILE * 2); }
  for (let i = 0; i < 5; i++) { const o = kit.snowman.clone(true), x = i * 24 + 18, z = -4.6; o.scale.setScalar(.72); o.position.set(0, GH(x, z), z); o.rotation.y = rand(-.3, .3); wrapAdd(o, x, TILE); }
  { const g = new THREE.ConeGeometry(1, 1, 6), P = []; const grove = (n, z0, z1, h0, h1, gap) => { for (let i = 0, t = 0; i < n && t < n * 9; t++) { const x = rand(0, TILE), z = rand(z0, z1); if (offRoad(x, z) < 5 || Math.sin(x * K * gap + z * .07) < -.05) continue; P.push([x, z, rand(h0, h1)]); i++; } }; grove(46, -40, -58, 5.5, 8.5, 3); grove(110, -70, -100, 5, 8, 4); grove(190, -112, -152, 5, 8.5, 5);
    const n = P.length, a = new THREE.InstancedMesh(g, mat(0x2a5a72), n), b = new THREE.InstancedMesh(g, mat(0xdfe8ff), n), m = new THREE.Matrix4(), Q = new THREE.Quaternion(); P.forEach(([x, z, h], i) => { const y = GH(x, z) - .3; m.compose(V(x, y + h / 2, z), Q, V(h * .27, h, h * .27)); a.setMatrixAt(i, m); m.compose(V(x, y + h * .77, z + .05), Q, V(h * .155, h * .5, h * .155)); b.setMatrixAt(i, m); });
    // 길을 따라 산 쪽으로 작아지는 가로등과 먼 마을 창문 불빛
    const L = []; for (let z = -10; z > -200; z -= 7) for (const q of [-1, 1]) { const x = ROAD(z) + q * 3.2; L.push([x, GH(x, z), z]); } const post = new THREE.InstancedMesh(new THREE.CylinderGeometry(.09, .12, 2.6, 5), mat(0x2c3358), L.length); L.forEach(([x, y, z], i) => post.setMatrixAt(i, m.makeTranslation(x, y + 1.3, z)));
    const bulb = new THREE.InstancedMesh(new THREE.SphereGeometry(.3, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.45, .6), fog: false }), L.length); L.forEach(([x, y, z], i) => bulb.setMatrixAt(i, m.makeTranslation(x, y + 2.75, z)));
    const dots = (l, s, c, o) => new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(l.flat(), 3)), new THREE.PointsMaterial({ map: softTex, size: s, color: c, opacity: o, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })), F = []; for (let i = 0; i < 70; i++) { const z = rand(-104, -170), x = ROAD(z) + rand(-24, 24); F.push([x, GH(x, z) + rand(.6, 2.4), z]); }
    const lampP = dots(L.map(([x, y, z]) => [x, y + 2.7, z]), 3, 0xffc068, .95), farP = dots(F, 2, 0xffb050, .8);
    for (let k = 0; k < 5; k++) { const w = new THREE.Group(); for (const q of [a, b, post, bulb]) { const c = k ? new THREE.InstancedMesh(q.geometry, q.material, q.count) : q; if (k) c.instanceMatrix = q.instanceMatrix; w.add(c); } for (const q of [lampP, farP]) w.add(k ? new THREE.Points(q.geometry, q.material) : q); wrapAdd(w, k * TILE, TILE * 5); } }                                   // 숲 세 겹
  for (let i = 0; i < 5; i++) { const o = kit.lamp.clone(true), x = i * 24 + 9; o.position.set(0, GH(x, -5.5), -5.5); const g = glow(0xffc060, 4.4, .42); g.position.y = 3.25; o.add(g); garland(o, 24); wrapAdd(o, x, TILE); }
  for (let i = 0; i < 14; i++) { const o = kit[pick(['houseA', 'houseB', 'houseC'])].clone(true), z = [-24, -34, -45, -58, -73, -90, -108][i % 7], q = i % 2 ? 1 : -1, x = ROAD(z) + q * rand(7.5, 10) + (i > 6 ? TILE : 0); o.position.set(0, GH(x, z) - .2, z); o.rotation.y = -q * rand(.25, .6); dress(o, i % 3, false, 'done', .5); noShadow(o); wrapAdd(o, x, TILE * 2); }          // 길가 집: 멀수록 작아진다
  { const dark = new THREE.MeshStandardMaterial({ color: 0x141d4a, roughness: 1, flatShading: true }), edge = new THREE.MeshStandardMaterial({ color: 0x4a5aa8, roughness: 1, flatShading: true }); for (let i = 0; i < 6; i++) { const o = kit.pine.clone(true), x = i * 40 + rand(-9, 9), z = rand(12.5, 15.5); o.traverse(q => { if (q.isMesh) q.material = q.material.name === 'snow' ? edge : dark; }); const H = new THREE.Box3().setFromObject(o).max.y; o.scale.setScalar(rand(1, 1.3)); o.position.set(0, 6.4 + (15 - z) * -.42 - H * o.scale.y + rand(.3, 1.3), z); noShadow(o); wrapAdd(o, x, TILE * 2); } }          // 코앞을 스치는 어두운 나무
  for (const n of ['houseA', 'houseB', 'houseC']) kit[n].userData.top = V().copy(kit[n].children.find(o => o.name.startsWith('chim')).position);
})();
function garland(o, L) { const at = u => V(u * L, 3.35 - Math.sin(u * Math.PI) * 1.05, 0); o.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => at(i / 12))), 30, .03, 4), mat(0x24304a), 0, 0, 0, false)); const n = 8, m = new THREE.Matrix4(); bulbOn.forEach((q, k) => { const b = new THREE.InstancedMesh(new THREE.SphereGeometry(.13, 8, 6), q, n); for (let i = 0; i < n; i++) b.setMatrixAt(i, m.makeTranslation(...at((i * 3 + k + .5) / (n * 3)).add(V(0, -.14, 0)).toArray())); b.frustumCulled = false; o.add(b); }); }
function giftMesh(c) { const g = kit.gift.clone(true); g.traverse(o => { if (o.isMesh && o.material.name === 'box') { o.userData.box = 1; o.material = c < 0 ? rainM : giftM[c]; } }); return g; }
const tint = (g, c) => g.traverse(o => { if (o.userData.box) o.material = c < 0 ? rainM : giftM[c]; });
function dress(o, c, gold, st) { o.traverse(q => { if (!q.isMesh) return; const n = q.userData.k || (q.userData.k = q.material.name); if (n === 'roof') q.material = gold ? goldM : roofM[c]; else if (n === 'win') q.material = winM[st]; else if (/^bulb/.test(n)) q.material = st === 'done' ? bulbOn['ABC'.indexOf(n[4])] : bulbOff; }); }

// ---------- 상태 ----------
const REC = (() => { try { return Object.assign({ b: 0, d: 0, n: 0 }, JSON.parse(localStorage.dinoSanta || '{}')); } catch (e) { return { b: 0, d: 0, n: 0 }; } })(), save = () => { try { localStorage.dinoSanta = JSON.stringify(REC); } catch (e) {} };
const G = { mode: 'menu', t: 0 }, me = { x: 0, y: 10, vy: 0, v: V0 }, key = {}; let houses = [], gifts = [], stars = [], bats = [], fx = [], pops = [], timers = [];
const after = (t, f) => timers.push({ t, f });
let nextX = 0, bag = [], since = 0;
const STAR = (() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? .19 : .42; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ExtrudeGeometry(s, { depth: .14, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 1 }).translate(0, 0, -.07); })(), starM = new THREE.MeshStandardMaterial({ color: 0xffd23c, emissive: 0xffa820, emissiveIntensity: .85, roughness: .4 }), ARROW = (() => { const s = new THREE.Shape(); [[0, -.62], [.62, .1], [.24, .1], [.24, .62], [-.24, .62], [-.24, .1], [-.62, .1]].forEach((q, i) => s[i ? 'lineTo' : 'moveTo'](...q)); return new THREE.ExtrudeGeometry(s, { depth: .22, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2 }).translate(0, 0, -.11); })(), PUFF = new THREE.IcosahedronGeometry(.3, 1), CUBE = new THREE.BoxGeometry(.2, .2, .2), STARS = new THREE.OctahedronGeometry(.2, 0);
const CLEAR = 2.8, STORM = [[62, 50], [32, 20]], trailM = [[2, 1.5, .6], [2.2, .5, .4], [1.7, 1.7, 1.7]].map(c => new THREE.MeshBasicMaterial({ color: new THREE.Color(...c) })), snowM = mat(0xffffff, { emissive: 0x5a70c0, emissiveIntensity: .3 }), sparkM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.25, .6) }), confM = COL.map(c => new THREE.MeshBasicMaterial({ color: new THREE.Color(c.c).multiplyScalar(1.3) }));
function bit(g, m, p, v, o = {}) { if (fx.length > 260) return; const q = new THREE.Mesh(g, m); q.position.copy(p); scene.add(q); fx.push({ m: q, v, t: 0, life: o.life || .7, g: o.g || 0, grow: o.grow || 0, spin: o.spin || 0, s: o.s || 1 }); q.scale.setScalar(o.s || 1); }
const puff = (p, m, n, s = 2.2, sc = 1) => { for (let i = 0; i < n; i++) bit(PUFF, m, p.clone().add(V(rand(-.4, .4), rand(-.2, .4), rand(-.4, .4))), V(rand(-s, s), rand(.6, s * 1.3), rand(-s, s)), { grow: 1.5, s: rand(.6, 1.2) * sc, life: rand(.45, .8) }); };
const confetti = (p, n) => { for (let i = 0; i < n; i++) bit(CUBE, pick(confM), p, V(rand(-5, 5), rand(6, 13), rand(-4, 4)), { g: 22, spin: rand(4, 14), life: rand(.8, 1.2) }); };
function pop(p, text, color = '#fff', big = false) { const el = document.createElement('div'), rel = p.x === me.x; el.className = 'pop' + (big ? ' big' : ''); el.textContent = text; el.style.color = color; $('pops').appendChild(el); pops.push({ el, p: p.clone(), t: 0, rel }); }
function showBig(a, b = '', cls = '') { $('big').className = 'big ' + cls; $('big').innerHTML = a + (b ? '<small>' + b + '</small>' : ''); } const hideBig = () => $('big').classList.add('hide');
function flash(c) { const f = $('flash'); f.style.transition = 'none'; f.style.boxShadow = 'inset 0 0 calc(var(--u)*14) ' + c; f.style.opacity = 1; requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transition = ''; f.style.opacity = 0; })); }

// ---------- 마을 만들기 ----------
const nextCol = () => { if (!bag.length) bag = [0, 1, 2].sort(() => Math.random() - .5); return bag.pop(); };
function addHouse(x, c, o = {}) {
  const n = o.n || pick(['houseA', 'houseB', 'houseC']), g = kit[n].clone(true), top = kit[n].userData.top, h = { x, c, n, g, st: o.st || 'sleep', gold: !!o.gold, cx: x + top.x, cy: top.y, cz: top.z, sq: 0, kid: null };
  g.position.set(x, 0, 0); dress(g, c, h.gold, h.st); if (h.gold) { const s = mesh(STAR, starM, top.x, top.y + 2.1, top.z); s.scale.setScalar(1.8); g.add(s); h.star = s; }
  const ar = new THREE.Mesh(ARROW, h.gold ? goldM : giftM[c]); ar.position.set(top.x, top.y + 1.5, top.z); ar.visible = false; g.add(ar); h.ar = ar; const m = glow(h.gold ? 0xffd860 : COL[c].c, 5, 0); m.position.set(top.x, top.y + .2, top.z + 1); g.add(m); h.gl = m; scene.add(g); houses.push(h); if (h.st === 'awake') wakeKid(h, true); return h;
}
function wakeKid(h, quiet) { const k = pick(kids).clone(true); k.position.set(h.n === 'houseA' ? 1.65 : h.n === 'houseB' ? -1.2 : 1.7, .2, 3); h.kid = k; h.g.add(k); if (!quiet) { h.sq = 1; snd.wake(); pop(V(h.x, h.cy + 1.8, 1), '산타다!', '#ffe27a'); } }
function wake(h) { if (h.st !== 'sleep') return; h.st = 'awake'; h.at = G.t; dress(h.g, h.c, h.gold, 'awake'); wakeKid(h); G.woke++; }
function spawn() {
  const u = G.mode === 'play' ? 1 - G.left / TIME : 0;
  while (nextX < me.x + 62) {
    since++; let c = nextCol(); if (u < .16 && c === 2) c = nextCol() % 2;                    // 처음에는 두 색만
    const last = houses.slice(-2); if (G.cur !== undefined && !last.some(h => h.c === G.cur && h.st === 'sleep') && Math.random() < .6) c = G.cur;
    const gold = since % 9 === 6, aw = !gold && u > .22 && !G.fever && Math.random() < .1 + u * .12; const h = addHouse(nextX, c, { gold, st: aw ? 'awake' : 'sleep' });
    if (G.mode === 'play') { if (since % 3 === 0) { const y0 = rand(8.6, 11.5), d = pick([-1, 0, 1]); for (let i = 0; i < 7; i++) addStar(nextX + 5 + i * 1.5, clamp(y0 + Math.sin(i / 6 * Math.PI) * 1.8 * d, 7.6, 13.8)); } if (u > .18 && since % (u > .6 ? 4 : 5) === 2) addBat(nextX + rand(4, 8), rand(8.4, 12.6)); }
    nextX += rand(9.6, 12.4) + (h.n === 'houseC' ? 1 : 0) + u * 1.2;
  }
}
function addStar(x, y) { const m = new THREE.Group(), g = kit.cane.clone(true); g.position.set(0, .35, 0); m.add(g); m.scale.setScalar(1.05); m.rotation.z = -.3; scene.add(m); stars.push({ m, x, y }); }
function addBat(x, y) { const g = tpl.owl.clone(true); scene.add(g); bats.push({ g, x, y, y0: y, p: rand(0, 6) }); }
function pickGift() { const l = houses.filter(h => h.st === 'sleep' && !h.gold && h.cx > me.x + 7).slice(0, 3); return l.length ? pick(l).c : Math.floor(Math.random() * 3); }
function clear() { for (const l of [houses, bats]) for (const o of l) scene.remove(o.g); for (const l of [gifts, stars, fx]) for (const o of l) scene.remove(o.m); for (const p of pops) p.el.remove(); houses = []; gifts = []; stars = []; bats = []; fx = []; pops = []; timers = []; }

// ---------- 놀이 ----------
function reset() { clear(); for (const s of $('lives').children) s.classList.remove('x'); Object.assign(G, { t: 0, score: 0, shown: 0, combo: 0, best: 0, lives: 3, del: 0, perf: 0, woke: 0, dashes: 0, left: TIME, gas: 1, fever: 0, cool: 0, shake: 0, stars: 0, end: null, bump: 0, cur: undefined, slow: 0, dawn: 0, storm: 0, stormOn: false }); Object.assign(me, { x: 0, y: 10, vy: 0, v: V0, dash: 0, clear: 0, stun: 0, tilt: 0, sp: 0, ox: 0, oy: 0, hx: 0, sw: 0 }); nextX = -22; bag = []; since = 0; for (const k in key) key[k] = false; }
async function newGame() { await ready; reset(); G.mode = 'intro'; spawn(); G.cur = houses.find(h => h.cx > 14).c; G.nxt = pickGift(); tint(held, G.cur); $('menu').classList.add('hide'); $('over').classList.add('hide'); $('hud').classList.add('cine'); $('help').classList.remove('fade'); $('bars').classList.add('on'); hideBig(); play('hoho'); Music.fresh('santa_play'); }
function dash() {
  if (G.mode !== 'play' || me.dash > .15 || me.stun > 0) return; const quiet = G.fever > 0; if (!quiet && G.gas < DASH_GAS) { pop(V(me.x, me.y + 3, 0), '사탕 지팡이를 먹어요', '#c9d8ff'); snd.miss(); me.dash = 0; return; }
  if (!quiet) G.gas -= DASH_GAS; me.dash = DASH_T; me.sq = 1; G.dashes++; me.clear = CLEAR; twinkle(); if (G.dashes % 3 === 1) play('hoho'); for (let i = 0; i < 14; i++) bit(CUBE, pick(trailM), V(me.x + 9.9, me.y + 2.3, 0), V(rand(-6, 9), rand(-5, 6), rand(-4, 4)), { life: .6, s: rand(.5, 1.1), spin: 9 });
  if (!quiet) { G.ring = { t: 0, x: me.x + 4, y: me.y + 1, r: me.y < QUIET ? NOISE : 3.4 }; let n = 0; for (const h of houses) if (me.y < QUIET && h.st === 'sleep' && Math.abs(h.cx - me.x - 4) < NOISE) { n++; after(.18 + Math.abs(h.cx - me.x - 4) * .02, () => wake(h)); } if (n) { G.shake = .25; } else pop(V(me.x, me.y >= QUIET ? me.y - 3.6 : me.y + 3, 0), me.y >= QUIET ? '높아서 안 깨요' : '루돌프 번쩍!', '#ffb0a0'); }
}
function drop() { if (G.mode !== 'play' || G.cool > 0 || me.stun > 0) return; const c = G.fever > 0 ? -1 : G.cur, m = giftMesh(c); m.scale.setScalar(.95); scene.add(m); gifts.push({ m, c, x: me.x + .2, y: me.y - 1.35, vx: dropV(), vy: -1, r: 0, at: G.t }); G.cool = .42; snd.drop(); G.cur = G.nxt; G.nxt = pickGift(); tint(held, G.fever > 0 ? -1 : G.cur); me.kick = 1; }
const dropV = () => me.v * .5 + 1.2;
function hurt(p, msg) { G.lives--; G.combo = 0; G.shake = .6; flash('#ff3048'); snd.wrong(); pop(p, msg, '#ff9aa4', true); const s = $('lives').children[G.lives]; if (s) s.classList.add('x'); if (G.lives <= 0) { G.mode = 'caught'; G.t = 0; G.fever = 0; play('ouch'); for (const h of houses) if (h.st === 'sleep' && Math.abs(h.x - me.x) < 34) after(rand(.1, .8), () => { h.st = 'awake'; dress(h.g, h.c, h.gold, 'awake'); wakeKid(h, true); h.sq = 1; }); after(.35, () => { showBig('들켰다!', '아이들이 다 깼어요', 'mid'); snd.wake(); $('hud').classList.add('cine'); }); } }
function land1(g, h) {       // 굴뚝에 들어감
  const p = V(h.cx, h.cy + .6, h.cz); h.sq = 1;
  if (h.st === 'done') { spit(g, h, false); G.combo = 0; pop(p, '벌써 받았어요', '#c9d8ff'); snd.miss(); return; }
  if (h.st === 'awake' && h.at > g.at) { spit(g, h, false); G.combo = 0; pop(p, '방금 깼어요!', '#ffe27a'); snd.miss(); return; }     // 떨어지는 사이에 깬 집은 기회를 깎지 않는다
  if (h.st === 'awake') { spit(g, h, true); hurt(p, '깨어 있는 집!'); return; }
  if (g.c >= 0 && !h.gold && g.c !== h.c) { spit(g, h, true); hurt(p, COL[h.c].n + ' 집이에요!'); return; }
  h.st = 'done'; dress(h.g, h.c, h.gold, 'done'); G.del++; G.combo++; G.best = Math.max(G.best, G.combo); const pf = Math.abs(g.hit) < .42, k = Math.min(G.combo, 10), pts = (100 * k + (pf ? 50 : 0)) * (h.gold ? 3 : 1); G.score += pts; G.bump = .14; if (pf) G.perf++; G.gas = Math.min(1, G.gas + .12);
  scene.remove(g.m); g.dead = true; puff(p, snowM, 9, 2.6); confetti(p, h.gold ? 34 : 16); snd.inn(G.combo); if (h.gold) { play('yaho'); flash('#ffd860'); }
  pop(p.clone().add(V(0, 1, 0)), (h.gold ? '황금 집! ' : pf ? '한가운데 쏙! ' : '쏙! ') + '+' + pts.toLocaleString(), h.gold || pf ? '#ffe27a' : '#fff', h.gold); if (G.combo > 1) after(.16, () => pop(V(me.x, me.y - 3.4, 2), G.combo + '연속!', '#9fe8ff'));
  if (G.combo % FEVER_AT === 0) { G.fever = FEVER_T; snd.power(); play('yaho'); tint(held, -1); play('hoho2'); showBig('크리스마스의 기적!', '아무 굴뚝에나 쏙! 번쩍 무제한', 'bn'); flash('#ffd860'); after(1.3, () => { if (G.mode === 'play') hideBig(); }); }
}
function spit(g, h, atMe) { g.back = atMe; g.x = h.cx; g.y = h.cy + .5; g.vy = 15; g.vx = atMe ? Math.max(2, (me.x + me.v * .75 - h.cx) / .75) : -3; g.free = 1; puff(V(h.cx, h.cy + .4, h.cz), snowM, 7); }
const roofY = (h, dx) => { const a = Math.abs(dx); if (h.n === 'houseA') return a < 2.9 ? 4.7 : 0; if (h.n === 'houseB') return a < 3 ? 5.75 - a * 1.02 : 0; return dx > -3.1 && dx < 1.3 ? 7.6 - Math.abs(dx + .9) * 1.05 : a < 3.2 ? 3.3 : 0; };
function stepGift(g, dt) {
  const y0 = g.y; g.vy -= GRAV * dt; g.x += g.vx * dt; g.y += g.vy * dt; g.r += dt * (g.free ? 9 : 2.2);
  if (g.free) { if (g.back && g.vy < 0 && G.mode !== 'over' && Math.abs(g.x - me.x) < 1.6 && Math.abs(g.y - me.y - 1.4) < 1.6) { g.back = false; g.vy = 7; g.vx = -4; me.stun = .55; play('hit'); confetti(V(me.x, me.y + 2, 0), 8); } if (g.y < .3) { puff(V(g.x, .4, g.z || 0), snowM, 6); scene.remove(g.m); g.dead = true; } return; }
  for (const h of houses) { const dx = g.x - h.cx; if (Math.abs(dx) > 5) continue; if (g.vy < 0 && g.y < h.cy + 2.6 && g.y > h.cy && Math.abs(dx) < 1.7) g.x -= dx * Math.min(1, dt * 5);      // 굴뚝 가까이에서는 살짝 빨려 든다
    if (y0 >= h.cy && g.y < h.cy && Math.abs(dx) < 1.12) { g.hit = dx; land1(g, h); return; }
    if (g.y < h.cy && Math.abs(dx) < 1.05 && g.y > h.cy - 2 || g.y < roofY(h, g.x - h.x)) { g.free = 1; g.vy = 6.5; g.vx = dx > 0 ? 3.4 : -3.4; g.z = 0; g.vz = 5; puff(V(g.x, g.y + .2, 1), snowM, 6); miss(g); return; } }
  if (g.y < .35) { puff(V(g.x, .5, 0), snowM, 10, 2.6); miss(g); scene.remove(g.m); g.dead = true; }
}
function miss(g) { snd.miss(); if (G.combo > 1) pop(V(g.x, g.y + 1.4, 1), '연속 끊김', '#c9d8ff'); else pop(V(g.x, g.y + 1.4, 1), '앗!', '#c9d8ff'); G.combo = 0; }
function step(dt) {
  const u = 1 - G.left / TIME; G.left -= dt; G.cool -= dt; me.dash = Math.max(0, me.dash - dt); me.stun = Math.max(0, me.stun - dt); me.clear = Math.max(0, me.clear - dt); { const on = STORM.some(([a, b]) => G.left < a && G.left > b); if (on && !G.stormOn) { G.gas = Math.min(1, G.gas + .5); hiss(0, 1.6, 700, .22, .5); showBig('눈보라!', '루돌프 코를 번쩍여 길을 밝혀요', 'bn'); after(1.8, () => { if (G.mode === 'play') hideBig(); }); } G.stormOn = on; } if (G.fever > 0) { G.fever -= dt; if (G.fever <= 0) { G.fever = 0; tint(held, G.cur); } }
  const want = lerp(V0, V1, u) * (me.stun > 0 ? .55 : 1) + (me.dash > 0 ? DASH_V * Math.min(1, me.dash / .3) : 0); me.v += (want - me.v) * Math.min(1, dt * (me.dash > 0 ? 11 : 4)); me.x += me.v * dt;
  const a = (key.ArrowUp ? 1 : 0) - (key.ArrowDown ? 1 : 0); me.vy += ((me.stun > 0 ? a * .3 : a) * 8.6 - me.vy) * Math.min(1, dt * 8); me.y += me.vy * dt; if (me.y < YMIN) { me.y = YMIN; me.vy = Math.max(0, me.vy); } if (me.y > YMAX) { me.y = YMAX; me.vy = Math.min(0, me.vy); }
  spawn();
  for (const s of stars) if (!s.dead && Math.abs(s.x - me.x - 2.4) < 4 && Math.abs(s.y - me.y - 1.2) < 1.9) { s.dead = true; scene.remove(s.m); G.stars++; G.score += 10; G.gas = Math.min(1, G.gas + .055); snd.star(G.stars); for (let i = 0; i < 3; i++) bit(CUBE, sparkM, V(s.x, s.y, 0), V(rand(-3, 3), rand(-1, 4), rand(-2, 2)), { life: .4, s: .7, g: 6 }); }
  for (const b of bats) if (!b.dead) { b.x -= dt * 3.4; b.y = b.y0 + Math.sin(G.t * 2.4 + b.p) * 1.1; if (!b.hit && Math.abs(b.x - me.x - 3.6) < 4.8 && Math.abs(b.y - me.y - .3) < 1.35) { b.hit = 1; b.vy = 9; if (me.dash > 0 || G.fever > 0) { G.score += 100; pop(V(b.x, b.y + 1.5, 0), '올빼미 휘리릭! +100', '#ffe27a'); play('hit'); confetti(V(b.x, b.y, 0), 8); } else { me.stun = .9; G.combo = 0; G.shake = .5; play('ouch'); flash('#6a50ff'); pop(V(me.x, me.y + 3, 0), '올빼미랑 쿵!', '#d0b8ff', true); } } }
  if (G.left <= 0) { G.left = 0; G.mode = 'dawn'; G.t = 0; G.fever = 0; me.dash = 0; $('bars').classList.add('on'); $('hud').classList.add('cine'); play('chime'); after(.2, () => showBig('해가 떠요!', '배달 끝!')); after(2.3, hideBig); }
}
function finish(win) {
  G.mode = 'over'; const d = G.del, r = RATE.filter(k => d >= k).length, sc = Math.round(G.score), rec = sc > REC.b; REC.n++; REC.d = Math.max(REC.d, d); if (rec) REC.b = sc; save();
  $('overT').textContent = win ? '메리 크리스마스!' : '들켰다!'; $('rate').innerHTML = [0, 1, 2].map(i => i < r ? '<b>★</b>' : '★').join(''); const nx = RATE[r];
  $('overP').innerHTML = (rec && REC.n > 1 ? '<b>새 기록!</b> ' : '') + (r === 3 ? '온 마을이 선물을 받았어요. 최고의 크리스마스예요!' : win ? `별 하나 더까지 선물 ${nx - d}개` : `${Math.round(TIME - G.left)}초를 버텼어요. 불 켜진 집과 지붕 색을 살펴봐요`);
  $('stats').innerHTML = [[sc.toLocaleString(), '점수'], [d + '개', '배달'], [G.best + '번', '최고 연속'], [G.stars + '개', '사탕 지팡이']].map(([a, b]) => `<div><b>${a}</b><small>${b}</small></div>`).join(''); $('over').classList.remove('hide'); $('hud').classList.add('cine'); if (win) play('hoho');
}

// ---------- 화면 ----------
const cam = { p: V(), l: V() }, _a = V(), _b = V(), dots = []; for (let i = 0; i < 9; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.15 - i * .006, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .95 - i * .06, depthWrite: false, depthTest: false })); d.visible = false; dots.push(d); scene.add(d); }
const side = (p, l) => { const asp = camera.aspect, d = asp < 1.5 ? 31 : 27; p.set(me.x + 6.2, 10.9 + Math.max(0, me.y - 9) * .62, d); l.set(me.x + 6.2, 7.5 + Math.max(0, me.y - 9) * .68, 0); };
function fogStorm(dt, T) {      // 눈보라: 루돌프 코 둘레만 보이고, 번쩍이면 활짝 갠다
  const on = G.mode === 'play' && G.stormOn; G.storm = (G.storm || 0) + ((on ? 1 : 0) - (G.storm || 0)) * Math.min(1, dt * 2.2); me.lit = (me.lit || 0) + ((me.clear > 0 || G.fever > 0 ? 1 : 0) - (me.lit || 0)) * Math.min(1, dt * (me.clear > 0 ? 9 : 1.8)); const el = $('storm'); if (G.storm < .02) { el.style.opacity = 0; return; }
  _a.set(me.x + 7, me.y + 1.7, 0).project(camera); const x = (_a.x + 1) / 2 * innerWidth, y = (1 - _a.y) / 2 * innerHeight, w = innerHeight * 1.0, r = w * (.42 + Math.sin(T * 3) * .012 + me.lit * 1.3); el.style.opacity = G.storm.toFixed(3); el.style.background = `radial-gradient(ellipse ${(r * 1.5).toFixed(0)}px ${r.toFixed(0)}px at ${x.toFixed(0)}px ${y.toFixed(0)}px,rgba(255,150,120,${(.12 + me.lit * .1).toFixed(2)}) 0,rgba(205,218,255,.08) 58%,rgba(196,210,250,.93) 100%)`;
}
function view(dt) {
  let f = 36; const T = performance.now() / 1000;
  if (G.mode === 'menu') { const w = Math.max(15, 27 / camera.aspect); cam.p.set(me.x + 4.6 + Math.sin(T * .3) * .6, me.y - .2, w); cam.l.set(me.x + 3.6, me.y - 1.2, 0); f = 40; }
  else if (G.mode === 'intro') { const u = sm(1.1, 2.7, G.t); side(_a, _b); cam.p.set(lerp(me.x + 13.5, _a.x, u), lerp(me.y + 2.4, _a.y, u), lerp(9.5, _a.z, u)); cam.l.set(lerp(me.x + 4.6, _b.x, u), lerp(me.y + 1, _b.y, u), 0); f = lerp(42, 36, u); }
  else { side(_a, _b); const k = dt ? 1 - Math.exp(-dt * 7) : 1; if (G.mode === 'dawn' || (G.mode === 'over' && G.end)) { const u = sm(1.2, 4, G.t); _a.lerp(V(me.x + 6, 12, 38), u); _b.lerp(V(me.x + 6, 13.5, 0), u); }
    if (G.mode === 'caught' || (G.mode === 'over' && !G.end)) { const u = sm(.5, 1.6, G.t); _a.lerp(V(me.x + 4, 8.6, 23), u); _b.lerp(V(me.x + 3, me.y * .5 + 2, 0), u); }
    cam.p.x = _a.x + (cam.p.x - _a.x) * (dt ? 1 - k : 0); cam.p.y += (_a.y - cam.p.y) * k; cam.p.z += (_a.z - cam.p.z) * k; cam.l.x = _b.x + (cam.l.x - _b.x) * (dt ? 1 - k : 0); cam.l.y += (_b.y - cam.l.y) * k; f = 36 + clamp((me.v - 14) * .35, 0, 4); }
  camera.fov += (f - camera.fov) * (dt ? 1 - Math.exp(-dt * 6) : 1); camera.updateProjectionMatrix(); camera.position.copy(cam.p); if (G.shake > 0) { G.shake = Math.max(0, G.shake - dt * 1.4); camera.position.x += rand(-1, 1) * G.shake * .5; camera.position.y += rand(-1, 1) * G.shake * .5; } camera.lookAt(cam.l); camera.updateMatrixWorld();
  sky.position.copy(camera.position); moonL.target.position.set(me.x + 6, 3, 0); moonL.position.set(me.x - 10, 30, 32); warm.target.position.set(me.x, 4, 0); warm.position.set(me.x + 26, 8, -14);
  const d = G.dawn || 0; skyU.dawn.value = d; skyU.t.value = T; fogStorm(dt, T); scene.fog.color.setRGB(lerp(.17, .8, d), lerp(.19, .4, d), lerp(.55, .38, d)); for (const m of mists) { m.position.x = me.x; m.material.color.copy(scene.fog.color); } hemi.intensity = lerp(1.25, 2.1, d); hemi.color.setRGB(lerp(.33, .9, d), lerp(.47, .6, d), lerp(1, .62, d)); warm.intensity = lerp(.55, 3.2, d);
  for (const o of wraps) o.position.x = o.base + o.per * Math.round((me.x + 12 - o.base) / o.per);
  for (let i = 0; i < snowN; i++) { const q = snowQ[i]; q[1] -= q[3] * dt * (1 + (G.storm || 0) * .8); q[0] -= dt * (G.storm || 0) * 16; q[0] -= dt * (1.2 + Math.sin(T + q[4]) * .8); if (q[1] < -1) q[1] += 20; let x = ((q[0] - me.x * (.9)) % 52 + 78) % 52 - 26; snowP[i * 3] = me.x + 6 + x; snowP[i * 3 + 1] = q[1]; snowP[i * 3 + 2] = q[2]; } snowG.attributes.position.needsUpdate = true;
}
function pose(dt) {
  const T = performance.now() / 1000, st = me.stun > 0 || G.mode === 'caught'; me.tilt += ((me.vy * .035 + (me.dash > 0 ? .16 : 0)) - me.tilt) * Math.min(1, dt * 7); me.sq = Math.max(0, (me.sq || 0) - dt * 2.4); me.kick = Math.max(0, (me.kick || 0) - dt * 4);
  sled.position.set(me.x, me.y + Math.sin(T * 2.6) * .12 + me.kick * .14, 0); sled.rotation.set(st ? Math.sin(T * 26) * .09 : Math.sin(T * 1.7) * .03, me.yaw || 0, me.tilt + (st ? Math.sin(T * 22) * .08 : 0));
  const q = Math.sin(me.sq * Math.PI) * .16; dino.scale.set(1 + q, 1 - q, 1 + q); const wv = Math.sin(T * 5) * .12, thr = me.kick;
  turn('LeftUpLeg', -1.5); turn('RightUpLeg', -1.5); turn('LeftLeg', 1.5); turn('RightLeg', 1.5); turn('LeftArm', st ? -2.6 + Math.sin(T * 25) * .4 : lerp(-1.05 + wv * .5, -2.6, thr)); turn('RightArm', st ? -2.6 - Math.sin(T * 25) * .4 : -1.05 - wv * .5); turn('Spine', me.dash > 0 ? -.25 : .05 + wv * .3); turn('Head', st ? Math.sin(T * 22) * .3 : me.dash > 0 ? -.2 : -.05 - wv * .4);
  const run = me.dash > 0 ? 17 : 9.5; me.ph = (me.ph || 0) + dt * run; team.forEach((w, i) => { const a = me.ph + i * 1.1; w.position.y = -.05 + Math.sin(a) * .16; w.rotation.z = Math.sin(a + 1) * .07; w.userData.legs.forEach((l, j) => { l.rotation.z = (j < 2 ? .25 + Math.sin(a + j * .5) * .85 : -.2 + Math.sin(a + 2.4 + j * .5) * .8); }); });
  if (arm) { arm.rotation.z = st ? 1.2 + Math.sin(T * 24) * .3 : me.dash > 0 ? 1.1 + Math.sin(T * 16) * .35 : Math.sin(T * 9.5) * .08; santa.rotation.z = st ? Math.sin(T * 22) * .1 : me.dash > 0 ? -.14 : Math.sin(T * 4.700) * .025; santa.position.y = .98 + (me.dash > 0 ? Math.abs(Math.sin(T * 14)) * .12 : 0); }
  if (nose) { const lit = me.lit || 0, k = 1 + Math.sin(T * 5) * .08; noseG.scale.setScalar((3 + lit * 5.5) * k); noseG.material.opacity = .72 - lit * .3; noseL.intensity = 9 + lit * 75; noseL.distance = 14 + lit * 12; nose.scale.setScalar(1.45 + lit * .35); }
  if (held) { const show = G.mode === 'play' || G.mode === 'intro' || G.mode === 'count'; held.visible = show; const k = G.cool > 0 ? clamp(1 - G.cool / .42, .01, 1) : 1; held.scale.setScalar(.95 * k); held.position.set(.2, -1.35, 0); held.rotation.set(0, .5 + Math.sin(T * 2) * .2, Math.sin(T * 3.1) * .14 - me.tilt); if (G.fever > 0) rainM.emissive.setHSL(T * .9 % 1, .9, .5), rainM.color.setHSL(T * .9 % 1, .8, .65); }
  if (dt && G.mode !== 'over') for (let i = 0; i < (me.dash > 0 || G.fever > 0 ? 3 : 1); i++) if (Math.random() < .6) bit(STARS, pick(trailM), V(me.x - 2.9 + rand(0, 1), me.y + rand(-.1, .8), rand(-.8, .8)), V(rand(-1.5, 1), rand(-1.4, .6), 0), { life: rand(.8, 1.5), s: rand(.25, .75), g: 1.2, spin: 5 });
}
function draw(dt) {
  const T = performance.now() / 1000; pose(dt); view(dt);
  for (const h of houses) { h.sq = Math.max(0, h.sq - dt * 2.6); const q = Math.sin(h.sq * Math.PI * 2) * h.sq * .16; h.g.scale.set(1 - q * .6, 1 + q, 1 - q * .6); if (h.kid) { h.kid.position.y = .15 + Math.abs(Math.sin(T * 5 + h.x)) * .7; h.kid.rotation.y = Math.sin(T * 3 + h.x) * .4; } if (h.star) { h.star.rotation.y = T * 2; h.star.visible = h.st === 'sleep'; }
    const mt = G.mode === 'play' && h.st === 'sleep' && (h.gold || G.fever > 0 || h.c === G.cur) && h.cx > me.x - 1; h.gl.material.opacity += ((mt ? .6 + Math.sin(T * 7) * .18 : 0) - h.gl.material.opacity) * Math.min(1, dt * 10); h.ar.visible = mt && !h.gold; if (mt) { h.ar.position.y = h.cy + 1.5 + Math.abs(Math.sin(T * 5)) * .5; h.ar.scale.setScalar(1.15); } if (h.x < me.x - 34) { scene.remove(h.g); h.dead = true; } } houses = houses.filter(h => !h.dead);
  for (const g of gifts) { g.z = (g.z || 0) + (g.vz || 0) * dt; g.m.position.set(g.x, g.y, g.z); g.m.rotation.set(g.free ? g.r : 0, .5 + g.r * .4, g.free ? g.r * .7 : Math.sin(g.r * 3) * .12); } gifts = gifts.filter(g => !g.dead);
  for (const s of stars) { s.m.rotation.y = Math.sin(T * 3 + s.x) * .7; s.m.position.y = s.y + Math.sin(T * 4 + s.x) * .08; if (s.x < me.x - 24) { scene.remove(s.m); s.dead = true; } } stars = stars.filter(s => !s.dead);
  for (const b of bats) { if (b.hit) { b.vy -= 26 * dt; b.y += b.vy * dt; b.x += dt * 9; b.g.rotation.z += dt * 12; } b.g.position.set(b.x, b.y, 0); for (const k of [1, 2]) b.g.children[k].rotation.x = (k === 1 ? -1 : 1) * Math.sin(T * 11 + b.p) * .75; if (b.x < me.x - 24 || b.y < -3) { scene.remove(b.g); b.dead = true; } } bats = bats.filter(b => !b.dead);
  for (const q of fx) { q.t += dt; q.v.y -= q.g * dt; q.m.position.addScaledVector(q.v, dt); if (q.spin) { q.m.rotation.x += q.spin * dt; q.m.rotation.z += q.spin * dt; } const u = q.t / q.life; q.m.scale.setScalar(Math.max(.01, q.s * (1 + u * q.grow) * (u > .55 ? (1 - u) / .45 : 1))); if (u >= 1) { scene.remove(q.m); q.dead = true; } } fx = fx.filter(q => !q.dead);
  const aim = G.mode === 'play' && me.stun <= 0; dots.forEach((d, i) => { const t = .09 * (i + 1.4), y = me.y - 1.35 - t - GRAV * t * t / 2; d.visible = aim && y > .6; d.material.color.set(G.fever > 0 ? '#ffffff' : COL[G.cur ?? 0].c); d.position.set(me.x + .2 + (dropV() - me.v * 0) * t, y, .9); });
  if (ring) { if (G.ring) { G.ring.t += dt; const u = G.ring.t / .5; ring.position.set(G.ring.x, G.ring.y, 1.5); ring.scale.setScalar(Math.max(.01, G.ring.r * Math.min(1, u * 1.15))); ring.material.opacity = .75 * (1 - u); if (u >= 1) { G.ring = null; ring.material.opacity = 0; } } ring.visible = !!G.ring; }
  for (const q of pops) { q.t += dt; _a.copy(q.p); if (q.rel) _a.x = me.x + 1; _a.y += q.t * 1.8; _a.project(camera); q.w = q.w || q.el.offsetWidth; const px = clamp((_a.x + 1) / 2 * innerWidth, q.w / 2 + 8, innerWidth - q.w / 2 - 8), py = clamp((1 - _a.y) / 2 * innerHeight, innerHeight * .2, innerHeight * .9); q.el.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-50%) scale(${(q.t < .12 ? .5 + q.t / .12 * .6 : 1).toFixed(2)})`; q.el.style.opacity = q.t > .9 ? Math.max(0, 1 - (q.t - .9) / .3) : 1; if (q.t > 1.2) { q.el.remove(); q.dead = true; } } pops = pops.filter(q => !q.dead);
  $('iris').style.display = 'none'; hud(dt);
}
$('lives').innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 18C4 9 9 3.5 15 4.5c3 .5 5 3.500 5.500 7.500-2-1.500-3-1.500-3.500-1 1 2 1.500 4.500 1.500 7z" fill="#e8384a"/><rect x="2" y="16.500" width="18" height="5" rx="2.500" fill="#fff"/><circle cx="20.500" cy="12.500" r="2.500" fill="#fff"/></svg>'.repeat(3);
function hud(dt) {
  if (G.mode === 'menu') return; G.shown += (G.score - G.shown) * Math.min(1, dt * 12); $('score').textContent = Math.round(G.score - G.shown < 1 ? G.score : G.shown).toLocaleString(); G.bump = Math.max(0, G.bump - dt); $('score').classList.toggle('bump', G.bump > 0); $('best').textContent = '배달 ' + G.del + '개' + (G.combo > 1 ? ' · ' + G.combo + '연속' : '');
  const p = (1 - G.left / TIME) * 100; $('prog').style.width = $('mark').style.left = p.toFixed(1) + '%'; $('left').textContent = '해 뜨기까지 ' + Math.ceil(G.left) + '초'; const rb = 'conic-gradient(#e8384a,#ffc41e,#4fd08a,#2f7dff,#e8384a)'; $('g0').style.background = G.fever > 0 ? rb : COL[G.cur ?? 0].c; $('g1').style.background = G.fever > 0 ? rb : COL[G.nxt ?? 0].c;
  $('gasI').style.width = (G.fever > 0 ? 1 : G.gas) * 100 + '%'; $('gasT').textContent = G.fever > 0 ? '번쩍 무제한' : G.gas < DASH_GAS ? '사탕 지팡이를 먹어요' : me.y < QUIET ? '번쩍하면 아이가 깨요' : '번쩍해도 괜찮아요'; $('cb').classList.toggle('hide', !(G.fever > 0)); $('cbI').style.width = G.fever / FEVER_T * 100 + '%';
}
function tune() { Music.play(G.mode === 'menu' ? 'santa_menu' : G.mode === 'over' || G.mode === 'dawn' ? 'santa_end' : G.fever > 0 ? 'santa_sneak' : 'santa_play', .4); }
function update(rdt) {
  const dt = Math.min(rdt, .05); tune(); G.t += dt; for (const t of timers) { t.t -= dt; if (t.t <= 0) { t.dead = true; t.f(); } } timers = timers.filter(t => !t.dead);
  if (G.mode === 'play' || G.mode === 'count') G.dawn = sm(TIME - 34, TIME + 6, TIME - G.left) * .72;
  if (G.mode === 'menu') { me.x += dt * 5; me.y = 10; spawn(); }
  else if (G.mode === 'intro') { me.x += me.v * dt; spawn(); if (!G.b1 && G.t > .7) { G.b1 = 1; snd.bell(); } if (G.t > 2.8) { G.b1 = 0; G.mode = 'count'; G.t = 0; $('bars').classList.remove('on'); $('hud').classList.remove('cine'); showBig('같은 색 굴뚝에 쏙!', '해가 뜨기 전 90초'); snd.cnt(); } }
  else if (G.mode === 'count') { me.x += me.v * dt; spawn(); if (G.t > 1.3 && !G.b1) { G.b1 = 1; showBig('출발!'); snd.go(); } if (G.t > 1.6) { G.b1 = 0; G.mode = 'play'; G.t = 0; G.cur = pickGift(); G.nxt = pickGift(); tint(held, G.cur); after(.6, hideBig); after(12, () => $('help').classList.add('fade')); } }
  else if (G.mode === 'play') { step(dt); for (const g of gifts) if (!g.dead) stepGift(g, dt); }
  else if (G.mode === 'dawn') { for (const g of gifts) if (!g.dead) stepGift(g, dt); G.dawn = lerp(G.dawn, 1, 1 - Math.exp(-dt * .9)); const u = sm(.6, 3.6, G.t); me.v = lerp(V1, 9, u); me.x += me.v * dt; me.vy = lerp(0, 3.2, u); me.y = Math.min(17.5, me.y + me.vy * dt * (G.t < 5 ? 1 : .2)); if (G.t < 3.6 && Math.random() < dt * 2.4) { const h = pick(houses); if (h) { confetti(V(h.cx, h.cy + 1, 0), 12); if (h.st !== 'done') { h.st = 'done'; dress(h.g, h.c, h.gold, 'done'); h.sq = 1; } } } spawn(); if (G.t > 2.5 && !G.end) { G.end = 1; showBig('메리 크리스마스!', '선물 ' + G.del + '개 배달', 'end'); } if (G.t > 5) { hideBig(); finish(true); } }
  else if (G.mode === 'caught') { me.v *= Math.exp(-dt * 1.6); me.x += me.v * dt; me.vy *= .9; for (const g of gifts) if (!g.dead) stepGift(g, dt); if (G.t > 2.6) { hideBig(); finish(false); } }
  else if (G.mode === 'over' && G.end) { me.x += 7 * dt; spawn(); }
  draw(dt);
}

// ---------- 조작 ----------
const KEYS = { KeyA: 'ArrowLeft', KeyD: 'ArrowRight', KeyW: 'ArrowUp', KeyS: 'ArrowDown' }, open = id => !$(id).classList.contains('hide');
function press(k, on, rep) { key[k] = on; if (!on || rep) return; if (k === 'Space') { if (open('menu') || (open('over') && G.mode === 'over')) newGame(); else drop(); } if (k === 'ArrowRight') dash(); }
addEventListener('keydown', e => { const k = KEYS[e.code] || e.code; if (/^Arrow|Space/.test(k)) { e.preventDefault(); press(k, true, e.repeat); } if (e.code === 'Enter' && !e.repeat && (open('menu') || open('over'))) { e.preventDefault(); newGame(); } });
addEventListener('keyup', e => press(KEYS[e.code] || e.code, false)); addEventListener('blur', () => { for (const k in key) key[k] = false; });
for (const b of document.querySelectorAll('.touch button')) { b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); press(b.dataset.k, true); }); for (const n of ['pointerup', 'pointercancel']) b.addEventListener(n, () => press(b.dataset.k, false)); }
$('go').onclick = $('again').onclick = () => newGame(); $('home').onclick = () => menu(); document.addEventListener('visibilitychange', () => Music.hold(document.hidden));
Music.volume(.32); Music.preload('santa_menu', 'santa_play', 'santa_sneak', 'santa_end');
function menu() { reset(); G.mode = 'menu'; me.yaw = 0; $('over').classList.add('hide'); $('menu').classList.remove('hide'); $('hud').classList.add('cine'); $('bars').classList.remove('on'); hideBig(); $('menuP').innerHTML = REC.n ? `최고 기록 <b>${REC.b.toLocaleString()}점</b> · 선물 ${REC.d}개` : '크리스마스 아침이 오기 전에 선물을 배달해요!'; }
ready.then(() => { menu(); let last = performance.now(), nf = 0; renderer.setAnimationLoop(n => { const d = (n - last) / 1000; last = n; if (window.__hold) return; update(d); render(); if (nf < 2 && ++nf === 2) window.Boot?.ready(); }); });
window.__sg = { G, me, key, get houses() { return houses; }, get gifts() { return gifts; }, get bats() { return bats; }, get stars() { return stars; }, get fx() { return fx; }, newGame, update, render, drop, dash, dropV, ready, scene, camera, renderer, menu, GRAV, press };
