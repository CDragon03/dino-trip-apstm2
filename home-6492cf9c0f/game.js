// 다녀왔습니다: 조작, 말, 주머니, 돌려 보기, 기억 상자, 소리
const $ = q => document.querySelector(q), stage = $('#stage');
const el = (t, c = '', txt = '') => { const e = document.createElement(t); if (c) e.className = c; if (txt) e.textContent = tr(txt); return e; };
const FAST = { on: false };          // 시험할 때 글과 기다림을 빨리 넘김
/** 기다림. 다른 탭이나 앱에 가 있는 사이 끝나면, 돌아온 뒤에 처음부터 다시 기다림. 안 보는 동안 카드와 사진이 혼자 지나가지 않게 */
const sleep = async ms => { for (; ;) { await new Promise(r => setTimeout(r, FAST.on ? ms / 25 : ms)); if (!document.hidden) return; while (document.hidden) await new Promise(r => setTimeout(r, 200)); } };
/** 글 한 토막을 읽는 데 걸리는 시간(1/1000초). 한글, 한자, 가나는 한 글자에 담긴 것이 많아 더 김. 설정의 글 빠르기를 따르되 두 배까지만 */
const readMs = t => ([...t].length < 7 ? 500 : [...t].reduce((s, c) => s + (c < '\u1000' ? 45 : 85), 600)) / Math.min(2, opt.sp);
const until = async f => { while (!f()) await new Promise(r => setTimeout(r, 40)); };
// 시험용 주소(TESTER)는 저장을 따로 둠. 살펴보기 주소와 같은 사이트라서 이름이 같으면 섞임
// 저장을 파일로 맡아 주는 포장: PC판은 steam, 안드로이드 앱은 phoneBox. 웹에는 없음
const BOX_ = window.steam || window.phoneBox, KEY = window.TESTER ? 'danyeo3d.t' : 'danyeo3d', OPT = KEY + '.opt', read = k => { try { return JSON.parse(BOX_?.load?.(k) ?? localStorage.getItem(k)) } catch { return null } }, store_ = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true } catch { return false } },
  // PC판의 파일에는 브라우저의 저장 공간과 상관없이 늘 온전한 것을 보냄. 됐는지를 돌려줌: 던지거나, false 이거나, 약속이 깨지면 실패
  file_ = async (k, v) => { if (!BOX_?.save) return false; try { return await BOX_.save(k, JSON.stringify(v)) !== false } catch (e) { console.error('[다녀왔습니다] 파일로 저장하지 못함', e); return false } },
  write = (k, v) => { file_(k, v); return store_(k, v) };
const opt = { mus: .7, snd: .85, fs: 1, sp: 1, calm: 0, ...read(OPT) };
const NEW = () => ({ part: 0, clues: [], hot: [], pocket: [], words: [], lit: [], photos: [], F: {}, M: {}, got: {}, linked: {}, top: 0, time: 0, v: 3 });
/** 직접 찾거나 이은 것. 차례로 건너뛴 장면의 것은 이야기를 잇느라 채워 두지만 여기 세지 않음 */
const mine = id => !!S.got?.[id], linked = id => !!S.linked?.[id] && S.lit.includes(id);
let S = NEW();

// ---------- 소리 (snd/출처.md 참고) ----------
let ac, gM, gS; const bufs = {}, waits = {}, loops = {};
function SND(n, loop, b64) { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); waits[n].got(ac.decodeAudioData(u.buffer).then(buf => bufs[n] = { buf, loop })); }
function sound(n) { if (!waits[n]) { let got; const p = new Promise(r => got = r); waits[n] = { p, got }; const s = document.createElement('script'); s.src = `snd/${n}.js`; s.onerror = () => { console.error('소리 없음', n); got(null) }; document.head.append(s); } return waits[n].p; }
function initAudio() {
  if (ac) return ac.resume();
  ac = new AudioContext(); const lim = ac.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 6;
  gM = ac.createGain(); gS = ac.createGain(); gM.connect(lim); gS.connect(lim); lim.connect(ac.destination); vol();
  for (const n of ['soft', 'step', 'page', 'pick', 'link', 'no', 'ui', 'line', 'write', 'click', 'open']) sound('s_' + n);
}
// 소리마다의 크기. 음악과 말이 앞에 오고, 생활 소리는 뒤에 깔리게
const MIX = { s_no: .3, s_line: .4, s_ask: .4, s_answer: .4, s_link: .45, s_pick: .4, s_ui: .35, s_step: .3, s_soft: .3, s_slow: .35, s_ring: .22, s_vibe: .25, s_breath: .25, s_sigh: .4, s_door: .25, s_open: .3, s_click: .3, s_knob: .3, s_dish: .3, s_wood: .3, s_chair: .3, s_cry: .4, s_fridgeoff: .3, s_tape: .25, s_peel: .3, s_page: .4, s_umbrella: .3,
  a_tube: 0, a_heart: .2, a_fridge: .28, a_boiler: .28, a_wind: .3, a_city: .3, a_far: .3, a_clock: .3, a_night: .35, a_argue: .4, a_crowd: .4, a_factory: .35, a_radio: .6, a_rain: .45, a_birds: .55, a_cicada: .22, a_fan: .34 };
function vol() { if (ac) { gM.gain.value = 1.6 * opt.mus ** 2; gS.gain.value = 1.7 * opt.snd ** 2; } }
async function sfx(n, v = 1) { if (!ac || document.hidden) return; const t = performance.now(); await sound('s_' + n); if (!bufs['s_' + n] || performance.now() - t > 700) return;      /* 늦게 온 소리를 한꺼번에 내지 않음 */ const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = bufs['s_' + n].buf; g.gain.value = v * .8 * (MIX["s_" + n] ?? .4); s.connect(g); g.connect(gS); s.start(); }
async function loopTo(n, v, t = 1.6) {
  v *= MIX[n] ?? 1;
  if (!ac) return; let l = loops[n];
  if (!l) { if (!v) return; l = loops[n] = { v }; l.g = ac.createGain(); l.g.gain.value = 0; l.g.connect(n[0] == 'm' ? gM : gS); await sound(n); const b = bufs[n]; if (!b) { delete loops[n]; return; } l.s = ac.createBufferSource(); l.s.buffer = b.buf; l.s.loop = true; l.s.loopStart = .12; l.s.loopEnd = .12 + b.loop; l.s.connect(l.g); l.s.start(0, .25); } else l.v = v;
  if (!l.s) return;
  const now = ac.currentTime; l.g.gain.cancelScheduledValues(now); l.g.gain.setValueAtTime(l.g.gain.value, now); l.g.gain.linearRampToValueAtTime(l.v, now + t);
  if (!l.v) { delete loops[n]; l.s.stop(now + t + .1); if (n[0] == 'm') { delete bufs[n]; delete waits[n]; } }   // 긴 음악은 끝나면 기억에서 비움
}
// 다른 창이나 탭으로 가면 소리를 멈추고, 돌아오면 다시. 저절로 이어지지 않으면 누르거나 키를 칠 때 이어짐
const wake_ = () => { if (ac && !document.hidden && ac.state != 'running') ac.resume().catch(() => { }); };
document.addEventListener('visibilitychange', () => document.hidden ? ac?.suspend() : wake_()); for (const k of ['pointerup', 'keydown']) addEventListener(k, wake_, true);
let musNow = null, ambNow = {}, ambFn = null;
function mus(n, v = .75, t = 2.5) { if (musNow && musNow != n) loopTo('m_' + musNow, 0, t); musNow = n; if (n) loopTo('m_' + n, v, t); }
function amb(o = {}, t = 1.2) { for (const k in ambNow) if (!(k in o)) loopTo('a_' + k, 0, t); for (const k in o) if (Math.abs((ambNow[k] ?? -1) - o[k]) > .02) loopTo('a_' + k, o[k], t); ambNow = o; }
setInterval(() => { if (ambFn && hero && ac) amb(ambFn(hero.x, hero.y, region(hero.x, hero.y)), .7); }, 500);   // 있는 자리에 따라 들리는 것이 달라짐

