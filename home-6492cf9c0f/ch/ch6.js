// 6장 '땡감'
const Y23 = '2023년 가을';
chapter({
  no: '6장', t: '땡감', sub: '2023년 가을',
  load: ['w_house', 'w_yard', 'w_front', 'w_front2', 'w_autumn', 'w_e06', 'w_gyeot', 'p_me', 'p_oldmom', 'p_olddad', ...'chair_new gam basin clock calendar radio banchan'.split(' ').map(n => 'i_' + n)],
  words: { gam: { text: '"땡감~"', from: '마당에서 어머니가 누군가를 부르는 말' }, here: { text: '"여기 앉아."', from: '옆자리를 두드리던 어머니', sol: '누가 누구에게 하는 말이어도 상관없는 말이었다.\n곁에 있으라는 말. 곁에 있겠다는 말.' } },
  clues: {
    persimmon: { n: '마당의 감', m: 'gam', year: Y23, room: '마당', where: '감나무', text: '올해도 달린 떫은 감. 땡감이라면 이것을 말하는 게 아닐까.' },
    yg: { n: '담 너머의 "영감"', m: 'radio', year: Y23, room: '마당', where: '담 너머', text: '옆집 할머니가 남편을 부르는 소리. "영감! 들어와서 밥 먹어요!"' },
    button: { n: '어긋난 단추', m: 'chair_new', year: Y23, room: '마당', secret: 1, where: '숨은 기억', text: '아버지는 단추를 하나 어긋나게 채우고 있었다. 어머니는 아침마다 풀어서 다시 채웠다. 화내지 않고, 노래하듯이.' },
  },
  board: { gam: { word: 'gam', q: '"땡감~"', hint: '답은 물건이 아니라 말일지도 모른다. 누가 누구를 부르는 말. 하나를 골라 이어 본다.', need: ['yg'], sol: '영감. 땡감.\n세상에 하나뿐인 호칭이었다.\n어머니만 부르고, 아버지만 돌아보는.', no: { persimmon: '감을 따서 드렸더니 어머니가 웃으신다. "감 말고. 저 땡감." 물건이 아닌 모양이다.', gam: '어릴 때 따던 감이다. 그런데 어머니는 감나무 쪽을 보지 않았다.' } } },
  parts: [
    { t: '두 의자', f: six0, words: ['gam', 'here'], gain: ['yg', 'persimmon'], lit: ['gam'] },
    { t: '뒷면, 옆자리', f: six1 },
    { t: '아버지 곁', f: six2, quiet: 1 },
  ],
});
const YARD = { mom: [-.40, -5.55, 6], dad: [.30, -5.55, -6] }, SEAT = { gz: -.25 };
function pairYard() { put('c1', 'chair_new', YARD.mom[0], YARD.mom[1], -.25, 6); put('c2', 'chair_new', YARD.dad[0], YARD.dad[1], -.25, -6); P.oldmom.show(...YARD.mom, 'sit', SEAT); P.olddad.show(...YARD.dad, 'sit', SEAT); P.oldmom.smile = .8; P.olddad.smile = .1; extra.set('ch', [-.75, .65, -5.85, -5.25]); rebuild(); }
const yardCam = (k = 1) => shot([-.1 - .35 * k, -5.55 - 4.4 * k, 1.35], [-.05, -5.5, .55], 27);
const near6 = () => PHYS.bodies.filter(b => b.kind == 'gam').sort((a, b) => Math.hypot(a.x - hero.x, a.y - hero.y) - Math.hypot(b.x - hero.x, b.y - hero.y))[0];
async function six0() {
  scene_('e23', 'day', {}, 'leaf'); as(P.me); P.me.show(-9.3, -5.25, 90); pairYard(); put('basin', 'basin', -2.05, -4.3, -.17); put('gam', 'gam', -4.55, -5.32, .78); camJump(); ambFn = (x, y, r) => r == 'yard' ? { birds: .6, wind: .12 } : { fridge: .3, clock: .3, birds: .2 };
  const op = await title('6장', '땡감', '2023년 가을, 옛집 마당'); mus('gam', .7); await op(); await lines('해인: 다녀왔습니다.', '어머니: 왔어? 밥은?'); shot([-1.6, -10.2, 1.7], [-.9, -5.4, .7], 30); await wait(1100); P.oldmom.look = { x: .30, y: -6, h: .9 }; await lines('어머니: 땡감~ 애 왔어요. 땡감~'); say1('gam'); await lines('어머니의 목소리가 이상하다. 화난 것도 아니고 급한 것도 아니다.\n끝이 살짝 올라간다. 엄마가 웬일로 다정하다.'); P.oldmom.look = null; follow();
  acts([
    { id: 'tree', n: '감나무', p: [-4.7, -5.3, .7], to: [-4.55, -5.85], do: async () => { if (has('persimmon')) return lines('꼭대기 것은 까치 거다. 아직도 그렇게 정해져 있다.'); await lines('올해도 감이 달렸다. 떫어서 그냥은 못 먹는다.', '해인: 땡감이면, 이거 따 달라는 말인가.'); hero.do('up'); await wait(900); take('gam'); await inspectClue('persimmon', { take: '따기' }); clue('persimmon'); give('gam', 1); } },
    { id: 'wall', n: '담', p: [-8.9, -7.2, .9], to: [-8.6, -6.7], r: 1.3, do: async () => { hero.do('listen'); await wait(800); await lines('담 너머에서 옆집 할머니 목소리가 넘어온다.', '옆집: 영감! 영감, 들어와서 밥 먹어요!'); if (!has('yg')) clue('yg'); } },
    { id: 'dad', n: '아버지', p: [.30, -5.55, .9], to: [.60, -6.25], r: 1.1, acts: { '살펴보기': async () => { await lines('아버지의 말수가 더 줄었다. 단추를 하나 어긋나게 채우셨다.'); if (!has('button')) clue('button'); }, '말 걸기': async () => { P.olddad.look = { x: hero.x, y: hero.y, h: 1.5 }; await lines('해인: 아버지, 땡감이 뭐예요?', '아버지: ……나.', '해인: 네?', '아버지는 그 말만 하고 다시 감나무를 본다. 농담을 하신 것인지 모르겠다.'); P.olddad.look = null; }, '가만히 있어 보기': async () => { await wait(900); P.olddad.look = { x: -.40, y: -6, h: 1.0 }; await lines('어머니: 땡감~', '아버지: ……왜.', '아버지가 고개를 든다. 감나무 쪽이 아니라 어머니 쪽으로.'); F().why = 1; P.olddad.look = null; } } },
    { id: 'mom', n: '어머니', p: [-.40, -5.55, .9], to: [-.70, -6.25], r: 1.1, acts: () => ({ '말 걸기': async () => { P.oldmom.look = { x: hero.x, y: hero.y, h: 1.5 }; await lines('해인: 엄마, 요즘 왜 이렇게 상냥해?', '어머니: 내가 언제는 안 상냥했어?', '아버지: …….', '어머니: 저거 봐. 아무 말 안 하지. 양심은 있어 가지고.'); P.oldmom.look = null; F().mom = 1; }, ...(got('gam') ? { '감 드리기': async () => { lose('gam'); await lines('해인: 여기요, 땡감.', '어머니가 감을 받아 들고 한참 웃는다.', '어머니: 감 말고. 저 땡감.', '그러면서 턱으로 옆자리를 가리킨다. 아버지는 못 들은 척한다.'); F().joke = 1; } } : {}) }) },
    { id: 'fall', n: '떨어진 감', p: () => { const b = near6(); return b ? [b.x, b.y, b.z] : [-5.2, -5.9, -.2]; }, r: .8, pri: .1, when: () => !!near6() && F().fall !== 3, do: async () => { const b = near6(); hero.do('crouch', { busy: 1 }); await wait(600); if (!b) return; take(b.id); sfx('soft'); hero.do('idle'); const n = F().fall = (F().fall || 0) + 1; await lines(['바람에 떨어진 감이 굴러다닌다. 하나를 주웠다.\n한쪽이 깨졌는데 단내가 난다.', '또 하나. 발에 차이면 저만치 달아난다.', '세 개째. 어머니가 보고 계셨다.'][n - 1]); if (n == 3) await lines('어머니: 그거 버리지 마. 식초 담글 거야.', '해인: 깨졌는데.', '어머니: 깨진 게 더 잘 삭아. 사람도 그래.'); } },
    { id: 'chair', n: '의자', p: [.55, -5.4, .4], to: [1.0, -5.6], r: .9, do: async () => { P.olddad.look = { x: .85, y: -5.6, h: .5 }; await lines('아버지가 만든 의자다. 두 개뿐이다.\n등받이 가로대 하나가 조금 흔들린다.', '아버지: 그거 고쳐야 돼.', '손을 뻗어 가로대를 만지작거리신다. 빼려는 것 같기도 하고, 끼우려는 것 같기도 하다.'); P.olddad.look = null; } },
    see('tap', '수돗가', [-2.4, -3.75, .4], [-2.4, -4.66], '빨간 대야. 여름이면 여기서 등목을 했다.'), see('jang', '장독대', [1.75, -3.2, .3], [1.75, -4.0], '독이 셋으로 줄었다. 된장, 간장, 고추장.\n작은 독 자리에는 상추가 자란다.'), see('line', '빨랫줄', [3.1, -6.2, 1.1], [3.1, -6.6], '아버지 셔츠 네 장. 단추가 다 다른 색이다. 떨어질 때마다 새로 단 것이다.'), see('fac', '공장 벽', [4.6, -2.6, .8], [4.4, -3.2], '공장은 문을 닫은 지 오래다. 칠이 벗겨진 벽에 아직 냄새가 조금 남아 있는 것 같다.'),
    see('table', '밥상', [-.75, -.05, .35], [-.75, -.62], '상보를 들추니 밥공기가 셋. 온다고 말하지 않았는데 셋이다.'), see('fr', '냉장고', [1.08, 1.0, .8], [1.08, .72], '문에 약봉지가 날짜마다 붙어 있다. 아버지 것이다.\n맨 끝에 하나만 어머니 이름이다.'), see('cal', '달력', [-.92, 1.45, 1.45], [-.95, .8], '글씨가 커졌다. "해인 옴"이라고 적었다가 물음표를 붙였다.'),
  ]);
  HINTS = [[() => has('yg'), '땡감? 나도 감 얘긴 줄 알았어. 왼쪽 담 쪽에서 옆집 할머니가 할아버지 뭐라고 부르는지 들어 봐.'], [() => F().why, '엄마가 부를 때 누가 고개를 드는지 봐. 아버지 옆에 가만히 있어 봐.'], [() => 0, '엄마하고도 얘기해.']];
  await todo('땡감이 뭘까', [[() => has('persimmon'), '마당의 감나무'], [() => has('yg'), '담 너머에서 나는 소리'], [() => F().why, '누가 대답하는지 보기'], [() => F().mom, '어머니와 이야기하기'], [() => F().fall == 3, '굴러다니는 감 세 개 줍기']]); await join('gam'); acts([]);
  busy++; await hero.go(-1.3, -6.1); busy--; hero.yawTo = 40; yardCam(1.15); P.oldmom.arm = { R: [-.34, -.12, .60] }; await wait(700); sfx('soft'); await wait(350); sfx('soft'); await lines('어머니가 옆자리를 손바닥으로 두드린다.', '어머니: 여기 앉아.', '아버지에게 하는 말인지, 나에게 하는 말인지 모르겠다. 의자는 둘뿐이다.'); say1('here'); P.oldmom.arm = null;
  const i = await choose(['땅바닥에라도 앉기', '나중에요, 차 막혀요']); M().sat = i ? 0 : 1;
  if (!i) { hero.keep = 1; hero.x = -1.1; hero.y = -5.6; hero.yaw = 8; hero.yawTo = undefined; hero.do('floor', {}); shot([-.5, -10.6, 1.4], [-.4, -5.5, .5], 27); mood('dusk'); await wait(1600); await lines('흙바닥에 앉았다. 셋이 같은 쪽을 보았다.\n아무 얘기도 하지 않았다. 해가 담을 넘어갔다.'); await photo('셋이 같은 쪽'); hero.keep = 0; }
  else { await lines('해인: 나중에요. 지금 나가야 차 안 막혀요.', '어머니: 그래, 그래. 가. 어두워지기 전에 가.'); follow(); busy++; await hero.go(-9.0, -5.4); busy--; hero.yawTo = 90; yardCam(1.3); mood('dusk'); await wait(1200); await lines('대문을 나서다 돌아보니 두 사람이 나란히 이쪽을 보고 있었다.'); await photo('나란히 이쪽을 보던'); }
  await dark(1); await lines('같은 목소리였다.', '"내가 못살아! 아주 그냥!"\n"저건 사람도 아니야 아주! 원수야 원수!"', '그 목소리가 나이를 먹으면 "땡감~"이 된다.\n나는 그것을 너무 늦게 알아들었다.');
}
async function six1() {
  scene_('e23', 'dusk', { maru: 3 }, 'leaf'); as(P.oldmom); pairYard(); hero.lock = 1; P.olddad.look = null; yardCam(.86); cut(); const op = await title('뒷면', '옆자리', '2023년 가을, 해 질 무렵'); amb({ birds: .35, night: .12 }); mus('back', .6); await op();
  await lines('이번에는 의자에 앉은 쪽이다.\n옆 사람의 손이 요즘 자주 떨린다.'); const d = P.olddad, m = P.oldmom, face = () => { m.look = { x: .30, y: -6, h: .9 }; d.look = { x: -.40, y: -6, h: .9 }; }; let btn = 0;
  await touch([
    { n: '단추', p: [.30, -5.75, .52], do: async () => { yardCam(.62); face(); m.do('beside', { gz: -.25, side: 1, x: .5 }); await lines('어머니: 단추 좀 봐. 애야, 애.'); await palm('tap', { n: 5, p: [.30, -5.75, .52], ask: '단추를 풀어 다시 채운다', say: [[.2, '맨 위. 하나씩 밀려 있었다.'], [.6, '가운데. 숨이 닿을 만큼 가깝다.'], [.95, '맨 아래까지. 됐다.']] }); await lines('어긋난 단추를 풀어서 다시 채운다. 위에서부터 하나, 둘, 셋.\n내일 아침에도 어긋나 있을 것이다.'); m.do('sit', SEAT); btn = 1; } },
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
