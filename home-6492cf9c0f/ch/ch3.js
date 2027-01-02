// 3장 '창피한 우산'
const Y91 = '1991년 여름';
chapter({
  no: '3장', t: '창피한 우산', sub: '1991년 여름',
  load: ['i_plane', 'w_gyomun', 'w_house', 'w_yard', 'w_front', 'w_front2', 'w_summer', 'w_e86', 'w_gyeot', 'p_kid', 'p_bro', 'p_mom', 'p_dad', 'p_me', 'p_olddad', ...'umbrella umb_bad umb_y umb_r umb_g overalls bag towel calendar clock ledger radio blade plank basin stool'.split(' ').map(n => 'i_' + n)],
  words: { way: { text: '"지나가던 길이다."', from: '교문 앞에서 고개를 돌린 아버지' } },
  clues: {
    wet: { n: '왼쪽만 젖은 작업복', m: 'overalls', year: Y91, room: '마루', where: '마루 벽', text: '왼쪽 어깨만 흠뻑 젖었다. 오른쪽은 톱밥이 그대로 말라 있다. 우산을 어느 쪽으로 기울였기에.', hot: [{ id: 'we1', at: [-.072, -.104, -.222], n: [0, -1, 0], t: '가슴 주머니에 접힌 종이. 아버지 글씨로 "애 우산. 토요일에."라고 적혀 있다.' }] },
    umb: { n: '부러진 우산', m: 'umbrella', year: Y91, room: '마루', where: '마루', text: '살 하나가 꺾인 우산. 꺾인 쪽이 아버지가 섰던 쪽이다.' },
    yellow: { n: '노란 우산', m: 'umb_y', year: Y91, room: '마당', where: '토요일의 마당', text: '손잡이가 나무다. 가게에서 산 우산의 손잡이를 빼고 아버지가 깎아 끼웠다. 안쪽에 작게 "해인"이라고 파여 있다.' },
    away: { n: '앞서 걷던 등', m: 'umb_bad', year: Y91, secret: 1, where: '숨은 기억', text: '아이들이 보이지 않을 때까지 아버지는 저만치 앞에서 걸었다. 남처럼 보이라고. 그러면서도 내가 멈추면 같이 멈췄다.' },
  },
  board: { way: { word: 'way', q: '"지나가던 길이다."', hint: '그날 비를 맞은 것은 어느 쪽인가. 두 가지를 골라 이어 본다.', need: ['wet', 'umb'], sol: '꺾인 우산의 성한 쪽은 내 위에 있었다.\n그 대신 아버지의 왼쪽 어깨가 다 젖었다.\n\n지나가던 길이라는 말은, 데리러 왔다는 말이었다.', no: { radio: '비 오는 날의 일이다.', shoes: '이 신발도 그날 젖었을 것이다. 하지만 먼저 살펴볼 것은 어깨다.', cloth: '보자기로는 비를 가리지 못한다.' } } },
  parts: [
    { t: '교문 앞', f: three0, words: ['way'] },
    { t: '젖은 작업복', f: three1, gain: ['wet', 'umb'], lit: ['way'] },
    { t: '뒷면, 한 걸음 앞', f: three2 },
    { t: '비가 오지 않는 토요일', f: three4, gain: ['yellow'] },
    { t: '아버지 곁', f: three3, told: ['way', 8], quiet: 1 },
  ],
});
const big = () => { P.kid.size(P.kid.sc0 * 1.22); };
async function three0() {
  scene_('gyomun', 'rain', {}, 'rain'); faded(); as(P.kid); big(); P.kid.show(-6, .75, 0); const f1 = extra_('f1', 'kid'), f2 = extra_('f2', 'bro'), m1 = extra_('m1', 'mom'), m2 = extra_('m2', 'mom');
  f1.size(f1.sc0 * 1.18); f1.show(-8.55, .3, 60); m1.show(-8.0, .15, 40); brolly(m1, 'umb_y'); f2.size(f2.sc0 * 1.3); f2.show(-3.4, .85, -60); brolly(f2, 'umb_r'); m2.show(-3.0, .1, -90); brolly(m2, 'umb_g');
  P.dad.show(-1.9, -1.35, -100); P.dad.smile = 0; brolly(P.dad, 'umb_bad'); camJump(); amb({ rain: .85 });
  const op = await title('3장', '창피한 우산', '1991년 여름, 학교 앞'); mus('rain', .7); await op();
  await lines('열두 살. 끝나는 종이 울리자 비가 쏟아졌다.\n교문 앞은 우산으로 가득하다.');
  acts([
    { id: 'kids', n: '아이들', p: [-3.4, .8, 1.1], to: [-4.2, .7], acts: { '보기': () => lines('노란 우산, 빨간 우산. 다 새 우산이다.\n다 어머니들이 왔다.', () => { F().kids = 1; }), '같이 가자고 하기': () => lines('같이 뛰어갈까. 그러면 누가 데리러 왔는지 모를 텐데.', '친구: 너는 누가 왔어?', '해인: ……아직.', () => { F().kids = 1; }) } },
    { id: 'other', n: '우산 쓴 엄마와 아이', p: [-8.3, .2, 1.2], to: [-7.6, .55], do: () => lines('우산 하나에 둘이 들어가 있다. 아주머니가 가방까지 들어 준다.\n어깨가 닿아 있다.') },
    { id: 'pud', n: '웅덩이', p: [-5.4, -1.0, .02], r: .9, do: async () => { hero.do('crouch', { busy: 1 }); await lines('비가 동그라미를 그린다. 신발은 벌써 다 젖었다.'); } },
    { id: 'pil', n: '교문 기둥', p: [-4.65, 1.5, 1.0], to: [-4.65, 1.12], do: () => lines('기둥 옆에 서면 비를 조금 피할 수 있다. 숨기에도 좋다.', '길 저쪽에 아는 등이 보인다. 우산 한쪽이 축 처져 있다.', () => { F().saw = 1; }) },
    { id: 'dad', n: '길에 선 사람', p: [-1.9, -1.35, 1.2], to: [-2.9, -1.05], r: 1.2, when: () => F().kids, do: meet },
  ]);
  async function meet() {
    f2.path = null; P.dad.yawTo = -80; shot([-2.6, -5.8, 1.7], [-2.6, -.6, .95], 30); await lines('작업복에 톱밥이 묻은 채로 서 있다. 살 하나가 꺾인 우산.\n집에 있는 우산 중에 제일 낡은 것이다.', '비 냄새를 뚫고 신너 냄새가 온다. 여기까지 온다.'); f2.yawTo = -20; m2.yawTo = 0; f2.look = { x: -1.9, y: -1.3, h: 1.4 };
    await lines('친구: 저 아저씨 누구야? 냄새 나.', '아버지가 나를 본다. 아이들도 나를 본다.'); close(hero, 2.7, .3); await choose(['우리 아버지야', '……', '같이 가요']); sfx('breath', .8); await wait(900);
    await lines('해인: ……몰라.', '하려던 말과 다른 말이 나왔다.\n이 집에서 그러는 사람은 아버지 하나인 줄 알았다.'); shot([-1.0, -4.6, 1.6], [-1.9, -1.2, 1.1], 27); await wait(700); P.dad.yawTo = 100; await lines('아버지: …….', '아버지는 우산을 한 번 고쳐 쥐고, 고개를 돌려 길 저쪽을 본다.\n누구를 기다리는 다른 사람처럼.', '아버지: 지나가던 길이다.', '누구에게 한 말인지 모르겠다.'); say1('way'); follow(); F().met = 1;
  }
  HINTS = [[() => F().kids, '형 친구들 우산 쓰고 있었잖아. 가까이 가 봐.'], [() => F().met, '그 우산 말이지. 난 아직도 그 얘기 하면 형이 화내서 안 했어.'], [() => 0, '아버지 뒤만 따라가면 집이야.']];
  goal('집에 갈 방법 찾기', '교문 앞 아이들'); await did(() => F().kids); goal('길에 선 사람', '우산 한쪽이 처져 있다'); await did(() => F().met);
  // 앞장서 걷는 아버지. 내가 멈추면 멈추고, 가까워지면 다시 걸음
  const d = P.dad; d.speed = 1.25; d.keep = 1; goal('아버지 뒤를 따라가기', '오른쪽으로'); mood('rain'); acts([
    { id: 'shop', n: '문방구', p: [-.8, 1.7, 1.0], to: [-.8, 1.0], do: async () => { F().shop = 1; await lines('유리 안에 새 우산이 걸려 있다. 빨간 것, 노란 것.\n살이 하나도 꺾이지 않았다.'); } },
    { id: 'gacha', n: '뽑기', p: [-1.6, 1.7, .5], to: [-1.7, 1.05], do: () => lines('백 원만 있으면. 주머니에는 젖은 토큰 하나뿐이다.') },
    { id: 'car', n: '세워 둔 차', p: [7.4, -2.4, .6], to: [7.4, -1.7], do: () => lines('창에 내가 비친다. 머리가 납작하게 젖었다.') },
  ]);
  const gap = () => Math.hypot(hero.x - d.x, hero.y - d.y); let stopped = 0;
  for (const [x, t] of [[-.2, ['아버지가 문방구 앞에서 걸음을 늦춘다.\n유리 안의 새 우산을 한 번 본다.', '주머니에 손을 넣었다가, 빼고, 다시 걷는다.']], [3.3, ['내가 멈추면 아버지도 멈춘다. 돌아보지는 않는다.\n따라갈 수 있을 만큼 천천히.']], [6.6, 0]]) {
    d.go(x, -.95); await until(() => !d.moving && gap() < 1.9 && !busy); if (t) await lines(...t); stopped++;
  }
  hero.stop(); clue('away'); d.yawTo = -90; await wait(500); await lines('아이들이 보이지 않게 되어서야 아버지가 뒤를 돌아본다.', '아버지: 젖는다. 이리 와라.'); busy++; await hero.go(d.x - .1, d.y - .42); busy--; hero.yawTo = 90; d.yawTo = 90; await wait(400); brolly(d, 'umb_bad', 22); shot([6.9, -5.0, 1.5], [6.6, -1.1, .95], 28); await photo('우산 하나'); await lines('우산 아래는 이상하게 하나도 젖지 않았다.\n이상하다는 생각은 하지 않았다.'); await dark(1, 1600);
}
async function three1() {
  scene_('e91', 'rain', { maru: 4, ai: 2 }, 'rain'); faded(); as(P.kid); big(); P.bro.size(P.bro.sc0 * 1.25); P.kid.show(1.9, -.5, -90); P.mom.show(-.1, .78, 180, 'cook'); P.dad.show(6.35, 1.24, 0, 'plane'); P.bro.show(-7.7, -.5, 0, 'floor', { down: 8 }); life(P.mom, [[-.1, .78, 180, 'cook', {}, 14], [.95, .72, 180, 'reach', { h: 1 }, 3]]); life(P.dad, DAD);
  put('clock', 'clock', 1.95, 1.46, 1.7); put('ov', 'overalls', 1.75, 1.38, 1.42); put('um', 'umbrella', 2.41, -.35, 0).rotation.y = .11; put('radio', 'radio', -6.95, 1.2, .597); put('plank', 'plank', 6.15, .68, .375); put('blade', 'blade', 4.4, .65, .32); camJump(); ambFn = (x, y, r) => r == 'yard' ? { rain: .8 } : r == 'factory' ? { rain: .35, factory: .6 } : { rain: .4, far: .2, clock: r == 'maru' ? .2 : .05 }; mus('rain', .5); await dark(0);
  await lines('어머니: 아이고, 저건 사람도 아니야 아주! 원수야 원수!\n우산을 들고 가서 왜 저 꼴이야!', '아버지는 벌써 공장으로 돌아가고 없다.');
  acts([
    { id: 'ov', n: '젖은 작업복', p: [1.75, 1.36, 1.1], to: [1.75, .84], pri: .1, do: async () => { if (has('wet')) return lines('물이 왼쪽에서만 떨어진다. 똑, 똑.'); await grab(1.1); await inspectClue('wet', { take: '기억하기' }); clue('wet'); await lines('해인: 왜 한쪽만 젖었지.'); } },
    { id: 'um', n: '부러진 우산', p: [2.42, -.35, .5], to: [2.1, -.35], when: () => !F().um, acts: { '문 옆에 세워 두기': () => stow('문 옆', '문 옆에 세워 두었다. 물이 동그랗게 고인다.'), '안 보이게 치우기': () => stow('냉장고 뒤', '냉장고 뒤로 밀어 넣었다. 다음에는 못 찾겠지.'), '펴서 말리기': () => stow('마루 한가운데', '마루에 펴 놓았다. 꺾인 살이 바닥에 닿아 기우뚱하다.', '어머니: 집 안에서 우산 펴는 거 아니야!') } },
    { id: 'mom', n: '어머니', p: () => [P.mom.x, P.mom.y, 1.45], r: 1.05, pri: .2, acts: { '수건 받기': async () => { if (F().tow) return chat(P.mom, '어머니: 머리 다 말렸어? 거기 물 떨어지잖아.'); F().tow = 1; await chat(P.mom, async () => { sfx('sigh', .8); await wait(900); }, '어머니가 수건을 던져 준다. 화가 난 것 같은데 수건은 따뜻하다.'); close(hero, 2.5, .3); await palm('rub', { n: 9, p: () => [hero.x, hero.y, hero.z + hero.sc * 1.5], ask: '머리를 닦는다', say: [[.4, '수건에서 볕 냄새가 난다. 비 오는 날인데.'], [.75, '비가 오기 전에 걷어서, 내가 올 때까지 개어 두었던 수건이다.']] }); follow(); await chat(P.mom, '어머니: 뒤통수. 뒤통수가 그대로잖아. 이리 와.', '어머니 손은 아버지 손보다 훨씬 빠르고, 훨씬 아프다.'); }, '원수가 뭐냐고 묻기': () => chat(P.mom, '해인: 엄마, 원수가 뭐야?', '어머니: 있어. 비 맞고 다니는 사람.') } },
    { id: 'cal', n: '달력', p: [-.92, 1.45, 1.45], to: [-.95, .8], do: () => lines('오늘 날짜에 연필로 작게 적혀 있다. "해인 우산 없이 감."', '아침부터 알고 있었던 거다.') },
    { id: 'fr', n: '냉장고', p: [1.08, 1.0, .8], to: [1.08, .72], do: () => lines('보리차가 있다. 따뜻한 것이 먹고 싶다.') },
    { id: 'bro', n: '해준', p: [-7.7, -.5, .7], r: 1.1, do: () => chat(P.bro, '해준: 형, 아버지 왜 젖었어?', '해인: 비 맞았으니까.', '해준: 우산 있었는데?', '대답할 말이 없었다. 우산은 있었다.') },
    { id: 'dad', n: '아버지', p: () => [P.dad.x, P.dad.y, 1.3], r: 1.6, do: () => chat(P.dad, '젖은 어깨로 대패를 민다. 젖은 데서 김이 난다.', '해인: 아버지.', '아버지: ……들어가 있어라. 감기 든다.', '아버지는 재채기를 하고, 아닌 척 톱을 켰다.') },
    { id: 'win', n: '창문', p: [-8.25, 1.45, 1.4], to: [-8.05, 1.05], do: () => lines('비가 창을 세로로 긋는다. 교문 앞에 아직 우산이 남아 있을까.') },
    { id: 'post', n: '문기둥의 눈금', p: [2.5, -.3, .9], to: [2.18, -.42], r: .7, do: () => lines('열두 살 줄. 작년 것보다 손가락 네 개만큼 위다.\n요즘은 재자고 해도 도망간다.') },
  ]);
  async function stow(w, ...t) { F().um = 1; M().umb = w; take('um'); if (w == '문 옆') put('um', 'umbrella', 2.41, -1.15, 0).rotation.y = .11; if (w[0] == '마') { sfx('umbrella'); put('um', 'umb_bad', .7, -.55, .52, 20, 1); } else sfx('soft'); await lines(...t); await inspectClue('umb', { close: '두고 가기' }); clue('umb'); }
  HINTS = [[() => has('wet'), '작업복 걸린 거 잘 봐. 젖은 데하고 안 젖은 데가 있을 거야.'], [() => has('umb'), '우산은? 문 옆에 두고 왔잖아.'], [() => 0, '엄마한테 수건 받아. 머리에서 물 떨어져.']];
  await todo('물 떨어지는 것들', [[() => has('wet'), '벽에 걸린 작업복'], [() => has('umb'), '문 옆의 우산'], [() => F().tow, '어머니의 수건']]);
  await lines('지나가던 길이라고 했다. 그런데 공장은 반대쪽이다.\n작업복과 우산을 나란히 놓아 본다.'); await join('way'); await dark(1);
}
async function three2() {
  scene_('gyomun', 'rain', {}, 'rain'); as(P.dad); big(); P.dad.show(-2.4, -.7, 90); P.dad.slow = 1; P.dad.speed = .95; P.kid.show(-2.0, -1.0, 90); let um = brolly(P.dad, 'umb_bad', 0); pair(P.kid, .46, -.30); camJump(); C.zoom = .82; tmp.push(() => C.zoom = 1);
  const op = await title('뒷면', '한 걸음 앞', '1991년 여름, 돌아오는 길'); amb({ rain: .8 }); mus('back', .7); await op();
  await lines('이번에는 우산을 쥔 쪽이다.\n옆에서 작은 발소리가 물을 밟는다.'); await mute([['창피했지', () => lines('아버지: ……비 많이 온다.')], ['나도 우리 아버지가 창피한 적이 있다', () => lines('아버지: ……배고프냐.', '해인: 아니.')], ['괜찮다', () => lines('아버지: 발 젖는다. 이리 걸어라.')]]);
  await lines('말로는 더 못 하겠다. 그래도 손으로 해 줄 수 있는 일이 있다.'); const T = ['우산을 아이 쪽으로 조금 기울인다. 왼쪽 어깨에 비가 닿는다.', '조금 더. 이제 왼쪽 어깨는 다 젖었다.\n아이는 땅만 보고 걷느라 모른다.', '더. 우산은 이제 아이 혼자 쓴 것이나 마찬가지다.\n아이가 문득 묻는다.'], X = [-.6, 2.4, 5.4]; let k = 0;
  acts([{ id: 'tilt', n: '우산 기울이기', p: () => [hero.x + .3, hero.y, 1.75], r: 3, color: 0, when: () => k < 3 && hero.x > X[k], do: async () => { const a = k * 9; shot([hero.x + .5, hero.y - 3.4, 1.55], [hero.x, hero.y - .2, 1.05], 27); await turn({ from: k / 3, side: 'r', ask: '우산대를 아이 쪽으로 기울인다', tick: v => { um.rotation.y = rad(-v * 27); return v > (k + .9) / 3; } }); sfx('umbrella', .4); await lines(T[k]); k++; follow(); } }]);
  HINTS = [[() => 0, '아버지는 우산 들면 늘 어깨 한쪽이 젖었어.']]; for (let i = 0; i < 3; i++) { goal('아이와 걷기', '오른쪽으로 천천히'); await until(() => hero.x > X[i] && !busy); goal('우산 기울이기', '비가 아이 쪽으로 든다'); await did(() => k > i); }
  goal(''); acts([]); hero.stop(); shot([hero.x + .5, hero.y - 4.0, 1.5], [hero.x + .4, hero.y - .2, .8], 29); await lines('앞에 웅덩이가 있다. 아이가 멈춰 선다. 신발은 하나뿐이다.');
  { const i = await choose(['먼저 밟고 건너기', '돌아서 가기', '안아서 건네기']); if (!i) { for (let q = 0; q < 3; q++) { PHYS.splash(hero); sfx('step', .8); await wait(420); } await lines('첨벙. 아이가 처음으로 이쪽을 본다.', '해인: ……아버지 신발 다 젖잖아.', '아버지: 원래 젖었다.', '그 말에 아이도 첨벙, 하고 밟는다.'); PHYS.splash(P.kid); sfx('step', .8); } else if (i == 1) await lines('바깥쪽으로 돌았다. 찻길 쪽에는 내가 섰다.', '아이는 왜 돌아가는지 묻지 않았다.'); else await lines('팔을 내밀자 아이가 고개를 젓는다.', '해인: 나 이제 육학년이야.', '아버지: ……그러냐.', '내밀었던 팔로 우산을 고쳐 잡았다.\n마지막으로 안아 준 것이 언제였는지, 그날은 마지막인 줄 몰랐다.'); }
  shot([hero.x + .5, hero.y - 3.4, 1.55], [hero.x, hero.y - .2, 1.05], 27); P.kid.look = { x: hero.x, y: hero.y, h: 1.6 }; await lines('해인: 아버지. 우산 새 거 사면 안 돼?', '아버지: ……사야지.', '모르는 사람인 척한 것은 아이가 아니라 아버지였다.\n아이가 그러지 않아도 되게, 먼저 모르는 척해 준 것이다.'); await photo('왼쪽 어깨'); await dark(1, 1600);
}
async function three3() {
  await beside(); await lines('해인: 아버지. 나 열두 살 때, 학교 앞에 우산 갖고 오셨잖아요.', '아버지: …….', '해인: 그때 모르는 아저씨라고 했어요. 내가.'); nowCam.dad(); await wait(1200); await lines('아버지: ……다 젖었네.', '해인: 네?'); lookAtMe(); await lines('아버지: 애는. 애는 안 젖었나.'); nowCam.near();
  if (await choose(['안 젖었어요. 하나도.', '……'], { warm: 1 })) await lines('목이 메어서 말이 나오지 않았다.\n대신 고개를 저었다. 안 젖었다고.'); else await lines('해인: 안 젖었어요. 하나도.');
  P.olddad.smile = 1; sfx('line', .7); await lines('아버지: ……그럼 됐다.'); hero.look = null; hero.do('beside', { ...SOFA, side: 1, sh: 1 }); during(dt => { hero.x = Math.min(-.72, hero.x + dt * .16); }); nowCam.near(); await wait(900); sfx('soft', .6); await lines('아버지의 왼쪽 어깨에 손을 얹었다. 오래전 일이니 물론 말라 있었다.'); await palm('rub', { n: 10, p: [-.03, 40.9, .88], ask: '그래도 문질러 드린다', say: [[.35, '뼈가 만져진다. 이 어깨가 우산 밖에 있던 어깨다.'], [.75, '손바닥이 뜨끈해진다. 비가 마르는 것처럼.']] }); await photo('그럼 됐다'); await dark(1, 1800);
}

