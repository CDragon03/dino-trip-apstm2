// 다녀왔습니다: 길 안내와 도움말. 다음에 갈 곳까지 발자국을 이어 보이고, 처음 하는 사람에게 조작을 알려 줌
/** 할 일의 글 -> 갈 곳. 이름표의 이름이 글에 들어 있으면 여기 적지 않아도 저절로 찾음.
 *  값: 이름표 id(앞에서부터 지금 할 수 있는 것) 또는 [x, y, 이름]을 돌려주는 함수. 0 이면 안내하지 않음 */
const right_ = n => () => [hero.x + 2.4, hero.y, n];
const WAY = {
  '아버지가 쥐고 계신 것': ['dad'], '탁자 위의 공책': ['ledger'], '신너 통 열어 보기': ['can'], '나무에 이름 적기': ['pc'],
  '마당을 지나 마루로': () => [0, -.9, '마루'], '마루 앞에 놓인 것': ['shoes'], '안방 상자에 든 것': ['box'], '멈추지 않고, 왼쪽으로 돌기': ['st'],
  '아이방의 라디오': () => F().bat ? 'radio' : 'clock', '마루의 문기둥': () => !F().post || got('paper') && got('pen25') ? 'post' : !got('paper') ? 'box2' : 'bench',
  '마당 수돗가': ['tap'], '부엌': ['mom'], '부엌의 어머니': ['mom'], '마당 오른쪽': ['line'], '아버지라면 있을 것이다': ['st'], '두 팔로 안고': ['line'],
  '마루 오른쪽 문 너머': ['dad'], '공장 안을 살펴보기': () => { const u = ['bench', 'rack', 'cans', 'wood'].filter(k => !F()['l' + k]); return u.length < 3 ? 'dad' : 'l' + u[0][0]; }, '톱밥과 새 의자': () => F().dust ? 'chair' : 'dust', '해준이가 깼을 것이다': () => [.6, -2.0, '집'],
  '아이방': ['bro'], '마루': ['mom'], '어머니께 말 걸기': ['mom'], '마루의 밥상': ['tb'], '공장': ['dad'], '옆자리': ['bro'], '책상 위의 라디오': ['radio'], '아이방에 앉아 가계부 펴기': ['read'],
  '내일 도시락': () => F().egg || !ACT.find(a => a.id == 'pan').seen ? 'pan' : 'fr', '아이 방의 라디오': ['radio'], '아이들 이불': ['kid', 'bro'], '공장의 불빛': ['dad'],
  '교문 앞 아이들': ['kids'], '우산 한쪽이 처져 있다': ['dad'], '오른쪽으로': () => P.dad.x - hero.x > .9 ? [P.dad.x - .7, P.dad.y, '아버지'] : null, '벽에 걸린 작업복': ['ov'], '문 옆의 우산': ['um'], '어머니의 수건': ['mom'], '오른쪽으로 천천히': right_('앞으로'), '비가 아이 쪽으로 든다': ['tilt'],
  '시끄러운 라디오': ['radio'], '너무 조용한 벽': ['wall'], '문 열어 보기': ['open'], '문 앞에 놓인 것': ['g'], '안방 자개장의 외투': ['jagae'], '1997년 십이월의 가계부': ['read'], '마루 끝, 공장 쪽 벽': ['wall'],
  '책상의 화면': ['pc'], '한 번 더 고치기': ['pc'], '마지막으로 고치기': ['pc'], '먹을 것 찾기': ['fr'], '냉장고 위의 통': ['box'], '바닥에 두었다': ['ph'], '통이 몇 개나 있나': ['shelf'], '반찬통에 이름표 붙이기': ['tb'], '달력 보기': ['cal'], '서랍장 위의 전화기': ['tel'],
  '가까이 가 보기': ['kid'], '아버지 옆': ['ny'], '머리 닦을 것': ['tow'], '상 위에 약이 있다': ['door'], '따뜻한 것 뽑아 오기': ['cup'], '수건 주기': ['kid'],
  '마당의 감나무': ['tree'], '굴러다니는 감 세 개 줍기': ['fall'], '담 너머에서 나는 소리': ['wall'], '누가 대답하는지 보기': ['dad'], '어머니와 이야기하기': ['mom'],
  '의사의 말 듣기': ['dr'], '커튼 안쪽': ['bed'], '해준에게 전화하기': ['tel'], '원무과에서 서류 받기': ['desk'], '간호사에게 장례식장 말하기': ['nu'], '불 켜진 안방': ['mom'], '드시던 약 챙기기': ['pl'], '신분증 찾기': ['id'],
  '의식: 지도사와': ['desk'], '부고 보내기': ['tel'], '어머니 사진 앞에': ['por'], '쌓이는 문자': ['tel'], '지도사가 맡아 둔 것': ['dj'], '신발 정리하기': ['sh0', 'sh1', 'sh2', 'sh3'], '서류 내기': ['desk'], '창구에서 신고하기': ['desk'],
  '어머니에게 인사하기': ['mom'], '냉장고 안의 통': ['fr'], '마지막 가계부': ['led'], '감나무 아래의 두 의자': ['c1', 'c2'], '냉동실 열어 보기': ['fz'], '감 따기': ['tree'], '반찬통에 이름 붙이기': ['tb'], '해인이한테 전화하기': ['tel'], '땡감 옆에 잠깐 앉기': ['dad'],
  '아버지께 여쭙기': ['dad'], '신발 신기': ['shoe'], '탁자 위의 전화번호부': ['book'], '아버지께 팔 내어 드리기': ['dad'], '재촉하지 않기': 0, '어머니에게 꽃 드리기': ['mom'], '어머니에게 가기': ['mom'],
  '빈 의자': ['c2'], '창밖의 볕': ['win'], '의자의 빈자리에 맞춰 보기': ['fit'],
};
/** 스스로 찾아보는 재미가 있는 일: 이만큼(초) 헤맨 뒤에 안내함 */
const LATE = { '밟고 올라설 것 찾기': 20, '아버지 연필 찾기': 25, '우리 집 찾기': 8 };
const touch_ = () => document.documentElement.classList.contains('touch');
const goalNow = { t: '', sub: [], at: 0, ask: 0 };
/** 지금 갈 곳. {a 할 일 | p [x, y], n 이름} */
function aimOf() {
  if (!hero?.on || !ACT.length && !goalNow.t) return null;
  const open = goalNow.sub.filter(s => s && s[0] != '*').map(s => s.replace(/ \(.*\)$/, '')), L_ = open.length ? [...open, goalNow.t] : goalNow.sub.length && goalNow.sub.some(s => s) ? [] : [goalNow.t];
  if (LATE[goalNow.t] || LATE[open[0]]) if (!goalNow.ask && playTime - goalNow.at < (LATE[goalNow.t] || LATE[open[0]])) return null;
  const U_ = ACT.filter(a => usable(a) && pos(a)), by = id => U_.find(a => a.id == id), out = a => a && { a, n: a.n };
  for (const t of L_) {
    let w = WAY[t]; if (w === 0) return null;
    if (typeof w == 'function') { w = w(); if (!w) return null; if (typeof w == 'string') w = [w]; else return { p: w, n: w[2] }; }
    const id = w?.find(q => by(q) && !by(q).seen) || w?.find(by); if (id) return out(by(id));      // 이미 해 본 곳보다 아직 안 해 본 곳부터
    const m = U_.filter(a => t && t.includes(a.n)).sort((a, b) => b.n.length - a.n.length)[0]; if (m) return out(m);
  }
  if (goalNow.t && !open.length && goalNow.sub.some(s => s)) return null;
  const far = a => Math.hypot(pos(a)[0] - hero.x, pos(a)[1] - hero.y); const q = out(U_.filter(a => !a.seen && a.color !== 0).sort((a, b) => far(a) - far(b))[0]); if (q) q.loose = 1; return q;
}
let AIM = null;
const aimAt = () => AIM && (AIM.p || (AIM.a.go ? AIM.a.go() : AIM.a.to) || pos(AIM.a));
/** 안내하는 곳까지 저절로 걸어감 */
function goAim() { if (busy || !hero?.on || hero.lock || C.fix) return; goalNow.ask = 1; AIM = aimOf(); if (!AIM) return toast('지금은 따로 갈 곳이 없습니다. 둘러보아도 됩니다.'); if (AIM.a) goAct(AIM.a); else hero.go(AIM.p[0], AIM.p[1], !hero.slow && Math.hypot(AIM.p[0] - hero.x, AIM.p[1] - hero.y) > 3); }