// ---------- 말 ----------
const box = $('#box'); let advance = null, busy = 0;
// 말하는 이름 -> 지금 나와 있는 인물
const NAMES = { 해인: ['me_s', 'me', 'me27', 'me18', 'kid', 'kid87', 'tod'], 어머니: ['oldmom', 'mom', 'mom87', 'mom14', 'mom06', 'mom10', 'momsick'], 아버지: ['olddad', 'dad', 'dad87', 'dad14', 'dad06', 'dad10'], 해준: ['hj', 'bro', 'bro87'], 의사: ['dr', 'dricu'], 간호사: ['nu', 'nuicu'], 지도사: ['dj'], 경찰: ['po'], 당숙: ['ds'], 할머니: ['js'], 직원: ['staff', 'nu', 'dj'], 정임: ['ji'], 영숙: ['ys'], 미자: ['mj'], 사진사: ['ph'], '지나던 사람': ['hn', 'hn73'] };
const speaker = n => (NAMES[n] || []).map(k => P[k]).find(w => w?.on);
/** 말풍선 꼬리를 말하는 사람 쪽으로. 화면에 없으면(전화, 문밖) 꼬리도 없음 */
let tailOf; every.push(() => { if (!box.hidden) tail(tailOf); });
function tail(w) { tailOf = w; const v = w?.on && new THREE.Vector3(w.x, w.y, 1).project(cam); box.style.setProperty('--tx', v && v.z < 1 && Math.abs(v.x) < 1.02 ? Math.max(22, Math.min(94, ((v.x + 1) * 50 - 12) / .76)) + '%' : '-99em'); }
let talkQ = Promise.resolve();      // 말은 언제나 한 마디씩 차례로
function talk(...a) { const p = talkQ.then(() => say(...a)); talkQ = p.catch(() => { }); return p; }
/** 말이 아닌 글이 누구의 생각인지. "~습니다"로 끝나면 안내, 따옴표로 시작하면 읽거나 들은 글이라 이름을 붙이지 않음 */
function mind(t) {
  if (t[0] == '"') return ['nar', '']; const e = t.match(/(.)니다\.?( \[[^\]]+\])?$/); if (e && (e[1].charCodeAt() - 0xAC00) % 28 == 17) return ['nar tell', '안내'];   // 앞 글자에 ㅂ 받침이 있을 때만. "아니다"는 생각
  const n = hero?.on && Object.keys(NAMES).find(k => NAMES[k].some(q => P[q] == hero));
  if (S.part == 4 || /^(old)?(dad|mom)\d*$/.test(Object.keys(P).find(k => P[k] == hero)) && /아버지|어머니|아이[가는도를]|두 사람은|둘이 앉아|서로를 위해|부르는 소리가 하나/.test(t)) return ['nar', ''];   // 갓난아기 때, 그리고 부모님을 자식의 눈으로 부르는 글은 그분의 생각이 아님
  return n && !new RegExp(`(^|[^가-힣])${n}(이가|은|는|가|께서) `).test(t) ? ['nar mind', trf('{0}의 생각', n)] : ['nar', ''];
}
/** 지금 쓰는 기기에 맞는 넘기는 방법 */
const nextKey = () => touch_() ? tr('화면을 누르면 다음') : document.documentElement.classList.contains('pad') ? `<kbd>A</kbd>${tr('다음')}` : `${tr('다음')} <kbd>${tr('스페이스')}</kbd>${tr('또는 클릭')}`;
async function say(who, text, cls = '') {
  if (who && typeof TEL != 'undefined') TEL.say(who); if (cls == 'nar') [cls, who] = mind(text); text = tr(text); $('#next').innerHTML = nextKey();
  $('#choices').hidden = true; box.hidden = false; box.className = cls; $('#who').textContent = tr(who || '');
  const sp = speaker(who), e = $('#line'); e.textContent = ''; box.setAttribute('aria-label', (who ? tr(who) + ': ' : '') + text.replace(/\n/g, ' ')); box.dataset.w = cls.includes('mind') ? Object.keys(NAMES).find(k => NAMES[k].some(q => P[q] == hero)) || '' : who || ''; box.classList.toggle('dk', +getComputedStyle($('#dark')).opacity > .5); tail(sp);
  const ch = (LANG == 'th' ? [...new Intl.Segmenter('th', { granularity: 'word' }).segment(text)].map(q => q.segment) : [...text]).map(c => { if (c == '\n') return el('br'); const s = el('span', '', c); return s }); e.append(...ch);
  if (sp?.on) sp.talk = Math.min(2.4, text.length * .05);
  if (sp && hero && sp != hero && sp.on && hero.on && !['sleep', 'floor', 'sit', 'listen'].includes(hero.act) && !hero.moving && !hero.keep && !hero.lock) hero.face_(sp.x, sp.y);
  let skip = FAST.on; advance = () => skip = true;
  for (const c of ch) { if (!skip) await sleep(Math.min(22, 700 / ch.length) / opt.sp); if (c.style) c.style.opacity = 1; }
  box.classList.add('done');
  if (FAST.on) await sleep(20); else { const t = performance.now(); await new Promise(r => advance = () => { if (FAST.on || performance.now() - t > 250) r(); }); }   // 글이 막 다 나온 때의 누름은 글을 펴려던 것이므로 넘기지 않음
  advance = null;
}
const nar = t => talk('', t, 'nar'), led = t => { sfx('page', .5); return talk('어머니의 가계부', t, 'led') };
async function lines(...a) { busy++; for (const l of a) { if (typeof l == 'function') { box.classList.remove('done'); await l(); continue; } const m = l.match(/^([^:"]{1,8}): (.*)$/s); m ? await talk(m[1], m[2]) : await nar(l); } box.hidden = true; busy--; }
let PICK = null;        // 시험용 고르기
function choose(list, o = {}) {
  box.hidden = true; busy++; const c = $('#choices'); c.hidden = false; c.className = o.warm ? 'warm' : '';
  if (o.ask) c.dataset.ask = o.ask; else if (list.length > 1) c.dataset.ask = tr('하나를 골라 주세요'); else delete c.dataset.ask;
  c.replaceChildren(...list.map((t, i) => { const b = el('button', (o.gone || []).includes(i) ? 'gone' : '', t); return b }));
  const at = performance.now(); return new Promise(r => { const fin = i => { if (c.hidden) return; sfx('ui', .5); c.hidden = true; busy--; r(i) };[...c.children].forEach((b, i) => { if (b.className != 'gone') b.onclick = e => { e.stopPropagation(); if (!e.detail || performance.now() - at > 350) fin(i) } }); if (PICK) setTimeout(() => fin(PICK(list, o)), 30); });
}
/** 고른 말과 다른 말이 나오는 자리 */
async function mute(list) { const i = await choose(list.map(l => l[0])); await list[i][1](); }
/** 알림. 잇달아 오면 앞의 것을 읽은 뒤에 차례로 */
const toasts = [];
function toast(t, img, ms = 3200) { if (toasts.some(q => q[0] == t)) return; toasts.push([t, img, ms]); if (toasts.length == 1) toastRun(); }
async function toastRun() {
  for (const e = $('#toast'); toasts.length; toasts.shift()) {
    const [t, img, ms] = toasts[0], r = 600 + readMs(tr(t)); e.replaceChildren(); if (img) { const i = el('img'); i.src = img; e.append(i) } e.append(t); e.classList.add('on');
    await sleep(toasts.length > 1 ? r : Math.max(ms, r)); e.classList.remove('on'); await sleep(400);
  }
}
function goal(t, sub = '') { const g = $('#goal'), q = t && seek(), key = t + sub + (q || ''); if (g.dataset.t == key) return; g.dataset.t = key; if (goalNow.t != t) { goalNow.at = playTime; goalNow.ask = 0; } goalNow.t = t; goalNow.sub = sub.split('\n'); FEET.t = 0; g.hidden = !t; g.replaceChildren(...(q ? [el('span', 'seek', q[0]), el('span', 'seek w', q[1])] : []), el('b', '', t), ...sub.split('\n').map(x => el('small', x[0] == '*' ? 'ok' : '', x.replace('*', '')))); if (t) { const b = el('button', '', '그리로 걸어가기'); b.id = 'go'; b.onclick = goAim; b.hidden = !ACT.length; g.append(b); } g.classList.remove('in'); void g.offsetWidth; g.classList.add('in'); }
async function dark(v, ms = 900) { busy++; try { if (!v) await POST.warm(); await dim(v, ms); } finally { busy--; } }
async function dim(v, ms) { $('#dark').style.transition = `opacity ${ms}ms`; $('#dark').style.opacity = v; await sleep(ms + 60); }
const cardPic = (no, title) => CHS.some(c => c.no == no && c.t == title) ? `data/card${parseInt(no) || 0}.jpg` : '';
async function card(no, title, sub) { const c = $('#card'), pic = cardPic(no, title); c.classList.remove('pic'); c.style.backgroundImage = ''; if (pic) { const i = new Image(); i.src = pic; await Promise.race([i.decode().then(() => { c.classList.add('pic'); c.style.backgroundImage = `url(${pic})`; }, () => 0), wait(2500)]); } c.querySelector('small').textContent = no; c.querySelector('h2').textContent = title; c.querySelector('p').textContent = sub; c.classList.remove('off'); c.hidden = false; await sleep(Math.max(pic ? 3600 : 2600, readMs(tr(title) + tr(sub)))); return async () => { c.classList.add('off'); await sleep(1200); c.hidden = true; if (holdAward) setTimeout(flushAward, 2500); }; }

// ---------- 물건과 단서 ----------
const thumbs = {};
const thumb = m => thumbs[m == 'portrait' ? m + (J().photo ?? 0) : m] ??= VIEW.still(m);
/** 기억 상자에 넣음 */
function clue(id, quiet) { if (S.clues.includes(id)) return; S.clues.push(id); (S.got ??= {})[id] = keyOf(S.part); save(); const c = CLUES[id]; if (!quiet) { sfx('pick'); toast(c.secret ? trf('숨은 기억: {0}', c.n) : trf('기억 상자: {0}', c.n), thumb(c.m)); } $('#bBox').classList.add('new'); }
const has = id => S.clues.includes(id), got = id => S.pocket.includes(id);
function give(id, quiet) { if (!got(id)) S.pocket.push(id); if (!quiet) { sfx('pick', .8); toast(trf('주머니: {0}', THINGS[id].n), thumb(THINGS[id].m)); } bag(); }
function lose(id) { S.pocket = S.pocket.filter(x => x != id); bag(); }
function bag() { const b = $('#bag'); b.hidden = !S.pocket.length; b.replaceChildren(...S.pocket.map(id => { const e = el('button'), i = el('img'); i.src = thumb(THINGS[id].m); i.alt = ''; e.append(i, el('span', '', THINGS[id].n)); e.onclick = () => { if (!busy) inspect(THINGS[id]) }; return e })); }
function word(id, text, from) { if (S.words.some(w => w.id == id)) return; S.words.push({ id, text, from }); sfx('pick'); if (opt.boxed) toast('기억 상자: 알 수 없는 말'); else { opt.boxed = 1; write(OPT, opt); toast(touch_() ? '알아듣지 못한 말을 기억 상자에 적었습니다. 오른쪽 위에서 다시 봅니다' : trf('알아듣지 못한 말을 기억 상자에 적었습니다. {0} 키로 다시 봅니다', 'I'), null, 6500); } $('#bBox').classList.add('new'); }

// 자료 창(making.js)이 겹쳐 열려 있으면 글쇠는 그 창이 먼저 받음. 다른 창의 글쇠보다 먼저 등록해 둠
let SRCKEY = null; addEventListener('keydown', e => SRCKEY?.(e), true);

// 물건만 따로 그리는 작은 화면
const VIEW = (() => {
  let g, sc, cm, ob, key, busyDraw = 0; const spin = { x: 0, z: 0, vx: 0, vz: 0 };
  function init() {
    if (g) return; g = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); g.setPixelRatio(Math.min(2, devicePixelRatio));
    sc = new THREE.Scene(); cm = new THREE.PerspectiveCamera(24, 1, .01, 20); key = new THREE.DirectionalLight('#fff3df', 2.5); key.position.set(-1.2, -3, 2.6); sc.add(key, new THREE.AmbientLight('#d8c8d0', 1.9));
  }
  const MM = {}; const own = k => MM[k] ??= k == 'ink' ? new THREE.MeshBasicMaterial({ vertexColors: true }) : k == 'glow' ? new THREE.MeshBasicMaterial({ vertexColors: true }) : new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: RAMP });
  function make(m) { const o = new THREE.Group(), b = new THREE.Box3(); for (const { g: q, k } of geos('i_' + m)) { const x = new THREE.Mesh(q, own(k)); o.add(x); q.computeBoundingBox(); b.union(q.boundingBox); } const c = b.getCenter(V3()), s = b.getSize(V3()); dress(o, 'i_' + m); o.children.forEach(x => x.position.sub(c)); const w = new THREE.Group(); w.add(o); w.R = s.length() / 2; w.c = c; w.flat = s.z < .06 && m != 'glasses'; return w; }
  function draw(o, w, h) { g.setSize(w, h, false); cm.aspect = w / h; const d = o.R / Math.sin(rad(12)) * (w < h ? h / w : 1) * 1.18; cm.position.set(0, -d, 0); cm.lookAt(0, 0, 0); cm.updateProjectionMatrix(); g.render(sc, cm); }
  return {
    make, spin,
    still(m) { init(); const o = make(m); o.rotation.set(rad(o.flat ? 62 : 24), 0, 0); o.rotateZ(rad(-24)); if (ob) sc.remove(ob); sc.add(o); draw(o, 128, 128); const u = g.domElement.toDataURL(); sc.remove(o); if (ob) sc.add(ob); return u; },
    open(m, host) { init(); ob = make(m); sc.add(ob); spin.x = ob.flat ? 62 : 18; spin.z = -24; spin.vx = spin.vz = 0; host.append(g.domElement); return g.domElement; },
    tick(dt, w, h) { if (!ob) return; spin.x += spin.vx * dt; spin.z += spin.vz * dt; spin.vx *= .92; spin.vz *= .92; ob.quaternion.setFromEuler(new THREE.Euler(rad(spin.x), 0, 0)).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), rad(spin.z))); draw(ob, w, h); },
    spot(p, n) { ob.updateMatrixWorld(true); const q = V3(...p).sub(ob.c).applyMatrix4(ob.matrixWorld), v = V3(...n).applyQuaternion(ob.quaternion), f = -v.y; q.project(cm); return { x: (q.x + 1) / 2, y: (1 - q.y) / 2, f }; },
    close() { if (ob) sc.remove(ob); ob = null; g?.domElement.remove(); }, get dom() { return g.domElement },
  };
})();
/** 물건을 들고 돌려 봄. c: {n, m, text, hot: [{id, at, n, t, do}]} */
function inspect(c, o = {}) {
  busy++; sfx('soft', .7);
  return new Promise(fin => {
    const p = $('#view'); p.hidden = false; p.replaceChildren();
    const host = el('div', 'host'), info = el('div', 'info'), dots = el('div', 'dots'), txt = el('p', '', c.text || ''), row = el('div', 'row'), tip = el('small', 'tip', '끌어서 돌려 보기');
    info.append(el('h3', '', c.n), txt, row); host.append(dots, tip); p.append(host, info); if (c.doc) return sheet_(c, o, p, host, txt, row, dots, tip, fin); VIEW.open(c.m, host);
    const hot = (c.hot || []).map(h => { const b = el('button', 'dot'); b.setAttribute('aria-label', '여기를 살펴보기'); b.onclick = e => { e.stopPropagation(); txt.textContent = typeof h.t == 'function' ? h.t() : h.t; txt.classList.remove('in'); void txt.offsetWidth; txt.classList.add('in'); sfx('line', .5); if (!S.hot.includes(h.id)) S.hot.push(h.id); b.classList.add('seen'); h.do?.(); left(); }; if (S.hot.includes(h.id)) b.classList.add('seen'); dots.append(b); return { h, b }; });
    const left = () => tip.textContent = !hot.length ? '끌어서 돌려 보기' : hot.some(q => !S.hot.includes(q.h.id)) ? '끌어서 돌려 보기. 아직 못 본 곳이 있습니다' : '다 살펴보았습니다'; left();
    let drag = null; host.onpointerdown = e => { if (e.target.tagName == 'BUTTON') return; drag = [e.clientX, e.clientY]; host.setPointerCapture(e.pointerId) }; host.onpointermove = e => { if (!drag) return; const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; drag = [e.clientX, e.clientY]; VIEW.spin.z += dx * .5; VIEW.spin.x += dy * .5; VIEW.spin.vz = dx * 14; VIEW.spin.vx = dy * 14; }; host.onpointerup = host.onpointercancel = () => drag = null;
    const keys = {}, kd = e => { if (e.key.startsWith('Arrow')) { keys[e.key] = e.type == 'keydown'; e.preventDefault(); } else if (e.type == 'keydown' && ['Escape', 'e', 'E', 'ㄷ'].includes(e.key) && !e.repeat) { e.stopImmediatePropagation(); end(o.take && e.key != 'Escape' ? 1 : 0); } };
    addEventListener('keydown', kd, true); addEventListener('keyup', kd, true);
    const loop = dt => { if (p.hidden) return; const r = host.getBoundingClientRect(); if (keys.ArrowLeft) VIEW.spin.z -= 110 * dt; if (keys.ArrowRight) VIEW.spin.z += 110 * dt; if (keys.ArrowUp) VIEW.spin.x -= 110 * dt; if (keys.ArrowDown) VIEW.spin.x += 110 * dt; VIEW.tick(dt, Math.round(r.width), Math.round(r.height)); for (const { h, b } of hot) { const q = VIEW.spot(h.at, h.n); b.style.left = q.x * 100 + '%'; b.style.top = q.y * 100 + '%'; b.classList.toggle('on', q.f > .45); } };
    every.push(loop);
    const end = v => { removeEventListener('keydown', kd, true); removeEventListener('keyup', kd, true); every = every.filter(f => f != loop); VIEW.close(); p.hidden = true; p.replaceChildren(); busy--; sfx('soft', .5); fin(v) };
    const mk = (t, v, m) => { const b = el('button', 'btn' + (m ? ' main' : ''), t); b.onclick = () => end(v); row.append(b) };
    if (o.take) mk(o.take, 1, 1); mk(o.close || '내려놓기', 0, !o.take);
    p.hot = hot; p.end = end;
  });
}

