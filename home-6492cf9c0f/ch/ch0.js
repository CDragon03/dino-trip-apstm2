// 여는 장 '곁'
chapter({
  no: '여는 장', t: '곁', sub: '2025년 늦가을',
  load: ['w_gyeot', 'p_me', 'p_olddad', 'i_block', 'i_ledger', 'i_ledger_open'],
  clues: {},
  words: {
    block: { text: '"아직 덜 됐어."', from: '나뭇조각을 쥔 아버지' },
    turn: { text: '"돌아야 자."', from: '앉은 채로 발을 옮기던 아버지' },
  },
  things: { note: { n: '어머니의 약 수첩', m: 'note', text: '아버지의 약과 하루를 적은 수첩. 마지막 장에 나에게 남긴 말이 있다.' }, ledger: { n: '어머니의 가계부', m: 'ledger', text: '어머니가 평생 적은 가계부. 날짜 옆에 돈이 있고, 돈 옆에 가끔 사람이 있다.' } },
  parts: [{ t: '다녀왔습니다', f: open0, words: ['block'], told: ['', 14] }, { t: '언제부터였을까', f: open2, quiet: 1, load: ['i_chair_p', ...'house yard front front2 autumn spring e06 jinryo minwon'.split(' ').map(n => 'w_' + n), ...'oldmom dr staff'.split(' ').map(n => 'p_' + n), ...'note sinner pencil chair_new plank pills clock'.split(' ').map(n => 'i_' + n)], pocket: ['ledger'] },
    { t: '돌아야 자', f: open1, words: ['turn'], pocket: ['ledger', 'note'] }],
});
async function open0() {
  scene_('gyeot', 'home', { gyeot: 3 }); cast('me', 'olddad'); as(P.me);
  P.olddad.show(-.22, 40.95, 0, 'sit', SOFA); P.olddad.smile = 0; P.olddad.hold(model('i_block', true), 'both', [0, -.30, -.06]); P.me.show(1.6, 39.2, -90); P.olddad.look = { x: -.2, y: 40.2, h: .3 }; P.olddad.opt.down = 20; nowCam.first(); cut(); $('#bar').classList.add('calm'); ambFn = null; amb({ clock: .35, city: .15 });
  const op = await title('여는 장', '곁', '2025년 늦가을'); mus('now', .6); await op();
  await wait(1400); sfx('ask', .7); await lines('해인: 다녀왔습니다.'); await wait(700); { const d = P.olddad; let k = 0; const up = during(dt => { k = Math.min(1, k + dt / 2.1); const q = k * k * (3 - 2 * k); d.opt.down = 20 - 18 * q; d.look = { x: lerp(-.2, .9, q), y: lerp(40.2, 38.6, q), h: lerp(.3, 1.25, q) }; }); await wait(2900); up(); }   /* 고개를 드실 때까지 말도 이름표도 없이 아버지만 보임 */
  await lines('아버지가 고개를 든다. 대답은 날마다 다르다.\n콧노래로 답하시는 날도 있다. 오늘은 한참 걸린다.', async () => wait(1400), '아버지: ……밥은.', '해인: 먹었어요. 아버지는요?', '아버지: …….'); P.olddad.look = null;
  await lines('장례를 치르고, 아버지를 우리 집으로 모셨다.\n옛집은 어머니가 돌아가신 지 사십구 일이 되는 날 비워 주기로 했다.'); follow(); $('#bar').classList.remove('calm'); await wait(1300);
  acts([
    { id: 'dad', n: '아버지', p: [-.22, 40.8, 1.1], lb: [.16, 40.8, .80], to: [1.05, 39.75], r: 1.6, pri: .2, acts: () => S.words.some(w => w.id == 'block') ? { '한 번 더 보기': () => lines('두 엄지가 나무 모서리를 천천히 민다.\n대패질하는 손과 같은 손이다.') } : {
      '손에 쥔 것 보기': async () => { nowCam.hands(); await lines('무릎 위에서 두 손이 나뭇조각 하나를 쥐고 있다.\n손때가 묻어 모서리가 둥글다.'); follow(); F().saw = 1; },
      '치워 드리기': async () => { M().block = 'try'; nowCam.hands(); await lines('해인: 아버지, 이거 제가 버려 드릴까요?', '손가락이 꼭 오므라든다. 그 손에 아직 그런 힘이 있는 줄 몰랐다.', '아버지: 안 돼. ……아직 덜 됐어.'); say1('block'); follow(); },
      '그게 뭐냐고 묻기': async () => { M().block = 'let'; nowCam.dad(); await lines('해인: 그거, 뭐예요?', '아버지: 이거.', async () => wait(900), '아버지: ……아직 덜 됐어.'); say1('block'); follow(); } } },
    { id: 'ledger', n: '낡은 공책', p: [-.66, 39.98, .35], to: [-.75, 39.4], do: async () => { if (F().led) return lines('표지가 붉은 공책. 모서리가 다 닳았다.'); await grab(.5); await inspect({ n: '어머니의 가계부', m: 'ledger', text: '어머니의 가계부. 숫자뿐인 줄 알았는데 여백마다 작은 글씨가 있다.', hot: [{ id: 'led1', at: [0, .02, -.02], n: [0, 0, -1], t: '뒤표지 안쪽에 "1979년부터"라고 적혀 있다. 내가 태어난 해다.' }] }, { take: '펴 보기' }); await led('1979년 3월 5일. 해인이 낳음. 3.2킬로. 애 아버지 말 한마디 없이 손만 닦음.'); box.hidden = true; await lines('첫 줄이 나였다.\n아직 끝까지 펴 보지 못했다.'); F().led = 1; } },
    { id: 'radio', n: '라디오', p: [1.27, 41.25, .85], to: [1.05, 39.95], r: 1.7, do: async () => { sfx('click'); await lines('옛집에서 가져온 라디오. 아직 소리가 난다.\n아버지는 이 라디오가 꺼지면 금방 알아차리신다.'); } },
    see('win', '창밖', [.05, 41.6, 1.4], [.35, 39.42], '해가 짧아졌다. 아버지는 해 질 무렵이면 집에 가자고 하신다.', '해인: 여기도 집이에요, 아버지.', '아버지: ……그런가.'),
    see('gam', '감', [-.24, 40.1, .4], [-.24, 39.38], '마당에서 마지막으로 딴 감. 아버지는 드시지는 않고 가끔 만져 보신다.'),
    see('pot', '화분', [1.85, 40.55, .6], [1.6, 39.75], '물을 준 게 언제였더라. 요즘은 나도 자꾸 잊는다.'),
    see('jang', '자개장', [-2.0, 40.1, 1.0], [-1.45, 39.42], '옛집 자개장과 짝으로 맞춘 것이다. 문을 열면 아직 그 집 냄새가 난다.'),
  ].map(a => ({ r: a.id == 'pot' ? .7 : 1.7, ...a })));
  HINTS = [[() => S.words.length, '아버지 손에 뭐 쥐고 계시지? 가까이 가 봐.'], [() => 0, '엄마 공책, 탁자에 있을걸.']];
  await todo('아버지 곁으로', [[() => S.words.some(w => w.id == 'block'), '아버지가 쥐고 계신 것'], [() => F().led, '탁자 위의 공책']]);
  nowCam.dad(); await lines('아직 덜 됐다. 무슨 말인지 모르겠다. 요즘은 그런 말이 많다.', '아버지의 기억은 없어지는 것이 아니라 흩어지는 것 같다.\n그렇다면 주워 올 수도 있지 않을까.', '나는 상자를 하나 마련했다. 알아듣지 못한 말을 적어 두고,\n그 말의 까닭이 될 만한 것을 모으기로 했다.');
  await dark(1);
}
async function open1() {
  await beside('now'); CLOCK.at(16, 40); P.olddad.hold(model('i_block', true), 'both', [0, -.30, -.06]);
  nowCam.hands(); await touch([
    { n: '손톱', p: [-.36, 40.62, .60], do: () => lines('손톱 밑에 나무 물이 들어 있다.\n나무 일을 놓으신 지 오래인데 아직 빠지지 않았다.') },
    { n: '쥐고 계신 것', p: [-.12, 40.60, .56], do: () => lines('네모난 나뭇조각이다. 모서리가 닳아서 둥글다.\n달라고 하면 손을 더 꼭 쥐신다.') },
    { n: '무릎', p: [-.14, 40.5, .36], do: () => lines('바지가 헐렁하다. 접어 올린 밑단의 높이가 양쪽이 다르다.\n오늘 아침에 내가 접어 드린 것이다.') },
  ]); nowCam.two(); await lines('옆에 앉으니 아버지의 발이 조금씩 움직인다.\n앉은 채로 걷는 사람처럼.'); nowCam.hands(); const o = P.olddad.opt; P.olddad.opt = { ...o, swing: 1 }; sfx('slow', .5); await wait(1600); nowCam.two();
  await lines('해인: 어디 가세요?', '아버지: 돌아야지. ……돌아야 자.', '해인: 누가요?', '아버지: 쉿.'); say1('turn'); P.olddad.opt = o; nowCam.two();
  await lines('알아듣지 못한 말이 하나 늘었다.\n까닭은 아마 옛집 어딘가에 있을 것이다.');
  toast('알아듣지 못한 말은 기억 상자의 "말" 칸에 적힙니다');
  const i = await choose(['옛집에 다녀올게요', '조금 더 앉아 있기'], { warm: 1 });
  if (i) { M().stay = 1; nowCam.near(); mood('dusk'); CLOCK.at(17, 50, 3); await wait(2600); await lines('해가 다 질 때까지 앉아 있었다.\n아버지의 어깨가 조금씩 내 쪽으로 기울었다.'); await photo('조금 더 앉아 있던 날'); }
  P.olddad.look = { x: -.82, y: 40.4, h: 1.15 }; await lines('해인: 다녀올게요, 아버지.', '아버지: ……길 미끄럽다.'); sfx('answer', .5); await wait(900); await dark(1, 1600);
}

