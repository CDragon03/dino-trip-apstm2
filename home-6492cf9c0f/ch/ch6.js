// 6장 '땡감'
const Y23 = '2023년 가을';
chapter({
  no: '6장', t: '땡감', sub: '2023년 가을',
  load: ['w_house', 'w_yard', 'w_front', 'w_front2', 'w_autumn', 'w_spring', 'w_e06', 'w_gyeot', 'p_me', 'p_oldmom', 'p_olddad', 'p_kid', ...'cover chair_new gam basin clock calendar radio banchan pills note homephone homephone_off handset coat towel spoon table_food bap chops'.split(' ').map(n => 'i_' + n)],
  words: { gam: { text: '"땡감~"', from: '마당에서 어머니가 누군가를 부르는 말' }, here: { text: '"여기 앉아."', from: '옆자리를 두드리던 어머니', sol: '누가 누구에게 해도 뜻이 같은 말이었다.\n곁에 있으라는 말이고, 곁에 있겠다는 말이었다.' } },
  clues: {
    persimmon: { n: '마당의 감', m: 'gam', year: Y23, room: '마당', where: '감나무', text: '올해도 달린 떫은 감. 땡감이라면 이것을 말하는 게 아닐까.' },
    yg: { n: '담 너머의 "영감"', m: 'radio', year: Y23, room: '마당', where: '담 너머', text: '옆집 할머니가 남편을 부르는 소리. "영감! 들어와서 밥 먹어요!"' },
    button: { n: '어긋난 단추', m: 'chair_new', year: Y23, room: '마당', secret: 1, where: '숨은 기억', text: '아버지는 단추를 하나 어긋나게 채우고 있었다. 어머니는 아침마다 풀어서 다시 채웠다. 화내지 않고, 노래하듯이.' },
    tape: { n: '문지방의 흰 선', m: 'note', year: '2024년 봄', room: '마루', where: '안방 문 앞', text: '안방 문 앞 바닥에 흰 테이프가 석 줄. 수첩에는 이렇게 적혀 있다. "넘을 것이 있으면 넘어감. 빨리 오라고 하지 말 것."' },
    voice: { n: '작아진 목소리', m: 'homephone', year: '2024년 봄', room: '마루', secret: 1, where: '숨은 기억', text: '아버지가 전화를 거신 적이 있다. 잘 안 들려서 내가 끊었다. 그때는 전화가 이상한 줄 알았다.' },
    sugar: { n: '첫 글자', m: 'note', year: '2024년 가을', room: '마루', where: '어머니의 약 수첩', text: '"이름이 안 나올 때는 기다렸다가 첫 글자만. 그러면 아심. 모르시는 게 아니라 못 꺼내시는 것."' },
    child: { n: '바닥에 놓인 수건', m: 'towel', year: '2025년 봄', room: '마루', where: '마루 문 옆', text: '아무도 없는 자리에 반듯하게 놓인 수건. 아버지는 거기에 비 맞은 아이가 있다고 하셨다.' },
  },
  board: { gam: { word: 'gam', q: '"땡감~"', hint: '답은 물건이 아니라 말일지도 모른다. 누가 누구를 부르는 말. 하나를 골라 이어 본다.', need: ['yg'], sol: '영감. 땡감.\n세상에 하나뿐인 호칭이었다.\n어머니만 부르고, 아버지만 돌아보는.', no: { persimmon: '감을 따서 드렸더니 어머니가 웃으신다. "감 말고. 저 땡감." 물건이 아닌 모양이다.', gam: '어릴 때 따던 감이다. 그런데 어머니는 감나무 쪽을 보지 않았다.' } } },
  parts: [
    { t: '두 의자', f: six0, words: ['gam', 'here'], gain: ['yg', 'persimmon'], lit: ['gam'] },
    { t: '뒷면, 옆자리', f: six1 },
    { t: '약 먹는 시간', f: six3, gain: ['tape'] },
    { t: '설탕 둘', f: six6, gain: ['sugar'], load: ['i_mug', 'i_jars'] },
    { t: '퇴근길', f: six7, load: ['i_gyul0', 'i_gyul1'] },
    { t: '우산 없는 아이', f: six4, gain: ['child'] },
    { t: '하나씩', f: six5, quiet: 1, load: ['w_summer', 'p_me27', 'p_me18', 'i_baby'] },
    { t: '아버지 곁', f: six2, told: ['gam', 2], quiet: 1 },
  ],
});
const YARD = { mom: [-.40, -5.55, 6], dad: [.30, -5.55, -6] }, SEAT = { gz: -.25 };
function pairYard() { put('c1', 'chair_new', YARD.mom[0], YARD.mom[1], -.25, 6); put('c2', 'chair_new', YARD.dad[0], YARD.dad[1], -.25, -6); P.oldmom.show(...YARD.mom, 'sit', SEAT); P.olddad.show(...YARD.dad, 'sit', SEAT); P.oldmom.smile = .8; P.olddad.smile = .1; extra.set('ch', [-.75, .65, -5.85, -5.25]); rebuild(); }
const yardCam = (k = 1) => shot([-.1 - .35 * k, -5.55 - 4.4 * k, 1.35], [-.05, -5.5, .55], 27);
const near6 = () => PHYS.bodies.filter(b => b.kind == 'gam').sort((a, b) => Math.hypot(a.x - hero.x, a.y - hero.y) - Math.hypot(b.x - hero.x, b.y - hero.y))[0];
async function six0() {
  scene_('e23', 'day', {}, 'leaf'); CAL.at(2023, 10, { 21: ['t', '해인 옴?', 52] }); as(P.me); put('tel', 'homephone', -2.34, .92, .580, 58); P.me.show(-9.3, -5.25, 90); pairYard(); put('gam', 'gam', -4.91, -5.34, 1.122); camJump(); ambFn = (x, y, r) => r == 'yard' ? { birds: .6, wind: .12 } : { fridge: .3, clock: .3, birds: .2 };
  const op = await title('6장', '땡감', '2023년 가을, 옛집 마당'); mus('gam', .7); await op(); await lines('해인: 다녀왔습니다.', '어머니: 왔어? 밥은?'); shot([-1.6, -10.2, 1.7], [-.9, -5.4, .7], 30); await wait(1100); P.oldmom.look = { x: .30, y: -6, h: .9 }; await lines('어머니: 땡감~ 애 왔어요. 땡감~'); say1('gam'); await lines('어머니의 목소리가 이상하다. 화난 것도 아니고 급한 것도 아닌데\n끝이 살짝 올라간다. 웬일로 다정하다.'); P.oldmom.look = null; follow();
  acts([
    { id: 'tree', n: '감나무', p: [-4.7, -5.3, .7], to: [-4.55, -5.85], do: async () => { if (has('persimmon')) return lines('꼭대기 것은 까치 거다. 아직도 그렇게 정해져 있다.'); await lines('올해도 감이 달렸다. 떫어서 그냥은 못 먹는다.', '해인: 땡감이면, 이거 따 달라는 말인가.'); hero.do('up'); await wait(900); take('gam'); await inspectClue('persimmon', { take: '따기' }); clue('persimmon'); give('gam', 1); } },
    { id: 'wall', n: '담', p: [-8.9, -7.2, .9], to: [-8.6, -6.7], r: 1.3, do: async () => { hero.do('listen'); await wait(800); await lines('담 너머에서 옆집 할머니 목소리가 넘어온다.', '옆집: 영감! 영감, 들어와서 밥 먹어요!'); if (!has('yg')) clue('yg'); } },
    { id: 'dad', n: '아버지', p: [.30, -5.55, .9], to: [.60, -6.25], r: 1.1, acts: { '살펴보기': async () => { await lines('아버지의 말수가 더 줄었다. 단추를 하나 어긋나게 채우셨다.'); if (!has('button')) clue('button'); }, '말 걸기': async () => { P.olddad.look = { x: hero.x, y: hero.y, h: 1.5 }; await lines('해인: 아버지, 땡감이 뭐예요?', '아버지: ……나.', '해인: 네?', '아버지는 그 말만 하고 다시 감나무를 본다. 농담을 하신 것인지 모르겠다.'); P.olddad.look = null; }, '가만히 있어 보기': async () => { await wait(900); P.olddad.look = { x: -.40, y: -6, h: 1.0 }; await lines('어머니: 땡감~', '아버지: ……왜.', '아버지가 고개를 든다. 감나무 쪽이 아니라 어머니 쪽으로.'); F().why = 1; P.olddad.look = null; } } },
    { id: 'mom', n: '어머니', p: [-.40, -5.55, .9], to: [-.70, -6.25], r: 1.1, acts: () => ({ '말 걸기': async () => { P.oldmom.look = { x: hero.x, y: hero.y, h: 1.5 }; await lines('해인: 엄마, 요즘 왜 이렇게 상냥해?', '어머니: 내가 언제는 안 상냥했어?', '아버지: …….', '어머니: 저거 봐. 아무 말 안 하지. 양심은 있어 가지고.'); P.oldmom.look = null; F().mom = 1; }, ...(got('gam') ? { '감 드리기': async () => { lose('gam'); await lines('해인: 여기요, 땡감.', '어머니가 감을 받아 들고 한참 웃는다.', '어머니: 감 말고. 저 땡감.', '그러면서 턱으로 옆자리를 가리킨다. 아버지는 못 들은 척한다.'); F().joke = F().mom = 1; } } : {}) }) },
    { id: 'fall', n: '떨어진 감', p: () => { const b = near6(); return b ? [b.x, b.y, b.z] : [-5.2, -5.9, -.2]; }, r: .8, pri: .1, when: () => !!near6() && F().fall !== 3, do: async () => { const b = near6(); hero.do('crouch', { busy: 1 }); await wait(600); if (!b) return; take(b.id); sfx('soft'); hero.do('idle'); const n = F().fall = (F().fall || 0) + 1; await lines(['바람에 떨어진 감이 굴러다닌다. 하나를 주웠다.\n한쪽이 깨졌는데 단내가 난다.', '또 하나. 발에 차이면 저만치 달아난다.', '세 개째. 어머니가 보고 계셨다.'][n - 1]); if (n == 3) await lines('어머니: 그거 버리지 마. 식초 담글 거야.', '해인: 깨졌는데.', '어머니: 깨진 게 더 잘 삭아. 사람도 그래.'); } },
    { id: 'chair', n: '의자', p: [.55, -5.4, .4], to: [1.0, -5.6], r: .9, do: async () => { P.olddad.look = { x: .85, y: -5.6, h: .5 }; await lines('아버지가 만든 의자다. 두 개뿐이다.\n등받이 가로대 하나가 조금 흔들린다.', '아버지: 그거 고쳐야 돼.', '손을 뻗어 가로대를 만지작거리신다. 빼려는 것 같기도 하고, 끼우려는 것 같기도 하다.'); P.olddad.look = null; } },
    see('tap', '수돗가', [-2.4, -3.75, .4], [-2.4, -4.66], '빨간 대야. 여름이면 여기서 등목을 했다.'), see('jang', '장독대', [1.75, -3.2, .3], [1.75, -4.0], '독이 셋으로 줄었다. 된장, 간장, 고추장.\n작은 독 자리에는 상추가 자란다.'), see('line', '빨랫줄', [3.1, -6.2, 1.1], [3.1, -6.6], '아버지 셔츠 네 장. 단추가 다 다른 색이다. 떨어질 때마다 새로 단 것이다.'), see('fac', '공장 벽', [4.6, -2.6, .8], [4.4, -3.2], '공장은 문을 닫은 지 오래다. 칠이 벗겨진 벽에 아직 냄새가 조금 남아 있는 것 같다.'),
    see('table', '밥상', [-.75, -.05, .35], [-.75, -.62], '상보를 들추니 밥공기가 셋. 온다고 말하지 않았는데 셋이다.'), see('fr', '냉장고', [1.08, 1.0, .8], [1.08, .72], '문에 약봉지가 날짜마다 붙어 있다. 아버지 것이다.\n맨 끝에 하나만 어머니 이름이다.'), see('cal', '달력', [-.92, 1.45, 1.45], [-.95, .8], '글씨가 커졌다. "해인 옴"이라고 적었다가 물음표를 붙였다.'),
  ]);
  HINTS = [[() => has('yg'), '땡감? 나도 감 얘긴 줄 알았어. 왼쪽 담 쪽에서 옆집 할머니가 할아버지 뭐라고 부르는지 들어 봐.'], [() => F().why, '엄마가 부를 때 누가 고개를 드는지 봐. 아버지 옆에 가만히 있어 봐.'], [() => F().mom, '엄마하고도 얘기해.']];
  await todo('땡감이 뭘까', [[() => has('persimmon'), '마당의 감나무'], [() => has('yg'), '담 너머에서 나는 소리'], [() => F().why, '누가 대답하는지 보기'], [() => F().mom, '어머니와 이야기하기'], [() => F().fall == 3, '굴러다니는 감 세 개 줍기']]); await join('gam'); acts([]);
  busy++; await hero.go(-1.3, -6.1); busy--; hero.yawTo = 40; yardCam(1.15); P.oldmom.arm = { R: [-.34, -.12, .60] }; await wait(700); sfx('soft'); await wait(350); sfx('soft'); await lines('어머니가 옆자리를 손바닥으로 두드린다.', '어머니: 여기 앉아.', '아버지에게 하는 말인지, 나에게 하는 말인지 모르겠다. 의자는 둘뿐이다.'); say1('here'); P.oldmom.arm = null;
  const i = await choose(['땅바닥에라도 앉기', '나중에요, 차 막혀요']); M().sat = i ? 0 : 1;
  if (!i) { hero.keep = 1; hero.x = -1.1; hero.y = -5.6; hero.yaw = 8; hero.yawTo = undefined; hero.do('floor', {}); shot([-.5, -10.6, 1.4], [-.4, -5.5, .5], 27); mood('dusk'); CLOCK.at(17, 40); await wait(1600); await lines('흙바닥에 앉았다. 셋이 같은 쪽을 보았다.\n아무 얘기도 하지 않았다. 해가 담을 넘어갔다.'); await photo('셋이 같은 쪽'); hero.keep = 0; }
  else { await lines('해인: 나중에요. 지금 나가야 차 안 막혀요.', '어머니: 그래, 그래. 가. 어두워지기 전에 가.'); follow(); busy++; await hero.go(-9.0, -5.4); busy--; hero.yawTo = 90; yardCam(1.3); mood('dusk'); CLOCK.at(17, 40); await wait(1200); await lines('대문을 나서다 돌아보니 두 사람이 나란히 이쪽을 보고 있었다.'); await photo('나란히 이쪽을 보던'); }
  await dark(1); await lines('같은 목소리였다.', '"내가 못살아! 아주 그냥!"\n"저건 사람도 아니야 아주! 원수야 원수!"', '그렇게 소리치던 목소리가 나이를 먹어 "땡감~"이 된 것이다.\n나는 그것을 너무 늦게 알아들었다.');
}
async function six1() {
  scene_('e23', 'dusk', { maru: 3 }, 'leaf'); CAL.at(2023, 10, { 21: ['t', '해인 옴?', 52] }); as(P.oldmom); put('tel', 'homephone', -2.34, .92, .580, 58); pairYard(); hero.lock = 1; P.olddad.look = null; yardCam(.86); cut(); const op = await title('뒷면', '옆자리', '2023년 가을, 해 질 무렵'); amb({ birds: .35, night: .12 }); mus('back', .6); await op();
  await lines('이번에는 의자에 앉은 쪽이다.\n옆 사람의 손이 요즘 자주 떨린다.'); const d = P.olddad, m = P.oldmom, face = () => { m.look = { x: .30, y: -6, h: .9 }; d.look = { x: -.40, y: -6, h: .9 }; }; let btn = 0;
  await touch([
    { n: '단추', p: [.30, -5.75, .52], do: async () => { yardCam(.62); face(); m.do('beside', { gz: -.25, side: 1, x: .5, btn: 1 }); await lines('어머니: 단추 좀 봐. 애야, 애.'); await palm('tap', { n: 5, p: [.30, -5.75, .52], ask: '단추를 풀어 다시 채운다', say: [[.2, '맨 위. 하나씩 밀려 있었다.'], [.6, '가운데. 숨이 닿을 만큼 가깝다.'], [.95, '맨 아래까지. 됐다.']] }); await lines('어긋난 단추를 풀어서 다시 채운다. 위에서부터 하나, 둘, 셋.\n내일 아침에도 어긋나 있을 것이다.'); m.do('sit', SEAT); btn = 1; } },
    { n: '떨리는 손', p: [.16, -5.85, .30], do: async () => { await lines('무릎 위에서 손이 혼자 떨린다.\n본인은 모르는 척하고, 나도 못 본 척한다.'); await palm('hold', { n: 6, p: [.16, -5.85, .30], ask: '손을 덮고 있는다', say: [[.35, '새 한 마리를 쥐고 있는 것 같다.'], [.75, '조금씩 잠잠해진다.']] }); await lines('아버지: ……왜.', '어머니: 추워서 그래요, 내가.'); } },
    { n: '흔들리는 가로대', p: [.60, -5.3, .5], do: () => lines('손만 대면 뺄 것처럼 흔들린다. 고친다고 한 지 석 달이다.', '어머니: 그거 빼지 마요. 빼면 어디 뒀는지 또 모르지.', '아버지: ……고쳐야 돼.') },
    { n: '감나무', p: [-1.4, -5.0, 1.1], do: () => lines('올해는 덜 달렸다. 나무도 나이를 먹는다.\n그래도 저 사람은 매일 센다. 매일 다른 수가 나온다.') },
  ]);
  yardCam(.7); face(); await mute([['내가 당신한테 모질었지', async () => { await lines('어머니: 땡감~', '아버지: 왜.'); }], ['고마웠어요', () => lines('어머니: 배 안 고파요? 아까 먹었지. 그래, 먹었지.', '아버지: ……맛있었어.')], ['먼저 가지 마', () => lines('어머니: 어디 가지 말고 여기 앉아.')]]);
  await lines('아버지: ……앉아 있잖아.'); m.smile = 1; d.smile = .8; m.do('beside', { gz: -.25, side: 1, x: .46 }); await lines('어머니가 웃는다. 이번에는 소리를 내서.'); await photo('앉아 있잖아'); await dark(1, 1800);
}
async function six2() {
  await beside(); await lines('어머니처럼 해 볼 수 있을까. 끝을 살짝 올려서.'); await choose(['땡감~'], { warm: 1 }); await wait(700); nowCam.near(); lookAtMe(); P.olddad.smile = 1; await wait(500); await lines('아버지: ……왜.', '바로 대답하셨다. 하루 종일 가장 빠른 대답이었다.', '누구의 목소리로 들으셨는지는 모른다.\n묻지 않기로 했다.');
  { const T = ['감 얘기 하기', '의자 얘기 하기', '가만히 앉아 있기'], gone = []; while (gone.length < 3) { const i = await choose(T, { gone, warm: 1 }); gone.push(i); await lines(...[['해인: 감은 몇 개 달렸어요?', '아버지: 열일곱.', '해인: 지난번에는 열둘이라고 하셨는데.', '아버지: ……까치 거는 뺐지.'], ['해인: 그 의자, 튼튼했어요.', '아버지: 튼튼하지.', '해인: 누구 앉으라고 만드셨어요?', '아버지가 나를 물끄러미 본다. 그걸 왜 모르느냐는 얼굴이다.'], [async () => { box.hidden = true; await palm('hold', { n: 6, p: [-.22, 40.8, .95], ask: '어깨를 기대고 있는다', say: [[.5, '같은 쪽을 본다. 벽이지만, 벽이 아닌 것 같다.']] }); }, '아버지의 고개가 조금씩 끄덕인다. 조시는 것인지, 대답하시는 것인지.']][i]); } } sfx('line', .7); await photo('왜'); await dark(1, 1800);
}