/** 종이와 전화 화면을 눈앞에 펴 봄. 누르면 가까이 보임 */
function sheet_(c, o, p, host, txt, row, dots, tip, fin) {
  host.classList.add('doc'); const d = DOC[c.doc](c.arg), ph = d.classList.contains('ph') && !d.classList.contains('smart'), sheet = el('div', 'dw'); sheet.append(d, dots); host.prepend(sheet);
  const hot = (c.hot || []).filter(q => q.xy).map(q => { const b = el('button', 'dot on'); b.setAttribute('aria-label', '여기를 살펴보기'); b.style.left = q.xy[0] + '%'; b.style.top = q.xy[1] + '%'; b.onclick = e => { e.stopPropagation(); txt.textContent = q.t; txt.classList.remove('in'); void txt.offsetWidth; txt.classList.add('in'); sfx('line', .5); if (!S.hot.includes(q.id)) S.hot.push(q.id); b.classList.add('seen'); left(); }; if (S.hot.includes(q.id)) b.classList.add('seen'); dots.append(b); return { h: q, b }; });
  const left = () => { const a = hot.some(q => !S.hot.includes(q.h.id)); tip.textContent = a ? '아직 못 본 곳이 있습니다' : ''; }; left();
  let ox = 50, oy = 20, big = 0; const org = () => { sheet.style.transformOrigin = ox + '%' + oy + '%'; }, zoom = () => { big = 1 - big; sheet.classList.toggle('big', !!big); zb && (zb.textContent = big ? '작게 보기' : '크게 보기'); sfx('page', .4); }; let zb = null;
  if (!ph) { host.onclick = e => { const r = host.getBoundingClientRect(); ox = (e.clientX - r.left) / r.width * 100; oy = (e.clientY - r.top) / r.height * 100; org(); zoom(); }; host.onpointermove = e => { if (!big) return; const r = host.getBoundingClientRect(); ox = (e.clientX - r.left) / r.width * 100; oy = (e.clientY - r.top) / r.height * 100; org(); }; }
  const kd = e => { if (e.key.startsWith('Arrow') && big) { if (e.key == 'ArrowLeft') ox -= 12; if (e.key == 'ArrowRight') ox += 12; if (e.key == 'ArrowUp') oy -= 12; if (e.key == 'ArrowDown') oy += 12; ox = clamp(ox, 0, 100); oy = clamp(oy, 0, 100); org(); e.preventDefault(); } else if (['Escape', 'e', 'E', 'ㄷ'].includes(e.key) && !e.repeat) { e.stopImmediatePropagation(); end(o.take && e.key != 'Escape' ? 1 : 0); } };
  addEventListener('keydown', kd, true);
  const end = v => { removeEventListener('keydown', kd, true); p.hidden = true; p.replaceChildren(); busy--; sfx('soft', .5); fin(v); };
  const mk = (t, v, m) => { const b = el('button', 'btn' + (m ? ' main' : ''), t); b.onclick = () => end(v); row.append(b); };
  if (!ph) { zb = el('button', 'btn', '크게 보기'); zb.onclick = () => { ox = 50; oy = 0; org(); zoom(); }; row.append(zb); }
  const sb = srcBtn(SRC.d[c.doc]); if (sb) row.append(sb);
  if (o.take) mk(o.take, 1, 1); mk(o.close || '내려놓기', 0, !o.take); p.hot = hot; p.end = end; if (!txt.textContent) txt.hidden = true;
}