/** 같은 이름을 여러 번 적은 종이. 아래로 갈수록 글씨가 작아짐 */
function names0() {
  busy++; const o = el('div', 'over'), d = el('div', 'led2'), row = el('div', 'row'), b = el('button', 'btn main', '연필 내려놓기'); o.id = 'ask';
  [1.7, 1.5, 1.22, .95, .72, .52].forEach((k, i) => { const p = el('p', '', '윤태식'); p.style.cssText = `font-size:${k}em;line-height:${(2.1 / k).toFixed(2)};animation-delay:${i * .7}s`; d.append(p); });
  row.append(b); d.append(row); o.append(d); $('#stage').append(o); sfx('write', .6);
  return new Promise(r => { b.onclick = () => { o.remove(); busy--; r(); }; setTimeout(() => b.focus({ preventScroll: true }), 600); if (PICK) setTimeout(() => b.click(), 60); });
}
/** 2019년 봄 보건소 창구에 나란히 앉은 두 분. 8장에서 한 번 더 씀 */
function papers0(d, m) {
  scene_('minwon', 'day', { p1: 2.4, p2: 2.4 }); as(d); hero.lock = 1; const Z = { gz: 0, seat: .42 }; put('ch2', 'chair_p', 1.02, .02, 0, 258);
  d.show(-.1, .02, 100, 'sit', Z); m.show(1.02, .02, 258, 'sit', Z); P.staff.show(.46, 1.15, 0, 'idle', { z: .12 });
}
/** 아버지가 아프게 된 까닭: 어머니의 약 수첩을 따라 아버지가 되어 걸어 봄 */
async function open2() {
  const read0 = async (...a) => { for (const t of a) { sfx('page', .5); await talk('어머니의 약 수첩', t, 'led'); } box.hidden = true; };
  await beside('now'); P.olddad.hold(model('i_block', true), 'both', [0, -.30, -.06]);
  await lines('아버지의 짐을 풀다가 수첩을 하나 찾았다.\n표지에 어머니 글씨로 "애 아버지 약"이라고 적혀 있다.'); await inspect({ n: '어머니의 약 수첩', doc: 'note', text: '손바닥만 한 수첩. 약 먹을 시간과 그날의 일이 빼곡하다.\n첫 장의 날짜는 구 년 전이다.' }, { close: '펴 보기' });
  await lines('구 년 전이면, 나는 아무것도 모르던 때다.'); await read0('2016년 4월. 신너 통이 열려 있는데 냄새가 안 난다고 함. 코감기인가.'); await dark(1);

  // 하나. 냄새와 글씨
  scene_('e06', 'spring', { factory: 3 }); CAL.at(2016, 4); const d = P.olddad, m = P.oldmom; as(d); d.smile = .1; d.show(4.7, -1.2, 90); put('can', 'sinner', 6.78, .80, .35, -8); put('pl', 'plank', 6.2, .62, .38); put('pc', 'pencil', 5.85, .6, .35, 30); put('ch', 'chair_new', 4.6, -.2, -.25, 20); camJump(); const op = await title('아버지', '냄새', '2016년 봄, 문 닫은 공장'); amb({ birds: .4 }); mus('now', .45); await op();
  await lines('공장은 문을 닫았지만, 아침마다 버릇처럼 여기로 나온다.\n오늘은 의자 다리 하나만 칠하면 된다.'); let a = 0, b = 0;
  acts([
    { id: 'can', n: '신너 통', p: [6.78, .80, .7], to: [6.75, .16], r: 1.0, do: async () => { if (a) return lines('뚜껑은 열려 있다. 그런데도 아무 냄새가 안 난다.'); hero.do('lean', { a: 24 }); shot([4.75, -.55, 1.62], [6.62, .50, .60], 29); await wait(900); await lines('뚜껑이 열려 있다. 얼굴을 가까이 대 본다.', async () => wait(1200), '아무 냄새도 나지 않는다.', '삼십 년을 맡은 냄새다.\n물인가 싶어 손가락을 담갔다. 차갑고, 금방 마른다. 물이 아니다.'); hero.do('idle'); follow(); a = 1; } },
    { id: 'pc', n: '연필', p: [5.85, .6, .65], to: [5.8, .16], r: 1.0, do: async () => { if (b) return lines('연필은 잘못이 없다.'); hero.do('reach', { h: .8 }); shot([7.55, -.55, 1.72], [5.98, .48, .52], 29); await wait(700); await lines('나무 밑에 이름을 적어 둔다. 늘 하던 일이다.\n언제나 같은 이름을 같은 크기로 적었다.'); await names0(); await lines('같은 크기로 썼는데, 자꾸 작아진다.', '연필을 깎아 다시 써도 작아진다.'); hero.do('idle'); follow(); b = 1; } },
  ]); await todo('의자 하나 칠하기', [[() => a, '신너 통 열어 보기'], [() => b, '나무에 이름 적기']]); acts([]);
  busy++; m.show(5.4, -2.9, 180); await m.go(5.4, -1.5); m.yawTo = 180; d.yawTo = 0; busy--; await lines('어머니: 여보! 통이 열렸잖아요. 온 마당에 신너 냄새가 진동하는데 머리도 안 아파요?', '아버지: ……안 나는데.', '어머니: 뭐가 안 나요, 뭐가. 나는 눈이 다 매운데.', '아버지: …….', '어머니는 화를 내려다가 말았다.\n그리고 그날 저녁에 수첩을 하나 샀다.'); await dark(1);

  // 둘. 이름
  await read0('2016년 9월. 화장실을 며칠씩 못 감. 고구마 하루 하나.', '2017년 2월. 오른손 떪. 걸을 때 발을 끎. 큰 병원 감. 해인이한테는 말 안 함.');
  scene_('jinryo', 'hall', { p1: 2.2, p2: 2.2 }); as(d); hero.lock = 1; const Z = { gz: 0, seat: .385 }; d.show(-.05, -.30, 62, 'sit', Z); m.show(-.78, -.12, 48, 'sit', Z); P.dr.show(1.45, -.20, -78, 'sit', Z); shot([.3, -4.9, 1.6], [.33, .1, .86], 27); cut(); amb({ tube: .3 }); mus('hall', .35); await dark(0);
  await lines('의사: 파킨슨병입니다.', '의사: 몸을 부드럽게 움직이게 하는 물질이 있는데, 그걸 만드는 뇌세포가 조금씩 줄어드는 병이에요.', '의사: 냄새를 못 맡고 글씨가 작아지는 것도, 돌아보면 먼저 온 신호였을 수 있습니다.', '어머니: 신너를 평생 맡아서 그래요? 내가 진작 그만두라고 했어야 했는데.', '의사: 그 때문이라고 말씀드릴 수는 없습니다. 왜 생겼는지는 대개 알지 못해요.', '의사: 누가 잘못해서 생기는 병이 아닙니다.', '어머니는 그 말을 못 들은 사람처럼, 가방 끈만 만졌다.');
  const Q = ['나을 수 있습니까', '망치는 언제까지 쥘 수 있소'], n = await choose(Q, { ask: '의사에게 묻기' }), A = [['아버지: 나을 수 있습니까.', '의사: 낫게 하는 약은 아직 없습니다. 덜 떨리고 덜 굳게 하는 약은 있어요. 시간을 꼭 맞춰 드셔야 합니다.', '어머니가 그 말을 수첩에 적었다. "약 시간 꼭 맞출 것."'], ['아버지: 망치는 언제까지 쥘 수 있소.', '의사: 사람마다 달라요. 쓰실 수 있을 때까지 쓰세요. 그게 좋습니다.', '손이 무릎 위에서 떨렸다. 다른 손으로 눌러 덮었다.']];
  await lines(...A[n], ...A[1 - n], '의사: 오래 지나면 기억이 흐려지는 분도 계십니다. 그때는 곁에 계신 분이 더 힘드세요.', '어머니: 그건 내가 하면 되고요.'); await dark(1, 900);
  await lines('어머니: 애들한테는 말하지 맙시다. 바쁜데.', '아버지: ……그래.', '내가 그 사실을 안 것은 두 해가 지난 뒤였다.\n어머니는 "나이 들면 다 그래" 하셨고, 나는 그 말이 편해서 믿었다.');

  // 둘 반. 종이 한 장씩. 어머니가 쓰신 까닭은 8장에서 유품을 나누는 날 나옴
  await read0('2019년 4월. 둘이 보건소 가서 종이 한 장씩 씀. 애들한테는 나중에.'); papers0(d, m); shot([.46, -4.0, 1.85], [.46, .3, .86], 25); cut(); amb({ tube: .25 }); mus('now', .35); await dark(0);
  await lines('어머니: 같이 왔는데, 한 장에 둘이 쓰면 안 돼요?', '상담사: 같이 오셨어도 설명은 한 분씩 듣고, 쓰는 것도 한 분씩 쓰셔야 해요. 본인 뜻이라야 하거든요.', '상담사: 사전연명의료의향서라고 합니다. 이름이 어렵지요.', '상담사: 치료를 해도 나아질 수 없고 임종이 가까웠다고 의사 두 사람이 판단했을 때, 그때를 위해 미리 적어 두는 종이예요.', '상담사: 심폐소생술이나 인공호흡기처럼, 낫게 하지는 못하고 시간만 늘리는 치료는 하지 않겠다는 뜻입니다.');
  const Q2 = ['그럼 아파도 그냥 두는 거요', '쓰고 나서 마음이 바뀌면'], n2 = await choose(Q2, { ask: '상담사에게 묻기' }), A2 = [['아버지: 그럼 아파도 그냥 두는 거요.', '상담사: 아니에요. 치료는 똑같이 받으십니다. 마지막 때가 와도 통증을 덜어 드리는 약과 물, 영양, 산소는 그대로 드려요.'], ['아버지: 쓰고 나서 마음이 바뀌면.', '상담사: 언제든 바꾸거나 없던 일로 하실 수 있어요. 꼭 쓰셔야 하는 것도 아니고요. 오늘은 설명만 듣고 가셔도 됩니다.']];
  await lines(...A2[n2], ...A2[1 - n2], '아버지: ……쓰겠소.'); sfx('write', .6); await doc_('사전연명의료의향서', 'will', '칸은 넓은데 글씨가 자꾸 작아진다.\n이름이 구석에 가서 붙었다.', { close: '펜 내려놓기' }, 1);
  await lines('어머니: 크게 써요. 당신 이름인데.', '아버지: 크게 쓴 거야.', async () => { sfx('write', .5); await wait(1200); }, '어머니는 더 말하지 않았다.\n그리고 자기 종이에, 아버지 이름만큼 작게 이름을 적었다.', '상담사: 자녀분들도 알고 계세요?', '어머니: 나중에 말하지요. 바쁜데.', '상담사: 그래도 한번은 꼭 말씀해 두세요.', '어머니: 여보, 나온 김에 국수나 먹고 갑시다.', '아버지: ……그래.'); await dark(1, 1200);

  // 셋. 집
  await read0('2024년 11월. 해 질 때 나가서 안 들어옴. 찾아보니 우리 집 마당에 서 있음.');
  scene_('e23', 'dusk', {}, 'leaf'); CAL.at(2024, 11, { 15: ['t', '병원', 46] }); as(d); d.smile = 0; d.show(-8.9, -5.4, 90); camJump(); const op3 = await title('아버지', '집에 가는 길', '2024년 가을, 해 질 무렵'); amb({ wind: .35, night: .1 }); mus('alone', .4); await op3(); await lines('해가 진다. 집에 가야 한다.'); const G = {};
  const look0 = (id, n, p, to, ...t) => ({ id, n, p, to, r: 1.3, do: async () => { await lines(...(G[id] ? ['여기는 아까 본 데다.\n아까가 언제였는지는 모르겠다.'] : t)); G[id] = 1; } });
  acts([
    look0('tree', '감나무', [-4.7, -5.3, .7], [-4.55, -5.85], '감나무가 있다. 우리 집에도 이런 나무가 있다.\n우리 집 것이 조금 더 작다.'),
    look0('jang', '남의 집 장독', [1.75, -3.2, .3], [1.75, -4.0], '독이 셋이다. 우리 집은 넷인데.\n애 엄마가 기다릴 텐데.'),
    look0('fac', '아는 벽', [4.6, -2.6, .8], [4.4, -3.2], '이 벽은 내가 안다. 내 손으로 칠한 벽이다.', '그런데 이 벽이 왜 여기 와 있나.'),
    look0('maru', '모르는 집', [0, -1.6, .4], [0, -2.5], '불이 꺼진 집이다. 남의 집에 함부로 들어가면 안 된다.\n모자를 벗고 섰다가, 돌아섰다.'),
  ]); await todo('집에 가기', [[() => G.tree, '우리 집 찾기'], [() => G.jang, '우리 집 찾기'], [() => G.fac, '우리 집 찾기'], [() => G.maru, '우리 집 찾기']]); acts([]);
  busy++; mood('night'); CLOCK.at(19, 20); lamps({ maru: 18, an: 7 }); await wait(1500); m.show(0, -2.0, 0); await m.go(hero.x + (hero.x > 0 ? -1.15 : 1.15), hero.y - .05); m.face_(hero.x, hero.y); hero.face_(m.x, m.y); shot([hero.x + (hero.x > 0 ? -.6 : .6), hero.y - 4.2, 1.5], [hero.x + (hero.x > 0 ? -.55 : .55), hero.y, .8], 27); busy--; await lines('어머니: 여보. 거기서 뭐 해요.', '아버지: 집에 가야 하는데.', async () => wait(1000), '아버지: ……실례지만, 우리 집이 어딘지 아십니까.');
  await wait(1700); await lines('어머니가 한참 서 있었다.', '어머니: 알지요.', '어머니: 나도 마침 그리 가는 길이에요. 같이 갑시다.'); await choose(['손 잡기'], { warm: 1 }); sfx('soft', .6); await dark(1, 900);
  d.show(-6.6, -6.1, 90); m.show(-6.1, -5.75, 90); hero.lock = 1; d.speed = m.speed = .62; shot([-4.4, -13.0, 2.0], [-4.4, -5.0, .8], 31); cut(); await dark(0, 900); busy++; m.go(-2.3, -5.75); const w0 = d.go(-2.8, -6.1); await palm('hold', { n: 5, p: () => [(d.x + m.x) / 2, (d.y + m.y) / 2, .62], ask: '손을 놓지 않고 걷는다', say: [[.35, '손이 자꾸 빠져나가려고 한다. 조금 더 꼭 쥔다.'], [.75, '이제 걸음이 맞는다.']] }); await w0; busy--; await lines('대문까지 갔다가, 감나무를 지나, 마당을 한 바퀴 돌았다.\n그리고 아까 그 집 앞에 섰다.', '어머니: 다 왔네.', '아버지: ……여기요?', '어머니: 불 켜 놨잖아요. 들어가요. 밥 식어.', '아버지: 좋은 집이네.', '어머니: 그럼요. 당신이 고친 집인데.'); await photo('집에 가는 길'); d.speed = m.speed = 1.5; await dark(1, 1500);

  // 다시 지금
  await beside('now'); d.hold(model('i_block', true), 'both', [0, -.30, -.06]); await lines('수첩의 마지막 장. 글씨가 조금 흔들려 있다.'); await read0('해인이 보아라. 아버지가 집에 가자고 하면, 여기가 집이라고 우기지 말 것.', '손 잡고 한 바퀴 돌고 올 것. 그러면 집이 됨.'); give('note', 1);
  await lines('아버지는 냄새를 못 맡더니 글씨가 작아지고, 걸음이 느려지고,\n나중에는 집을 못 알아보셨다. 왜 이런 병이 오는지는 아무도 모른다고 했다.', '하지만 내가 정말 몰랐던 것은 따로 있었다.\n어머니가 혼자 그 마당을 몇 바퀴나 도셨는가 하는 것이었다.'); await dark(1, 1400);
}
