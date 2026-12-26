// 5장 '나중에'
const Y06 = '2006년 봄';
chapter({
  no: '5장', t: '나중에', sub: '2006년 봄',
  load: ['w_jachwi', 'w_house', 'w_yard', 'w_front', 'w_front2', 'w_spring', 'w_e06', 'w_gyeot', 'p_me27', 'p_oldmom', 'p_mom', 'p_dad', 'p_me', 'p_olddad', ...'banchan box1 tel06 phone06 homephone homephone_off handset clock calendar ledger ledger_open radio pencil dosi1'.split(' ').map(n => 'i_' + n)],
  words: { tong: { text: '"반찬통 좀 가져와."', from: '어머니가 전화마다 하던 말' } },
  clues: {
    box: { n: '돌려주지 않은 반찬통', m: 'banchan', year: Y06, where: '자취방 냉장고 위', text: '씻어서 쌓아 둔 빈 통. 갖다드린다고 한 지 반년이 지났다.', hot: [{ id: 'bx1', at: [0, 0, .20], n: [0, 0, 1], t: '뚜껑에 종이 자국. "해인. 콩자반. 빨리 먹을 것."' }] },
    miss: { n: '부재중 전화 열한 통', m: 'phone06', doc: 'miss', year: Y06, where: '자취방 전화기', text: '모두 저녁 아홉 시쯤. 설거지를 끝내고 상을 치운 뒤의 시간이다.' },
    drawing: { n: '귤 그림', m: 'form2', year: Y06, secret: 1, where: '숨은 기억', text: '책 사이에 끼어 있던 연필 그림. 껍질이 반쯤 까진 귤이다. 언제 그렸는지 모르겠다. 버리지는 않았다.' },
    twenty: { n: '스무 개 넘는 통', m: 'box1', year: Y06, room: '마루', where: '어머니의 부엌', text: '선반에도, 바닥에도, 싱크대 밑에도 빈 통이 있다. 통이 모자란 적은 한 번도 없었다.' },
  },
  board: { tong: { word: 'tong', q: '"반찬통 좀 가져와."', hint: '통이 정말 모자랐을까. 전화는 몇 시에 걸려 왔을까. 두 가지를 골라 이어 본다.', need: ['box', 'miss'], sol: '통은 넘치게 있었다. 전화는 늘 하루가 끝나는 시간에 왔다.\n보고 싶다고 하면 내가 바쁠까 봐, 어머니는 통을 찾았다.\n\n반찬통 좀 가져오라는 말은,\n한번 오라는 말이었다.', no: { radio: '라디오가 아니라 전화다.', drawing: '내가 그린 것이다. 어머니의 말에는 어머니의 까닭이 있다.', phone: '그 전화도 하지 못한 말이 있는 전화였다. 하지만 이번에는 저녁 아홉 시의 전화다.' } } },
  parts: [
    { t: '스물일곱의 자취방', f: five0, words: ['tong'], gain: ['box', 'miss'], lit: ['tong'] },
    { t: '뒷면, 저녁 아홉 시', f: five1, gain: ['twenty'] },
    { t: '아버지 곁', f: five2, quiet: 1 },
  ],
});
async function five0() {
  scene_('jachwi', 'night', { p1: 1.5, p2: 2.2 }); as(P.me27); P.me27.show(-.95, .55, 180); put('b1', 'box1', .24, 1.24, .82); put('b2', 'box1', .24, 1.24, .90, 20); put('b3', 'box1', .46, 1.22, .82, -10); put('ph', 'phone06', -.2, .3, .01, 25); camJump(); C.zoom = .92; tmp.push(() => C.zoom = 1);
  M().took = 0; const op = await title('5장', '나중에', '2006년 봄, 스물일곱의 자취방'); amb({ city: .6 }); mus('busy', .7); await op(); await lines('마감이 내일이다. 어제도 내일이었다.'); let fix = 0;
  acts([
    { id: 'pc', n: '화면', p: [-.95, 1.2, .85], to: [-.95, .72], when: () => fix < 3, do: async () => { hero.do('reach', { h: .82, both: 1 }); for (let i = 0; i < 4; i++) { sfx('click', .35); await wait(320); } await lines(['고친 것을 다시 고친다. 이름이 "최종_진짜최종"인 파일이 여섯 개다.', '선 하나를 왼쪽으로 옮겼다가, 도로 오른쪽으로 옮겼다.', '눈을 감았다 떴는데 한 시간이 지났다.'][fix]); fix++; } },
    see('cal', '달력', [.78, 1.45, 1.35], [.78, .75], '다음 주에 동그라미. 어머니 생신.\n그 위에 빨간 글씨로 마감.'),
    { id: 'book', n: '책 선반', p: [1.5, 1.4, 1.3], to: [1.05, 1.28], r: 1.2, do: async () => { if (has('drawing')) return lines('미술 책 사이에 도로 끼워 두었다.'); await grab(1.2); await lines('미술 책 사이에 종이 한 장이 끼어 있다.'); await inspectClue('drawing', { take: '기억하기' }); clue('drawing'); } },
    { id: 'fr', n: '냉장고', p: [.35, 1.1, .5], to: [.35, .72], do: async () => { sfx('open', .5); await grab(.6); await lines('물, 간장, 그리고 어머니 반찬. 콩자반에 곰팡이가 피었다.', '해인: 아. ……버려야지. 나중에.'); F().fr = 1; } },
    { id: 'box', n: '반찬통', p: [.35, 1.2, 1.05], to: [.55, .74], when: () => F().n > 0, do: async () => { await grab(1.1); await inspectClue('box', { take: has('box') ? null : '기억하기' }); clue('box'); } },
    see('bed', '이불', [1.65, .25, .15], [1.0, -.1], '눕고 싶다. 누우면 내일이 온다.'), see('win', '창밖', [-.95, 1.5, 1.5], [-1.0, .74], '불 켜진 창이 많다. 다들 무언가를 미루고 있는 것처럼 보인다.'), see('carton', '상자', [-2.05, .3, .3], [-1.6, .1], '이사 온 지 두 해인데 아직 안 푼 상자가 있다. 옆에 "겨울옷, 엄마가 쌈"이라고 적혀 있다.'), see('shoes', '신발', [-1.9, -.9, .05], [-1.6, -1.0], '뒤축이 양쪽 다 닳았다. 급하게 걷는 사람 신발이다.'),
    { id: 'ph', n: '전화', p: [-.2, .3, .05], to: [-.2, -.1], r: .8, pri: .2, when: () => F().n > 2, do: async () => { hero.do('crouch'); await grab(.3); await lines('부재중 전화 열한 통.', '음성 메시지가 하나 있다.', async () => { hero.do('phone', { who: '엄마', st: '음성 메시지' }); sfx('click'); await wait(700); }, '어머니: 반찬통 좀 가져와. ……아니, 급한 건 아니고.'); await inspectClue('miss', { take: '기억하기' }); clue('miss'); } },
  ]); F().n = 0;
  const call = async (n, talk_) => {
    await until(() => !busy); busy++; hero.stop(); sfx('vibe'); shot([-.6, -1.6, 1.0], [-.2, .25, .05], 24); const p = PROPS.ph, x = p.position.x; const off = during(() => p.position.x = x + Math.sin(performance.now() / 18) * .006); await wait(1100); sfx('vibe'); await lines('엄마.\n화면에 두 글자가 떠 있다.');
    const i = await choose(['받기', '나중에']); off(); follow(); if (!i) { M().took++; hero.do('phone', { who: '엄마', st: '통화 중' }); await wait(500); await talk_(); hero.do('idle'); } else { sfx('no', .5); await lines(['편한 단추다. 누르면 조용해진다.', '한 통 더 쌓인다. 내일 하면 된다.', '손가락이 먼저 눌렀다.'][n]); } F().n = n + 1; busy--;
  };
  HINTS = [[() => fix > 0, '형 그때 진짜 연락 안 됐어. 일만 하고.'], [() => has('box'), '냉장고 위에 통 쌓아 둔 거, 그거 엄마 거잖아.'], [() => has('miss'), '전화기 봐. 엄마 전화 몇 통이야.'], [() => 0, '형, 밥은 먹었어?']];
  goal('마감', '책상의 화면'); await did(() => fix > 0); await call(0, () => lines('어머니: 밥은?', '해인: 먹었어. 엄마, 나 바빠.', '어머니: 그래, 끊어. 전화비 나온다.')); goal('마감', '한 번 더 고치기\n먹을 것 찾기'); await todo('마감', [[() => fix > 1, '한 번 더 고치기'], [() => F().fr, '먹을 것 찾기']]);
  await call(1, () => lines('어머니: 반찬통 좀 가져와. 통이 없다, 통이.', '해인: 택배로 보낼게.', '어머니: 택배는 무슨. 올 때 가져와.')); say1('tong'); await todo('마감', [[() => fix > 2, '마지막으로 고치기'], [() => has('box'), '냉장고 위의 통']]);
  await call(2, () => lines('어머니: 별일 없지?', '해인: 없어. 왜?', '어머니: 없으면 됐지. 끊어, 끊어.')); mood('dawn'); goal('전화기 보기', '바닥에 두었다'); await did(() => has('miss')); goal(''); await lines('왜 하필 아홉 시였을까. 왜 늘 통이었을까.'); await join('tong'); await dark(1);
}
async function five1() {
  scene_('e06', 'night', { maru: 8, an: 2 }); const m = P.oldmom; as(m); m.show(-.1, .78, 180, 'cook'); put('clock', 'clock', 1.95, 1.46, 1.7); put('tel', 'homephone', -2.15, .92, .54, -60); put('t1', 'banchan', -.95, -.02, .302); put('t2', 'banchan', -.55, .06, .302, 20); put('pc', 'pencil', -.75, -.22, .305, 40); camJump();
  const op = await title('뒷면', '저녁 아홉 시', '2006년 봄, 옛집 마루'); amb({ fridge: .5, clock: .5, far: .1 }); mus('back', .6); await op(); await lines('설거지를 끝내고 손을 닦는다. 여덟 시 반.\n아홉 시가 되려면 아직 할 일이 있다.'); const L_ = [], N = ['멸치', '무말랭이', '콩자반'];
  acts([
    { id: 'shelf', n: '선반', p: [-.14, 1.4, 1.4], to: [-.14, .8], do: async () => { hero.do('reach', { h: 1.25 }); await wait(700); await lines('빈 반찬통이 선반에도 있다. 바닥에도, 싱크대 밑에도 있다.\n세어 보면 스무 개도 넘는다.'); if (!has('twenty')) clue('twenty'); } },
    { id: 'tb', n: '상', p: [-.75, -.05, .35], to: [-.75, .6], r: .9, do: async () => { if (L_.length > 2) return lines('"해인. 멸치", "해인. 무말랭이", "해인. 콩자반."\n언제 올지 모르니 오래 가는 것으로.'); hero.do('floor', { write: 1, down: 14, lean: 12 }); await wait(500); const i = await choose(N, { gone: L_.slice(), ask: '뚜껑에 붙일 이름표' }); L_.push(i); sfx('write'); await wait(700); await lines(['해인. 멸치. 어릴 때는 눈이 무섭다고 안 먹었다.', '해인. 무말랭이. 짜다고 하면서 제일 먼저 비운다.', '해인. 콩자반. 지난번 것은 다 먹었을까.'][i]); hero.do('idle'); } },
    { id: 'cal', n: '달력', p: [-.92, 1.45, 1.45], to: [-.95, .82], do: async () => { await grab(1.2); await lines('다음 주가 생일이다. 동그라미가 없다.\n물어보면 바쁘다고 할까 봐, 그리지 않았다.'); F().cal = 1; } },
    see('fr', '냉장고', [1.08, 1.0, .8], [1.08, .72], '해인이 줄 것은 위 칸, 해준이 줄 것은 가운데 칸.\n우리 먹을 것은 문짝에 있다.'), see('win', '아이방', [-7.15, 1.1, .7], [-7.7, .7], '책상을 닦아 둔다. 앉을 사람이 없어도 먼지는 앉는다.'), see('clock', '벽시계', [1.95, 1.45, 1.7], [1.95, 1.05], '긴 바늘이 아직 여덟에 있다. 시계도 뜸을 들인다.'),
    { id: 'tel', n: '전화기', p: [-2.15, .92, .8], to: [-1.85, .85], when: () => F().nine, do: ring },
  ]);
  async function ring() {
    hero.keep = 1; hero.yawTo = -90; hero.do('reach', { h: .8 }); shot([-.4, -1.9, 1.7], [-1.95, .85, 1.0], 27); await lines('번호는 외우고 있다.\n누르기 전에 할 말을 고른다.'); await mute([['보고 싶다', () => lines('어머니: 밥은?')], ['목소리 들으려고', () => lines('어머니: 통이 없다, 통이. 반찬통 좀 가져와.')], ['언제 오니', () => lines('어머니: 별일 없지? 끊어, 전화비 나온다.')]]);
    for (let i = 0; i < 6; i++) { sfx('click', .4); await wait(210); } hero.do('phone'); await wait(500); sfx('ring', .35); await wait(1900); sfx('ring', .3); await wait(1500); const k = M().took; await lines(k ? trf('전화를 받은 날도 있었다. 삼십 초짜리 통화가 {0}.\n끊고 나서도 한참 수화기를 들고 있었다.', ['', '한 번', '두 번', '세 번'][k]) : '받지 않아도 신호 가는 소리를 끝까지 들었다.\n거기 어디서 울리고 있겠지, 하면서.'); await photo('저녁 아홉 시'); hero.do('idle'); hero.keep = 0; follow(); F().rang = 1;
  }
  HINTS = [[() => has('twenty'), '엄마네 선반에 통이 얼마나 많았는지 형은 모르지?'], [() => L_.length > 2, '엄마는 뚜껑마다 이름을 써 붙였어. 상에 앉아서.'], [() => F().cal, '달력도 봐. 다음 주가 엄마 생신이었거든.'], [() => 0, '아홉 시야.']];
  await todo('아홉 시까지', [[() => has('twenty'), '통이 몇 개나 있나'], [() => L_.length > 2, '반찬통에 이름표 붙이기'], [() => F().cal, '달력 보기']]); F().nine = 1; sfx('answer', .3); goal('아홉 시', '서랍장 위의 전화기'); await did(() => F().rang); goal('');
  await lines('아버지: 병원은 언제 간댔지.', '안방에서 묻는 소리가 난다.', '어머니: 나중에 가요, 나중에. 해인이 바쁜데 무슨.', '아버지: ……그래. 나중에.', '나중에. 이 집에서 그 단추를 누른 것은 나만이 아니었다.\n우리는 서로를 위해서 서로를 미뤘다.'); await dark(1);
}
async function five2() {
  await beside(); await lines('해인: 아버지, 엄마가 나한테 반찬통 가져오라고 전화 많이 했잖아요. 통이 스무 개나 있었으면서.'); nowCam.dad(); P.olddad.look = { x: 1.3, y: 40.6, h: .9 }; await wait(1000); await lines('아버지: ……전화 왔다.', '해인: 지금요?', '전화는 오지 않았다. 아버지는 가만히 귀를 기울이신다.'); nowCam.two();
  if (!await choose(['받는 시늉 하기', '같이 귀 기울이기'], { warm: 1 })) { hero.do('sit', SOFA); hero.arm = { R: [-.16, -.10, 1.05] }; await lines('빈손을 귀에 댔다.'); await palm('hold', { n: 5, p: [-1.0, 40.8, 1.15], ask: '받고 있는다', say: [[.3, '손바닥에서 바다 소리 같은 것이 난다.'], [.7, '정말로 누가 말을 고르고 있는 것 같다.']] }); await lines('해인: 여보세요. 네. 밥 먹었어요.'); lookAtMe(); await lines('아버지: 통 가져오래?', '해인: ……네. 가져간대요.'); hero.arm = null; } else { await palm('hold', { n: 6, p: [-.22, 40.85, 1.2], ask: '같이 귀를 기울인다', say: [[.25, '냉장고.'], [.5, '시계.'], [.75, '멀리, 차 한 대.']] }); await lines('냉장고 소리, 시계 소리. 멀리 차 지나가는 소리.\n그 사이 어딘가에 아홉 시의 신호음이 있을 것 같았다.', '아버지: 애가 바쁜가 보다.', '해인: ……이제 안 바빠요.'); }
  P.olddad.smile = 1; nowCam.near(); sfx('line', .7); await lines('아버지: 끊어라. 전화비 나온다.'); await photo('전화 왔다'); await dark(1, 1800);
}