// ---------- 다가가서 하는 일 ----------
let ACT = [], stageNo = 0; /* 무대를 새로 차릴 때마다 하나씩 늘어남 */ const tags = $('#tags');
/** 자리마다 할 수 있는 일. a: {id, n, p:[x,y,z], to:[x,y], r, when, do | acts, once} */
function acts(list) { ACT = list.map(a => ({ r: 1.0, ...a })); tags.replaceChildren(); for (const a of ACT) { const b = a.b = el('button', 'tag'); b.append(el('i'), el('em', '', a.n)); b.onclick = e => { e.stopPropagation(); goAct(a) }; tags.append(b); } }
const pos = a => typeof a.p == 'function' ? a.p() : a.p;
const usable = a => !a.gone && (!a.when || a.when());
let nearA = null;
every.push(() => {
  nearA = null; if (!hero) return; const show = !busy && !C.fix && hero.on; let best = 1e9;
  for (const a of ACT) {
    const ok = show && usable(a); let vis = false;
    if (ok) { const p = pos(a), d = Math.hypot(p[0] - hero.x, p[1] - hero.y), same = region(...(a.to || p)) == region(hero.x, hero.y) || d < 1.6; const l = a.lb || p, [x, y, f] = project(l[0], l[1], l[2]); a.d = d; vis = f && x > .02 && x < .98 && y > .04 && y < .95 && (same && d < 4.6 || a == AIM?.a && opt.way !== 0); if (vis) { a.b.style.left = Math.round(x * tags.clientWidth) + 'px'; a.b.style.top = Math.round(y * tags.clientHeight) + 'px'; const s = a.to ? Math.hypot(a.to[0] - hero.x, a.to[1] - hero.y) : 9, q = (s < .5 ? Math.min(d, .35 + s * 3) : d) - (a.pri || 0); if ((d < a.r + .25 || s < .5) && q < best) { best = q; nearA = a; }   /* 서는 자리에 서면 그 물건이 켜짐 */  } }
    a.b.hidden = !vis;
  }
  for (const a of ACT) { a.b.classList.toggle('near', a == nearA); a.b.classList.toggle('done', !!a.seen); if (!a.b.hidden && (a == nearA || a == AIM?.a || a.b.classList.contains('show'))) { const e = a.b.lastChild, W = tags.clientWidth, x = parseFloat(a.b.style.left), w = e.offsetWidth / 2 + W * .008; e.style.transform = `translateX(${Math.round(clamp(x, w, W - w) - x)}px)`; e.classList.toggle('low', parseFloat(a.b.style.top) < tags.clientHeight * .11); } }
  // 가까운 것을 바라보고, 식구들도 지나가면 돌아봄
  const q = show && nearA && !hero.moving ? pos(nearA) : null; hero.glance = q ? { x: q[0], y: q[1], h: q[2] - groundZ(hero.x, hero.y) } : null;
  for (const w of PEOPLE) if (w != hero && w.on) { const d = Math.hypot(w.x - hero.x, w.y - hero.y), t = (performance.now() / 1000 + w.phase * 3) % 7; w.glance = d < 2.2 && t < 2.6 && ['idle', 'cook', 'plane', 'crouch'].includes(w.act) && region(w.x, w.y) == region(hero.x, hero.y) ? { x: hero.x, y: hero.y, h: hero.sc * 1.25 } : null; }
});
// 사람 사이의 거리: 말을 걸 때 얼굴이 닿을 만큼 다가서지 않게
const need_ = w => (['idle', 'tall', 'bow', 'give', 'listen', 'phone'].includes(w.act) ? .98 : .82) * (hero.sc + w.sc) / 2;
const others = () => PEOPLE.filter(w => w != hero && w.on && !w.moving && !w.pal && w.act != 'sleep');
const tight = (x, y) => Math.max(0, ...others().map(w => need_(w) - Math.hypot(w.x - x, w.y - y)));
/** (x, y) 에서 가장 가까우면서 사람과 알맞게 떨어진 자리 */
function roomy(x, y) {
  let k = tight(x, y), best = [x, y], cost = 1e9; if (k < .06) return best; const z = groundZ(x, y);
  for (let r = .1; r <= 1.05; r += .1) for (let i = 0; i < 16; i++) {
    const a = x + Math.cos(i * Math.PI / 8) * r, b = y + Math.sin(i * Math.PI / 8) * r, t = tight(a, b); if (groundZ(a, b) != z || t > k - .05 || !free(a, b, .17, hero)) continue;
    let ok = 1; for (let q = .1; q < r && ok; q += .1) if (tight(lerp(x, a, q / r), lerp(y, b, q / r)) > k + .02 || blocks.some(o => { const u = lerp(x, a, q / r), v = lerp(y, b, q / r); return u > o[0] && u < o[1] && v > o[2] && v < o[3] })) ok = 0;
    const c = r + t * 6 + Math.hypot(a - hero.x, b - hero.y) * .25; if (ok && c < cost) { cost = c; best = [a, b]; }
  }
  return best;
}
let still_ = 0;
every.push(dt => {           // 서 있는 자리가 상대와 너무 가까우면 한 걸음 물러섬
  if (!hero?.on || hero.moving || hero.path || hero.keep || hero.lock || hero.act != 'idle') { still_ = 0; return; } if ((still_ += dt) < .25) return; still_ = -1;
  const f = (a, b) => { const y = rad(a.yaw), dx = b.x - a.x, dy = b.y - a.y; return (Math.sin(y) * dx - Math.cos(y) * dy) / (Math.hypot(dx, dy) || 1) };
  if (!others().some(w => Math.hypot(w.x - hero.x, w.y - hero.y) < need_(w) - .08 && Math.max(f(w, hero), f(hero, w)) > .3)) return;
  const [x, y] = roomy(hero.x, hero.y); if (Math.hypot(x - hero.x, y - hero.y) > .08) hero.step(x, y);
});
async function goAct(a) {
  if (busy || !usable(a)) return; const p = pos(a), no = stageNo;
  if (a.to || Math.hypot(p[0] - hero.x, p[1] - hero.y) > a.r) { let t = a.go ? a.go() : a.to || p; if (!a.go) t = !a.to && others().some(w => Math.hypot(w.x - p[0], w.y - p[1]) < .3) ? roomy(lerp(p[0], hero.x, .5 / Math.max(.5, Math.hypot(p[0] - hero.x, p[1] - hero.y))), lerp(p[1], hero.y, .5 / Math.max(.5, Math.hypot(p[0] - hero.x, p[1] - hero.y)))) : roomy(t[0], t[1]); if (hero.held?.name == 'i_stool') { const d = Math.hypot(t[0] - p[0], t[1] - p[1]) || 1, k = Math.max(1, .62 / d); t = [p[0] + (t[0] - p[0]) * k, p[1] + (t[1] - p[1]) * k]; } if (Math.hypot(t[0] - hero.x, t[1] - hero.y) > .22) { const ok = await hero.go(t[0], t[1], !hero.slow && Math.hypot(t[0] - hero.x, t[1] - hero.y) > 3); if (!ok && Math.hypot(p[0] - hero.x, p[1] - hero.y) > a.r + .4) return; } }
  if (busy || no != stageNo || !usable(a)) return;   // 걷는 사이 무대가 바뀌었으면 앞 무대의 일은 하지 않음
  doAct(a);
}
async function doAct(a) {
  if (busy) return; busy++; const no = stageNo; hero.stop(); const p = pos(a); hero.face_(p[0], p[1]); $('#hint').hidden = true; coached();
  try {
    let f = a.do;
    if (a.acts) { const A = typeof a.acts == 'function' ? a.acts() : a.acts, k = Object.keys(A), i = k.length > 1 ? await choose([...k, '그만두기'], { ask: a.n }) : 0; f = A[k[i]]; if (!f) return; }
    a.seen = 1; await f(); if (a.color !== 0 && U.all.to == 0 && !a.bl) { a.bl = 1; bloom(p[0], p[1], p[2] - .2, a.big || 1.7); }
    if (a.once) a.gone = 1;
  } finally { busy--; if (hero.on && hero.act != 'idle' && !hero.keep && !(no != stageNo && hero.lock)) hero.do('idle'); S.time = playTime; }
}
/** 주머니에서 골라 보여 줌 */
async function showTo(react) { if (!S.pocket.length) return lines('주머니가 비어 있다.'); const i = await choose([...S.pocket.map(id => THINGS[id].n), '그만두기'], { ask: '무엇을 보여 줄까' }), id = S.pocket[i]; if (id) await (react[id] || react.other)(); }

