// 다녀왔습니다: 모든 장이 함께 쓰는 도우미
const P = {}, F = () => S.F, M = () => S.M;
const CLUES = {}, THINGS = {}, BOARD = {}, WORDS = {}, CHS = [];
/** 장 하나를 올림. {no, t, load, clues, things, words, board, parts: [{t, f, load, pocket, gain}]} */
function chapter(c) { const i = CHS.push(c) - 1; c.load = [...new Set([...c.load, ...[...Object.values(c.clues || {}), ...Object.values(c.things || {})].map(q => 'i_' + q.m)])]; for (const k in c.clues) CLUES[k] = { ...c.clues[k], ch: i }; Object.assign(THINGS, c.things); Object.assign(WORDS, c.words); Object.assign(BOARD, c.board); }
const FLOW = () => CHS.flatMap((c, ci) => c.parts.map((p, pi) => ({ ...p, ci, pi, c })));
const CHS_NOW = () => FLOW()[S.part]?.ci ?? 0, reached = () => FLOW()[Math.max(S.top || 0, S.part)]?.ci ?? 0;
const DAD_ = {};      // 야위기 전의 아버지. 2026년 가을 장면(thin)에서만 P.olddad 를 바꿔 끼움
const wait = ms => sleep(ms), kid = () => P.kid;
const did = f => until(() => f() && !busy);
/** 필요한 모양을 불러옴 */
async function need(names) { if (names.every(n => RAW[n.split('__')[0]])) return; const e = $('#wait'); e.textContent = trf('불러오는 중 {0}%', 0); e.hidden = false; await load(names, v => e.textContent = trf('불러오는 중 {0}%', Math.round(v * 100))).catch(x => { e.hidden = $('#bar').hidden = true; fail_(x); throw x; }); e.hidden = true; }
/** 인물을 준비함 */
function cast(...ks) { for (const k of ks) if (!P[k]) { P[k] = new Who(k, k); P[k].sc0 = P[k].sc; } }
/** 같은 모습의 다른 사람(지나가는 아이, 문상객) */
function extra_(key, id) { P[key] ??= new Who(id, '-'); P[key].sc0 ??= P[key].sc; return P[key]; }
/** 편 우산을 오른손에 듦. tilt: 오른쪽으로 기울인 각도 */
function brolly(w, m, tilt = 0, side = -1) { const q = [side * .17, -.30, .92]; w.arm = { [side < 0 ? 'R' : 'L']: q }; w.drop(); const o = model('i_' + m, true); o.position.set(...q); o.scale.setScalar(1 / w.sc); o.rotation.y = rad(side * tilt); w.root.add(o); w.held = o; w.one = [side < 0 ? 'R' : 'L', 'fist']; return o; }
/** w 가 주인공 옆에서 같이 걸음 */
/** 마루의 상차림: 가운데 반찬, 사람마다 밥과 국과 수저. Q: [국그릇 x, y, 앉은 쪽 yaw] (0 이 부엌 쪽에 앉아 앞을 보는 사람). 먹는 사람의 수저는 Who.meal_ 이 놓으므로 빈 자리만 spoon 을 1 로 */
function bapsang(Q) {
  const near = Q.some(q => q[1] < -.2); put('food', 'table_food', near ? -.79 : -.75, near ? -.09 : -.12, .302, 0, near ? .85 : 1.2);
  Q.forEach(([x, y, a, spoon], i) => { put('bab' + i, 'bap', x, y, .302, a, .92); if (!spoon) return; const c = Math.cos(rad(a)), s = Math.sin(rad(a)); put('bsp' + i, 'spoon', x - c * .085, y - s * .085, .306, a + 180).scale.set(1.45, 1, 1.2); put('bch' + i, 'chops', x - c * .118 + s * .03, y - s * .118 - c * .03, .304, a + 180).scale.set(1.5, .96, .9); });
}
const clearSang = () => { take('food'); for (let i = 0; i < 4; i++) for (const k of ['bab', 'bsp', 'bch']) take(k + i); };
function pair(w, dx, dy) { w.pal = 1; return during(() => { w.x = hero.x + (typeof dx == 'function' ? dx() : dx); w.y = hero.y + dy; w.yaw = hero.yaw; w.moving = hero.moving; w.speed = hero.speed; w.run_ = 0; }); }
/** 가계부에서 날짜를 골라 찾음 */
async function pages(PG, key, ask, other) { const k = Object.keys(PG), seen = {}; for (; ;) { const i = await choose(k.map(q => q + (seen[q] ? ' (읽음)' : '')), { ask, days: k, key }); seen[k[i]] = 1; for (const t of [].concat(PG[k[i]])) await led(t); box.hidden = true; if (k[i] == key) return; await lines(other[k[i]] || '이날은 아니다.'); } }
const say1 = id => word(id, WORDS[id].text, WORDS[id].from);
/** 손을 뻗거나 쪼그려 앉아 집는 동작 */
async function grab(h = .9) { hero.do(h < .45 ? 'crouch' : 'reach', { h: h < .9 ? h : Math.min(1.25, h) }); await wait(650); }
function close(w, d = 2.7, dx = .5) { const h = w.z + 1.12 * w.sc; shot([w.x + dx, w.y - d, h + .45], [w.x, w.y, h], 27); }
const cut = () => { C.p.copy(C.fix.p); C.t.copy(C.fix.t); C.fov = C.fix.fov; };
const inspectClue = async (id, o) => inspect({ ...CLUES[id], text: note(CLUES[id]) }, o);
/** 살펴보고 기억 상자에 넣음 */
const keep = (id, h = .9, ...after) => async () => { await grab(h); const r = await inspectClue(id, { take: has(id) ? null : '기억하기', close: has(id) ? '내려놓기' : '그냥 두기' }); if (r) { clue(id); if (after.length) await lines(...after); } };
/** 둘러보기만 하는 자리 */
const see = (id, n, p, to, ...t) => ({ id, n, p, to, do: () => lines(...t) });
/** 사람이 자기 일을 돌아가며 함. q: [x, y, 방향, 동작, 옵션, 머무는 초] */
function life(w, list) {
  const id = w.life = {}; let i = 0;
  (async () => {
    while (w.life === id && w.on) {
      const q = list[i % list.length]; await until(() => !busy || w.life !== id); if (w.life !== id) return;
      if (Math.hypot(w.x - q[0], w.y - q[1]) > .25) { w.do('idle'); await w.go(q[0], q[1]); if (w.life !== id) return; if (Math.hypot(w.x - q[0], w.y - q[1]) > .4) { await wait(600); continue; } }
      w.yawTo = q[2]; w.do(q[3], q[4] || {}); let t = q[5]; const f = dt => { if (!busy) t -= dt * timeK; }; every.push(f); await until(() => t <= 0 || w.life !== id); every = every.filter(x => x != f); i++;
    }
  })();
}
const halt = w => { w.life = null; w.stop(); };
/** 말을 걸면 하던 일을 멈추고 돌아봄 */
async function chat(w, ...a) { w.stop(); const y = w.yaw, ac = w.act, o = w.opt; if (!['floor', 'sit', 'sleep', 'kneel', 'beside'].includes(ac)) { w.do('idle'); w.face_(hero.x, hero.y); } w.look = { x: hero.x, y: hero.y, h: hero.sc * 1.25 }; await wait(250); await lines(...a); w.look = null; if (w.on) { w.do(ac, o); w.yawTo = y; } }
/** 다이얼을 돌리는 동안 시간도 흐르게 함 */
async function turn(o) { const t = setInterval(() => $('#dial').set?.($('#dial').val()), 150); const v = await dial(o); clearInterval(t); return v; }
function clearStage() { stageNo++; for (const p of PEOPLE) { p.life = null; p.wear = null; p.outer = undefined; p.pal = p.keep = 0; p.look = null; p.lock = 0; p.arm = null; p.drop(); p.stop(); p.hide(); p.smile = mien(); p.slow = 0; p.shut = 0; p.old = p.id == 'olddad'; p.speed = 1.5; if (p.sc0) p.size(p.sc0); } clearProps(); acts([]); follow(); goal(''); ambFn = null; stage_(null); weather(); cv.style.filter = ''; C.shake = 0; $('#hint').hidden = true; for (const f of tmp) f(); tmp = []; }
let tmp = [];       // 장면이 끝날 때 치울 것
/** 장면 동안만 도는 일 */
function during(f) { every.push(f); const off = () => every = every.filter(x => x != f); tmp.push(off); return off; }
function as(w) { hero = w; }
/** 요에 누운 사람에게 이불을 덮어 줌. 일어나면 걷음 */
function tuck_(w) { const id = 'cv_' + w.raw; w.opt.cov = 1; put(id, 'cover', w.x, w.y + .075, groundZ(w.x, w.y) + .12).scale.set(1.04, .87, 1.2); const off = during(() => { if (!w.on || w.act != 'sleep') { take(id); off(); } }); return PROPS[id]; }
/** 새 장면: 장소, 빛, 전등, 주인공 */
/** 늘어뜨린 모양(수건)을 개어 평평하게 눕힘. k: 접힌 길이 */
function flat_(o, k) { o.rotation.x = Math.PI / 2; o.scale.z *= k; return o; }
function scene_(e, m, l = {}, w) { clearStage(); U.dry.value = w == 'snow' && ['sup', 'jandi', 'myo'].includes(e) ? 1 : 0; U.sweep.value.set(0, 0, 0, 0); U.pit.value.set(0, 0, 0, 0); setEra(e); if (e == 'myo') plot(0); mood(m, 1); lamps(l); paper(0); U.all.value = 1; if (w) weather(w); }
/** 선만 남은 장면: 살펴본 자리부터 색이 돌아옴 */
const faded = () => { paper(1); };
/** 할 일을 줄로 보여 주며 다 마칠 때까지 기다림. L: [[마쳤는지, 글]..] */
let retodo = null;      // 할 일 도중에 다른 곳을 다녀왔을 때 다시 보여 줌
async function todo(t, L_, ready) { const g = () => goal(t, L_.map(([d, x]) => (d() ? '*' : '') + x).join('\n')); g(); let off = during(g); retodo = () => { off = during(g); }; await did(() => L_.every(([d]) => d())); off(); goal(''); }
/** 큰 목표: 알아듣지 못한 말의 까닭을 찾아 아버지께 들려 드리기. 장이 끝날 때마다 알아들은 말과 남은 말, 옛집을 비우는 날(2025년 12월 5일)까지 남은 날을 보여 줌 */
const MEAN = { turn: '밤마다 나를 재우던 말이었다.', mot: '그래도 살고 있다는 말이었다.', way: '데리러 왔다는 말이었다.', boiler: '춥지 않게 있으라는 말이었다.', tong: '한번 오라는 말이었다.', gam: '세상에 하나뿐인 호칭이었다.', js: '어머니가 오래 끼니를 챙기던 분의 이름이었다.', slow: '넘어져도 거기 있겠다는 말이었다.' };
function told(id, days) {
  busy++; const o = el('div', 'over'), d = el('div', 'quest'), row = el('div', 'row'), b = el('button', 'btn main', '다음'), left = S.words.filter(w => !S.lit.includes(w.id)); o.id = 'ask'; sfx(id ? 'link' : 'page', .6);
  d.append(...(id ? [el('small', '', '알아들은 말'), el('b', '', WORDS[id].text), el('p', '', MEAN[id])] : [el('small', '', '해야 할 일'), el('b', '', '알아듣지 못한 말의 까닭을 찾아\n아버지께 들려 드리기')]), el('small', 'sep', '아직 모르는 말'), ...left.map(w => el('p', 'un', w.text)), el('p', 'day', days > 0 ? trf('옛집을 비우는 날까지 {0}일', days) : days ? '' : '옛집은 비웠다. 말은 아직 남아 있다.'));
  row.append(b); d.append(row); o.append(d); $('#stage').append(o);
  return new Promise(r => { b.onclick = () => { o.remove(); busy--; r(); }; setTimeout(() => b.focus({ preventScroll: true }), 600); if (PICK) setTimeout(() => b.click(), 60); });
}
/** 지금 화면에 띄울 말: 이 장에서 까닭을 찾는 말, 없으면 아직 모르는 첫 말. 뒷면과 장례에서는 띄우지 않음 */
function seek() {
  const c = CHS[CHS_NOW()], no = w => !S.lit.includes(w.id), w = S.words.find(w => no(w) && c.board?.[w.id]); if (w) return ['찾는 말', w.text];
  const u = hero && hero === P.me && c.no != '7장' && S.words.find(no); return u ? ['아직 모르는 말', u.text] : null;
}
/** 말을 이어 봄 */
const join = id => S.lit.includes(id) ? 0 : memory({ task: id });
const title = async (no, t, sub) => { const f = await card(no, t, sub); await dark(0, 10); return f; };
ACTS.onstool = (w, t) => ({ ...ACTS.up(w, t), z: 0 });
ACTS.point = () => ({ lift: .03, t: { neck: [-14, 0, 0], 'foot.L': [22, 0, 0], 'foot.R': [22, 0, 0] }, hands: { R: [-.16, -.44, 1.18] } });
let HINTS = [];
const HINT = () => { const h = HINTS.find(q => !q[0]()); return '해준: ' + (h ? h[1] : '형이 더 잘 알잖아. 천천히 둘러봐.'); };
const A25 = (x, y, r) => r == 'yard' ? { wind: .5, city: .2 } : r == 'factory' ? { wind: .3 } : r == 'porch' ? { wind: .35 } : { wind: .16, fridge: r == 'maru' ? .35 : .12 };
const A86 = (x, y, r) => r == 'factory' ? { factory: .8 } : r == 'yard' ? { birds: .5, far: x > 0 ? .75 : .5 } : r == 'maru' ? { far: .6, fridge: .2, clock: .3 } : { far: .4, clock: .15 };
const ADUSK = (x, y, r) => r == 'factory' ? { night: .3 } : r == 'yard' ? { night: .5, birds: .1 } : { night: .25, clock: r == 'maru' ? .4 : .2, fridge: .2 };
const Y25 = '2025년 겨울', Y86 = '1986년 가을';