// ---------- 발자국 ----------
const FEET = (() => {
  const s = new THREE.Shape(); s.ellipse(0, .030, .036, .052, 0, Math.PI * 2); const h = new THREE.Shape(); h.ellipse(0, -.055, .026, .028, 0, Math.PI * 2);
  const g = new THREE.ShapeGeometry([s, h], 10), m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: '#d8581a', transparent: true, opacity: .85, depthWrite: false }), 40);
  m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(120).fill(1), 3); m.frustumCulled = false; m.renderOrder = 3; m.visible = false; scene.add(m);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.15, .19, 40), new THREE.MeshBasicMaterial({ color: '#d8581a', transparent: true, opacity: .9, depthWrite: false })); ring.renderOrder = 3; ring.visible = false; scene.add(ring);
  return { m, ring, pts: [], t: 0, key: '' };
})();
const way = $('#way'), fO = new THREE.Object3D();
function trail() {
  const c = FLOW()[S.part]?.ci == 7 && FLOW()[S.part].pi ? '#4a7896' : '#d8581a'; FEET.m.material.color.set(c); FEET.ring.material.color.set(c);   // 장례 동안은 붉은 자국으로 보이지 않게
  const t = aimAt(); FEET.pts = []; if (!t) return; const r = route(hero.x, hero.y, t[0], t[1], hero); if (!r?.length) return;
  let [x, y] = [hero.x, hero.y], left = .42, n = 0;
  for (const q of r) { let d = Math.hypot(q[0] - x, q[1] - y); const a = Math.atan2(-(q[0] - x), q[1] - y); while (d > left) { x += (q[0] - x) / d * left; y += (q[1] - y) / d * left; d -= left; left = .27; const k = n++ % 2 ? .075 : -.075; if (n <= 40) FEET.pts.push([x + Math.cos(a) * k, y + Math.sin(a) * k, a]); } left -= d; [x, y] = q; }
  FEET.end = r[r.length - 1];
}
every.push(dt => {
  const on = opt.way !== 0 && hero?.on && !busy && !C.fix && !hero.lock && $('#title').hidden, T = performance.now() / 1000;
  if (!on) { FEET.m.visible = FEET.ring.visible = false; way.hidden = true; for (const a of ACT) a.b?.classList.remove('aim'); $('#go')?.toggleAttribute('hidden', !hero?.on || !!C.fix || hero.lock); return; }
  if ((FEET.t -= dt) < 0) { FEET.t = .35; AIM = aimOf(); trail(); }
  const go = $('#go'); if (go) go.hidden = !AIM && !LATE[goalNow.t];
  for (const a of ACT) a.b.classList.toggle('aim', a == AIM?.a);
  const t = aimAt(), near = !t || Math.hypot(t[0] - hero.x, t[1] - hero.y) < .55 || AIM.a && AIM.a == nearA; FEET.m.visible = FEET.ring.visible = !near && FEET.pts.length > 0;
  if (FEET.m.visible) {
    const n = FEET.pts.length; for (let i = 0; i < 40; i++) { const q = FEET.pts[i]; fO.scale.setScalar(q && Math.hypot(q[0] - hero.x, q[1] - hero.y) > .3 ? .92 + .34 * Math.max(0, Math.sin(T * 4.2 - i * .55)) : 0); if (q) { fO.position.set(q[0], q[1], groundZ(q[0], q[1]) + .022); fO.rotation.set(0, 0, q[2]); } fO.updateMatrix(); FEET.m.setMatrixAt(i, fO.matrix); }
    FEET.m.count = Math.min(40, n); FEET.m.instanceMatrix.needsUpdate = true; const e = FEET.end; FEET.ring.position.set(e[0], e[1], groundZ(e[0], e[1]) + .024); FEET.ring.scale.setScalar(1 + .16 * Math.sin(T * 4));
  }
  // 화면 밖이면 가장자리에 화살표
  way.hidden = true; if (t) { const p = AIM.a ? pos(AIM.a) : [...t.slice(0, 2), groundZ(t[0], t[1]) + .8], [x, y, f] = project(p[0], p[1], p[2]); if (!f || x < .03 || x > .97 || y < .05 || y > .95) { let dx = x - .5, dy = y - .5; if (!f) { dx = -dx; dy = -dy; } const k = Math.min(.42 / Math.abs(dx || 1e-6), .34 / Math.abs(dy || 1e-6)); way.style.left = (.5 + dx * k) * 100 + '%'; way.style.top = (.5 + dy * k) * 100 + '%'; way.firstChild.style.transform = `rotate(${Math.atan2(dy * 9, dx * 16)}rad)`; way.lastChild.textContent = tr(AIM.n); const lb = tr('그리로 걸어가기') + ': ' + tr(AIM.n); if (way.getAttribute('aria-label') != lb) way.setAttribute('aria-label', lb); way.hidden = false; const W = stage.clientWidth, H = stage.clientHeight, w = way.offsetWidth / 2 / W + .012, G = $('#goal'), gb = !G.hidden && G.offsetTop < H / 2 && (.5 + dx * k) * W - way.offsetWidth / 2 < G.offsetLeft + G.offsetWidth ? (G.offsetTop + G.offsetHeight + way.offsetHeight * .7) / H : 0; way.style.left = clamp(.5 + dx * k, w, 1 - w) * 100 + '%'; way.style.top = Math.max(gb, .5 + dy * k) * 100 + '%'; } }
});
way.append(el('i'), el('span')); way.onclick = goAim;
addEventListener('keydown', e => { if (e.repeat || e.target.tagName == 'INPUT' || !$('#title').hidden || !$('#view').hidden || !$('#panel').hidden) return; if (e.code == 'KeyF') goAim(); if (e.code == 'KeyH' && !busy) help(); });