// 그래픽 장치가 끊기고 5초 안에 돌아오지 않으면 화면을 새로 열어 하던 장면부터. 다시 열어도 안 되면 fail_ 이 알림
cv.addEventListener('webglcontextlost', () => setTimeout(function f() { if (!gl.getContext().isContextLost()) return; if (document.hidden) return setTimeout(f, 1000); $('#title').hidden && !introOn ? redo(0) : location.reload(); }, 5000));

// ---------- 걷기 ----------
const down = {}, KEYS = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ShiftLeft: 'run', ShiftRight: 'run' };
let playTime = 0, steps = 0;
addEventListener('keydown', e => {
  if (e.target.tagName == 'INPUT') return;
  if (KEYS[e.code]) { if ($('#view').hidden && $('#panel').hidden) { down[KEYS[e.code]] = 1; e.preventDefault(); } }
  const go = e.key == ' ' || e.key == 'Enter' || e.code == 'KeyE';
  if (go && !e.repeat && $('#view').hidden && $('#panel').hidden && $('#title').hidden) { const A = document.activeElement; if (A?.closest?.('#choices,.over' + (ACT.length ? '' : ',#tags'))) { if (e.code == 'KeyE') A.click(); return; } e.preventDefault(); if (advance) advance(); else if (!busy && nearA) doActKey(nearA); else if (!busy && AIM && !C.fix) toast(trf('조금 더 가까이 가야 합니다. F를 누르면 {0} 쪽으로 걸어갑니다', AIM.n)); }
  else if (/^[1-7]$/.test(e.key) && !$('#choices').hidden && $('#panel').hidden) $('#choices').children[e.key - 1]?.click();
  else if ((e.code == 'KeyI' || e.key == 'Tab') && !busy && $('#title').hidden && $('#panel').hidden) { e.preventDefault(); memory(); }
  else if (e.key == 'Escape' && $('#view').hidden) { if (!$('#panel').hidden) $('#panel').close?.(); else menu(); }
});
const doActKey = a => a.to && Math.hypot(a.to[0] - hero.x, a.to[1] - hero.y) > .35 ? goAct(a) : doAct(a);
addEventListener('keyup', e => { if (KEYS[e.code]) down[KEYS[e.code]] = 0; }); addEventListener('blur', () => { for (const k in down) down[k] = 0; });
function control(dt) {
  if (!busy) playTime += dt;
  if (busy || C.fix || !hero.on || hero.lock) { if (!hero.path && !hero.auto) hero.moving = 0; return; }
  const dx = (down.r || 0) - (down.l || 0), dy = (down.u || 0) - (down.d || 0);
  if (dx || dy) { const x0 = hero.x, y0 = hero.y;
    if (hero.path) hero.stop(); const d = Math.hypot(dx, dy), run = hero.run_ = !!down.run && !hero.slow, sp = hero.speed * (run ? 1.9 : 1) * dt, x = hero.x + dx / d * sp, y = hero.y + dy / d * sp, r = hero.r;
    if (free(x, y, r, hero)) { hero.x = x; hero.y = y; } else if (dx && free(x, hero.y, r, hero)) hero.x = x; else if (dy && free(hero.x, y, r, hero)) hero.y = y; else if (!free(hero.x, hero.y, r, hero) && free(x, y, .05, hero)) { hero.x = x; hero.y = y; }
    hero.yawTo = Math.atan2(dx, -dy) * 180 / Math.PI; hero.moving = hero.x != x0 || hero.y != y0 ? 1 : 0; hero.act = 'idle';      // 벽에 막혀 나아가지 못하면 제자리걸음을 하지 않음
  } else if (!hero.path) hero.moving = 0;
  if (hero.moving) { const n = Math.floor(hero.phase / Math.PI - .5 - (hero.q0 || 0)); if (n != steps) { steps = n; PHYS.splash(hero); const g_ = region(hero.x, hero.y); sfx(['maru', 'an', 'ai', 'porch', 'gyeot', 'final', 'jachwi', 'binso', 'binso2', 'bada'].includes(g_) || PLACE[era].hard ? 'step' : 'soft', .3); } }
}
const ray = new THREE.Raycaster();
cv.addEventListener('pointerdown', e => {
  if (advance) return advance(); if (busy || C.fix || !hero?.on) return;
  const r = cv.getBoundingClientRect(), W = r.width, hit = ACT.filter(usable).map(a => { const [x, y, f] = project(...pos(a)); return [f ? Math.hypot(x * W - e.clientX + r.left, y * r.height - e.clientY + r.top) : 1e9, a]; }).sort((a, b) => a[0] - b[0])[0]; if (hit && hit[0] < W * .03 && !hit[1].b.hidden) return goAct(hit[1]);      // 물건 언저리를 눌러도 그 물건으로 감
  ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
  let z = 0; const o = ray.ray.origin, d = ray.ray.direction; for (let i = 0; i < 2; i++) { const t = (z - o.z) / d.z, x = o.x + d.x * t, y = o.y + d.y * t; if (t < 0) return; const g = groundZ(x, y); if (g == z || i) { hero.go(x, y, !hero.slow && (e.detail > 1 || Math.hypot(x - hero.x, y - hero.y) > 4)); mark(x, y, g); break; } z = g; }
});
let ring; function mark(x, y, z) { ring ??= (() => { const m = new THREE.Mesh(new THREE.RingGeometry(.09, .13, 24), new THREE.MeshBasicMaterial({ color: '#c4581c', transparent: true, depthWrite: false })); scene.add(m); every.push(dt => { m.material.opacity = Math.max(0, m.material.opacity - dt * 1.6); m.scale.setScalar(1 + (1 - m.material.opacity) * .8); m.visible = m.material.opacity > 0; }); return m; })(); ring.position.set(x, y, z + .012); ring.material.opacity = 1; }
addEventListener('pointerdown', e => { if (advance && $('#panel').hidden && $('#view').hidden && (e.target == document.body || e.target == document.documentElement)) advance(); });      // 그림 바깥의 남는 자리를 눌러도 대사를 넘김
cv.parentElement.addEventListener('wheel', e => { if (!busy) C.zoom = clamp(C.zoom * (1 + e.deltaY * .0008), .62, 1.3); }, { passive: true });
box.onclick = () => advance?.();
// 한 번 누른 것이 두 번 먹지 않게: 누른 뒤에 새로 뜬 말풍선, 고르기, 이름표, 창의 단추에는 그 손가락의 click 을 넘기지 않음
let downT = null; addEventListener('pointerdown', e => downT = e.target, true);
addEventListener('click', e => { const d = downT; downT = null; const b = d && e.isTrusted && e.detail && e.target.closest?.('#choices button,#tags .tag,#box,#view button,#panel button,.over button'); if (b && !b.contains(d)) { e.stopPropagation(); e.preventDefault(); } }, true);

/** 손을 움직이는 동안 바뀌는 글. 빨리 움직여 글이 밀려도 하나씩 읽을 만큼 보이고, end 는 남은 글을 다 보인 뒤 누를 때까지 기다림(일곱 자가 안 되는 글은 저절로). 일을 마친 뒤에는 누르면 바로 다음 */
function reel(p, foot) {
  const L = []; const born = performance.now(); let last = '', run = null, hit = null, hand = 0, lock = 0;
  const stay = ms => new Promise(r => { hand = 0; hit = () => { hand = 1; r(); }; if (ms) sleep(ms).then(r); });
  const go = async () => { const w = readMs(p.textContent) - (performance.now() - born); if (w > 0) await stay(w);      /* 할 일을 적은 첫 글도 읽은 뒤에 바꿈 */ while (L.length) { p.textContent = tr(L.shift()); lock = Math.max(lock, performance.now() + 600); await stay(readMs(p.textContent)); } run = null; };
  return {
    put(t) { if (t != last) { L.push(last = t); run ??= go(); } },
    async end() {
      const long = last && [...tr(last)].length > 6; if (!run && !long) return sleep(700);
      if (!foot) p.after(foot = el('small')); foot.innerHTML = nextKey(); lock = Math.max(lock, performance.now() + 900);      // 하던 손이 남아 한 번 더 누른 것은 세지 않음
      const ev = ['pointerdown', 'keydown'], f = e => {
        if (!$('#panel').hidden || e.target.closest?.('#bar') || e.type == 'keydown' && e.key != ' ' && e.key != 'Enter' && e.code != 'KeyE') return;
        e.preventDefault(); e.stopPropagation(); if (!e.repeat) advance();
      };
      advance = () => { if (FAST.on || performance.now() > lock) hit(); }; for (const n of ev) addEventListener(n, f, true);
      await Promise.all([sleep(700), run]); if (long && !hand && !FAST.on) await stay(); advance = null; for (const n of ev) removeEventListener(n, f, true);
    },
  };
}