// ---------- 지금의 집, 아버지 곁 ----------
const SOFA = { gz: 0, seat: .34 };
const nowCam = {
  first: () => shot([.62, 37.95, 1.06], [-.20, 40.8, .845], 27.5),   // 여는 장: 숙인 얼굴과 쥔 손이 함께
  two: () => shot([.55, 37.0, 1.45], [-.5, 40.75, .72], 25), near: () => shot([.35, 37.6, 1.35], [-.5, 40.8, .8], 24), dad: () => shot([.55, 38.2, 1.32], [-.24, 40.9, .86], 24), hands: () => shot([-.75, 38.6, 1.45], [-.28, 40.65, .55], 24),
};
/** 아버지 곁에 나란히 앉음 */
async function beside(m = 'sit') {
  scene_('gyeot', 'home', { gyeot: 3 }); cast('me', 'olddad'); P.olddad.show(-.22, 40.95, 0, 'sit', SOFA); P.olddad.smile = .1; as(P.me); P.me.show(-.82, 40.92, 8, 'sit', SOFA); hero.lock = 1; P.me.look = { x: -.22, y: 40.6, h: 1.15 };
  nowCam.two(); cut(); mus(m, .6); amb({ clock: .3, city: .15 }); await dark(0, 1600);
}
const lookAtMe = () => { P.olddad.look = { x: -.82, y: 40.5, h: 1.15 }; };
async function handOn() { hero.do('beside', { ...SOFA, side: 1 }); nowCam.near(); await wait(900); sfx('soft', .6); }