// ---------- 도움말 ----------
const PADK = { F: 'X', E: 'A', I: 'Y' };
const key_ = (...k) => k.map(q => `<kbd>${document.documentElement.classList.contains('pad') && PADK[q] || q}</kbd>`).join('');
/** 처음 시작할 때 바로 보이는 한 장. 오른쪽 위 단추나 H 로 언제든 다시 봄 */
function help(ok = '알겠습니다') {
  return new Promise(fin => {
    const T = touch_(), foot = '<svg viewBox="0 0 120 60">' + [[14, 40], [36, 26], [58, 38], [80, 24]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(80)"><ellipse rx="6" ry="9" cy="-6"/><ellipse rx="4.5" ry="4.5" cy="9"/></g>`).join('') + '<circle cx="106" cy="30" r="9" fill="none" stroke-width="3.5"/></svg>';
    const L_ = [
      [T ? '<div class="hv"><b class="tap"></b></div>' : `<div class="hv keys"><div>${key_('▲')}</div><div>${key_('◀', '▼', '▶')}</div></div>`, '걷기', T ? '갈 곳을 손가락으로 누릅니다. 누른 채로 끌면 따라 걷습니다.' : '방향 키나 W A S D. 갈 곳을 마우스로 눌러도 됩니다. Shift를 함께 누르면 빨리 걷습니다.'],
      [`<div class="hv">${foot}</div>`, '길 찾기', T ? '주황 발자국이 다음에 갈 곳까지 이어집니다. "그리로 걸어가기"를 누르면 걸어가서 바로 살펴봅니다.' : trf('주황 발자국이 다음에 갈 곳까지 이어집니다. {0}를 누르면 걸어가서 바로 살펴봅니다.', key_('F'))],
      ['<div class="hv"><span class="lb">' + (T ? '' : '<u>E</u>') + '감나무</span><b class="dotb"></b></div>', '살펴보기', T ? '물건과 사람 곁의 주황 점이나 이름표를 누릅니다.' : trf('가까이 가면 이름표가 뜹니다. 그때 {0}나 스페이스를 누릅니다.', key_('E'))],
      ['<div class="hv"><span class="gl"><b>할 일</b>○ 왼쪽 위에 적힙니다</span></div>', '막혔을 때', T ? '왼쪽 위에 할 일이 있습니다. 모르겠으면 "해준에게 묻기", 모은 것은 "기억 상자"를 누릅니다.' : trf('왼쪽 위에 할 일이 있습니다. 모르겠으면 "해준에게 묻기", 모은 것은 기억 상자 {0}', key_('I'))],
    ];
    const done = () => { opt.help = 1; write(OPT, opt); fin(); };
    sheet('이렇게 하면 됩니다', d => { d.classList.add('help'); const g = el('div', 'hg'); for (const [v, t, s] of L_) { const c = el('div'); c.innerHTML = `${v}<h4>${t}</h4><p>${s}</p>`; g.append(c); } d.append(g, el('p', 'hs', '서두르지 않아도 됩니다. 놓쳐도 지는 일이 없는 게임입니다.')); }, [[ok, c => c(), 1]]);
    const p = $('#panel'), c = p.close; p.close = () => { c(); done(); }; p.querySelector('.row .btn').onclick = () => p.close();
  });
}
$('#bHelp').onclick = () => { if (!busy) help(); };

/** 처음 걷게 되는 장면에서 한 가지씩 직접 해 보게 함 */
const coach = { k: 0, d: 0, x: null, t: 0 };
every.push(dt => {
  if (opt.coach || FAST.on && !window.COACH || !hero?.on || busy || C.fix || hero.lock || !ACT.length || !$('#title').hidden) { if (coach.on && busy) { coach.on = 0; $('#hint').hidden = true; } return; }
  const c = coach, T = touch_(), h = $('#hint'); if (c.x !== null) c.d += Math.min(.3, Math.hypot(hero.x - c.x, hero.y - c.y)); c.x = hero.x; c.y = hero.y;
  if (c.k == 0 && c.d > .9) { c.k = 1; sfx('line', .4); } if (c.k == 1 && nearA && (nearA == AIM?.a || !AIM)) { c.k = 2; sfx('line', .4); }
  const s = [T ? '갈 곳을 손가락으로 눌러 걸어 보세요' : document.documentElement.classList.contains('pad') ? '왼쪽 스틱을 밀어 걸어 보세요' : trf('{0} 방향 키를 눌러 걸어 보세요', key_('▲', '◀', '▼', '▶')), T ? '주황 발자국을 따라가 보세요' : trf('주황 발자국을 따라가 보세요. {0}를 누르면 걸어가서 바로 살펴봅니다', key_('F')), T ? '이름표를 눌러 살펴보세요' : trf('이름표가 떴습니다. {0}를 눌러 살펴보세요', key_('E'))][c.k];
  if (!c.on || c.s != s) { h.innerHTML = `<b>${c.k + 1} / 3</b> ${tr(s)}`; c.s = s; } c.on = 1; h.hidden = false;
});
/** 살펴보기까지 해 보았으면 끝 */
function coached() { if (opt.coach || !coach.on) return; opt.coach = 1; write(OPT, opt); coach.on = 0; setTimeout(() => toast('도움말은 오른쪽 위에서 언제든 다시 볼 수 있습니다'), 1200); }