// ---------- 소리 크기를 돌리는 다이얼 ----------
/** 끌어서 돌림. o: {from, ask, tick(v, dv), done(v)} */
function dial(o) {
  busy++;
  return new Promise(fin => {
    const p = $('#dial'); p.hidden = false; p.className = o.side || ''; let v = o.from; const k = el('div', 'knob'), t = el('p', '', o.ask), n = el('i'), arc = el('div', 'arc'); k.append(n); arc.append(k); p.replaceChildren(arc, t); k.tabIndex = 0; k.setAttribute('role', 'slider'); k.setAttribute('aria-label', '소리 크기'); k.setAttribute('aria-valuemin', 0); k.setAttribute('aria-valuemax', 100);
    const R = reel(t); let stop = 0; const set = x => { if (stop) return; const nv = clamp(x, 0, 1), dv = nv - v; if (Math.floor(nv * 12) != Math.floor(v * 12)) sfx('click', .22); v = nv; arc.style.setProperty('--v', v); k.setAttribute('aria-valuenow', Math.round(v * 100)); const r = o.tick(v, dv, R.put); if (r === true) end(); };
    const end = async () => { stop = 1; await R.end(); p.hidden = true; p.replaceChildren(); busy--; fin(v); };
    let last = null; k.onpointerdown = e => { last = e.clientX + -e.clientY; k.setPointerCapture(e.pointerId) }; k.onpointermove = e => { if (last === null) return; const q = e.clientX - e.clientY; set(v + (q - last) / 260); last = q }; k.onpointerup = () => last = null; k.onkeydown = e => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) { set(v + d * .035); e.preventDefault(); e.stopPropagation(); } };
    k.onblur = () => setTimeout(() => { if (!stop && document.activeElement == document.body && $('#panel').hidden) k.focus({ preventScroll: true }); });      // 바깥을 눌러도 글쇠와 패드가 계속 듣게
    arc.style.setProperty('--v', v); k.focus({ preventScroll: true }); p.set = set; p.val = () => v;
  });
}

// ---------- 기억 상자 ----------
let tab = '물건';
async function memory(o = {}) {
  busy++;      // 물건을 받는 동안 또 눌러도 겹쳐 열리지 않게 먼저 셈
  await need([...new Set([...S.clues.map(i => CLUES[i]?.m), ...S.pocket.map(i => THINGS[i]?.m)].filter(Boolean).map(m => 'i_' + m))]);
  sfx('open', .6); $('#bBox').classList.remove('new'); $('#hint').hidden = true;
  const p = $('#panel'); p.hidden = false; paused = true;
  await new Promise(fin => {
    p.close = () => { if (o.task) return; close() }; const close = () => { p.hidden = true; p.replaceChildren(); p.close = null; fin() };
    const d = el('div', 'mem'), nav = el('div', 'nav'), body = el('div', 'body'); p.replaceChildren(d); d.append(nav, body);
    const TABS = { 물건: things, 말: words, 사진첩: album, '집의 시간': house };
    const open = t => { tab = t; [...nav.children].forEach(b => b.classList.toggle('sel', b.dataset.t == t)); body.className = 'body ' + { 물건: 'things', 말: 'words', 사진첩: 'album', '집의 시간': 'house' }[t]; body.replaceChildren(); TABS[t](); };
    nav.append(el('h3', '', '기억 상자')); for (const t in TABS) { const b = el('button', '', t); b.dataset.t = t; b.onclick = () => { sfx('page', .5); open(t) }; nav.append(b); }
    const sum = el('p', 'sum', trf('모은 기억 {0}\n숨은 기억 {1}\n이어진 말 {2} / {3}', S.clues.filter(i => mine(i) && !CLUES[i].secret).length, S.clues.filter(i => mine(i) && CLUES[i].secret).length, S.lit.filter(linked).length, S.words.length)); nav.append(sum); const fed = S.clues.filter(i => !mine(i)).length; if (fed) sum.append('\n', el('small', '', trf('건너뛴 장면에서 채운 기억 {0}', fed)));
    const x = el('button', 'btn', '닫기'); x.onclick = () => p.close(); if (!o.task) nav.append(x);
    function things() {
      const g = el('div', 'grid'); body.append(g);
      const G_ = {}; for (const id in CLUES) { const c = CLUES[id]; if (c.ch > reached()) continue; (G_[tr(CHS[c.ch].no) + ', ' + tr(c.year)] ??= []).push(id); }
      for (const y of Object.keys(G_).reverse()) {
        g.append(el('h4', '', y));
        for (const id of G_[y]) { const c = CLUES[id]; const b = el('button', 'cl' + (has(id) ? '' : ' no') + (c.secret ? ' sec' : '')); if (has(id)) { const i = el('img'); i.src = thumb(c.m); i.alt = ''; b.append(i, el('span', '', c.n)); const lf = (c.hot || []).some(h => !S.hot.includes(h.id)); if (lf) b.append(el('u', '', '더 볼 곳')); b.onclick = () => { paused = false; inspect({ ...c, text: note(c) }, { close: '다시 넣기' }).then(() => { paused = true; open('물건') }) }; } else { b.append(el('b', '', '?'), el('span', '', c.where)); b.disabled = true; } g.append(b); }
      }
      if (!g.children.length) body.append(el('p', 'empty', '아직 비어 있다.'));
    }
    function words() {
      const T = o.task ? BOARD[o.task] : null;
      if (!T) { if (!S.words.length) body.append(el('p', 'empty', '아직 적어 둔 말이 없다.')); for (const w of [...S.words].reverse()) { const e = el('div', 'wd' + (S.lit.includes(w.id) ? ' lit' : '')); e.append(el('b', '', w.text), el('small', '', w.from)); if (S.lit.includes(w.id)) e.append(el('p', '', BOARD[w.id]?.sol || WORDS[w.id].sol)); else e.append(el('p', 'q', '아직 뜻을 모른다.')); body.append(e); } return; }
      const slot = el('div', 'slots'), sel = []; body.append(el('h4', '', T.q), el('p', 'hintp', T.hint), slot); const g = el('div', 'grid small'), msg = el('p', 'msg'), ok = el('button', 'btn main', '이어 보기'); ok.disabled = true;
      const paint = () => { slot.replaceChildren(...T.need.map((_, i) => { const s = el('button', 'slot'), id = sel[i]; if (id) { const m = el('img'); m.src = thumb(CLUES[id].m); s.append(m, el('span', '', CLUES[id].n)); s.onclick = () => { sel.splice(i, 1); paint() }; } else s.textContent = '?'; return s })); ok.disabled = sel.length < T.need.length;[...g.children].forEach(b => b.classList.toggle('sel', sel.includes(b.id_))) };
      for (const id of [...new Set([...S.clues.filter(q => T.need.includes(q)), ...S.clues.filter(q => CLUES[q].ch == CHS_NOW()).slice(-14), ...S.clues.filter(q => T.no[q])])].sort()) { const c = CLUES[id], b = el('button', 'cl'), i = el('img'); i.src = thumb(c.m); b.append(i, el('span', '', c.n)); b.id_ = id; b.onclick = () => { sfx('ui', .4); const k = sel.indexOf(id); if (k >= 0) sel.splice(k, 1); else { if (sel.length >= T.need.length) sel.shift(); sel.push(id); } msg.textContent = note(c); paint() }; g.append(b); }
      ok.onclick = async () => { if (T.need.every(n => sel.includes(n))) { sfx('link'); ok.disabled = true; body.replaceChildren(el('div', 'sol')); const q = body.firstChild; q.append(el('b', '', T.q), el('p', '', T.sol)); if (T.word && !S.lit.includes(T.word)) S.lit.push(T.word); if (T.word) (S.linked ??= {})[T.word] = 1; save(); const b = el('button', 'btn main', '다음'); b.onclick = close; q.append(b); } else { sfx('no', .7); const bad = sel.find(n => !T.need.includes(n)); msg.textContent = T.no[bad] || '이 물건은 그 말과 조금 떨어져 있는 것 같다.'; } };
      const r = el('div', 'row'); r.append(ok); body.append(g, msg, r); paint(); p.board = { T, g, ok };
    }
    function album() { if (!S.photos.length) return body.append(el('p', 'empty', '아직 붙인 사진이 없다.')); S.photos.forEach((f, i) => { const e = el('figure'), m = el('img'); m.src = f.src; m.alt = f.t; e.style.setProperty('--r', (i * 37 % 7 - 3) * .7 + 'deg'); e.append(m, el('figcaption', '', f.t)); body.append(e); }); }
    function house() {
      const R = [['아이방', [12.3, 11.5, 14, 37.5]], ['안방', [26.5, 11.5, 13.4, 37.5]], ['마루', [40.1, 11.5, 21.3, 37.5]], ['공장', [62, 7.5, 30.3, 43]], ['마당', [3.3, 51.5, 93.5, 39]]].map(([n, r]) => [n, ...r]); const YS = [...new Set(Object.values(CLUES).filter(c => c.ch <= reached() && R.some(r => r[0] == c.room)).map(c => c.year))].sort((a, b) => parseInt(a) - parseInt(b)); let y = o.y || YS[YS.length - 1]; if (!y) return body.append(el('p', 'empty', '아직 옛집에 가지 않았다.'));
      const sw = el('div', 'row'), m = el('div', 'plan'), t = el('p', 'msg', '방을 누르면 그곳에 남은 기억이 보인다.'); body.append(sw, m, t);
      const paint = () => { sw.replaceChildren(...YS.map(k => { const b = el('button', 'btn' + (k == y ? ' main' : ''), k); b.onclick = () => { y = k; sfx('page', .4); paint() }; return b })); m.className = 'plan ' + (y[0] == '1' || y.startsWith('200') ? 'old' : 'now'); m.replaceChildren(...R.map(([n, x, yy, w, h]) => { const b = el('button'); Object.assign(b.style, { left: x + '%', top: yy + '%', width: w + '%', height: h + '%' }); const C_ = Object.entries(CLUES).filter(([, c]) => c.room == n && c.year == y), k = C_.filter(([i]) => has(i)); b.append(el('b', '', n)); const pp = el('div'); C_.forEach(([i, c]) => { if (has(i)) { const im = el('img'); im.src = thumb(c.m); im.alt = c.n; pp.append(im) } else pp.append(el('s', '', c.secret ? '·' : '?')) }); b.append(pp); b.classList.toggle('full', k.length && k.length == C_.length); b.onclick = () => t.textContent = ['', k.map(([, c]) => tr(c.n)).join(', '), !C_.length ? '여기에는 따로 남은 것이 없다.' : k.length < C_.length ? '아직 찾지 못한 것이 있다.' : '이 방의 기억은 다 모았다.'].map((x, i) => i ? tr(x) : tr(n) + '.').filter(Boolean).join(' '); return b })) }; paint();
    }
    open(o.task ? '말' : tab); if (o.task) [...nav.querySelectorAll('button')].forEach(b => b.disabled = b.dataset.t != '말');
  });
  paused = false; busy--; sfx('soft', .4);
}
const note = c => typeof c.text == 'function' ? c.text() : c.text;
async function photo(t) { if (S.photos.some(f => f.t == t)) return; const src = await snapshot(); S.photos.push({ src, t }); const f = $('#flash'); f.replaceChildren(Object.assign(el('img'), { src }), el('span', '', t)); f.classList.remove('on'); void f.offsetWidth; const ms = Math.max(2900, readMs(tr(t)) / .64); f.style.animationDuration = ms + 'ms'; f.classList.add('on'); sfx('click', .6); await sleep(ms - 600); }