// ---------- 장을 이어 감 ----------
let goOn = [];
/** 차례의 '이어서 보기'를 마치거나 그만두면 보기 전의 자리와 기억으로 되돌림. 그 사이 직접 찾은 기억과 사진은 남김 */
function back_() { const f = S.from; if (!f) return; const c = [...S.clues, ...(S.hid || [])].filter(mine); Object.assign(S, f, { clues: [...new Set([...f.clues, ...c])], from: undefined }); }
/** 지금 장면을 건너뛰고 다음 장면부터. 화면을 새로 열어 깨끗이 이어 감 */
let gone_ = 0;      // 화면을 새로 여는 사이에 단추가 또 눌려도 한 번만
function skipTo() { if (gone_) return; gone_ = 1; const n = goOn[0]; if (n === undefined) { back_(); save(); return location.reload(); } S = jump(n); save(); try { sessionStorage.setItem('dany_go', JSON.stringify(goOn)); } catch { } location.reload(); }
const keyOf = i => FLOW()[i].ci + FLOW()[i].t;
/** 지금 장면(0)이나 앞 장면(-1)을 처음부터 다시. 그 장면을 시작하던 때의 물건과 고른 것으로 되돌림 */
function redo(d) { if (gone_) return; const i = S.part + d, b = S.back?.[keyOf(i)]; if (b) Object.assign(S, structuredClone(b)); S.M.skip7 = 0; goOn = [...(d ? [i] : []), S.part, ...goOn]; skipTo(); }
/** i 번째 장면을 시작할 때 가지고 있어야 하는 것까지 챙김 */
function jump(i) {
  const L_ = FLOW(), q = L_[i], s = { ...NEW(), ...S, part: i, top: Math.max(S.top || 0, i), F: {}, pocket: [...(q.pocket || [])], done: 0 };
  s.clues = [...new Set([...S.clues, ...L_.slice(0, i).flatMap(p => p.gain || [])])];
  const all = [...new Set([...s.clues, ...(S.hid || [])])]; s.hid = all.filter(c => S.got?.[c] == keyOf(i) || (q.gain || []).includes(c)); s.clues = all.filter(c => !s.hid.includes(c));   // 다시 하는 장면에서 얻은 기억은 그 장면에서 다시 얻고, 지나가면 돌려놓음
  for (const p of L_.slice(0, i)) { for (const w of p.words || []) if (!s.words.some(x => x.id == w)) s.words = [...s.words, { id: w, ...WORDS[w], sol: undefined }]; for (const w of p.lit || []) if (!s.lit.includes(w)) s.lit = [...s.lit, w]; }
  s.words = s.words.filter(w => !(q.words || []).includes(w.id)); s.lit = s.lit.filter(w => !(q.lit || []).includes(w));   // 이 장면에서 듣고 이을 말은 다시 하면 처음부터. 지나가면 위에서 도로 채움
  if (q.carry) for (const t of q.carry) if (S.pocket.includes(t)) s.pocket.push(t); return s;
}
const loads = q => [...(q.c.load || []), ...(q.c.parts[q.pi].load || [])];      // FLOW 가 펼쳐 둔 값은 시작할 때의 것이라, 고른 의식에 따라 달라지는 목록은 원래 장면에서 다시 읽음
async function play(i, seq) {
  initAudio(); await dark(1, 700); let first = !$('#title').hidden; $('#title').hidden = true; $('#bar').hidden = false; busy = 0; const L_ = FLOW();
  if (!seq) S.from = undefined; else S.from ??= structuredClone({ part: S.part, done: S.done || 0, top: S.top || 0, clues: S.clues, hid: S.hid || [], pocket: S.pocket, words: S.words, lit: S.lit, M: S.M }); for (const list = seq || L_.map((_, k) => k).slice(i); list.length;) {
    i = list.shift(); goOn = list; again_(first); first = false; S = jump(i); (S.back ??= {})[keyOf(i)] = structuredClone({ M: S.M, pocket: S.pocket, words: S.words, lit: S.lit }); save(); const nm = loads(L_[i]); await need([...nm, 'i_clock', ...SACRA(), ...S.pocket.map(t => 'i_' + THINGS[t].m)]); bag(); cast(...nm.filter(n => n.startsWith('p_')).map(n => n.slice(2))); if (P.olddad) P.olddad = L_[i].thin ? extra_('dadthin', 'dadthin') : DAD_.p ??= P.olddad; const nx = L_[i + 1]; if (nx) setTimeout(() => load(loads(nx)).catch(() => { }), 4000);
    HINTS = []; $('#bHint').hidden = !!L_[i].quiet; await L_[i].f(); acts([]); /* 다음 장면을 여는 사이에 앞 장면의 일이 눌리지 않게 */ box.hidden = true; $('#choices').hidden = true; if (L_[i].told) await told(...L_[i].told);
    const last = L_[i + 1]?.ci != L_[i].ci; holdAward = last && !!L_[i + 1] && list.length > 0; if (last) award('CH' + L_[i].ci); awardCount();
    if (window.STOP_AT === i) { window.ended = 1; return; }
    if (touch_() && last && L_[i + 1] && !seq && gl.info.memory.geometries > 1500) { opt.help = 1; write(OPT, opt); await dark(1); return skipTo(); }      // 휴대전화의 메모리가 넘치지 않게, 쌓였으면 장이 바뀔 때 화면을 새로 열어 이어 감
  }
  if (seq) { back_(); save(); await dark(1); return location.reload(); }
  S.done = 1; save();
}
/** 걷지 않는 장면에서 눈에 보이는 것을 고름. L: [{n, p, do, opt 안 봐도 됨}] 다 볼 때까지(또는 end가 참일 때까지) */
function touch(L_, end) {
  return new Promise(fin => {
    ACT = []; tags.replaceChildren(); let fini = 0; const over = () => end ? end() : L_.every(q => q.opt || q.seen);
    const run = async q => { if (busy || fini) return; busy++; q.seen = 1; q.b.classList.add('done'); try { await q.do(); } finally { busy--; } if (over()) { fini = 1; off(); tags.replaceChildren(); fin(); } };
    for (const q of L_) { q.seen = 0; const b = q.b = el('button', 'tag show'); b.append(el('i'), el('em', '', q.n)); b.onclick = e => { e.stopPropagation(); run(q) }; b.onkeydown = e => { const d = /Right|Down/.test(e.key) ? 1 : /Left|Up/.test(e.key) ? -1 : 0; if (d) { const i = L_.indexOf(q); L_[(i + d + L_.length) % L_.length].b.focus(); e.stopPropagation(); } }; tags.append(b); }
    let was = 1; const off = during(() => { for (const q of L_) { const [x, y, f] = project(...q.p); q.b.style.left = clamp(x, .06, .94) * 100 + '%'; q.b.style.top = clamp(y, .08, .9) * 100 + '%'; q.b.hidden = busy > 0 || !f || q.when && !q.when(); } if (was && !busy) L_[0].b.focus({ preventScroll: true }); was = busy > 0; if (PICK && !busy) { const q = L_.find(q => !q.seen && !(q.when && !q.when())); q && run(q); } });
  });
}
/** 손으로 하는 일. kind: rub 문지르기, hold 누르고 있기, tap 다독이기. o: p 손 둘 곳, ask 할 일, n 몇 번(hold는 몇 초), say [[0~1, 글]], tick(v) */
const PALM = { rub: '누른 채 이리저리 문지르기, 또는 왼쪽과 오른쪽 키를 번갈아', hold: '누르고 있기, 또는 E 키를 누르고 있기', tap: '천천히 한 번씩 누르기, 또는 E 키' }, PALMT = { rub: '누른 채 이리저리 문지르기', hold: '누르고 있기', tap: '천천히 한 번씩 누르기' };
function palm(kind, o) {
  busy++;
  return new Promise(fin => {
    const d = $('#dial'), n = o.n || 6, at = typeof o.p == 'function' ? o.p : () => o.p, say = (o.say || []).slice(); let v = 0, stop = 0, down = 0, last = null, key = '', t0 = -1e9, q = 0;
    const k = el('button', 'palm ' + kind), w = el('div', 'palmsay'), t = el('p', '', o.ask), how = el('small', '', (touch_() ? PALMT : PALM)[kind]), R = reel(t, how); w.append(t, how); d.className = 'on'; d.replaceChildren(k, w); d.hidden = false;
    const set = x => { if (stop) return; v = x >= 1 - 1e-9 ? 1 : clamp(x, 0, 1);   /* 1/6 을 여섯 번 더하면 1 에 조금 못 미침 */ k.style.setProperty('--v', v); while (say.length && v >= say[0][0]) R.put(say.shift()[1]); o.tick?.(v); if (v >= 1) end(); };
    const end = async () => { stop = 1; k.classList.add('done'); await R.end(); off(); d.hidden = true; d.className = ''; d.replaceChildren(); d.set = null; busy--; fin(); };
    const beat = () => { const a = performance.now(); if (a - t0 < 380) { t0 = a; return; } t0 = a; sfx('soft', .4); k.classList.remove('hit'); void k.offsetWidth; k.classList.add('hit'); set(v + 1 / n); };
    const stroke = m => { q += m; if (q > .5) { q = 0; sfx('soft', .2); } set(v + m / n); };
    k.onpointerdown = e => { e.preventDefault(); k.focus({ preventScroll: true }); k.setPointerCapture(e.pointerId); down = 1; last = [e.clientX, e.clientY]; if (kind == 'tap') beat(); };
    k.onpointermove = e => { if (!down || kind != 'rub') return; const r = $('#stage').clientWidth; stroke(Math.min(.5, Math.hypot(e.clientX - last[0], e.clientY - last[1]) / r / .16)); last = [e.clientX, e.clientY]; };
    k.onpointerup = k.onpointercancel = k.onblur = () => down = 0; k.onclick = e => e.stopPropagation();
    k.onkeydown = e => { const g = e.code == 'KeyE' || e.code == 'Space' || e.key == 'Enter', r = e.key.startsWith('Arrow'); if (!g && !r) return; e.preventDefault(); e.stopPropagation(); if (kind == 'rub') { if (r && e.key != key) { key = e.key; stroke(1); } else if (g && !e.repeat) stroke(1); } else if (g) { down = 1; if (kind == 'tap' && !e.repeat) beat(); } };
    k.onkeyup = e => { if (!e.key.startsWith('Arrow')) down = 0; };
    let low = 1; const off = during(dt => { if (document.activeElement == document.body && $('#panel').hidden) k.focus({ preventScroll: true });   /* 바깥을 눌러도 글쇠와 패드가 계속 듣게 */  if (kind == 'hold' || o.side) { const H = d.getBoundingClientRect(), r = w.getBoundingClientRect(); low = Math.min(low, Math.max(.055, k.offsetWidth * .5 / H.width, (r.left - H.left - k.offsetWidth * .68) / H.width)); k.style.left = low * 100 + '%'; k.style.top = Math.min(.88, (r.top + r.height / 2 - H.top) / H.height) * 100 + '%'; k.classList.toggle('down', !!down); if (down && kind == 'hold') set(v + dt * timeK / n); return; }   /* 가만히 대고 있는 일은 손과 얼굴이 보이게 글 옆에 */  const [x, y] = project(...at()); k.style.left = clamp(x, .1, .9) * 100 + '%'; const H = d.getBoundingClientRect(), top_ = (w.getBoundingClientRect().top - H.top - k.offsetHeight * .62) / H.height; k.style.top = clamp(y, .14, Math.min(.72, top_)) * 100 + '%';   /* 글상자에 가리지 않게 */  k.classList.toggle('down', !!down); });
    d.set = set; d.val = () => v; k.style.setProperty('--v', 0); k.focus({ preventScroll: true });
  });
}
/** 카메라를 흐리게. 천천히 또렷해짐 */
const blur = (px, s = 1.6) => { cv.style.transition = `filter ${s}s`; cv.style.filter = px ? `blur(${px / 14}cqw)` : ''; };
