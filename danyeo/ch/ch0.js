// 여는 장 '곁'
chapter({
  no: '여는 장', t: '곁', sub: '2025년 늦가을',
  load: ['w_gyeot', 'p_me', 'p_olddad', 'i_block', 'i_ledger', 'i_ledger_open'],
  clues: {},
  words: {
    block: { text: '"아직 덜 됐어."', from: '나뭇조각을 쥔 아버지' },
    turn: { text: '"돌아야 자."', from: '앉은 채로 발을 옮기던 아버지' },
  },
  things: { ledger: { n: '어머니의 가계부', m: 'ledger', text: '어머니가 평생 적은 가계부. 날짜 옆에 돈이 있고, 돈 옆에 가끔 사람이 있다.' } },
  parts: [{ t: '다녀왔습니다', f: open0, words: ['block'] }, { t: '돌아야 자', f: open1, words: ['turn'], pocket: ['ledger'] }],
});
async function open0() {
  scene_('gyeot', 'home', { gyeot: 3 }); cast('me', 'olddad'); as(P.me);
  P.olddad.show(-.22, 40.95, 0, 'sit', SOFA); P.olddad.smile = 0; P.olddad.hold(model('i_block', true), 'both', [0, -.30, -.06]); P.me.show(1.6, 39.2, -90); camJump(); ambFn = null; amb({ clock: .35, city: .15 });
  const op = await title('여는 장', '곁', '2025년 늦가을'); mus('now', .6); await op();
  sfx('ask', .7); await lines('해인: 다녀왔습니다.'); P.olddad.look = { x: 1.2, y: 39.4, h: 1.2 }; await wait(1100);
  await lines('아버지가 고개를 든다. 대답은 날마다 다르다.\n오늘은 한참 걸린다.', async () => wait(1400), '아버지: ……밥은.', '해인: 먹었어요. 아버지는요?', '아버지: …….'); P.olddad.look = null;
  await lines('장례를 치르고, 아버지를 우리 집으로 모셨다.\n옛집은 마흔아홉째 날에 비워 주기로 했다.');
  $('#hint').textContent = '방향 키나 W A S D 로 걷고, E 로 살펴봅니다. 갈 곳이나 이름표를 눌러도 됩니다.'; $('#hint').hidden = false;
  acts([
    { id: 'dad', n: '아버지', p: [-.22, 40.8, 1.1], to: [.6, 39.42], r: 1.6, pri: .2, acts: () => S.words.some(w => w.id == 'block') ? { '한 번 더 보기': () => lines('두 엄지가 나무 모서리를 천천히 민다.\n대패질하는 손과 같은 손이다.') } : {
      '손에 쥔 것 보기': async () => { nowCam.hands(); await lines('무릎 위에서 두 손이 나뭇조각 하나를 쥐고 있다.\n손때가 묻어 모서리가 둥글다.'); follow(); F().saw = 1; },
      '치워 드리기': async () => { M().block = 'try'; nowCam.hands(); await lines('해인: 아버지, 이거 제가 버려 드릴까요?', '손가락이 꼭 오므라든다. 그 손에 아직 그런 힘이 있는 줄 몰랐다.', '아버지: 안 돼. ……아직 덜 됐어.'); say1('block'); follow(); },
      '그게 뭐냐고 묻기': async () => { M().block = 'let'; nowCam.dad(); await lines('해인: 그거, 뭐예요?', '아버지: 이거.', async () => wait(900), '아버지: ……아직 덜 됐어.'); say1('block'); follow(); } } },
    { id: 'ledger', n: '낡은 공책', p: [-.66, 39.98, .35], to: [-.75, 39.4], do: async () => { if (F().led) return lines('표지가 붉은 공책. 모서리가 다 닳았다.'); await grab(.5); await inspect({ n: '어머니의 가계부', m: 'ledger', text: '어머니의 가계부. 숫자뿐인 줄 알았는데 여백마다 작은 글씨가 있다.', hot: [{ id: 'led1', at: [0, .02, -.02], n: [0, 0, -1], t: '뒤표지 안쪽에 "1979년부터"라고 적혀 있다. 내가 태어난 해다.' }] }, { take: '펴 보기' }); await led('1979년 3월 5일. 해인이 낳음. 3.2킬로. 애 아버지 말 한마디 없이 손만 닦음.'); box.hidden = true; await lines('첫 줄이 나였다.\n아직 끝까지 펴 보지 못했다.'); F().led = 1; } },
    { id: 'radio', n: '라디오', p: [1.27, 41.25, .85], to: [1.2, 39.42], r: 2, do: async () => { sfx('click'); await lines('옛집에서 가져온 라디오. 아직 소리가 난다.\n아버지는 이 라디오가 꺼지면 금방 알아차리신다.'); } },
    see('win', '창밖', [.05, 41.6, 1.4], [.35, 39.42], '해가 짧아졌다. 아버지는 해 질 무렵이면 집에 가자고 하신다.', '해인: 여기도 집이에요, 아버지.', '아버지: ……그런가.'),
    see('gam', '감', [-.24, 40.1, .4], [-.24, 39.38], '마당에서 마지막으로 딴 감. 아버지는 드시지는 않고 가끔 만져 보신다.'),
    see('pot', '화분', [1.85, 40.55, .6], [1.6, 39.42], '물을 준 게 언제였더라. 요즘은 나도 자꾸 잊는다.'),
    see('jang', '자개장', [-2.0, 40.1, 1.0], [-1.45, 39.42], '옛집 자개장과 짝으로 맞춘 것이다. 문을 열면 아직 그 집 냄새가 난다.'),
  ].map(a => ({ r: 1.7, ...a })));
  HINTS = [[() => S.words.length, '아버지 손에 뭐 쥐고 계시지? 가까이 가 봐.'], [() => 0, '엄마 공책, 탁자에 있을걸.']];
  await todo('아버지 곁으로', [[() => S.words.some(w => w.id == 'block'), '아버지가 쥐고 계신 것'], [() => F().led, '탁자 위의 공책']]);
  await dark(1);
}
async function open1() {
  await beside('now'); P.olddad.hold(model('i_block', true), 'both', [0, -.30, -.06]);
  await lines('옆에 앉으니 아버지의 발이 조금씩 움직인다.\n앉은 채로 걷는 사람처럼.'); nowCam.hands(); const o = P.olddad.opt; P.olddad.opt = { ...o, swing: 1 }; sfx('slow', .5); await wait(1600);
  await lines('해인: 어디 가세요?', '아버지: 돌아야지. ……돌아야 자.', '해인: 누가요?', '아버지: 쉿.'); say1('turn'); P.olddad.opt = o; nowCam.two();
  await lines('무슨 말인지 모르겠다. 요즘은 그런 말이 많다.', '아버지의 기억은 없어지는 것이 아니라 흩어지는 것 같다.\n그렇다면 주워 올 수도 있지 않을까.', '나는 상자를 하나 마련했다. 알아듣지 못한 말을 적어 두고,\n그 말의 까닭이 될 만한 것을 모으기로 했다.');
  toast('알아듣지 못한 말은 기억 상자의 "말" 칸에 적힙니다');
  const i = await choose(['옛집에 다녀올게요', '조금 더 앉아 있기'], { warm: 1 });
  if (i) { M().stay = 1; nowCam.near(); mood('dusk'); await wait(2600); await lines('해가 다 질 때까지 앉아 있었다.\n아버지의 어깨가 조금씩 내 쪽으로 기울었다.'); await photo('조금 더 앉아 있던 날'); }
  P.olddad.look = { x: -.82, y: 40.4, h: 1.15 }; await lines('해인: 다녀올게요, 아버지.', '아버지: ……길 미끄럽다.'); sfx('answer', .5); await wait(900); await dark(1, 1600);
}