// ---------- 멈춤, 저장, 처음 화면 ----------
let lost_ = '';      // 저장이 모자랄 때의 알림. 같은 말은 한 번만
function save() {
  S.time = playTime; const L_ = FLOW(), at = i => L_[i] ? L_[i].ci + L_[i].t : ''; S.at = { part: at(S.part), top: at(S.top || 0) }; const filed = file_(KEY, S); if (store_(KEY, S)) return; const q = { ...S, photos: [...S.photos] };       // 저장할 자리가 모자라면 오래된 사진부터 덜어 냄
  const tell = async t => { if (await filed || lost_ == t) return; lost_ = t; toast(t, null, 6000); };
  while (q.photos.length) { q.photos.splice(0, 4); if (store_(KEY, q)) return tell('저장할 자리가 모자라 오래된 사진은 남기지 못했습니다.'); }
  tell('진행을 저장하지 못했습니다. 저장 공간을 확인해 주세요.');
}
/** 세워서 하는 중인지. 그때는 글과 창이 그림 아래까지 내려감 (web.css) */
const tall = () => getComputedStyle(stage).overflow == 'visible';
const look = () => { stage.style.setProperty('--fs', opt.fs); fitTitle(); };
addEventListener('resize', () => fitTitle());
/** 첫 화면의 글과 단추가 아래 제작자 글과 화면 밖으로 넘치지 않을 때까지만 줄임. 단추 수, 글자 크기, 언어에 따라 달라짐 */
function fitTitle() {
  const t = $('#title'), q = t.querySelector('.in'), m = q.querySelector('.m'), f = t.querySelector('.foot'); if (t.hidden) return;
  for (let k = 1; k > .5; k -= .03) { q.style.fontSize = k + 'em'; f.style.fontSize = k * .8 + 'em'; const s = stage.getBoundingClientRect(), b = m.getBoundingClientRect(); if (b.bottom <= f.getBoundingClientRect().top - s.height * .02 && b.right <= s.left + s.width * (tall() ? 1 : .61)) return; }
}
let HELP = `걷기: 방향 키나 W A S D, 또는 갈 곳을 누르기<br>다음에 갈 곳으로 저절로 걷기: F<br>달리기: Shift 누른 채 걷기<br>살펴보기: E, 스페이스, 또는 이름표 누르기<br>말 넘기기: 스페이스, 또는 화면 누르기<br>기억 상자: I &nbsp; 도움말: H &nbsp; 멈춤: Esc &nbsp; 가까이, 멀리: 마우스 휠<br>게임패드: 왼쪽 스틱 걷기, A 살펴보기, X 저절로 걷기, Y 기억 상자, RB 달리기, Start 멈춤`;
/** 설정과 조작 안내. 처음 화면과 멈춤에서 함께 씀 */
function options(d) {
  const o = el('div'); o.innerHTML = `<label><span>음악</span><input type="range" min="0" max="1" step=".05" data-k="mus"></label><label><span>생활 소리</span><input type="range" min="0" max="1" step=".05" data-k="snd"></label><label><span>글자 크기</span><input type="range" min=".85" max="1.3" step=".05" data-k="fs"></label><label><span>글 빠르기</span><input type="range" min=".6" max="3" step=".2" data-k="sp"></label><label><span>화질</span><button class="btn" data-gq></button></label><label><span>뒤 흐리기</span><button class="btn" data-fo></button></label><label><span>길 안내</span><button class="btn" data-way></button></label><div class="two"><label><span>화면 흔들림</span><button class="btn" data-calm></button></label><button class="btn" data-full>전체 화면</button></div><h3 class="k">조작</h3><p>${HELP}</p>`;
  for (const i of o.querySelectorAll('input')) { i.value = opt[i.dataset.k]; i.oninput = () => { opt[i.dataset.k] = +i.value; vol(); look(); write(OPT, opt) } }
  o.querySelectorAll('label .btn').forEach((b, i) => { const s = b.previousElementSibling; s.id = 'os' + i; b.id = 'ob' + i; b.setAttribute('aria-labelledby', s.id + ' ' + b.id); });      // 읽어 주는 프로그램이 이름과 지금 값을 함께 읽게
  const c = o.querySelector('[data-calm]'), t = () => c.textContent = opt.calm ? '없앰' : '있음'; t(); c.onclick = () => { opt.calm = opt.calm ? 0 : 1; write(OPT, opt); t() };
  const g = o.querySelector('[data-gq]'), n = () => g.textContent = ['자동', '높음', '보통', '가벼움'][opt.gq || 0]; n(); g.onclick = () => { opt.gq = ((opt.gq || 0) + 1) % 4; write(OPT, opt); n(); gfx() };
  const fb = o.querySelector('[data-fo]'), fn = () => fb.textContent = ['보통', '진하게', '없음'][opt.fo || 0]; fn(); fb.onclick = () => { opt.fo = ((opt.fo || 0) + 1) % 3; write(OPT, opt); fn() };
  const w = o.querySelector('[data-way]'), u = () => w.textContent = opt.way === 0 ? '없음' : '발자국과 화살표'; u(); w.onclick = () => { opt.way = opt.way === 0 ? 1 : 0; write(OPT, opt); u() };
  o.querySelector('[data-full]').hidden = !document.fullscreenEnabled || !!window.phoneBox; o.querySelector('[data-full]').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => { });
  d.append(o);
}
function sheet(title, fill, btns) {
  busy++; paused = !$('#title').hidden ? paused : true; const p = $('#panel'), d = el('div', 'sheet'); d.append(el('h3', '', title)); fill(d); const r = el('div', 'row'); d.append(r);
  const close = () => { p.hidden = true; p.replaceChildren(); p.close = null; paused = false; busy-- }; p.close = close;
  for (const [t, f, m] of btns) { const b = el('button', 'btn' + (m ? ' main' : ''), t); b.onclick = () => f ? f(close) : close(); r.append(b) } p.replaceChildren(d); p.hidden = false; r.lastChild.focus({ preventScroll: true });
}
/** 걷는 동안, 그리고 말이나 고르기를 기다리는 동안 열림 */
function menu() {
  if (!$('#title').hidden || !$('#panel').hidden || !$('#view').hidden || busy && !advance && $('#choices').hidden) return;
  const f = document.activeElement; sfx('page');
  sheet('잠시 멈춤', options, [['이 장면 다시 하기', () => redo(0)], ...(S.part ? [['앞 장면 다시 하기', () => redo(-1)]] : []), ['다음 장면으로', () => skipTo()], ['처음 화면으로', () => { save(); location.reload() }], ['이어서 하기', c => { c(); f?.focus?.({ preventScroll: true }); }, 1]]);
}