// ---------- 아버지의 몸과 기억 ----------
const memo6 = async (...a) => { for (const t of a) { sfx('page', .5); await talk('어머니의 약 수첩', t, 'led'); } box.hidden = true; };
/** 바닥에 붙인 흰 테이프. 건너갈 선 */
function tape6(n) { for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.05, .74), new THREE.MeshToonMaterial({ color: '#f4f1e8', gradientMap: SOFT, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(-2.96 + i * .34, -.15, .012); m.rotation.z = rad([2, -1.5, 1][i]); m.receiveShadow = true; scene.add(m); tmp.push(() => { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); }); } }
/** 약이 듣기 전, 듣는 동안, 떨어진 뒤의 몸 */
async function six3() {
  scene_('e06', 'dawn', { maru: 7 }); as(P.olddad); const d = P.olddad, m = P.oldmom; d.smile = m.smile = 0; put('clock', 'clock', 1.95, 1.46, 1.7); CLOCK.at(6, 20); CAL.at(2024, 4, { 16: ['t', '병원', 46] }); put('tel', 'homephone', -2.34, .92, .580, 58); put('pill', 'pills', -.40, -.28, .302); put('nt', 'note', -1.12, .16, .302, 15); bapsang([[-.69, -.27, 180]]); put('ch', 'chair_new', .9, -5.6, -.25, 12);
  d.show(-4.18, -.17, 0, 'sleep', { open: 1 }); tuck_(d); m.show(-.1, .78, 180, 'cook'); shot([-3.2, -4.2, 1.9], [-3.75, .0, .3], 30); cut(); const op = await title('뒷면', '약 먹는 시간', '2024년 봄, 새벽'); amb({ clock: .45, fridge: .25 }); mus('now', .45); await op();
  await lines('눈은 떴는데, 몸이 아직 말을 듣지 않는다.', '밤사이에 약 기운이 다 빠지면, 아침에는 내 몸이 남의 몸 같다.\n돌아눕는 데도 순서를 정해야 한다.');
  await palm('rub', { n: 10, p: [-4.18, -.1, .35], ask: '몸을 일으킨다', say: [[.2, '팔꿈치.'], [.5, '무릎. 무릎이 어디 있더라.'], [.8, '손으로 바닥을 민다.']] });
  await dark(1, 600); d.show(-3.95, -.62, 90); d.slow = 1; d.speed = .42; follow(); camJump(); await dark(0, 800); let out = 0; acts([{ id: 'door', n: '문지방', p: [-2.64, -.15, .5], to: [-3.1, -.15], r: .55, do: async () => { out = 1; } }]); goal('마루로 나가기', '상 위에 약이 있다'); await did(() => out || hero.x > -3.16); goal(''); acts([]);
  // 문 앞에서 굳는 발
  busy++; hero.stop(); hero.x = -3.1; hero.y = -.15; hero.yaw = 90; hero.yawTo = 90; shot([-4.5, -3.5, 1.45], [-2.85, -.1, .7], 34); busy--; sfx('slow', .4); await wait(700);
  await lines('문 앞에서 발이 멈춘다.', '문은 넓다. 어제도 지나간 문이다.\n그런데 발바닥이 장판에 붙어서 떨어지지 않는다.');
  if (!await choose(['힘껏 내딛기', '가만히 서 있기'])) { const q = (s, x) => { const v = hero.root.worldToLocal(V3(-2.70, -.15 + s * .42, .92)); return [v.x, v.y, v.z, [x * .1, -.5, .85], 0, [x * .1, -1, 0], 'flat']; }; hero.arm = { L: q(1, 1), R: q(-1, -1) }; hero.do('lean', { a: 26 }); sfx('soft', .6); await wait(700); await lines('몸은 나갔는데 발이 오지 않았다. 문틀을 잡고 겨우 섰다.'); hero.arm = null; hero.do('idle'); } else await lines('기다린다. 무릎이 저 혼자 잘게 떤다. 발은 그대로다.');
  await lines('어머니: 여보, 국 식어요. 빨리 나와요.', '빨리, 하는 말에 발이 더 굳는다.'); halt(m); m.do('idle'); busy++; await m.go(-1.55, -.15); m.yawTo = -90; busy--; m.look = { x: -3.05, y: -.15, h: .1 }; await lines('어머니: 뭐 해요, 거기서. 어서…….', async () => wait(900), '어머니가 발을 본다. 다시는 부르지 않는다.');
  m.look = null; m.do('crouch', { busy: 1 }); for (let i = 0; i < 3; i++) { sfx('tape', .45); await wait(650); } tape6(3); await wait(500); m.do('idle'); await m.step(-1.32, -.15); await lines('바닥에 흰 줄이 세 개 생겼다.', '어머니: 넘어갈 게 있으면 넘어간대요. 병원에서 그래.', '어머니: 밟아도 돼요. 하나씩 넘어요. 왼쪽부터. 천천히.');
  let to = hero.x; const h = hero, v0 = h.speed; h.auto = 1; h.speed = .5; tmp.push(() => h.auto = 0); const off = during(dt => { h.moving = h.x < to - .01 ? 1 : 0; if (h.moving) h.x = Math.min(to, h.x + dt * timeK * .5); });
  await palm('tap', { n: 6, p: () => [hero.x + .25, hero.y - .1, .12], ask: '선을 하나씩 넘는다', tick: v => { to = -3.1 + v * 1.0; if (v > .4) shot([-1.3, -3.6, 1.4], [-1.85, -.1, .85], 30, 1.4); }, say: [[.16, '왼쪽.'], [.33, '오른쪽.'], [.5, '왼쪽. ……이 걸음은 안다.'], [.66, '애를 안고 밤새 돌던 걸음이다. 왼쪽으로, 왼쪽으로.'], [.99, '문을 지났다.']] }); await until(() => hero.x >= to - .02); off(); h.auto = hero.moving = 0; h.speed = v0;
  shot([-1.3, -3.6, 1.4], [-1.85, -.1, .85], 30); await wait(900); m.smile = .8; await lines('아버지: ……넘었네.', '어머니: 그럼. 선수지, 선수.'); clue('tape'); follow(); await memo6('2024년 4월. 문지방에 흰 테이프. 넘을 것이 있으면 넘어감. 빨리 오라고 하지 말 것. 그 말에 더 굳음.');
  // 약
  halt(m); m.do('idle'); busy++; await m.go(.25, .45); m.yawTo = -110; busy--; let took = 0; acts([{ id: 'pill', n: '약', p: [-.40, -.28, .4], to: [-.75, -.66], r: 1, when: () => !took, do: async () => { hero.yawTo = 180; hero.do('floor', { down: 10, meal: 1, bowl: [-.69, -.27] }); await wait(600); await lines('물 한 모금에 한 알씩. 삼키는 데도 차례가 있다.'); await palm('tap', { n: 3, p: [-.45, -.3, .5], ask: '한 알씩 삼킨다', say: [[.34, '하나.'], [.67, '둘. 물을 조금 더.'], [.99, '셋.']] }); take('pill'); took = 1; } }]); goal('약 먹기', '밥상 위'); await did(() => took); goal(''); acts([]);
  hero.yawTo = 180; d.do('floor', { down: 10, bowl: [-.69, -.27] }); CLOCK.at(7, 0, 1.5); await lines('어머니가 벽시계를 보고 수첩에 적는다. 일곱 시.', '이제 약이 올 때까지, 앉아 있는 것이 일이다.', async () => { CLOCK.at(7, 30, 5); await wait(1600); }, '긴바늘이 반 바퀴를 돌고서야 어머니가 국을 다시 데워 온다.', '어머니: 천천히. 조금씩 드세요.'); d.do('floor', { down: 10, eat: 1, bowl: [-.69, -.27] }); await wait(1500); await lines('숟가락이 그릇에 부딪혀 달그락거린다.\n국은 반쯤 흘리고 반쯤 먹는다.', '어머니가 말없이 국그릇을 내 쪽으로 한 뼘 밀어 놓는다.'); await dark(1, 1100); clearSang();
  // 약이 듣는 동안
  mood('day', 1); CLOCK.at(8, 10); lamps({}); d.show(-.75, -.72, 180); d.slow = 0; d.speed = 1.35; d.smile = .5; m.show(.55, .62, 180); m.do('idle'); life(m, [[.25, .62, 180, 'idle', {}, 9], [1.7, -.6, 0, 'idle', {}, 7]]); follow(); camJump(); amb({ birds: .5 }); mus('walk', .5); await dark(0, 1000);
  await lines('몸이 돌아왔다. 손도 조용하다.\n이럴 때는 병이 다 나은 사람 같다.', '약이 듣는 동안 하고 싶은 일이 넷이다.\n셋쯤 하면 해가 기운다. 늘 하나가 남는다.'); const G = [], one = (id, f) => async () => { if (G.includes(id)) return lines('이건 했다. 오늘 했다.'); await f(); G.push(id); if (G.length == 2) CLOCK.at(12, 0, 3); if (G.length == 2) await lines('어머니: 열두 시예요. 약.', '두 번째 약은 금방 삼켰다.\n약기운이 떨어지기 전에 먹어야 한다고 했다.'); };
  acts([
    { id: 'ch', n: '흔들리는 의자', p: [.93, -5.46, .3], to: [1.42, -5.46], r: 1.1, do: one('ch', async () => { hero.do('reach', { h: .68 }); for (let i = 0; i < 24 && hero.yawTo !== undefined; i++) await wait(50); await wait(80); { const q = hero.root.worldToLocal(V3(1.09, -5.40, new THREE.Box3().setFromObject(PROPS.ch).max.z + .03)); hero.arm = { R: [q.x, q.y, q.z, [0, -1, -.12], 0, [0, 0, -1], 'soft'] }; } await wait(700); await lines('등받이 가로대가 논다. 빼서 다시 깎으면 된다.', '손바닥으로 꾹 눌러 놓았다. 하루는 가겠지.'); hero.arm = null; hero.do('idle'); }) },
    { id: 'tel', n: '전화기', p: [-2.33, .92, .8], to: [-1.85, .85], r: 1, do: one('tel', async () => { hero.keep = 1; hero.do('reach', { h: .8 }); shot([-.4, -1.9, 1.7], [-1.95, .85, 1.0], 27); await lines('해인이 번호는 애 엄마가 크게 적어 놓았다.\n한 자씩 짚어 가며 누른다.'); for (let i = 0; i < 5; i++) { sfx('click', .4); await wait(260); } hero.do('phone'); sfx('ring', .3); await wait(1700);
      await lines('해인: 여보세요? 아버지?', '아버지: 밥은.', '해인: 네? 잘 안 들려요. 크게 말씀해 보세요.', '크게 말했다. 배에 힘을 주었다.', '아버지: ……밥은, 먹었냐고.', '해인: 전화가 이상한가. 이따 제가 할게요, 아버지. 지금 회의 들어가요.', async () => { sfx('click', .4); await wait(1100); }, '목에 손을 대 본다. 분명히 소리를 냈는데.', '글씨가 작아지더니, 목소리도 작아지는 모양이다.'); hero.do('idle'); hero.keep = 0; follow(); clue('voice'); }) },
    { id: 'dish', n: '설거지', p: [-.1, 1.05, .95], to: [-.1, .78], r: .9, do: one('dish', async () => { hero.yawTo = 180; hero.do('cook', { tool: 'dish' }); await palm('rub', { n: 8, p: [-.1, .95, .95], ask: '그릇을 닦는다', say: [[.3, '물이 따뜻하다. 손이 말을 듣는다.'], [.75, '하나도 안 깼다.']] }); hero.do('idle'); await lines('어머니: 웬일이래. 해가 서쪽에서 뜨겠네.', '애 엄마가 앞치마에 손만 닦고 서 있다.\n할 일을 빼앗긴 사람처럼. 조금 웃는다.'); }) },
    { id: 'tree', n: '감나무', p: [-5.4, -5.2, .8], to: [-5.4, -5.85], r: 1.1, do: one('tree', async () => { hero.do('up'); await wait(900); await lines('잎이 손톱만큼 났다. 감이 달릴 자리를 미리 세어 본다.', '열하나. 하나는 까치 것이다.'); hero.do('idle'); }) },
  ]);
  HINTS = [[() => G.length > 2, '아버지 약 기운 돌 때 있잖아. 그때는 진짜 멀쩡하셨어. 하고 싶은 거 하시게 둬.']]; await todo('약이 듣는 동안', [[() => G.length > 0, '하고 싶은 일 하나'], [() => G.length > 1, '하고 싶은 일 둘'], [() => G.length > 2, '하고 싶은 일 셋']]); acts([]); M().good = G.slice();
  mood('dusk'); CLOCK.at(17, 50, 4); hero.slow = 1; hero.speed = .42; hero.smile = 0; sfx('slow', .5); await wait(1600); await lines('손끝부터 온다. 떨림이 먼저 오고, 그다음이 발이다.', ({ ch: '의자는 내일 고치면 된다.', tel: '전화는 내일 하면 된다.', dish: '설거지는 내일 해 주면 된다.', tree: '감나무는 내일 세면 된다.' })[['ch', 'tel', 'dish', 'tree'].find(k => !G.includes(k))], '내일도 약은 들을 것이다. 모레도. 아마.'); halt(m); m.do('idle'); await dark(1, 700);
  d.show(-1.15, .55, 0, 'floor', { down: 6 }); m.show(-.35, .62, 0, 'floor', { down: 6 }); lamps({ maru: 8 }); shot([-.4, -3.9, 1.5], [-.75, .4, .6], 28); cut(); CLOCK.at(19); await dark(0, 900); m.smile = .6; await lines('어머니: 약 먹을 시간이에요.', '아버지: ……오늘은 셋 했어.', '어머니: 많이 했네.'); d.smile = .6; await photo('오늘은 셋'); await dark(1, 1500);
}
/** 이름은 잊은 것이 아니라 못 꺼내는 것. 첫 글자만 귀띔하면 돌아옴 */
async function six6() {
  scene_('e06', 'dawn', { maru: 6 }); as(P.olddad); put('tel', 'homephone', -2.34, .92, .580, 58); const d = P.olddad, m = P.oldmom; d.smile = m.smile = 0; put('clock', 'clock', 1.95, 1.46, 1.7); CLOCK.at(5, 40); CAL.at(2024, 10, { 15: ['t', '병원', 46] }); m.show(-4.18, -.26, 0, 'sleep'); tuck_(m); d.show(-1.50, -.55, 70); d.slow = 0; d.speed = .8; camJump(); const op = await title('뒷면', '설탕 둘', '2024년 가을, 새벽'); amb({ clock: .4, fridge: .3 }); mus('now', .45); await op();
  await lines('애 엄마는 아직 잔다. 오래 자야 한다.\n어젯밤에 나 때문에 못 잤다.', '꿈에서 톱이 튀었다. 막는다고 팔을 휘둘렀는데,\n깨 보니 그 사람 어깨였다.', '미안하다는 말은 목까지 오다가 만다.\n커피를 한 잔 타 주기로 한다. 그건 말보다 쉽다.');
  let at = 0; acts([{ id: 'kit', n: '부엌', p: [-.1, 1.1, .95], to: [-.1, .78], r: 1, do: async () => at = 1 }]); goal('커피 한 잔', '부엌'); await did(() => at); goal(''); acts([]); hero.keep = 1; hero.stop(); hero.show(-.1, .74, 180); hero.do('idle'); shot([1.75, -1.15, 1.6], [.0, .95, 1.0], 30); put('jar', 'jars', .22, 1.17, .713);
  await lines('늘 하던 것이다. 늘 하던 것인데, 처음이 무엇이더라.', '차례를 세워 본다.'); const T = ['잔에 물 붓기', '설탕 넣기', '잔 꺼내기', '커피 넣기', '물 끓이기'], done = new Set();
  const no = { '잔에 물 붓기': ['주전자를 들었다. 부을 데가 없다. 도로 놓는다.', '물이 차다. 끓이지 않은 물이다.', '맹물을 부을 뻔했다. 커피가 먼저다.'], '설탕 넣기': ['설탕부터 떴다. 숟가락을 들고 서 있다. 어디에 넣지.', '설탕이 먼저였나. 아니다. 커피다.'], '커피 넣기': ['숟가락에 커피를 떴다. 잔이 없다. 도로 붓는다.'] };
  while (done.size < 3) { const L = T.filter(t => !done.has(t)), t = L[await choose(L, { ask: '다음은' })];
    if (t == '물 끓이기') { hero.do('reach', { h: .95 }); sfx('click', .5); await wait(700); done.add(t); await lines('불을 켰다. 주전자 밑이 파랗다.'); }
    else if (t == '잔 꺼내기') { hero.do('reach', { h: 1.35 }); await wait(700); put('mug', 'mug', .06, 1.12, .713); sfx('dish', .5); done.add(t); await lines('꽃 그려진 잔. 그 사람 잔이다.'); }
    else if (t == '커피 넣기' && done.has('잔 꺼내기')) { hero.do('reach', { h: .95 }); await wait(700); sfx('soft', .5); done.add(t); await lines('커피 하나. 손이 떨려서 반은 상에 떨어졌다.\n다시 하나.'); }
    else { const k = t == '커피 넣기' ? 0 : t == '설탕 넣기' ? (done.has('잔 꺼내기') ? 1 : 0) : !done.has('잔 꺼내기') ? 0 : !done.has('물 끓이기') ? 1 : 2; sfx('soft', .4); await lines(no[t][k]); T.splice(T.indexOf(t), 1); T.push(t); } hero.do('idle'); }
  shot([1.35, -.25, 1.4], [.10, 1.02, 1.05], 30); hero.do('reach', { h: .95 }); await lines('이제 하얀 것이다. 그 사람은 꼭 둘 넣는다.', '병을 잡았다.'); unname('설탕', [.27, 1.1, 1.12]); sfx('breath', .35); await wait(3300); hero.do('idle');
  await lines('이름이 없다.', '무엇인지는 안다. 단 것이다. 둘이다.\n이름만 빠져나갔다.', '이름이 없으니, 손이 이것을 믿지 않는다.'); const W = ['소금', '밀가루', '약']; for (let i = 0; i < 2; i++) { const j = await choose(W, { ask: '이것은' }); await lines(['소금. 아니다. 소금은 파란 뚜껑이다.', '밀가루. 아니다. 그건 자루에 있다.', '약. 아니다. 약은 먹었다.'][['소금', '밀가루', '약'].indexOf(W[j])]); W.splice(j, 1); }
  m.show(-1.75, -.1, 60); halt(m); shot([1.3, -2.6, 1.6], [-.35, .7, 1.0], 31); busy++; await m.go(-.95, .5); busy--; m.yawTo = 100; m.look = { x: .2, y: 1.1, h: .9 }; await lines('어머니: 새벽부터 뭐 해요.', '병을 들어 보였다. 이거, 하는 얼굴로.', '어머니가 입을 열었다가, 다문다.'); await palm('hold', { n: 5, p: [-.95, .4, 1.3], ask: '기다린다', say: [[.5, '주전자가 운다. 어머니가 불만 줄인다.'], [.95, '답을 말해 주지 않는다. 그냥 옆에 있다.']] });
  await lines('어머니: 설…….', async () => wait(1500)); await choose(['……설탕'], { warm: 1 }); d.look = { x: m.x, y: m.y, h: 1.3 }; unname('설탕', [.27, 1.1, 1.12], 2.2, 1); sfx('ask', .4); await wait(2300); d.smile = .7; m.smile = .8; await lines('아버지: 설탕.', '어머니: 그럼요.', '버린 게 아니었다. 어디 둔 것뿐이었다.\n첫 글자가 있으면 찾아진다.'); d.look = null;
  await palm('tap', { n: 2, p: [-.1, 1.0, 1.0], ask: '설탕을 넣는다', tick: () => sfx('dish', .3), say: [[.5, '하나.'], [.99, '둘.']] }); await dark(1, 700); hero.keep = 0; take('mug'); put('mug', 'mug', -.45, .12, .302); d.show(-1.10, .58, 0, 'floor', { down: 6 }); m.show(-.40, .62, 0, 'floor', { down: 8 }); hero.lock = 1; shot([-.4, -3.9, 1.5], [-.75, .4, .6], 28); cut(); mood('day'); CLOCK.at(7, 20); amb({ clock: .3, birds: .4 }); await dark(0, 900);
  await lines('어머니: 달다.', '아버지: ……어깨.', '어머니: 뭐가요. 나 잘 잤어요.', '어머니: 커피는 또 타 줘요. 불은 나 있을 때 켜고.', '왼손으로 잔을 든다. 오른쪽으로 들던 사람이다.', '간밤에 내가 친 어깨다. 다른 것은 잊어도 이런 것은 꼭 남는다.'); await photo('설탕 둘'); await dark(1, 900); clue('sugar');
  await memo6('2024년 10월. 이름이 안 나올 때는 기다렸다가 첫 글자만. 그러면 아심. 모르시는 게 아니라 못 꺼내시는 것. 커피에 설탕 둘은 안 잊으심. 주무시다 팔을 휘두르심. 사이에 베개를 놓고 머리맡 물건 치움. 병원에 말할 것.'); hero.lock = 0; await dark(1, 900);
}
/** 아버지 눈에만 보이는 아이. 같은 저녁을 두 사람의 눈으로 */
/** 옛집 마루 문턱에서 본 구도. 「퇴근길」의 처음과 끝, 8장 빈집의 첫 순간이 똑같이 씀 */
const SILL = { me: [-1.9, -1.4, 150], cam: () => shot([-2.9, -5.0, 1.75], [.1, .1, .75], 30) };
async function six7() {
  scene_('e23', 'dusk', { maru: 3.4 }, 'leaf'); TV.view(); CAL.at(2024, 11, { 19: ['t', '병원', 46] }); const me = P.me, m = P.oldmom, d = P.olddad, tv = { x: 2.2, y: .95, h: .60 }; as(me); hero.lock = 1; d.smile = .1; m.smile = .5; put('clock', 'clock', 1.95, 1.46, 1.7); CLOCK.at(19, 20); put('tel', 'homephone', -2.34, .92, .580, 58); for (const [i, x] of [-1.02, -.80, -.90].entries()) put('g' + i, 'gyul0', x, [-.10, -.02, .10][i], .302, i * 70);
  d.show(.15, .80, 104, 'floor'); m.show(.30, .20, 104, 'floor'); d.look = m.look = tv; me.show(...SILL.me); SILL.cam(); cut(); const op = await title('6장', '퇴근길', '2024년 가을, 평일 저녁'); amb({ clock: .2, night: .15, fridge: .15 }); mus(null); await op(); await wait(1200);
  await choose(['다녀왔습니다'], { warm: 1 }); await lines('해인: 다녀왔습니다.'); m.look = { x: me.x, y: me.y, h: 1.35 }; m.yawTo = 40; await wait(900); shot([2.05, -2.6, 1.35], [.20, .42, .72], 24, 1.6); cut(); m.smile = .8; await lines('어머니: 아들 왔어?'); await wait(1500); me.smile = .4; await lines('회사에서 있었던 일을 말하려다가, 말할 것이 없어졌다.'); await wait(500);
  m.yawTo = 104; m.look = tv; SILL.cam(); cut(); await wait(900); await lines('어머니: 땡감, 저거 봐요. 저 사람 또 넘어졌네.', '아버지: ……또 넘어졌네.'); m.look = { x: d.x, y: d.y, h: .85 }; d.smile = .7; await wait(600); await lines('어머니: 여보, 웃었어요, 방금?'); d.smile = .15; await lines('아버지: 안 웃었어.'); m.look = tv; await wait(500);
  const i = await choose(['옆에 앉아 귤 까기', '옆에 앉아 텔레비전 보기'], { warm: 1 }); busy++; await me.go(-.15, -.62); busy--; await dark(1, 350); me.show(.45, -.42, 104, 'floor', { down: i ? 0 : 10 }); me.look = i ? tv : null; if (!i) { take('g1'); me.hold(model('i_gyul1', true), 'both', [0, -.33, -.06]); } shot([2.10, -1.15, 1.10], [.32, .12, .66], 42); cut(); await dark(0, 450); if (!i) sfx('peel'); await wait(1500);
  me.look = { x: m.x, y: m.y, h: .85 }; await lines('해인: 엄마.'); m.look = { x: me.x, y: me.y, h: .85 }; await wait(350); await lines('어머니: 왜~'); await wait(700); await lines('해인: 아니, 그냥.'); m.look = tv; await wait(700); me.look = tv; await lines('어머니는 다시 텔레비전을 본다. 대답은 그걸로 됐다.');
  SILL.cam(); cut(); box.hidden = true; await wait(4000); await photo('퇴근길'); me.drop(); hero.lock = 0; await dark(1, 1800);
}
async function six4() {
  const set6 = () => { bapsang([[-1.055, .16, 0, 1], [-.475, .16, 0, 1]]); put('clock', 'clock', 1.95, 1.46, 1.7); put('coat', 'coat', -2.585, -.98, 1.35, 90); };
  scene_('e06', 'dusk', { maru: 1.6 }); TV.home(); CAL.at(2025, 4, { 15: ['t', '병원', 46] }); set6(); put('tel', 'homephone', -2.34, .92, .580, 58); as(P.olddad); const d = P.olddad, m = P.oldmom, k = P.kid; d.smile = 0; d.slow = 1; d.speed = .7; d.show(-1.7, -.2, 90); k.size(k.sc0 * 1.22); k.smile = 0; k.show(2.05, -.55, -70, 'floor', { down: 16 }); flat_(put('tow', 'towel', .06, 1.07, .729), .62); camJump();
  const op = await title('뒷면', '우산 없는 아이', '2025년 봄, 저녁'); amb({ clock: .4, fridge: .3 }); mus('alone', .4); await op();
  await lines('옆으로 무엇이 지나갔다. 돌아보면 없다.\n요즘 자주 그런다.', '그런데 오늘은, 문 옆에 누가 앉아 있다.'); let near = 0, tow = 0, gave = 0;
  acts([
    { id: 'kid', n: '모르는 아이', p: [2.05, -.55, .8], to: [1.12, -.5], r: 1.1, do: async () => { if (tow) { hero.do('crouch', { busy: 1 }); await wait(700); flat_(put('tow2', 'towel', 1.58, -.95, .019), .8); sfx('soft', .5); hero.do('idle'); await lines('수건을 내밀었다. 받지 않는다.\n옆에 반듯하게 놓아 주었다.'); gave = 1; return; } near = 1; k.look = { x: hero.x, y: hero.y, h: 1.4 }; await lines('머리가 다 젖었다. 우산이 없는 모양이다.', '아버지: 얘. 너 어느 집 애냐.', '대답이 없다. 묻는 말에 대답 안 하는 것이 꼭 누구를 닮았다.'); k.look = null; } },
    { id: 'tow', n: '수건', p: [.06, 1.18, .95], to: [.06, .66], r: .9, when: () => near && !tow, do: async () => { await grab(.9); take('tow'); hero.hold(model('i_towel', true), 'both', [0, -.17, .03], [-76, 0, 0], .8); tow = 1; await lines('마른 수건이다. 애들은 뒤통수를 꼭 안 말린다.'); } },
    see('coat', '벽의 사람', [-2.55, -.98, 1.1], [-2.0, -.75], '벽에 사람이 서 있다.', '한참 보니 외투다. 내 외투다.'),
  ]);
  goal('문 옆의 아이', '가까이 가 보기'); await did(() => near); goal('문 옆의 아이', '머리 닦을 것'); await did(() => tow); goal('문 옆의 아이', '수건 주기'); await did(() => gave); goal(''); acts([]); hero.drop(); await lines('아버지: 여보. 여기 애가 비를 맞았어.'); await dark(1, 1100);
  // 같은 저녁, 어머니의 눈
  k.hide(); as(m); m.show(-.1, .7, 90); m.smile = 0; d.show(1.15, -.42, 80); d.slow = 0; d.look = { x: 2.05, y: -.6, h: .5 }; shot([.6, -4.7, 1.6], [.95, -.1, .75], 30); cut(); await dark(0, 1100);
  await lines('이번에는 부엌에서 돌아본 쪽이다.', '문 옆에는 아무도 없다.\n빈 바닥에 수건이 하나, 반듯하게 놓여 있다.', '비도 오지 않았다. 종일 볕이 좋았다.');
  if (!await choose(['아무도 없어요', '어떻게 생겼어요?'])) { await lines('어머니: 아무도 없어요, 여보. 아무도.', '아버지: ……저기 있잖아.', '맞는 말을 했다. 그런데 저 사람 얼굴이,\n남의 집에 혼자 들어온 사람 같아졌다.'); await wait(700); await choose(['……어떻게 생겼어요?'], { warm: 1 }); }
  await lines('어머니: 어떻게 생겼어요?', '아버지: 조그매. 머리가 다 젖었어.', '아버지: 우산이 없나 봐.', async () => wait(1400), '어머니가 수건을 내려다본다.\n우산 없이 뛰어오던 아이를, 하나 안다. 삼십 년도 더 지났다.', '어머니: ……무서워요?', '아버지: 아니. 춥겠어.', '어머니: 그럼 됐어요. 불 좀 켭시다. 어두우면 춥지.'); follow(); let lit = 0, coat = 0, sp = 0;
  acts([
    { id: 'lamp', n: '전등', p: [1.95, 1.4, 1.35], to: [1.95, 1.0], r: .9, when: () => !lit, do: async () => { hero.do('reach', { h: 1.25 }); await wait(500); sfx('click', .6); lamps({ maru: 17 }); mood('night'); CLOCK.at(19, 40); hero.do('idle'); lit = 1; await lines('구석까지 환해진다. 그늘이 있던 자리가 그냥 바닥이 된다.'); } },
    { id: 'coat', n: '벽의 외투', p: [-2.42, -.98, 1.1], to: [-2.0, -.75], r: .9, when: () => !coat, do: async () => { await grab(1.2); take('coat'); sfx('soft'); hero.do('idle'); coat = 1; await lines('어두울 때 보니 나도 사람인 줄 알겠다. 장 안에 넣었다.'); } },
    { id: 'sp', n: '밥상', p: [-.75, -.05, .35], to: [-.75, .6], r: .9, when: () => !sp, do: async () => { await grab(.4); bapsang([[-1.055, .16, 0, 1], [-.475, .16, 0, 1], [-.65, -.27, 180, 1]]); sfx('dish', .5); hero.do('idle'); sp = 1; await lines('밥을 한 그릇 더 푸고, 숟가락도 하나 더 놓았다. 셋.', '누가 앉을지는 모른다. 안 앉아도 된다.'); } },
  ]);
  HINTS = [[() => lit, '아버지 뭐 보인다고 하실 때, 엄마는 불부터 켰어.'], [() => 0, '외투 걸어 둔 거. 나도 밤에 보고 놀란 적 있어.']]; await todo('무섭지 않게', [[() => lit, '불 켜기'], [() => coat, '사람처럼 걸린 외투'], [() => sp, '숟가락 하나 더']]); acts([]); await dark(1, 700);
  // 다시 아버지의 눈
  as(d); k.show(2.05, -.55, -70, 'floor', { down: 0 }); k.smile = .8; m.show(.45, .1, 90); m.look = { x: 2.05, y: -.6, h: .5 }; shot([.8, -4.4, 1.5], [1.25, -.3, .65], 28); cut(); await dark(0, 900); k.look = { x: 1.15, y: -.42, h: 1.4 }; await lines('불이 켜지니 아이 얼굴이 보인다. 이제 떨지 않는다.'); mus('back', .5); const go = crumble(k, { s: 4.6, fall: .08, wind: [.12, -.03, .34], from: [0, 0, 1] }); await wait(1500); await lines('볕에 뜬 먼지처럼, 조금씩 밝아지다가 없어진다.'); await go; await wait(900);
  await lines('아버지: ……갔네.', '어머니: 엄마가 데리러 왔나 보지요.', '아버지: 우산은 가져왔대?', async () => wait(1200), '어머니: 그럼요. 새 걸로.'); d.smile = .8; await lines('아버지: ……됐다, 그럼.'); clue('child'); await photo('숟가락 셋'); await dark(1, 1000);
  await memo6('2025년 4월. 없는 애가 보인다 함. 없다고 하지 말 것. 무서우냐고 물을 것. 불 켤 것.', '병원에 전화함. 약을 조절해 보자고 함. 해인이한테는 아직.');
}
/** 이름과 얼굴과 집이 하나씩 톱밥으로 흩어지는 밤 */
async function six5() {
  scene_('e24', 'night', { maru: 14 }); as(P.olddad); const d = P.olddad, m = P.oldmom; d.smile = 0; d.slow = 1; d.speed = .62; d.show(-2.0, -.75, 90); put('clock', 'clock', 1.95, 1.46, 1.7); CLOCK.at(2, 20); put('tel', 'homephone', -2.34, .92, .580, 58); put('nt', 'note', -.75, -.08, .302, 10); camJump();
  const op = await title('뒷면', '하나씩', '2025년 9월, 한밤'); amb({ clock: .6, night: .15, fridge: .2 }); mus('alone', .35); await op(); await lines('밤에 눈을 뜨고 마루에 나왔는데,\n무엇을 하러 나왔는지 생각이 나지 않는다.', '늘 하던 대로 해 본다. 하나씩 이름을 대 보면 된다.'); const G = {};
  const thing = (id, n, p, to, up, a, b, o) => ({ id, n, p, to, r: 1.1, when: () => !G[id], do: async () => { hero.keep = 1; hero.face_(p[0], p[1]); shot([p[0] + .35, Math.min(p[1] - 2.9, -2.4), 1.55], [p[0], p[1], Math.min(p[2] + .1, 1.32)], 26); await wait(600); await lines(...a); unname(n, up); await wait(1300); const c = crumble(PROPS[id], { n: 1100, s: 2.8, floor: .012, ...o }); sfx('breath', .4); if (id == 'clock') amb({ night: .15, fridge: .2 }); await c; await lines(...b); hero.keep = 0; follow(); G[id] = 1; } });
  acts([
    thing('clock', '벽시계', [1.95, 1.45, 1.6], [1.85, .85], [1.95, 1.4, 2.0], ['벽시계.', '……시간을, 어떻게 하는 것이더라.'], ['둥근 자국이 남았다가, 자국도 없어졌다.\n째깍거리던 소리가 언제 멎었는지 모르겠다.']),
    thing('tel', '전화기', [-2.33, .92, .65], [-1.8, .75], [-2.15, .9, 1.0], ['전화기. 아홉 시가 되면 애 엄마가 저 앞에 앉는다.', '누구한테 거는 것이더라.'], ['번호는 원래 몰랐다. 외우는 것은 애 엄마 일이었다.']),
    thing('nt', '수첩', [-.75, -.08, .32], [-.75, .5], [-.75, -.1, .72], ['수첩. 글씨가 빼곡하다. 다 나에 대한 것이라고 했다.', '한 줄을 읽고 나면, 앞줄이 비어 있다.'], ['종이보다 글씨가 먼저 날아갔다.']),
  ]);
  await todo('이름 대 보기', [[() => G.clock, '벽에 걸린 둥근 것'], [() => G.tel, '서랍장 위의 것'], [() => G.nt, '상 위의 작은 것']]); acts([]);
  // 얼굴들
  await dark(1, 700); amb({ night: .1 }); mus('back', .45); const a = P.me27, b = P.me18, c = P.kid; c.size(c.sc0 * 1.22); a.show(.35, -.62, -90); b.show(1.15, -.35, -90); c.show(1.95, -.66, -90); a.smile = .3; b.smile = 0; c.smile = .3; d.show(-1.75, -.72, 90); shot([.1, -5.9, 1.6], [.15, -.3, .85], 32); cut(); await dark(0, 1100); await wait(300); await lines('누가 와 있다. 셋이다.\n셋인데 한 사람 같다.'); follow(); const Q = [];
  const face = (w, id, x, f) => ({ id, n: '아는 얼굴', p: () => [w.x, w.y, 1.5 * w.sc], to: [x, -.72], r: 1.0, pri: .2, when: () => Q.length == ['a', 'b', 'c'].indexOf(id), do: async () => { hero.yawTo = 90; w.look = { x: hero.x, y: hero.y, h: 1.4 }; shot([(hero.x + w.x) / 2 + .1, -4.3, 1.5], [(hero.x + w.x) / 2, w.y, 1.0], 27); await wait(700); await f(); follow(); Q.push(id); } });
  acts([
    face(a, 'a', -.45, async () => { await lines('바쁜 얼굴이다. 통을 가지러 온다던 애다.', '이름이 입 앞까지 왔다.'); unname('해인', [a.x, a.y, 1.95]); await wait(1200); await crumble(a, { s: 3.8 }); await lines('이름이 먼저 가고, 얼굴이 따라갔다.'); }),
    face(b, 'b', .4, async () => { await lines('문을 세게 닫던 애다. 손을 그리던 애다.', '아버지: 귤은, 먹었냐.'); await wait(800); await crumble(b, { s: 3.8 }); await lines('대답을 기다리는 동안 다 갔다.\n할 말이 더 있었는데. 문 앞에서 고르던 말이.'); }),
    face(c, 'c', 1.2, async () => { await lines('머리가 말라 있다. 다행이다.', '아버지: 우산 하나 사자. 새 걸로.'); c.smile = 1; await wait(900); const g = crumble(c, { s: 6.5, fall: .6 }); await palm('hold', { n: 5, p: () => [c.x - .1, c.y - .1, .95], ask: '어깨를 붙잡는다', say: [[.25, '잡았다. 이 애는 안 놓친다.'], [.6, '꼭 쥘수록 손가락 사이로 샌다.'], [.95, '빈손이다. 톱밥이 조금 묻어 있다.']] }); await g; }),
  ]); goal('와 있는 사람들', '하나씩 가까이'); await did(() => Q.length > 2); goal(''); acts([]);
  // 팔 안의 무게
  await dark(1, 900); d.show(-.1, -.78, 0); d.cradle(model('i_baby', true)); hero.lock = 1; close(d, 3.1, .3); cut(); mus('baby', .35); await dark(0, 1100); await lines('팔 안에 무게가 있다. 삼 킬로그램이 조금 넘는다.', '이건 안다. 머리는 몰라도 팔이 안다.\n멈추면 운다. 왼쪽으로 돈다.');
  let ya = 0; const spin = during(dt => { if (d.yaw < ya) d.yaw = d.yawTo = Math.min(ya, d.yaw + dt * timeK * 70); }); await palm('tap', { n: 8, p: () => [d.x, d.y - .2, .16], ask: '왼쪽으로 한 발씩', tick: v => { ya = v * 360; }, say: [[.25, '왼쪽.'], [.5, '왼쪽. 숨이 고르게 된다.'], [.85, '잔다. 눕히면 깬다. 눕히지 않는다.']] }); await until(() => d.yaw >= ya - 1); spin(); d.yaw = d.yawTo = 0; await wait(700); await crumble(d.held, { n: 1800, s: 4.5, floor: .012, from: [0, 0, 1], wind: [.28, -.05, .12], fall: .6 }); mus(null, 0, 3); await lines('가벼워졌다.', '팔은 아직 둥글게 있다. 무엇을 안고 있었는지 모르겠다.');
  // 집
  shot([.3, -6.2, 2.0], [0, .1, .85], 32, .8); await wait(900); amb({}); crumble(SETS.e06, { s: 5, n: 5200, floor: .012 }); await wait(3200); await lines('상도, 솥도, 창도. 이름을 대기 전에 간다.'); const all = ['house', 'yard', 'summer'].map(q => crumble(SETS[q], { s: 6.5, n: q == 'house' ? 6000 : 900, floor: .012 })); await wait(2200); await Promise.all(all); d.drop(); await wait(900);
  await lines('좋은 집이었다. 누가 고친 집이라고 했는데.');
  // 마지막 얼굴
  m.smile = .6; m.show(3.0, -.75, -90); m.speed = .8; shot([.65, -4.6, 1.45], [.35, -.75, .95], 28, 1.2); await m.go(.88, -.78); d.yawTo = 90; d.look = { x: .88, y: -.78, h: 1.4 }; await lines('누가 온다. 저 걸음은 안다.'); unname('애 엄마', [.88, -.78, 1.8]); await wait(3300); await lines('부르려는데 부를 말이 없다.', '그 사람이 손을 내민다.'); await choose(['손 잡기'], { warm: 1 }); m.do('give', { h: .85 }); d.do('give', { h: .85 }); await palm('hold', { n: 7, p: [.39, -.85, .88], ask: '손을 잡고 있는다', say: [[.25, '거칠다. 따뜻하다.'], [.55, '누구신지는 모르겠다. 손은 안다.'], [.85, '놓지 않는다. 이번에는 놓지 않는다.']] });
  await crumble(m, { s: 6.5, n: 3400, fall: .3, from: [1, 0, .15], wind: [.4, -.05, .26] }); await wait(1600); await lines('놓지 않았는데, 손이 비어 있다.'); await wait(1200); await lines('아무것도 없다.', '무섭지는 않다.\n무엇을 무서워해야 하는지도 갔다.'); await dark(1, 2200); await wait(3200);
  // 부르는 소리
  await lines('어머니: 땡감~'); await wait(1500); await lines('아버지: ……왜.');
  scene_('e24', 'night', { maru: 15 }); as(d); d.smile = 0; put('clock', 'clock', 1.95, 1.46, 1.7); CLOCK.at(2, 50); put('tel', 'homephone', -2.34, .92, .580, 58); put('nt', 'note', -.75, -.08, .302, 10); d.show(-.1, -.78, 60); m.show(.88, -.62, -80); m.smile = .5; hero.lock = 1; d.look = { x: .88, y: -.62, h: 1.4 }; m.look = { x: -.1, y: -.78, h: 1.4 }; shot([.5, -4.5, 1.5], [.3, -.5, .85], 28); cut(); amb({ clock: .5, night: .15 }); mus('sit', .45); await dark(0, 1600);
  await lines('어머니: 왜는. 물 마시러 간 사람이 안 와서 나와 봤지.', '불이 켜져 있다. 벽에 둥근 것이 째깍거린다.\n무엇인지는 아직 모르겠다.', '아버지: ……나를 아시오?', async () => wait(1700), '어머니: 알지요. 내 땡감인데.'); d.smile = .5; m.do('give', { h: .85 }); d.do('give', { h: .85 }); sfx('line', .6);
  await lines('이름이 다 가고 난 자리에,\n부르는 소리가 하나 남아 있었다.'); await photo('부르는 소리'); await dark(1, 1500); await memo6('2025년 9월. 밤에 나를 몰라봄. 부르니까 대답은 함.', '그러면 됐음.');
}