/** 새 우산을 샀는데 비가 오지 않음. 이번에는 아이가 우산을 기울임 */
async function three4() {
  scene_('e91', 'day', {}); CLOCK.at(13, 20); as(P.kid); big(); const d = P.dad, m = P.mom, k = P.kid; d.smile = .2; k.show(-3.4, -6.7, 60); d.show(.2, -5.6, 0); m.show(-1.75, -4.75, -20, 'wash'); { const o = put('ny', 'umb_y', 1.12, -5.28, .28, 20); o.rotation.order = 'ZXY'; o.rotation.x = 1.160; o.updateMatrixWorld(true); o.position.z -= new THREE.Box3().setFromObject(o, true).min.z + .25; } put('ba', 'basin', -1.95, -5.29, -.25); camJump();
  const op = await title('3장', '비가 오지 않는 토요일', '1991년 여름, 토요일 낮'); amb({ birds: .5, far: .3 }); mus('walk', .6); await op(); let see_ = 0, spin = 0, tap = 0;
  await lines('토요일은 학교가 일찍 끝난다.\n마당에 노란 것이 있다. 멀리서도 새것이다.');
  acts([
    { id: 'ny', n: '노란 우산', p: [1.02, -5.20, .1], to: [1.38, -4.86], r: 1, when: () => !see_, do: async () => { await grab(.5); await inspectClue('yellow', { take: '기억하기' }); clue('yellow'); await lines('해인: ……이거 내 거야?', '아버지: 지나가던 길에 있더라.', '문방구 앞을 지나가려면 공장에서 이십 분을 걸어야 한다.\n그건 나중에 알았다.'); see_ = 1; } },
    { id: 'dad', n: '아버지', p: () => [d.x, d.y, 1.1], to: [-.15, -6.35], r: 1.1, do: () => chat(d, ...(see_ ? ['아버지: 살이 여덟 개다. 하나씩 다 만져 봤다.', '아버지: 꺾일 데는 없더라.'] : ['아버지가 턱으로 옆을 가리키신다.'])) },
    { id: 'mom', n: '어머니', p: () => [m.x, m.y, .8], to: [-2.3, -5.6], r: 1.1, do: () => chat(m, '어머니: 품삯 받은 날 제일 먼저 간 데가 거기란다.', '어머니: 쌀집 아니고. 문방구.', '목소리는 화가 났는데, 손은 콧노래라도 부르듯 가볍다.') },
    { id: 'sky', n: '하늘', p: [3.4, -6.4, 1.9], to: [2.7, -6.7], r: 1, when: () => see_, do: async () => { spin++; hero.do('up'); await wait(700); await lines(spin > 1 ? '아무리 봐도 구름은 하나다. 그것도 작다.' : '구름이 하나도 없다. 하필.'); hero.do('idle'); } },
  ]);
  HINTS = [[() => see_, '형 그 노란 우산 기억나? 손잡이가 나무였잖아.'], [() => spin, '그 주에 비가 한 번도 안 왔어. 형이 맨날 하늘만 봤지.'], [() => 0, '수돗가에 가 봐.']]; goal('마당의 노란 것', '아버지 옆'); await did(() => see_); goal('비가 오나', '하늘 보기'); await did(() => spin); goal(''); acts([]);
  await dark(1, 700); await lines('월요일. 맑음. 화요일. 맑음.\n우산을 들고 갔다가, 그대로 들고 왔다.', '수요일에는 친구들이 웃었다. 목요일에는 나도 웃지 않았다.\n일기 예보를 끝까지 보기는 처음이었다.'); mood('dusk'); CLOCK.at(18, 30); k.show(-.80, -6.75, 90); take('ny'); brolly(k, 'umb_y', 0); d.show(1.9, -5.0, -90); d.do('idle'); d.smile = 0; m.show(-.1, .78, 180, 'cook'); shot([-.1, -10.4, 1.6], [-.2, -5.9, .6], 27); cut(); await dark(0, 800);
  await lines('또 토요일이다. 해가 진다.\n마른 마당에서 우산을 쓰고 혼자 서 있었다.', '아버지가 공장에서 나오다 나를 본다.\n하늘을 본다. 다시 나를 본다.', '아버지: …….', '아무 말 없이 수돗가로 가신다.'); d.keep = 1; busy++; await d.go(-1.62, -5.67); d.yawTo = -139; d.do('crouch', { busy: 1 }); sfx('soft', .6); await wait(900); busy--; await lines('바가지에 물을 뜬다.'); take('ba'); d.do('idle'); d.hold(model('i_basin', true), 'both', [0, -.34, -.05]); d.yawTo = 100; k.yawTo = 90; await d.go(-1.75, -6.55); d.yawTo = 90; k.look = { x: d.x, y: d.y, h: 1.4 }; await wait(400); await lines('아버지: 똑바로 들어라.');
  const rain = n => { sfx('umbrella', .35); PHYS.splash({ x: k.x, y: k.y, z: k.z }); weather('rain'); clearTimeout(rain.t); rain.t = setTimeout(() => weather(), 900); }; tmp.push(() => clearTimeout(rain.t));
  d.do('up'); await palm('tap', { n: 6, p: () => [k.x, k.y - .1, 1.75], ask: '우산으로 물을 받는다', tick: v => { rain(v); tap = v; }, say: [[.16, '후두둑. 비다.'], [.5, '우산 안에서 들으면 물소리가 동그랗다.'], [.99, '한 방울도 새지 않는다. 살 여덟 개가 다 버틴다.']] }); weather(); k.smile = 1; await lines('해인: 비 온다! 엄마, 비 와!', '어머니: 아이고, 저 양반이 물을 다 버리네! 아주 그냥!'); m.stop(); m.do('idle'); d.do('idle');
  await lines('아버지 머리에도 물이 튀었다. 왼쪽 어깨가 젖어 있다.', '우산을 들고 아버지 옆으로 갔다. 팔이 모자란다.'); shot([-1.2, -10.2, 1.4], [-1.3, -6.4, .75], 26); busy++; d.drop(); await k.go(-.70, -6.62); k.yawTo = -90; busy--; d.do('crouch', { busy: 1 }); await wait(600); const um = k.held; await turn({ from: 0, side: 'l', ask: '우산을 아버지 쪽으로 기울인다', tick: v => { um.rotation.y = rad(-v * 24); return v > .92; } }); sfx('umbrella', .4);
  await lines('이번에는 내가 기울였다.\n내 오른쪽 어깨로 물이 뚝, 떨어졌다.', '아버지가 우산대를 잡더니, 도로 똑바로 세우신다.', '아버지: 네 거다.', async () => wait(1000), '해인: ……아버지도 써.', '아버지: 나는 원래 젖었다.'); d.smile = .9; await photo('맑은 날의 우산'); await dark(1, 1200); await lines('다음 주에 비가 왔다. 아무도 데리러 오지 않아도 되었다.', '아버지가 교문까지 온 것은 지난번 그 비 오던 날이 마지막이었다.\n새 우산이 좋아서, 나는 그것을 몰랐다.');
}