// 창 안의 글이 다 보이도록 글자를 조금씩 줄여 맞춤. 길게 넘겨 보는 목록(기억 상자의 물건과 사진, 장면 고르기)은 그대로 둠
function fit(d) {
  d.style.fontSize = ''; const r0 = parseFloat(getComputedStyle(d).fontSize) / parseFloat(getComputedStyle(d.parentElement).fontSize), st = tall() ? { top: 0, bottom: innerHeight, height: innerHeight } : $('#stage').getBoundingClientRect(), L = [d, ...d.querySelectorAll('.winfo,.wlist,.body,.nav')].filter(e => !e.matches('.wide,.things,.album,.words:not(:has(.slots)):not(:has(.sol))'));
  const over = () => { const b = d.getBoundingClientRect(), m = st.height * .02; return b.top < Math.max(st.top + m, d.id == 'choices' && !tall() ? $($('#steps').hidden ? '#bar' : '#steps').getBoundingClientRect().bottom + m / 2 : 0) || b.bottom > st.bottom - m || L.some(e => /auto|scroll/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 1) };
  for (let k = 1, m = d.matches('.sheet:has(.credit,[data-k])') ? .86 : tall() ? .8 : touch_() && d.matches('.weigh,.sheet:not(.help)') ? .8 / Math.max(1, opt.fs) : .5; k > m && over(); k -= .04) d.style.fontSize = r0 * k + 'em';   // 설정과 만든이는 덜 줄이고 넘겨 봄
}
new MutationObserver(ms => { const s = new Set; for (const m of ms) { const r = (m.target.closest ? m.target : m.target.parentElement)?.closest('#panel,#view,.over,#choices') || [...m.addedNodes].find(n => n.matches?.('.over')); if (r && !r.hidden) for (const d of r.id == 'choices' ? [r] : r.querySelectorAll('.weigh,.mem,.sheet,.led2,.info,.quest')) s.add(d) } s.forEach(fit) }).observe($('#stage'), { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });

// ---------- 나란히 놓고 정하기 ----------
/** 여러 길을 나란히 보고 하나를 고름. list: [{n, m 그림, t 한 줄, info: [[꼬리표, 글]..], see 가 보기}] 고른 번호를 돌려줌 */
function weigh(title, list, o = {}) {
  box.hidden = true; busy++; sfx('page', .6);
  return new Promise(fin => {
    const p = $('#panel'), d = el('div', 'weigh' + (o.cls ? ' ' + o.cls : '')); p.replaceChildren(d); p.hidden = false; p.close = () => { }; let sel = o.sel ?? -1;
    const hd = el('div', 'whead'); hd.append(el('h3', '', title), el('p', '', o.sub || '하나씩 눌러 보고 정합니다.')); const L_ = el('div', 'wlist'), I = el('div', 'winfo'), r = el('div', 'row'); d.append(hd, L_, I, r);
    const done = v => { p.hidden = true; p.replaceChildren(); p.close = null; busy--; sfx('ui', .5); fin(v) };
    const ok = el('button', 'btn main', o.ok || '이것으로'); ok.onclick = () => done(sel); const see = el('button', 'btn', o.see || '미리 가 보기'); see.onclick = () => done({ see: sel });
    const paint = () => { [...L_.querySelectorAll('button')].forEach((b, i) => { b.classList.toggle('sel', i == sel); b.setAttribute('aria-pressed', i == sel) }); I.scrollTop = 0; I.replaceChildren(); ok.disabled = sel < 0 && !o.ok; see.hidden = sel < 0 || !list[sel].see; if (sel < 0) return I.append(el('p', 'empty2', o.empty || '왼쪽에서 하나를 누르면 자세한 내용이 보입니다.')); const c = list[sel]; I.append(el('h4', '', c.n), el('p', 'wt', c.t)); for (const [k, t] of c.info || []) { const q = el('p', 'wi'); q.append(el('b', 'k' + k, k), t); I.append(q) } };
    if (o.top) L_.append(o.top); list.forEach((c, i) => { const b = el('button'); if (c.m) { const im = el('img'); im.src = thumb(c.m); im.alt = ''; b.append(im) } b.append(el('span', '', c.n)); if (c.v) b.append(el('em', '', c.v)); b.onclick = () => { sel = i; sfx('ui', .4); paint() }; L_.append(b) });
    if (o.talk) { const b = el('button', 'btn', '해준과 의논하기'); b.onclick = () => done('talk'); r.append(b) } r.append(see, ok); const sb = srcBtn(SRC.w[title]); if (sb) r.prepend(sb); paint(); p.weigh = { list, done, set: i => { sel = i; paint() } }; if (PICK) setTimeout(() => done(PICK(list.map(c => c.n), { weigh: title })), 60);
  });
}
/** 지금 어디쯤인지 늘 보이는 줄 */
function stage_(list, now = 0) { const e = $('#steps'); e.hidden = !list; if (!list) return; e.replaceChildren(...list.map((t, i) => el('span', i < now ? 'past' : i == now ? 'now' : '', t))); }

// ---------- 게임패드 ----------
for (const n of ['pointerdown', 'keydown']) addEventListener(n, e => { if (e.isTrusted) document.documentElement.classList.remove('pad') }, true);
const pad = {};
every.push(() => {
  const g = [...navigator.getGamepads?.() || []].find(Boolean); if (!g) return; const A = document.activeElement && document.activeElement != document.body ? document.activeElement : null, to = A || document.body;
  const key = (n, on, code, k) => {
    if (on && pad[n] && /^Arrow/.test(k) && A?.matches('#dial .knob') && performance.now() - pad.t > 60) { pad.t = performance.now(); to.dispatchEvent(new KeyboardEvent('keydown', { code, key: k, bubbles: true, cancelable: true })); }      // 다이얼은 스틱을 기울이고 있으면 계속 돎
    if (on && !pad[n]) {
      pad.t = performance.now() + 250;
      document.documentElement.classList.add('pad'); const step = { l: -1, r: 1 }[n];
      if (n == 'a' && A?.closest('#choices,#panel,#title,#view,#lang,.over' + (ACT.length ? '' : ',#tags'))) A.click();
      else if (A?.type == 'range' && step) { step > 0 ? A.stepUp() : A.stepDown(); A.dispatchEvent(new Event('input')); }
      else to.dispatchEvent(new KeyboardEvent('keydown', { code, key: k, bubbles: true, cancelable: true }));
    }
    if (!on && pad[n]) to.dispatchEvent(new KeyboardEvent('keyup', { code, key: k, bubbles: true })); pad[n] = on;
  };
  const x = g.axes[0], y = g.axes[1], B = i => g.buttons[i]?.pressed;
  key('l', x < -.4 || B(14), 'ArrowLeft', 'ArrowLeft'); key('r', x > .4 || B(15), 'ArrowRight', 'ArrowRight'); key('u', y < -.4 || B(12), 'ArrowUp', 'ArrowUp'); key('d', y > .4 || B(13), 'ArrowDown', 'ArrowDown'); key('run', B(5) || B(7), 'ShiftLeft', 'Shift'); key('a', B(0), 'KeyE', 'e'); key('y', B(3), 'KeyI', 'i'); key('st', B(9) || B(1), 'Escape', 'Escape'); key('x', B(2), 'KeyF', 'f'); key('h', B(8), 'KeyH', 'h');
  const rb = B(5) && !$('#view').hidden; if (rb && !pad.rb) { const L = [...document.querySelectorAll('#view .dot,#view .btn')]; L[(L.indexOf(A) + 1) % L.length]?.focus(); } pad.rb = rb;
});
// 고르기와 메뉴를 방향 키로 오감
addEventListener('keydown', e => {
  const host = ['#panel', '#ask', '#choices', '#title'].map($).find(h => h && !h.hidden); if (!host || !e.key.startsWith('Arrow') || !$('#view').hidden || document.activeElement?.type == 'range' && /Left|Right/.test(e.key) || host.id == 'ask' && document.activeElement?.type == 'text' && /Left|Right/.test(e.key)) return;
  const long = /Up|Down/.test(e.key) && host.querySelector('.making .tocb,.album'); if (long) { long.scrollTop += (e.key == 'ArrowDown' ? 1 : -1) * long.clientHeight * .3; e.preventDefault(); e.stopImmediatePropagation(); return; }      // 긴 글과 사진첩은 위아래로 넘겨 봄
  const L_ = [...host.querySelectorAll('button:not(:disabled):not(.gone),input')].filter(b => b.offsetParent); if (!L_.length) return; const i = L_.indexOf(document.activeElement), d = /Down|Right/.test(e.key) ? 1 : -1; L_[i < 0 ? 0 : (i + d + L_.length) % L_.length].focus(); e.preventDefault(); e.stopImmediatePropagation();
}, true);
$('#bMenu').onclick = () => menu(); $('#bBox').onclick = () => { if (!busy) memory() }; $('#bHint').onclick = async () => { if (!busy) { sfx('vibe', .25); await lines(HINT()); } };
