// 2장 '벽 너머'
chapter({
  no: '2장', t: '벽 너머', sub: '1986년 가을',
  load: ['i_plane', 'w_house', 'w_front', 'w_front2', 'w_yard', 'w_autumn', 'w_e86', 'w_e25', 'w_gyeot', 'p_kid', 'p_bro', 'p_me', 'p_mom', 'p_dad', 'p_olddad', ...'radio clock battery ledger ledger_open lunch bundle cloth block pencil stool sawdust calendar spoons phone86 phone86_off handset86 memo photo gam egg pan fried chair basin blanket cover fopen drawer sp0 sp1 sp2 dosi1 dosi2 table_food blade plank rubbing spoon spoon_y chops bap'.split(' ').map(n => 'i_' + n)],
  words: { mot: { text: '"내가 못살아! 아주 그냥!"', from: '벽 너머에서 넘어온 어머니의 말' } },
  clues: {
  rubbing: { n: '키 눈금', m: 'rubbing', year: Y25, room: '마루', where: '마루 문기둥', text: '문기둥에 새긴 눈금은 떼어 올 수 없어서 종이를 대고 연필로 문질렀다.', hot: [{ id: 'r1', at: [0, .12, .005], n: [0, 0, 1], t: '맨 위 눈금. 내 키는 여기서 멈췄다. 그 뒤로는 아무도 나를 여기 세우지 않았다.' }, { id: 'r2', at: [0, -.12, .005], n: [0, 0, 1], t: '아래쪽 눈금. 일곱 살, 1986년. 지금 내 가슴께에 온다.' }] },
  radio: { n: '라디오', m: 'radio', year: Y25, room: '아이방', where: '아이방 상자 위', text: '밤마다 켜 두고 자던 라디오. 소리 크기를 돌리는 다이얼만 반들반들하다.', hot: [{ id: 'ra1', at: [-.085, .045, .12], n: [0, 1, 0], t: '뒤에 짧은 금이 세 줄 그어져 있다. 못으로 그은 것 같다. 내가 한 기억은 없다.' }, { id: 'ra2', at: [.02, .05, .075], n: [0, 1, 0], t: '건전지 넣는 자리. 스프링이 하나도 녹슬지 않았다. 누군가 오래도록 약을 갈아 주었다.' }] },
  clock: { n: '멎은 벽시계', m: 'clock', year: Y25, room: '마루', where: '마루 벽', text: '집이 비고 나서도 한동안은 혼자 갔을 것이다. 이제는 멎어 있다.', hot: [{ id: 'cl1', at: [0, .045, -.02], n: [0, 1, 0], t: '뒤에 건전지 두 개. 시계를 돌리기에는 모자라도 라디오는 켤 수 있을지 모른다.' }] },
  oct: { n: '10월 15일의 한 줄', m: 'ledger_open', doc: 'ledger', arg: [['10월 3일', '쌀. 연탄 스무 장. 해인이 이 빠짐.', ''], ['10월 14일', '보일러 고침. 해인이 바지.', ''], ['10월 15일', '애 아버지 품삯 또 밀림. 말하면 싸움 되고 안 하면 속 터짐. 도시락에 계란 두 개.', '']], year: Y25, room: '아이방', where: '어머니의 가계부 속', text: '"애 아버지 품삯 또 밀림. 말하면 싸움 되고 안 하면 속 터짐. 도시락에 계란 두 개."', hot: [{ id: 'o1', xy: [66, 88], at: [.088, .04, .026], n: [0, 0, 1], t: '계란 두 개, 라는 글씨만 다른 줄보다 또박또박하다.' }] },
  photo: { n: '엎어 둔 사진', m: 'photo', year: Y25, room: '안방', secret: 1, where: '숨은 기억', text: '상자 밑에 엎어져 있던 사진. 네 식구가 나란히 서서 모두 눈을 찡그리고 있다.', hot: [{ id: 'p1', at: [0, .02, -.001], n: [0, 0, -1], t: '뒷면에 어머니 글씨. "해가 너무 좋아서 다 찡그림. 다시 안 찍음. 이게 좋아서."' }] },
  stool: { n: '디딤상자', m: 'stool', year: Y25, room: '공장', secret: 1, where: '숨은 기억', text: '빈 공장에 하나 남은 디딤상자. 어른이 밟기에는 너무 낮다.', hot: [{ id: 's1', at: [0, .03, .2215], n: [0, 0, -1], t: '밑에 연필 글씨가 있다. "해인이 밟는 것. 모서리 갈았음."\n아버지 글씨다.' }] },
  sigh: { n: '물기 어린 대야', m: 'basin', year: Y86, room: '마당', where: '마당 수돗가', text: '손을 씻는 동안 부엌에서 후, 하는 소리가 들렸다. 풍선에서 바람 빠지는 소리 같았다.' },
  cloth: { n: '보자기', m: 'cloth', year: Y86, room: '마당', where: '빨랫줄', text: '벽 하나 너머로 가는 도시락인데도 어머니는 꼭 보자기에 쌌다. 볕에 마른 냄새가 난다.' },
  phone: { n: '공장 전화', m: 'phone86', year: Y86, room: '공장', where: '공장 어딘가', text: '"예, 다음 주요. ……예. 애들 엄마한테는 말해 놨습니다."\n아버지는 전화를 끊고도 한참 손을 떼지 않았다.', hot: [{ id: 'ph1', at: [0, .045, .13], n: [0, 0, 1], t: '수화기를 쥐던 자리에 톱밥이 끼어 있다.' }] },
  pencil: { n: '아버지 연필', m: 'pencil', year: Y86, room: '공장', where: '공장 어딘가', text: '온 공장을 뒤졌는데 아버지 귀 뒤에 있었다.', hot: [{ id: 'pe1', at: [.082, 0, .012], n: [0, 0, 1], t: '칼로 깎아서 끝이 납작하다. 이 연필로는 나무에만 쓴다.' }] },
  block: { n: '깎은 나무토막', m: 'block', year: Y86, room: '공장', where: '아버지에게서', text: '아버지가 아무 말 없이 쥐여 준 나무토막. 모서리가 하나도 없다.' },
  chair: { n: '남의 의자', m: 'chair', year: Y86, room: '공장', where: '공장 안쪽', text: '앉으면 발이 땅에 닿지 않던 새 의자. 팔 것이다.', hot: [{ id: 'ch1', at: [0, .03, .32], n: [0, 0, -1], t: '앉는 판 밑에 받을 돈이 연필로 적혀 있다. 지우고, 더 적게 고쳐 적었다.' }] },
  sawdust: { n: '톱밥 눈', m: 'sawdust', year: Y86, room: '아이방', where: '공장 바닥에서 해준에게로', text: '주머니에 가득 담아 와서 해준에게 눈이라고 했다. 해준은 입을 벌리고 맞았다.' },
  calendar: { n: '세 번 그린 동그라미', m: 'calendar', doc: 'cal', year: Y86, room: '마루', where: '마루 벽', text: '10월 달력. 동그라미가 세 번 그려져 있다. 앞의 둘은 줄을 그어 지웠다.', hot: [{ id: 'ca1', xy: [89, 50], at: [.087, -.015, -.014], n: [0, -1, 0], t: '첫 번째 동그라미. 옆에 "돈"이라고 썼다가 지웠다.' }, { id: 'ca2', xy: [89, 78], at: [.087, -.015, -.086], n: [0, -1, 0], t: '제일 진한 동그라미. 어찌나 눌러 그렸는지 뒷장까지 자국이 났다.' }, { id: 'ca3', xy: [12, 92], at: [0, .012, .08], n: [0, 1, 0], t: '뒷면에 작은 글씨. 쌀, 연탄, 해인이 바지. 그 옆에 숫자들.' }] },
  memo: { n: '외상 쪽지', m: 'memo', doc: 'memo', year: Y86, room: '마루', where: '마루 서랍', text: '가게에서 적어 준 쪽지. 콩나물, 두부, 간장. 맨 밑에 빨간 줄이 그어져 있다.', hot: [{ id: 'me1', xy: [80, 88], at: [0, .02, -.002], n: [0, 0, -1], t: '뒷면에 어머니 글씨. "토요일에 꼭." 토요일이라는 글자가 두 번 고쳐져 있다.' }] },
  spoons: { n: '네 식구 숟가락', m: 'spoons', year: Y86, room: '마루', where: '저녁 밥상', text: '노란 것은 아버지, 긴 것은 어머니, 짧은 둘은 우리 것. 누가 정했는지는 모른다.' },
  blanket: { n: '해준이 이불', m: 'blanket', year: Y86, room: '아이방', where: '밤의 아이방', text: '벽 너머 소리가 커질 때마다 해준이 이불을 찼다. 그때마다 덮어 주었다. 일곱 살이 할 수 있는 일이 그것뿐이었다.' },
  off: { n: '꺼져 있던 라디오', m: 'radio', year: Y86, room: '아이방', where: '아침의 아이방', text: '제일 크게 틀어 놓고 잠들었는데 아침이면 늘 꺼져 있었다. 누가 껐을까.' },
  egg: { n: '계란 세 알', m: 'egg', year: Y86, room: '마루', secret: 1, where: '숨은 기억', text: '냉장고에 계란이 세 알 있었다. 해인이 하나, 해준이 하나, 아버지 하나. 어머니 몫은 없었는데, 그때는 나도 그 말을 하지 않았다.' },
  gam: { n: '제일 낮은 감', m: 'gam', year: Y86, room: '마당', secret: 1, where: '숨은 기억', text: '팔이 닿는 데 달린 감은 하나뿐이었다. 어른들은 그걸 따지 않고 남겨 두었다. 내 것이었다.' },
  fried: { n: '계란 두 개', m: 'fried', year: Y86, room: '마루', where: '어머니의 밤', text: '싸운 날 도시락에는 계란이 두 개다. 미안하다는 말은 할 줄 모르고, 계란은 부칠 줄 안다.' },
},
  things: {
  paper: { n: '얇은 종이', m: 'memo__blank', text: '상자에 깔려 있던 얇은 종이. 연필로 문지르면 밑에 있는 것이 비칠 것 같다.' },
  pen25: { n: '몽당연필', m: 'pencil', text: '빈 공장 작업대 틈에 끼어 있던 연필. 아직 써진다.' },
  battery: { n: '건전지', m: 'battery', text: '벽시계에서 빼낸 건전지 두 개.' },
  stool: { n: '디딤상자', m: 'stool', text: '아버지가 높은 데를 볼 때 밟는 상자. 밑에는 치수만 적혀 있다.' },
  cloth: { n: '보자기', m: 'cloth', text: '볕에 잘 말랐다. 얼굴에 대면 따뜻하다.' },
  bundle: { n: '아버지 도시락', m: 'bundle', text: '아직 따뜻하다. 흔들면 안 된다. 어머니가 두 번 말했다.' },
  sawdust: { n: '톱밥 한 줌', m: 'sawdust', text: '노랗고 가볍다. 불면 날아간다. 해준이한테 눈이라고 할 거다.' },
  block: { n: '나무토막', m: 'block', text: '아버지가 준 것. 손에 꼭 맞는다.' },
  gam: { n: '감', m: 'gam', text: '제일 낮은 가지에 달려 있던 감. 아직 조금 딱딱하다.' },
  spoons: { n: '숟가락 네 개', m: 'spoons', text: '노란 것 하나, 긴 것 하나, 짧은 것 둘.' },
},
  board: {
  mot: { word: 'mot', q: '"내가 못살아! 아주 그냥!"', hint: '어머니는 왜 그렇게 말했을까. 다툰 까닭 하나와, 다툰 뒤에 한 일 하나를 골라 이어 본다.', need: ['oct', 'off'], sol: '품삯이 밀린 날이었다.\n말하면 싸움이 되고 안 하면 속이 터져서, 어머니는 못살겠다고 했다.\n그러고는 아이 방에 들어와 라디오를 끄고, 도시락에 계란을 두 개 넣었다.\n\n못살겠다는 말은, 그래도 살고 있다는 말이었다.',
    no: { rubbing: '키를 재던 날의 목소리는 이 밤에 들은 목소리가 아니다.', radio: '라디오는 그 소리를 가리려고 켰다. 켠 것은 나다. 끈 사람을 찾아야 한다.', calendar: '동그라미가 왜 옮겨졌는지는 어머니가 직접 적어 둔 것이 있다.', memo: '밀린 외상. 왜 밀렸는지는 가계부에 적혀 있다.', phone: '아버지 쪽의 이야기다. 어머니가 적은 것은 따로 있다.', blanket: '이것은 내가 한 일이다. 그 밤에 다른 사람이 한 일을 찾아야 한다.' } },
},
  parts: [
    { t: '2025년, 빈집', f: two0, gain: ['rubbing', 'radio', 'clock'], pocket: ['ledger'] },
    { t: '1986년, 방과 후', f: two1, gain: ['sigh', 'cloth'], pocket: [] },
    { t: '벽 너머 공장', f: two2, gain: ['phone', 'pencil', 'block', 'chair'], pocket: ['bundle'] },
    { t: '저녁', f: two3, gain: ['sawdust', 'spoons'], pocket: ['sawdust', 'block'], carry: ['gam'] },
    { t: '밤, 라디오', f: two4, gain: ['blanket', 'off'], pocket: [], words: ['mot'] },
    { t: '가계부의 시월', f: two5, gain: ['oct'], pocket: ['ledger'], lit: ['mot'] },
    { t: '뒷면, 어머니의 밤', f: two6, gain: ['fried'], pocket: [] },
    { t: '아무 일도 없던 여름날', f: summer87, gain: [], pocket: [], quiet: 1, load: ['w_summer', 'i_shopbag'] },
    { t: '아버지 곁', f: two7, told: ['mot', 10], gain: [], pocket: [], quiet: 1 },
  ],
});
// ================================================================ 2025 겨울, 빈집
async function two0() {
  scene_('e25', 'snow', {}, 'snow'); lamps({}); paper(0); U.all.value = 1;
  as(P.me); P.me.show(-9.2, -5.25, 90); give('ledger', 1); put('clock', 'clock', 1.95, 1.46, 1.7); CLOCK.weak(!F().bat); put('radio', 'radio', -7.2, .92, .324, 0); put('stool', 'stool', 4.6, .2, -.25, 15); put('photo', 'photo', -4.62, -.1, .002, 20);
  camJump(); ambFn = A25; mus('alone', .55);
  const open = await card('2장', '벽 너머', '2025년 겨울, 옛집'); await dark(0, 10);
  acts([
    { id: 'gam', n: '감나무', p: [-5.4, -5.2, .8], r: 1.1, to: [-5.4, -5.85], do: () => lines('감이 두 개 남았다.\n까치밥이라고, 다 따지 말라고 하던 목소리가 있었다.') },
    { id: 'jang', n: '장독대', p: [1.75, -3.2, .3], to: [1.75, -4.0], do: () => lines('뚜껑 위에 눈이 소복하다. 열어 보지 않아도 비어 있는 것을 안다.') },
    { id: 'tap', n: '수돗가', p: [-2.4, -3.75, .4], to: [-2.4, -4.62], do: () => lines('수도꼭지를 돌려 본다. 헛돈다.\n여기서 하루에 몇 번을 손을 씻었을까.') },
    { id: 'shoes', n: '작업화', p: [-.35, -1.9, .15], to: [-.05, -1.38], r: .8, do: () => lines('왼쪽 밑창이 얇은 작업화. 이제는 왜 그런지 안다.\n가지런히 돌려 놓았다.') },
    { id: 'post', n: '문기둥의 눈금', p: [2.5, -.3, .9], to: [2.18, -.42], r: .8, do: marks },
    { id: 'clock', n: '벽시계', p: [1.95, 1.45, 1.7], to: [1.95, 1.1], do: async () => {
      if (F().bat) return lines('건전지를 뺀 시계. 어차피 멎어 있었는데 조금 미안하다.');
      await grab(1.2); const r = await inspectClue('clock', { take: '건전지 빼기' }); clue('clock', 1); if (r) { F().bat = 1; CLOCK.weak(0); give('battery'); await lines('시계에서 건전지를 뺐다.\n시계는 멎은 채 그대로인데, 이제 정말 멎은 것 같다.'); } } },
    { id: 'fr', n: '냉장고', p: [1.08, 1.0, .8], to: [1.08, .72], do: () => lines('아직 웅웅거린다. 아직은 열지 않는다.') },
    { id: 'sink', n: '싱크대', p: [-.1, 1.1, .8], to: [-.1, .75], do: () => lines('어머니는 이 앞에 서 계실 때 등이 가장 컸다.\n한숨도 여기서 가장 컸다.') },
    { id: 'cal', n: '달력 자국', p: [-.92, 1.45, 1.45], to: [-.95, .8], do: () => lines('달력이 걸렸던 자리만 벽지가 하얗다.\n달력은 없는데도 네모난 자국이 그대로 남아 있다.') },
    { id: 'box1', n: '상자', p: [-1.6, .95, .5], to: [-1.5, .4], do: () => lines('그릇 상자. 신문지에 하나씩 싸여 있다.\n어머니는 떠나기 한참 전부터 조금씩 싸 두었다.') },
    { id: 'box2', n: '안방 상자', p: [-4.9, .8, .4], to: [-4.7, .38], do: async () => { if (F().paper) return lines('이불 상자. 종이를 꺼낸 자리가 비었다.'); await grab(.4); await lines('이불 상자다. 사이사이에 얇은 종이를 깔아 두었다.'); F().paper = 1; give('paper'); } },
    { id: 'photo', n: '엎어진 종이', p: [-4.62, -.1, .05], r: .7, pri: .1, once: 1, do: async () => { await grab(.2); await inspectClue('photo', { take: '기억하기' }); clue('photo'); take('photo'); } },
    { id: 'jagae', n: '자개장', p: [-5.7, .55, 1], to: [-5.4, .5], do: () => lines('손을 대면 차갑다. 문이 뻑뻑해서 열다가 그만두었다.') },
    { id: 'radio', n: '라디오', p: [-7.2, .9, .55], to: [-7.78, .62], do: oldRadio },
    { id: 'win', n: '창문', p: [-8.25, 1.45, 1.4], to: [-8.25, 1.05], do: () => lines('밤이면 이 창으로 공장 불빛이 들어왔다. 지금은 가로등이 하나 서 있다.') },
    { id: 'bench', n: '작업대', p: [6.35, .75, .4], to: [6.35, .2], do: async () => { if (F().pen) return lines('칼자국과 톱자국. 세어 보다가 그만둔다.'); await grab(.6); await lines('널 사이에 손가락을 넣으니 무언가 굴러 나온다.'); F().pen = 1; give('pen25'); } },
    { id: 'stool', n: '작은 상자', p: [4.6, .15, .05], to: [4.6, -.35], do: keep('stool', .3) },
    { id: 'bchair', n: '부러진 의자', p: [7.2, .5, .2], to: [7.0, 0], do: () => lines('등받이가 하나 빠진 의자. 팔지 못한 것은 이렇게 남는다.') },
  ]);
  async function marks() {
    if (has('rubbing')) return lines('종이에 떠 왔는데도 자꾸 손으로 만져 보게 된다.');
    if (!F().post) { F().post = 1; hero.keep = 1; hero.x = 2.12; hero.y = .02; hero.yaw = 42; hero.yawTo = undefined; hero.do('reach', { h: .95 }); shot([.75, -2.3, 1.3], [2.3, -.2, 1.0], 27); await wait(600); await lines('문기둥에 칼로 새긴 눈금. 옆에 연필로 날짜가 적혀 있다.', '뗄 수도 없고 두고 갈 수도 없다.\n얇은 종이를 대고 연필로 문지르면 떠 갈 수 있을 것 같다.'); hero.keep = 0; hero.x = 2.0; hero.y = -.42; follow(); hero.do('idle'); }
    if (!got('paper') || !got('pen25')) return lines(got('paper') ? '종이는 있다. 문지를 연필이 있으면 된다. 연필이라면 공장이다.' : got('pen25') ? '연필은 있다. 대고 문지를 얇은 종이가 있으면 된다.' : '종이와 연필이 있어야 한다.');
    if (await choose(['종이를 대고 문지르기', '아직'])) return;
    hero.do('measure'); for (let i = 0; i < 3; i++) { sfx('write', .8); await wait(700); }
    lose('paper'); lose('pen25'); await lines('사각사각. 하얀 줄이 하나씩 떠오른다.'); clue('rubbing', 1); await inspectClue('rubbing', { close: '접어 넣기' }); toast('기억 상자: 키 눈금', thumb('rubbing'));
  }
  async function oldRadio() {
    await grab(.6);
    if (!got('battery')) { await inspectClue('radio'); clue('radio'); return lines('다이얼을 돌려도 소리가 나지 않는다. 건전지가 다 닳았다.\n이 집에 새 건전지가 남아 있을 만한 데가 어디일까.'); }
    clue('radio', 1);
    if (!has('rubbing')) return lines('건전지가 맞는다. 켜기 전에 문기둥의 눈금부터 떠 두기로 한다.\n이걸 켜고 나면 한참 앉아 있을 것 같아서.');
    lose('battery'); sfx('click'); await lines('건전지를 넣는다. 다이얼이 손가락에 익다.'); hero.do('crouch', { busy: 1 });
    ambFn = null; shot([-6.7, -1.9, 1.35], [-7.2, .9, .5], 24);
    await turn({ from: 0, ask: '다이얼을 끌어서 돌린다', tick(v, d, m) { amb({ radio: v * .9, wind: .15 * (1 - v) }, .2); if (v > .4) m('지직거리다가 사람 목소리가 잡힌다'); return v > .82; } });
    await lines('이 소리를 들으면 이불 속이 생각난다.', '소리 크기 다이얼만 반들반들하다.\n누가 이렇게 자주 줄이고 키웠을까.'); F().on = 1;
  }
  HINTS = [[() => F().post || has('rubbing'), '마루 문기둥에 키 잰 거 아직 있어?'], [() => F().paper, '종이? 엄마가 이불 상자에 얇은 종이 깔아 두셨을걸. 안방 봐 봐.'], [() => F().pen, '연필이면 공장이지. 작업대 틈 같은 데.'], [() => has('rubbing'), '종이하고 연필 다 있으면 문기둥에 대고 문질러 봐.'], [() => F().bat, '라디오 약? 벽시계에 들어 있지 않을까. 마루에.'], [() => 0, '라디오 틀어 봐. 나는 그 소리 들어야 잠이 왔는데.']];
  await open(); await lines('빈집이다. 오늘은 짐을 가지러 왔다.', '현관이랄 것도 없이, 마당을 지나면 바로 마루다.');
  
  const g = () => goal('두고 갈 수 없는 것 챙기기', `${has('rubbing') ? '*' : ''}${F().post && !has('rubbing') ? `마루의 문기둥 (종이 ${got('paper') ? 1 : 0}/1, 연필 ${got('pen25') ? 1 : 0}/1)` : '마루의 문기둥'}\n${F().bat ? '아이방의 라디오 (건전지 있음)' : '아이방의 라디오'}`);
  g(); every.push(g); await did(() => F().on); every = every.filter(f => f != g); await dark(1);
}

// ================================================================ 1986 가을, 하루
/** 하루 동안 함께 쓰는 집. 단계: 1 방과 후, 2 공장, 3 저녁 */
function day86(stage) {
  cast('kid', 'bro', 'mom', 'dad'); clearStage(); setEra('e86'); mood(stage < 3 ? 'day' : 'dusk', 1); CLOCK.at(...[[15, 8], [16, 7], [18, 20]][stage - 1]); paper(1); as(P.kid); P.kid.speed = 1.75;
  put('clock', 'clock', 1.95, 1.46, 1.7); put('ledger', 'ledger', -.98, -.02, .30, 10); put('radio', 'radio', -6.95, 1.2, .597); put('blade', 'blade', 4.4, .65, .32); put('phone', 'phone86', 3.35, 1.35, .35); put('plank', 'plank', 6.15, .68, .375);
  if (stage == 1) { put('stool', 'stool', 4.3, -1.35, -.25, 10); put('cloth', 'cloth', 3.1, -6.22, 1.36); put('gam', 'gam', -4.91, -5.34, 1.122); } else put('stool', 'stool', 3.1, -5.98, -.25);
  if (stage == 1) put('lunch', 'lunch', .3, 1.14, .71);
  if (stage == 3) { lamps({ maru: 4.5, factory: 0 }); ambFn = ADUSK; } else { lamps({}); ambFn = A86; }
}
const MOM = [[-.1, .78, 180, 'cook', {}, 16], [.95, .61, 180, 'reach', { h: 1.0 }, 2.5], [-.1, .78, 180, 'cook', {}, 12], [-.75, .62, 0, 'floor', { write: 1, down: 14, lean: 12 }, 13]];
const DAD = [[6.35, 1.24, 0, 'plane', {}, 15], [4.4, -.10, 180, 'plane', { saw: 1 }, 9], [6.35, 1.24, 0, 'plane', {}, 11], [7.1, 1.25, 180, 'reach', { h: 1.3 }, 3]];
/** 언제나 볼 수 있는 집 안팎의 것들 */
const HOUSE86 = () => [
  { id: 'cal', n: '달력', p: [-.92, 1.45, 1.45], to: [-.95, .8], do: async () => { await grab(1.2); await inspectClue('calendar', { take: has('calendar') ? null : '기억하기' }).then(r => r && clue('calendar')); if (!F().cq) { F().cq = 1; await lines('숫자는 읽을 줄 안다. 그런데 왜 동그라미가 자꾸 이사를 가는지는 모르겠다.'); } } },
  { id: 'chest', n: '서랍장', p: [-2.15, .92, .5], to: [-1.52, .9], acts: { '위 칸 열기': async () => { sfx('open', .6); await grab(.5); put('dr', 'drawer', -2.145, .92, .43, 90); await lines('실, 바늘, 단추가 든 과자 통. 과자는 없다. 늘 속는다.'); take('dr'); sfx('wood', .4); }, '아래 칸 열기': async () => { sfx('open', .6); hero.do('crouch'); await wait(500); put('dr', 'drawer', -2.145, .92, .17, 90); if (has('memo')) { await lines('쪽지를 있던 자리에 그대로 둔다. 본 것을 들키면 안 될 것 같다.'); return take('dr'); } await lines('보자기 밑에 쪽지가 한 장 숨어 있다.'); await inspectClue('memo', { take: '기억하기', close: '그냥 두기' }).then(r => r && clue('memo')); take('dr'); sfx('wood', .4); } } },
  { id: 'fr', n: '냉장고', p: [1.08, 1.0, .8], to: [1.08, .72], acts: { '열어 보기': async () => { sfx('open', .6); await grab(.9); put('fo', 'fopen', 1.08, .93, 0, 0, 1, true); hero.y = hero.held ? .34 : .50; hero.do('idle'); shot([.35, -1.5, 1.25], [1.05, .9, .5], 27); await wait(700); await lines('찬 바람이 얼굴에 닿는다. 김치 통, 보리차, 계란.'); if (!has('egg')) { await inspectClue('egg', { take: '기억하기' }); clue('egg'); } await lines('어머니: 문 닫아! 찬 거 다 나간다!'); take('fo'); sfx('wood', .5); follow(); }, '붙은 쪽지 보기': () => lines('내가 그린 자석. 해준이가 그린 것은 동그라미인데 해준이는 말이라고 한다.') } },
  { id: 'clock', n: '벽시계', p: [1.95, 1.45, 1.7], to: [1.80, .84], do: () => lines('짧은 바늘은 읽을 줄 안다. 긴 바늘은 아직 못 읽는다.\n그래서 나는 늘 "세 시 조금 넘었어", "네 시 조금 넘었어" 하고 말한다.') },
  { id: 'jagae', n: '자개장', p: [-5.7, .55, 1], to: [-5.4, .5], do: () => lines('새가 네 마리, 사슴이 두 마리. 자기 전에 세어 보면 가끔 다섯 마리다.') },
  { id: 'mir', n: '거울', p: [-3.05, .85, .8], to: [-3.1, .5], do: () => lines('어머니 거울. 어머니는 여기 앉는 날이 별로 없다. 거울 앞에 해준이 양말이 있다.') },
  { id: 'desk', n: '책상', p: [-7.2, 1.0, .75], to: [-7.75, .82], do: () => lines('받아쓰기 공책. 칠십 점. 어머니는 틀린 것을 세지 않고 맞은 것을 세었다.') },
  { id: 'pic', n: '벽에 붙인 그림', p: [-6.75, 1.45, 1.5], to: [-6.5, .75], do: () => lines('집을 그렸다. 벽 하나를 사이에 두고 우리 집과 공장이 붙어 있다.\n공장이 더 크다. 아버지가 거기 계시니까.') },
  { id: 'tree', n: '감나무', p: [-4.7, -5.3, .7], to: [-4.55, -5.85], acts: () => (F().gam ? { '올려다보기': () => lines('높은 데 감은 아버지가 장대로 딴다. 제일 꼭대기 것은 까치 거다.') } : { '제일 낮은 감 따기': async () => { hero.do('up'); await wait(1100); F().gam = 1; take('gam'); await inspectClue('gam', { take: '주머니에 넣기' }); give('gam', 1); clue('gam'); }, '올려다보기': () => lines('높은 데 감은 아버지가 장대로 딴다. 제일 꼭대기 것은 까치 거다.') }) },
  { id: 'jang', n: '장독대', p: [1.75, -3.2, .3], to: [1.75, -4.0], do: () => lines('된장, 간장, 고추장. 작은 독은 무엇인지 아무도 말해 주지 않는다.\n열어 봤다가 울 뻔했다. 묵은 젓갈이다.') },
  { id: 'bench', n: '평상', p: [-7.6, -4.2, .2], to: [-7.6, -4.98], do: () => lines('여름에는 여기서 잤다. 지금은 고추가 누워 있던 자리만 빨갛다.') },
  { id: 'gate', n: '대문', p: [-9.9, -5.25, .7], to: [-9.6, -5.25], do: () => lines('어두워지기 전에 들어오라고 했다. 이미 들어왔으니까 지킨 거다.') },
];
/** 마당의 구슬치기. 구르고 부딪히는 것은 phys.js가 셈함 */
async function marbles() {
  const L_ = () => PHYS.bodies.filter(b => b.kind == 'marble' && b.id != 'shoot'); if (F().mar) return lines('구슬은 그대로 두었다. 저녁에 해준이하고 또 할 것이다.');
  hero.x = -4.1; hero.y = -7.0; hero.yaw = 90; hero.yawTo = undefined; hero.do('crouch', { busy: 1 }); bloom(-3.3, -6.95, 0, 3.2); shot([-3.5, -9.6, 1.5], [-3.45, -6.95, -.2], 26); await lines('흙바닥에 구슬이 흩어져 있다. 어제 해준이하고 하다 만 것이다.\n엄지로 하나를 튕긴다.'); let hit = 0, k = 0;
  for (; ;) {
    const i = await choose(['살살 튕기기', '세게 튕기기', '그만하기']); if (i == 2) break; const T = L_().sort((a, b) => Math.hypot(a.x - hero.x, a.y - hero.y) - Math.hypot(b.x - hero.x, b.y - hero.y))[0]; if (!T) break;
    const was = L_().map(b => [b, b.x, b.y]), x = hero.x + .3, y = hero.y + .02, a = Math.atan2(T.y - y, T.x - x) + rnd(-.05, .05), v = i ? 2.9 : 1.7, s = PHYS.loose('shoot', 'marble', x, y, 0, [Math.cos(a) * v, Math.sin(a) * v, .1]); sfx('click', .3);
    await wait(500); for (let q = 0; q < 24 && Math.hypot(s.vx, s.vy) > .12; q++) await wait(100); await wait(500); const n = was.filter(([b, x0, y0]) => Math.hypot(b.x - x0, b.y - y0) > .03).length; hit += n;
    await lines(n > 1 ? '딱. 하나가 맞고, 그것이 또 하나를 밀었다.' : n ? '딱. 하나가 맞고 또르르 달아난다.' : i ? '너무 셌다. 구슬이 저 혼자 멀리 굴러갔다.' : '닿을 듯 말 듯 하다가 멎었다.'); if (++k > 5) { await lines('엄지손톱이 얼얼하다.'); break; }
  }
  take('shoot'); await lines(hit > 2 ? '이만하면 잘했다. 해준이가 보았으면 반은 제 것이라고 우겼을 것이다.' : '해준이가 깨면 같이 해야겠다. 혼자 하면 이겨도 재미가 없다.'); F().mar = 1; hero.do('idle'); follow();
}
async function two1() {
  day86(1); weather('leaf'); P.kid.show(-9.3, -5.25, 90); P.mom.show(-.1, .78, 180, 'cook'); P.dad.show(6.35, 1.24, 0, 'plane'); P.bro.show(-4.2, .40, 0, 'sleep'); life(P.mom, MOM); life(P.dad, DAD);
  camJump(); mus('child', .6);
  const shout = async () => { if (!F().wash) { await chat(P.mom, '어머니: 손! 손부터 씻고 와. 온 동네 흙을 다 묻혀 왔네.'); return 1; } };
  acts([...HOUSE86(),
    { id: 'tap', n: '수돗가', p: [-2.4, -3.75, .4], to: [-2.4, -4.66], pri: .1, do: async () => {
      if (F().wash) return lines('또 씻을 필요는 없다. 한 번이면 된다. 어머니도 거기까지는 모른다.');
      hero.do('wash', { tool: 0 }); sfx('dish', .5); await wait(1800); await lines('물이 차서 손가락이 빨개졌다.'); sfx('sigh'); await wait(900); await lines('부엌에서 후, 하고 긴 소리가 난다.\n풍선에서 바람 빠지는 소리 같다.'); F().wash = 1; clue('sigh'); } },
    { id: 'mom', n: '어머니', p: () => [P.mom.x, P.mom.y, P.mom.act == 'floor' ? .9 : 1.45], r: 1.05, pri: .3, acts: () => {
      if (!F().wash) return { '말 걸기': shout };
      if (!F().ask) return { '말 걸기': async () => { await chat(P.mom, '해인: 엄마, 왜 후 해?', '어머니: 후는 무슨 후. 숨 쉰 거야, 숨.', '어머니: 너 마침 잘 왔다. 아버지 점심이 늦었어. 빨랫줄에 보자기 있지? 그거 좀 걷어 와.', '해인: 손 안 닿는데.', '어머니: 닿는 데까지 해 봐. 안 닿으면 머리를 쓰고.'); F().ask = 1; } };
      if (got('cloth')) return { '보자기 드리기': giveCloth };
      return { '말 걸기': () => chat(P.mom, F().tried ? '해인: 엄마, 진짜 안 닿아.' : '해인: 보자기 어디 있다고?', F().tried ? '어머니: 아버지 공장에 디딤상자 있잖아. 톱 옆에는 가지 말고. 가지 말라면 가지 마!' : '어머니: 마당 빨랫줄에. 눈은 뒀다 뭐 하니.'), ...(S.pocket.length ? { '보여 주기': () => showTo({ gam: () => chat(P.mom, '어머니: 떫어, 그거. 며칠 뒀다 먹어. 아버지는 그새를 못 참고 드시더라. 땡감인 줄 알면서도.'), stool: () => chat(P.mom, '어머니: 그걸 여기까지 들고 왔어? 빨랫줄 밑에 놔야지.'), ledger: () => { }, other: () => chat(P.mom, '어머니: 그래, 예쁘다. 엄마 지금 바빠.') }) } : {}) };
    } },
    { id: 'bro', n: '해준', p: () => [P.bro.x, P.bro.y + .6, .35], to: [-3.4, -.3], r: 1.2, do: () => lines('해준이가 낮잠을 잔다. 입을 벌리고 잔다. 깨우면 혼난다.', async () => { hero.do('crouch'); await wait(700); }, '볼을 한 번만 눌러 보았다. 깨지 않았다. 한 번 더 눌렀다.') },
    { id: 'book', n: '빨간 공책', p: [-.98, -.05, .35], to: [-1.0, -.62], when: () => P.mom.act != 'floor' || P.mom.moving, do: () => lines('숫자가 잔뜩 있다. 어머니가 연필로 줄을 긋고, 그 위에 또 긋는다.\n아는 글자만 읽어 본다. 쌀. 해인이. 바지.') },
    { id: 'radio', n: '라디오', p: [-6.95, 1.2, .75], to: [-6.5, .75], do: async () => { sfx('click'); amb({ ...ambNow, radio: .55 }); await lines('사람들이 웃는 소리가 나온다. 왜 웃는지는 몰라도 같이 웃는다.', '해인: 라디오 안에 사람이 있어?', '어머니: 있지! 아주 쪼끄만 사람들!', '부엌에서 어떻게 들었을까.'); } },
    { id: 'line', n: '빨랫줄의 보자기', p: [3.1, -6.2, 1.1], to: [3.1, -6.6], r: 1.1, pri: .2, when: () => !F().cloth, do: async () => {
      if (!F().ask) return lines('어머니 보자기가 말라 간다. 바람이 불 때마다 배가 불룩해진다.');
      if (!got('stool')) { hero.do('up'); await wait(1300); F().tried = 1; return lines('까치발을 했다. 폴짝 뛰었다. 손가락 하나만큼 모자란다.', '무언가 밟고 올라설 것이 있어야 한다.'); }
      hero.drop(); lose('stool'); hero.x = 3.1; hero.y = -5.98; put('stool', 'stool', 3.1, -5.98, -.25); sfx('wood', .7); hero.yaw = 0; hero.yawTo = undefined; hero.keep = 1; hero.do('onstool'); shot([3.7, -9.3, 1.2], [3.1, -6, .75], 28); await wait(1400);
      take('cloth'); sfx('soft'); F().cloth = 1; await lines('닿았다.\n보자기에서 볕 냄새가 난다.'); await photo('처음으로 빨랫줄에 닿은 날'); clue('cloth'); give('cloth', 1); hero.keep = 0; hero.y = -5.62; follow(); } },
    { id: 'st', n: '디딤상자', p: [4.3, -1.35, .1], r: .8, when: () => !F().st, do: async () => { if (!F().tried) return lines('아버지가 높은 데를 볼 때 밟는 상자다. 지금은 필요 없다.'); await grab(.3); F().st = 1; take('stool'); give('stool'); hero.hold(model('i_stool', true), 'both', [0, -.30, -.14]); await lines('끙. 생각보다 무겁다. 두 팔로 안았다.'); } },
    { id: 'dad', n: '아버지', p: () => [P.dad.x, P.dad.y, 1.3], to: () => 0, r: 1.5, do: () => chat(P.dad, F().st ? '아버지: 어디 쓰게.' : '아버지: 왔냐.', F().st ? '해인: 엄마 심부름!' : '해인: 네.', F().st ? '아버지: ……발밑 봐라.' : '아버지는 나를 보고도 손을 멈추지 않는다.') },
    { id: 'mar', n: '구슬', p: [-3.3, -7.0, .0], to: [-4.1, -7.0], r: .9, pri: .1, do: marbles },
    { id: 'saw', n: '톱 기계', p: [4.4, .5, .4], to: [4.4, -.5], do: () => lines('멀리서만 본다. 소리가 배 속까지 온다.') },
  ]);
  async function giveCloth() {
    halt(P.mom); lose('cloth'); await P.mom.go(-.1, .78); P.mom.yawTo = 180; take('tl_board'); take('tl_knife'); P.mom.do('cook', { tool: 0 }); shot([.9, -2.0, 1.75], [.05, 1.0, .85], 28); hero.look = { x: P.mom.x, y: P.mom.y, h: 1.0 };
    await lines('어머니: 아이고, 땄네? 어떻게 닿았어?', '해인: 상자 밟고.', '어머니: 머리 썼네. 우리 해인이.'); put('lunch', 'bundle', .3, 1.12, .71); sfx('soft');
    await lines('어머니가 도시락을 보자기에 싼다. 벽 하나 너머로 가는데도 꼭 싼다.\n귀 두 개를 묶고, 잘 묶였는지 한 번 더 당겨 본다.', '어머니: 흔들지 말고. 뛰지 말고. 톱 옆에 가지 말고.', '해인: 하나만 말해.', '어머니: 다 하나야. 그게 다 하나야.'); hero.look = null; take('lunch'); give('bundle'); hero.hold(model('i_bundle', true), 'both', [0, -.31, -.12]); follow(); F().go = 1; life(P.mom, MOM);
  }
  for (const a of ACT) if (typeof a.to == 'function') delete a.to;
  HINTS = [[() => F().wash, '엄마가 손 씻으라고 했잖아. 마당 수돗가.'], [() => F().ask, '엄마한테 말 걸어 봐. 부엌에 계시지.'], [() => F().tried, '보자기는 빨랫줄에 있었어. 마당 앞쪽.'], [() => F().st, '밟고 올라갈 거? 공장에 아버지 상자 있었는데. 문 쪽에.'], [() => F().cloth, '상자 들고 빨랫줄 밑으로 가.'], [() => 0, '보자기 엄마 드려야지.']];
  await dark(0); await lines('1986년 가을. 일곱 살.', '해인: 다녀왔습니다!', '어머니: 왔어? 손 씻고!'); sfx('humwrong', .5); await wait(1500); await lines('벽 너머에서 아버지 콧노래가 들린다. 음이 조금 틀린다.\n아버지는 대답 대신 콧노래를 한다.');
  goal('손 씻기', '마당 수돗가'); await did(() => F().wash);
  goal('어머니께 가기', '부엌'); await did(() => F().ask);
  goal('빨랫줄의 보자기 걷기', '마당 오른쪽'); await did(() => F().tried || F().cloth);
  if (!F().cloth) { goal('밟고 올라설 것 찾기', '아버지라면 있을 것이다'); await did(() => F().st); goal('빨랫줄로 돌아가기', '두 팔로 안고'); await did(() => F().cloth); }
  goal('보자기 가져다 드리기', '부엌의 어머니'); await did(() => F().go);
}
async function two2() {
  day86(2); weather('leaf'); P.mom.show(-.1, .78, 180, 'cook'); P.dad.show(6.35, 1.24, 0, 'plane'); P.bro.show(-4.2, .40, 0, 'sleep'); life(P.mom, MOM); life(P.dad, DAD); P.kid.show(1.1, -.2, 90); P.kid.hold(model('i_bundle', true), 'both', [0, -.31, -.12]);
  const ear = model('i_pencil', true); ear.scale.setScalar(1 / P.dad.sc); ear.position.set(-.158, -.02, .16); ear.rotation.set(0, .35, Math.PI / 2 + .1); P.dad.B.head.add(ear);
  camJump(); mus('child', .5); await dark(0);
  const look = (k, t) => async () => { if (F().ate && !F().pen) { F()[k] = 1; await grab(.6); } await lines(t); if (F().ate && !F().pen) await lines(['bench', 'rack', 'cans', 'wood'].filter(q => F()['l' + q]).length > 1 ? '여기에도 없다. 그런데 아버지 옆얼굴에 빨간 것이 언뜻 보인 것 같다.' : '연필은 없다.'); };
  acts([...HOUSE86(),
    { id: 'mom', n: '어머니', p: () => [P.mom.x, P.mom.y, P.mom.act == 'floor' ? .9 : 1.45], r: 1.05, pri: .2, acts: () => ({ '말 걸기': () => chat(P.mom, got('bundle') ? '어머니: 식겠다. 얼른 갖다 드려.' : '어머니: 드시든? 남기진 않으시고?', got('bundle') ? '해인: 가고 있어.' : '해인: 거기 놔라, 그랬어.', ...(got('bundle') ? [] : ['어머니: 그 양반은 고맙다는 말을 톱밥으로 하지.'])), ...(S.pocket.length ? { '보여 주기': () => showTo({ sawdust: () => chat(P.mom, '어머니: 어머, 주머니에 다 넣어 왔어? 온 데 톱밥이네. 털면…… 아니다. 놔둬라.'), block: () => chat(P.mom, '어머니가 나무토막을 볼에 대 본다.', '어머니: 가시 하나 없네. 이런 거 깎을 시간은 있고.', '그러면서 돌려주기 전에 한 번 더 만져 본다.'), gam: () => chat(P.mom, '어머니: 떫어. 며칠 뒀다 먹어.'), bundle: () => chat(P.mom, '어머니: 그걸 나를 왜 줘. 아버지 드려야지.'), other: () => chat(P.mom, '어머니: 그래, 예쁘다.') }) } : {}) }) },
    { id: 'dad', n: '아버지', p: () => [P.dad.x, P.dad.y, 1.3], r: 1.6, pri: .3, acts: () => {
      if (got('bundle')) return { '도시락 드리기': lunch };
      const o = { '왜 의자 만들어?': () => chat(P.dad, '해인: 아버지, 왜 의자 만들어?', '아버지: 앉으라고.', '해인: 누가?', '아버지: ……사는 사람이.') };
      if (F().ate && !F().pen && ['lbench', 'lrack', 'lcans', 'lwood'].filter(k => F()[k]).length > 1) return { '아버지 귀 뒤를 보기': pencil, ...o };
      if (F().ate && !F().pen) o['연필 어디 있었어?'] = () => chat(P.dad, '아버지: 방금까지 썼는데.', '아버지는 방금까지, 라는 말을 하루에 열 번쯤 한다.');
      if (S.pocket.length) o['보여 주기'] = () => showTo({ gam: async () => { await chat(P.dad, '아버지가 감을 받아서 껍질째 한 입 문다.\n얼굴이 조금도 변하지 않는다.', '해인: 안 떫어?', '아버지: ……달다.', '떫은 거다. 입이 안 벌어지는 것을 보면 안다.'); lose('gam'); }, block: () => chat(P.dad, '아버지: 네 거다.'), sawdust: () => chat(P.dad, '아버지: 먹지 마라.'), other: () => chat(P.dad, '아버지: 그래.') });
      return o; } },
    { id: 'lb', n: '작업대', p: [6.7, .7, .4], to: [6.6, .22], do: look('lbench', '대패와 깎다 만 나무. 대패 밑에서 나무가 리본처럼 말려 나온다.') },
    { id: 'lr', n: '걸어 둔 연장', p: [6.2, 1.6, 1.0], to: [5.45, 1.3], do: look('lrack', '손잡이마다 아버지 손 모양으로 닳아 있다.\n내 손을 대 보면 손가락이 남는다.') },
    { id: 'lc', n: '깡통', p: [8.35, 1.4, .1], to: [7.3, 1.35], do: async () => { if (!F().can) { F().can = 1; F().lcans = F().ate; halt(P.dad); await grab(.4); P.dad.do('idle').face_(hero.x, hero.y); await lines('신너 냄새. 코가 싸하고 머리가 띵한데, 나는 이 냄새가 아버지 냄새인 줄 안다.', '아버지: 그건 안 돼.', '아버지가 처음으로 손을 멈췄다. 톱도 멈췄다.'); life(P.dad, DAD); } else await look('lcans', '만지지 않고 옆에서만 본다.')(); } },
    { id: 'lw', n: '세워 둔 널', p: [3.25, 1.5, .8], to: [3.75, 1.2], when: () => !F().ring, do: look('lwood', '나무마다 냄새가 다르다. 제일 붉은 것이 제일 비싸다고 했다. 그 나무 앞에서는 아버지도 살살 걷는다.') },
    { id: 'ph', n: '전화', p: [3.35, 1.3, .5], to: [3.5, .85], when: () => !F().ring, do: () => F().rang ? lines('전화는 이제 울리지 않는다. 그런데도 아버지가 자꾸 이쪽을 본다.') : lines('까만 전화. 나는 받으면 안 된다. 울리면 아버지가 뛰어간다.') },
    { id: 'dust', n: '톱밥 더미', p: [6.5, -.4, -.2], r: .9, acts: () => F().dust ? { '만지기': () => lines('눈처럼 쌓였다. 만지면 따뜻하다.') } : { '만지기': () => lines('눈처럼 쌓였다. 만지면 따뜻하다.'), '주머니에 담기': async () => { hero.do('crouch', { busy: 1 }); await wait(1300); F().dust = 1; give('sawdust'); await lines('주머니에 가득 넣었다. 집에 가서 해준이한테 눈이라고 할 거다.'); } } },
    { id: 'chair', n: '새 의자', p: [7.75, .9, .3], to: [7.3, .3], r: 1.1, do: sit },
  ]);
  async function lunch() {
    const g = P.dad; halt(g); await g.go(6.35, 1.31); g.do('idle'); lose('bundle'); hero.drop(); hero.keep = 1; hero.x = 7.28; hero.y = .92; hero.yaw = -75; hero.yawTo = undefined; hero.do('reach', { h: .95, both: 1 }); g.yawTo = 38; g.look = { x: 7.2, y: .8, h: .95 }; put('bundle', 'bundle', 6.47, .90, .355); sfx('wood', .5); shot([6.5, -3.2, 1.55], [6.72, .9, .66], 25); bloom(6.45, 1.04, .5, 2.4);
    await lines('해인: 아버지, 점심.', '아버지: 거기 놔라.', '아버지는 손을 바지에 두 번 닦고 매듭을 푼다.\n어머니가 묶은 매듭은 아버지만 한 번에 푼다.', async () => { put('bundle', 'dosi1', 6.47, .90, .355, 0, 1.25); sfx('soft'); hero.do('idle'); g.do('reach', { h: .82 }); const e = new THREE.Group(), c = model('i_chops', true), y = model('i_fried', true), q = V3(.56, .50, -.66).normalize(), z = V3(-q.x, 0, q.z); z.addScaledVector(q, -z.dot(q)).normalize(); y.scale.set(.8, .46, 1); y.position.set(0, .118, -.012); e.add(c, y); g.hold(e, 'R', TOOLS.PIN); e.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(q.clone().cross(z), q, z)); }, '계란이 하나 들어 있다. 아버지는 그걸 반으로 갈라 한쪽을 내민다.');
    const i = await choose(['받아먹기', '아버지 다 드세요']); await lines(...(i ? ['해인: 아버지 다 드세요.', '아버지: ……먹어라.', '두 번 말하는 법이 없는 분이 두 번 내밀었다.'] : ['노른자가 있는 쪽이다. 아버지는 늘 흰자만 있는 쪽을 드신다.\n그게 더 맛있어서 그러시는 줄 알았다.']));
    g.drop(); g.do('idle'); await lines('아버지: 연필 못 봤냐.', '해인: 무슨 연필?', '아버지: 빨간 거. 방금까지 썼는데.'); F().ate = 1; hero.keep = 0; g.look = null; follow(); life(g, DAD);
  }
  async function pencil() {
    halt(P.dad); const g = P.dad; g.x = 6.35; g.y = 1.31; g.do('idle').yawTo = 28; hero.keep = 1; hero.x = 5.82; hero.y = 1.2; hero.yawTo = 48; await wait(400); hero.do('point'); g.look = { x: 5.7, y: .5, h: 1.1 }; close(g, 3.0, -.5); C.fix.t.x -= .18; C.fix.t.z -= .16; await wait(900); await lines('해인: 여기 있네!', '귀 뒤에 꽂혀 있다. 연필은 처음부터 거기 있었다.'); g.smile = 1; ear.removeFromParent(); await photo('아버지 귀 뒤의 연필'); clue('pencil');
    await lines('아버지가 소리를 내서 웃는다. 짧게, 한 번.\n나는 그 소리가 톱 소리보다 좋다.', '아버지는 주머니에서 무언가를 꺼내 내 손에 쥐여 준다.'); await inspectClue('block', { take: '받기' }); clue('block'); give('block', 1); F().pen = 1; g.smile = .3; g.look = null; hero.keep = 0; follow(); life(g, DAD); }
  async function sit() {
    hero.keep = 1; hero.x = 7.75; hero.y = 1.02; hero.yaw = -8; hero.yawTo = undefined; hero.do('sit', { gz: -.25, seat: .367, swing: 1 }); sfx('chair', .7); shot([7.3, -2.9, 1.0], [7.7, 1, .35], 27); await wait(900);
    await lines('앉아 보니 발이 닿지 않는다.', '아버지: 그건 남의 거다. 내려와라.', '아버지는 그렇게 말하고, 내려 주지는 않는다.\n그래서 조금 더 앉아 있었다.'); if (!has('chair')) { await photo('남의 의자'); await inspectClue('chair', { take: '기억하기' }); clue('chair'); }
    hero.keep = 0; hero.x = 7.2; hero.y = -.1; hero.do('idle'); follow(); F().sat = 1; }
  HINTS = [[() => F().ate, '도시락 식어. 마루 오른쪽 문이 공장이야.'], [() => F().pen, '아버지 연필은 늘 못 찾는 데 있었지. 몇 군데 보고 나서 아버지를 잘 봐.'], [() => F().dust && F().sat, '톱밥 주머니에 넣어 온 거 형이지? 나 그거 진짜 눈인 줄 알았어. 새 의자에도 앉아 봤잖아.'], [() => F().rang, '전화 울린다.'], [() => 0, '이제 집에 가야지. 나 깼겠다.']];
  goal('아버지께 도시락 가져가기', '마루 오른쪽 문 너머'); await lines('벽 너머에서 위이잉, 하고 톱이 노래한다.'); await did(() => F().ate);
  goal('아버지 연필 찾기', '공장 안을 살펴보기'); await did(() => F().pen);
  goal('공장 구경하기', '톱밥과 새 의자'); await did(() => F().dust && F().sat);
  busy++; await wait(700); F().ring = 1; halt(P.dad); sfx('ring'); goal(''); hero.stop(); await lines('따르릉. 아버지가 대패를 놓는다.'); busy++; shot([4.4, -3.6, 1.7], [3.9, .8, .6], 30); await P.dad.go(3.42, .9); P.dad.yawTo = 180; P.dad.do('phone'); hero.look = { x: 3.4, y: .9, h: 1.3 }; await wait(600);
  await lines('아버지: 예. ……예. 다음 주요.', '아버지: 지난번에도 다음 주라고 하셔서. ……예. 알겠습니다.', '아버지: 애들 엄마한테는 말해 놨습니다.', '아버지는 전화를 끊고도 한참 손을 떼지 않는다.'); clue('phone');
  P.dad.do('idle').face_(hero.x, hero.y); await lines('해인: 누구야?', '아버지: ……의자 사는 사람.', '아버지: 들어가 봐라. 엄마한테는 전화 왔다고 하지 말고.'); hero.look = null; F().ring = 0; F().rang = 1; busy -= 2; follow(); life(P.dad, DAD);
  goal('집으로 돌아가기', '해준이가 깼을 것이다'); await did(() => !['factory', 'yard'].includes(region(hero.x, hero.y)) || region(hero.x, hero.y) == 'yard' && hero.x < 1); await dark(1);
}
const BAP4 = [[-.69, -.27, 180], [-.81, .17, 0], [-.39, -.02, -90], [-1.11, -.11, 90]];
async function two3() {
  day86(3); give('sawdust', 1); P.mom.show(-.1, .78, 180, 'cook'); P.bro.show(-7.7, -.5, 0, 'idle'); P.dad.show(6.35, 1.24, 0, 'plane'); life(P.mom, [[-.1, .78, 180, 'cook', {}, 14], [.95, .72, 180, 'reach', { h: 1 }, 3]]); life(P.bro, [[-7.7, -.5, 20, 'idle', {}, 5], [-8.5, .3, 180, 'crouch', { busy: 1 }, 7], [-7.5, .1, -60, 'cheer', {}, 2]]); lamps({ maru: 4, factory: 6 });
  P.kid.show(1.6, -.5, -90); P.bro.speed = 1.3; camJump(); mus('child', .5); await dark(0); let n = 0;
  acts([...HOUSE86(),
    { id: 'bro', n: '해준', p: () => [P.bro.x, P.bro.y, .9], r: 1.1, pri: .3, acts: () => got('sawdust') ? { '눈이라고 하기': snow, '말 걸기': () => chat(P.bro, '해준: 형아 어디 갔다 왔어?', '해인: 비밀.', '해준: 나도 비밀!') } : { '말 걸기': () => chat(P.bro, '해준: 눈 또 줘.', '해인: 다 녹았어.', '해준: 주머니 봐 봐.') } },
    { id: 'mom', n: '어머니', p: () => [P.mom.x, P.mom.y, 1.45], r: 1.05, pri: .3, acts: () => F().snow && !F().tall ? { '부르셨어요?': measure } : F().tall && !F().sp ? { '도와 드리기': spoons } : { '말 걸기': () => chat(P.mom, F().called ? '어머니: 숟가락 놨어?' : '어머니: 해준이 깼더라. 가서 좀 봐 줘.', F().called ? '해인: 놓고 있어.' : '해인: 네.'), ...(got('block') || got('gam') ? { '보여 주기': () => showTo({ block: () => chat(P.mom, '어머니: 가시 하나 없네. 이런 거 깎을 시간은 있고.'), other: () => chat(P.mom, '어머니: 저녁 다 됐는데 뭘 자꾸 꺼내.') }) } : {}), ...(F().told ? {} : { '전화 왔었다고 말하기': async () => { F().told = 1; await chat(P.mom, '해인: 엄마, 공장에 전화 왔었어.', '어머니의 손이 멈춘다.', '어머니: ……뭐라시던?', '해인: 다음 주래.', async () => { sfx('sigh'); await wait(1300); }, '어머니: 그래. 가서 놀아.', '말하지 말라고 했는데 말해 버렸다.\n말하고 나니 배가 조금 아프다.'); } }) } },
    { id: 'tb', n: '밥상', p: [-.75, -.05, .35], to: [-.75, -.62], r: 1.0, pri: .1, when: () => got('spoons'), do: lay },
    { id: 'dad', n: '아버지', p: () => [P.dad.x, P.dad.y, 1.3], r: 1.6, do: () => F().called == 2 ? (async () => { const g = P.dad; halt(g); g.do('idle'); hero.stop(); hero.keep = 1; hero.x = 7.28; hero.y = .92; hero.yaw = -75; hero.yawTo = undefined; g.yawTo = 38; g.look = { x: 7.2, y: .8, h: .95 }; shot([6.5, -3.2, 1.55], [6.72, .9, .8], 25); await lines('해인: 아버지, 저녁!', '아버지: ……가자.'); g.look = null; hero.keep = 0; follow(); F().dad = 1; })() : chat(P.dad, '아버지: 들어가 있어라. 하나만 더 하고.', '아버지의 하나는 늘 세 개쯤 된다.') },
    { id: 'radio', n: '라디오', p: [-6.95, 1.2, .75], to: [-6.5, .75], do: () => lines('밤에 틀 거다. 아직 밤이 아니다.') },
  ]);
  async function snow() {
    halt(P.bro); P.bro.do('idle').face_(hero.x, hero.y); hero.face_(P.bro.x, P.bro.y); await lines('해인: 해준아, 눈 온다.', '해준: 어디?'); hero.keep = 1; hero.x = -8.35; hero.y = P.bro.y = -.45; P.bro.x = -7.62; hero.yawTo = 25; P.bro.yawTo = -20; hero.do('cheer'); lose('sawdust'); shot([-7.7, -4.1, 1.35], [-7.98, -.45, .72], 27); bloom(-8, .3, .9, 3.2); const D = []; for (let i = 0; i < 26; i++) { const o = model('i_sawdust', true); o.scale.setScalar(rnd(.18, .38)); o.position.set((hero.x + P.bro.x) / 2 + rnd(-.45, .45), (hero.y + P.bro.y) / 2 + rnd(-.3, .3), rnd(1.1, 2.1)); scene.add(o); D.push(o); }
    const f = dt => D.forEach((o, i) => { o.position.z = Math.max(.01, o.position.z - dt * .42); o.position.x += Math.sin(playTime + i + performance.now() / 400) * dt * .1; }); every.push(f); P.bro.do('cheer'); P.bro.smile = 1; await wait(1300);
    await lines('해준: 와아!', '해준이는 입을 벌리고 눈을 맞는다. 맛이 이상하다고 하면서도 계속 벌리고 있다.'); await photo('방 안에 눈 온 날'); clue('sawdust'); M().sawdust = 1; await lines('해준: 안 차가워!', '해인: 가을 눈이라 그래.'); every = every.filter(q => q != f); D.forEach(o => o.removeFromParent()); put('dust', 'sawdust', P.bro.x, P.bro.y - .42, .004, 0, 1.6); hero.keep = 0; follow(); P.bro.do('idle'); P.bro.smile = .6; F().snow = 1; await lines('어머니: 해인아! 이리 와서 서 봐!'); life(P.bro, [[-7.62, -.45, 0, 'crouch', { busy: 1 }, 8], [-8.5, .3, 180, 'idle', {}, 4]]);
  }
  async function measure() {
    halt(P.mom); await lines('어머니: 가만있어 봐. 키 재게.'); busy++; P.mom.go(1.72, -.32); await hero.go(2.32, -.28); await until(() => !P.mom.moving); hero.yaw = -90; hero.yawTo = undefined; hero.keep = 1; hero.do('tall'); P.mom.yawTo = 90; P.mom.do('measure'); shot([1.6, -3.6, 1.35], [2.2, -.3, .75], 25); sfx('write'); await wait(900);
    const i = await choose(['가만히 서 있기', '까치발 하기']); if (i) { hero.do('up'); await wait(500); await lines('어머니: 까치발 하지 말고!'); hero.do('tall'); }
    sfx('write'); await lines('정수리에 책이 닿고, 문기둥에 칼이 사각사각 지나간다.', '어머니: 아이고, 그새 또 컸네. 어제 산 바지도 금방 짧아지겠네.', '기뻐하는 것 같기도 하고, 걱정하는 것 같기도 하다.\n어머니 얼굴에는 늘 두 개가 같이 있다.'); await photo('또 컸네'); hero.keep = 0; busy--; follow(); F().tall = 1; life(P.mom, [[-.1, .78, 180, 'cook', {}, 14], [.95, .72, 180, 'reach', { h: 1 }, 3]]); }
  async function spoons() { await chat(P.mom, '어머니: 상 좀 봐 줘. 숟가락 놓고.'); give('spoons'); F().sp = 1; F().called = 1; }
  async function lay() {
    shot([-.55, -2.7, 2.75], [-.85, -.02, .2], 27); hero.keep = 1; hero.x = -1.75; hero.y = -.42; hero.yaw = 110; hero.yawTo = undefined; hero.do('crouch'); take('ledger'); bloom(-.75, 0, .2, 1.9); const at = [['sp0', -.41, .10, 90], ['sp1', -.905, .137, 180], ['sp2', -1.10, -.19, -90], ['sp2', -.57, -.24, 0]]; const seats = ['문 쪽, 바람 드는 자리', '부엌에서 제일 가까운 자리', '벽 쪽, 따뜻한 자리', '문에서 먼 앞자리'], q = [['노란 숟가락. 아버지 것이다.', 0, '아버지는 늘 문 쪽에 앉아 들어오는 바람을 막는다.'], ['긴 숟가락. 어머니 것이다.', 1, '어머니는 부엌에서 제일 가까운 자리에 앉는다. 밥을 먹다가도 네 번은 일어나니까.'], ['작은 숟가락. 해준이 것이다.', 2, '해준이는 벽 쪽 따뜻한 자리에 앉는다.']]; const gone = [], chop = i => { const a = rad(at[i][3]); put('c' + i, 'chops', at[i][1] + Math.cos(a) * .055, at[i][2] + Math.sin(a) * .055, .302, at[i][3]); };
    for (const [t, a, r] of q) { await lines(t); for (; ;) { const i = await choose(seats, { gone, ask: '어디에 놓을까' }); if (i == a) { gone.push(i); sfx('dish', .5); put('s' + i, at[i][0], at[i][1], at[i][2], .302, at[i][3]); chop(i); hero.do('crouch', { busy: 1 }); await lines(r); break; } sfx('no', .4); await lines(['거기는 바람이 든다. 거기 앉는 사람은 정해져 있다.', '거기는 자꾸 일어나는 사람 자리다.', '거기는 제일 어린 사람 자리다.', '거기는 내 자리다.'][i]); } }
    put('s3', 'sp2', at[3][1], at[3][2], .302, 0); chop(3); sfx('dish', .5); await lines('남은 하나는 내 것이다. 네 개가 다 제자리에 있다.'); lose('spoons'); clue('spoons'); await wait(500); bapsang(BAP4); sfx('dish', .5); await lines('어머니가 밥과 국을 푸고, 가운데에 반찬을 놓는다.\n김치, 무나물, 멸치, 콩자반. 고등어는 한 마리다.'); hero.keep = 0; follow(); F().laid = 1; F().called = 2; }
  HINTS = [[() => F().snow, '나 아이방에 있었어. 톱밥 눈, 기억나?'], [() => F().tall, '엄마가 형 부르셨잖아. 키 재자고.'], [() => F().sp, '엄마 상 차리는 거 도와 드려.'], [() => F().laid, '숟가락은 밥상에. 아버지가 어디 앉으셨더라.'], [() => 0, '아버지 저녁 드시라고 해. 공장에 계셔.']];
  goal('해준이한테 눈 보여 주기', '아이방'); await did(() => F().snow); goal('어머니께 가기', '마루'); await did(() => F().tall); goal('저녁상 돕기', '어머니께 말 걸기'); await did(() => F().sp); goal('숟가락 놓기', '마루의 밥상'); await did(() => F().laid); goal('아버지 부르기', '공장'); await did(() => F().dad);
  await dark(1); for (const w of [P.mom, P.dad, P.bro]) halt(w); acts([]); goal(''); mood('night', 1); CLOCK.at(20, 40); lamps({ maru: 9 }); ambFn = null; amb({ clock: .5, night: .25 });
  for (let i = 0; i < 4; i++) { take('s' + i); take('c' + i); } const SEAT4 = [[hero, -.75, -.72, 180, [-.69, -.27]], [P.mom, -.75, .62, 0, [-.81, .17]], [P.dad, .02, -.02, -90, [-.39, -.02], 'spoon_y'], [P.bro, -1.52, -.02, 90, [-1.11, -.11]]];
  hero.lock = 1; bapsang(BAP4); SEAT4.forEach(([w, x, y, a, b, sp]) => { w.show(x, y, a, 'floor', { eat: 1, bowl: b, spoon: sp }); }); shot([.3, -4.2, 2.15], [-.75, 0, .55], 26); C.p.copy(C.fix.p); C.t.copy(C.fix.t); paper(0); U.all.value = 1; await dark(0);
  await lines('밥그릇 부딪히는 소리만 난다.', '해준: 오늘 눈 왔어!', '어머니: 그래? 많이 왔어?', '해준: 방에만 왔어.', '아버지가 내 주머니를 본다. 나는 밥을 본다.'); P.dad.smile = 1; await photo('네 식구 저녁'); P.dad.smile = .2;
  await lines('어머니: ……오늘 연락 왔어요?', F().told ? '아버지가 나를 본다. 나는 국만 본다.' : '아버지: ……왔어.', '아버지: 다음 주에 준대.', '어머니: 지난주에도 다음 주라며.', '아버지: 애들 앞에서.', '숟가락 소리가 한꺼번에 멎었다.', '어머니: 다 먹었으면 들어가 자. 양치하고.'); await dark(1);
}
// ================================================================ 밤, 벽 너머
async function two4() {
  cast('kid', 'bro', 'mom', 'dad', 'me'); clearStage(); setEra('e86'); mood('night', 1); CLOCK.at(22, 20); lamps({ ai: 1.1, maru: 6 }); paper(0); U.all.value = 1; as(P.kid); extra.set('door', [-7.8, -6.7, -1.6, -1.2]); rebuild();
  put('radio', 'radio', -6.95, 1.2, .597); put('b1', 'blanket', -8.66, .22, 0); put('b2', 'blanket', -7.66, -.42, 0); P.bro.show(-8.66, -.06, 0, 'sleep'); P.kid.show(-7.02, -.4, 0); P.mom.show(-.75, .62, 0, 'floor', { down: 8 }); P.dad.show(.02, -.02, -90, 'floor', { down: 12 }); camJump(); mus(null); amb({ argue: 1.0, clock: .4, night: .15 }); await dark(0);
  let kicks = 0;
  acts([
    { id: 'bro', n: '해준', p: [-8.66, .1, .3], to: [-7.95, .48], r: 1.1, pri: .2, do: async () => { if (F().cover) return lines('해준: ……형아, 톱 소리야?', '해인: 응. 톱 소리야.', '해준이는 그 말을 믿고 눈을 감는다. 믿어 주는 것 같기도 하다.'); hero.do('cover'); sfx('soft'); { const c = put('c1', 'cover', -8.66, -.06, .12, 0, .62); c.userData.cov = { x: 99, y: 99 }; for (let i = 0; i <= 40; i++) { const q = i / 40, e = q * q * (3 - 2 * q); c.scale.y = .62 * lerp(.34, 1, e); c.position.y = -.06 - (1 - c.scale.y / .62) * .50; if (i == 26) { P.bro.do('sleep', { cov: 1 }); c.userData.cov = null; } await wait(30); } } await lines('해준이가 이불을 찼다. 끌어다 목까지 덮어 준다.'); await palm('tap', { n: 6, p: [-8.66, 0, .3], ask: '어머니가 하는 것처럼 다독인다', say: [[.4, '숨소리가 조금 느려진다.'], [.8, '나도 누가 이렇게 해 주면 좋겠다.']] }); await lines( '벽 너머가 커지면 또 찬다. 또 덮어 준다.'); await photo('해준이 이불'); clue('blanket'); F().cover = 1; } },
    { id: 'door', n: '문', p: [-7.25, -1.4, 1.0], to: [-7.00, -1.08], r: 1.0, acts: { '귀 대 보기': async () => { hero.do('listen'); amb({ argue: 1.6, clock: .2 }, .5); await wait(900); await lines('말은 들리지 않는다. 높은 소리와 낮은 소리만 번갈아 지나간다.', '높은 소리는 어머니. 낮은 소리는 아버지.\n낮은 소리가 짧아질수록 높은 소리가 길어진다.'); amb({ argue: 1.0, clock: .4, night: .15 }); F().ear = 1; }, '열어 보기': () => lines('손잡이를 잡았다가 놓았다.\n열면 두 분이 웃으면서 왜 안 자냐고 할 것이다. 그게 더 무섭다.') } },
    { id: 'win', n: '창문', p: [-8.25, 1.45, 1.4], to: [-8.05, 1.05], do: () => lines('감나무가 까맣다. 공장 불은 꺼졌다.\n저 소리는 톱 소리가 아니다.') },
    { id: 'pic', n: '벽에 붙인 그림', p: [-6.75, 1.45, 1.5], to: [-6.5, .75], do: () => lines('네 식구가 손을 잡고 있다. 어두워서 얼굴은 안 보인다. 손만 보인다.') },
    { id: 'radio', n: '라디오', p: [-6.95, 1.2, .75], to: [-6.5, .75], r: 1.0, pri: .1, do: async () => {
      if (!F().cover) return lines('라디오를 틀기 전에 해준이부터 본다. 이불을 또 찼다.');
      hero.do('reach', { h: .75 }); shot([-7.6, -1.9, 1.55], [-6.95, .9, .75], 25); sfx('click'); let s = 0, t0 = 0; const now = () => performance.now() * (FAST.on ? 30 : 1);
      await turn({ from: .05, ask: '라디오를 켠다. 조금씩 돌려 본다', tick(v, d, m) {
        amb({ argue: 1.25 * (1 - v * .8), radio: v * 1.25, clock: .2 }, .25);
        if (s == 0 && v > .28) { s = 1; t0 = now(); m('라디오 소리를 조금 키웠다. 웅웅 소리는 그대로다.\n더 크게.'); }
        if (s == 1 && v > .55 && now() - t0 > 1800) { s = 2; t0 = now(); m('그래도 한마디가 넘어온다.\n"내가 못살아! 아주 그냥!"'); say1('mot'); }
        if (s == 2 && now() - t0 > 4200) { s = 3; m('제일 크게.'); }
        return s == 3 && v > .95; } });
      await lines('이제 라디오 소리만 들린다. 그런데 잠은 오지 않는다.'); F().loud = 1; M().radio = 1; } },
  ]);
  HINTS = [[() => F().cover, '나 그때 안 잤어. 이불 덮어 준 거, 알고 있었어.'], [() => 0, '라디오. 제일 크게.']];
  await lines('밤. 벽 너머에서 웅웅거리는 소리가 난다.\n톱 소리가 아니다.'); goal('해준이 봐 주기', '옆자리'); await did(() => F().cover); goal('저 소리를 가리기', '책상 위의 라디오'); await did(() => F().loud);
  goal(''); acts([]); hero.show(-7.66, -.94, 0, 'sleep', { open: 1, cov: 1 }); put('c2', 'cover', -7.66, -.94, .135, 0, .74); hero.lock = 1; shot([-8.0, -3.4, 2.7], [-8.25, -.1, .15], 27); amb({ argue: .12, radio: .8 }); await wait(1200);
  await lines('이불 속에서 라디오 다이얼 불빛을 본다. 사람들이 웃는다.', '열까지 세면 끝날 거라고 생각한다. 열까지 세고, 다시 하나부터 센다.'); hero.opt = {}; amb({ radio: .5 }, 3); await dark(1, 2200); mus(null); amb({}, 2); await wait(900);
  await lines('언제 잠들었는지 모른다.\n아침에 보면 라디오는 늘 꺼져 있었다.'); clue('off');
}
// ================================================================ 2025, 가계부
async function two5() {
  cast('kid', 'bro', 'mom', 'dad', 'me'); clearStage(); setEra('e25'); mood('snow', 1); lamps({}); paper(0); U.all.value = 1; as(P.me); give('ledger', 1); P.me.show(-7.8, .55, 118); put('radio', 'radio', -7.2, .92, .324); put('clock', 'clock', 1.95, 1.46, 1.7); if (!has('stool')) put('stool', 'stool', 4.6, .2, -.25, 15); if (!has('photo')) put('photo', 'photo', -4.62, -.1, .002, 20);
  camJump(); ambFn = A25; mus('alone', .5); await dark(0); await lines('해인: ……누가 껐지.', '사십 년 만에 처음으로 궁금했다.'); F().w = 1; const seen = {};
  const PG = { '10월 3일': '10월 3일. 쌀. 연탄 스무 장. 해인이 이 빠짐. 지붕에 던짐. 한 번에 안 올라가서 애 아버지가 세 번 던짐.', '10월 14일': '10월 14일. 보일러 고침. 해인이 바지. 두 치 큰 걸로 삼. 금방 또 클 거라서.', '10월 15일': '10월 15일. 애 아버지 품삯 또 밀림. 말하면 싸움 되고 안 하면 속 터짐.\n도시락에 계란 두 개.', '10월 28일': '10월 28일. 품삯 들어옴. 반만. 외상 갚고 고기 반 근. 애들 잘 먹음. 애 아버지 말없이 국만 드심.' };
  acts([
    { id: 'radio', n: '라디오', p: [-7.2, .9, .55], to: [-7.78, .62], do: () => lines('이번에는 내 손으로 껐다. 딸깍.\n그 소리를 어디서 들은 것도 같다.', () => { F().click = 1; }) },
    { id: 'read', n: '앉아서 가계부 펴기', p: [-7.9, -.3, .4], to: [-7.9, -.5], r: .9, pri: .2, do: read },
    { id: 'post', n: '문기둥의 눈금', p: [2.5, -.3, .9], to: [2.18, -.42], r: .8, do: () => lines('일곱 살 눈금 옆에 손을 대 본다.\n그날 저녁의 칼 소리가 난다.') },
    { id: 'sink', n: '싱크대', p: [-.1, 1.1, .8], to: [-.1, .75], do: () => lines('여기서 후, 하고 숨을 쉬어 본다.\n숨 쉰 거라고, 아무도 묻지 않는데 대답한다.') },
    { id: 'stool', n: '작은 상자', p: [4.6, .15, .05], to: [4.6, -.35], when: () => !has('stool'), do: keep('stool', .3) }, { id: 'photo', n: '엎어진 종이', p: [-4.62, -.1, .05], r: .7, when: () => !has('photo'), do: async () => { await grab(.2); await inspectClue('photo', { take: '기억하기' }); clue('photo'); take('photo'); } },
  ]);
  async function read() {
    hero.keep = 1; hero.x = -7.9; hero.y = -.3; hero.yaw = 0; hero.yawTo = undefined; hero.do('floor', { down: 14 }); hero.hold(model('i_ledger_open', true), 'both', [0, -.36, -.08], [-22, 0, 0]); close(hero, 3.3, .3); C.fix.t.z -= .3; await wait(700); await lines('1986년. 시월. 종이가 얇아서 뒷장 글씨가 비친다.');
    while (!has('oct')) { const k = Object.keys(PG), i = await choose(k.map(q => seen[q] ? trf('{0} (읽음)', q) : q), { ask: '어느 날이었을까' }); seen[k[i]] = 1; await led(PG[k[i]]); box.hidden = true; if (k[i] == '10월 15일') { await lines('이날이다. 바지를 산 다음 날. 도시락을 들고 벽을 건너간 날.'); await inspectClue('oct', { take: '기억하기' }); clue('oct'); } else await lines(k[i] == '10월 14일' ? '바지. 그러고 보니 그 바지를 입고 잤다.\n다툰 날은 이날이 아니다. 하지만 가깝다.' : '이날도 아니다.'); }
    await lines('가계부의 한 줄과, 아침이면 꺼져 있던 라디오.\n둘을 나란히 놓아 본다.'); await join('mot'); hero.keep = 0; hero.drop(); follow(); F().sol = 1; }
  HINTS = [[() => 0, '엄마 가계부 가져갔지? 앉아서 그해 시월을 펴 봐.']]; goal('1986년 시월 찾아보기', '아이방에 앉아 가계부 펴기'); await did(() => F().sol); await dark(1);
}
// ================================================================ 뒷면, 어머니의 밤
async function two6() {
  cast('kid', 'bro', 'mom', 'dad', 'me'); clearStage(); setEra('e86'); mood('night', 1); CLOCK.at(22, 35); lamps({ maru: 8, factory: 5, ai: .5 }); paper(0); U.all.value = 1; as(P.mom); P.mom.speed = 1.5; P.mom.slow = 1; P.mom.show(-.75, .62, 0, 'floor', { write: 1, down: 14, lean: 12 }); P.mom.smile = 0; put('ledger', 'ledger_open', -.75, .12, .30); put('radio', 'radio', -6.95, 1.2, .597); put('b1', 'blanket', -8.66, .22, 0); put('b2', 'blanket', -7.66, -.42, 0); put('lunch', 'lunch', .3, 1.14, .71); put('stool', 'stool', 6.42, -.55, -.25, 90); put('c1', 'cover', -8.66, -.06, .12, 0, .62); put('c2', 'cover', -7.66, -.94, .135, 0, .74);
  P.bro.show(-8.66, -.06, 0, 'sleep', { turn: 20, cov: 1 }); P.kid.show(-7.66, -.94, 0, 'sleep', { cov: 1 }); P.dad.show(5.95, -.55, 90, 'crouch', { busy: 1, tool: 'sand' }); extra.set('dz', [5.62, 6.70, -.90, -.22]); extra.set('kb', [-7.86, -7.46, -1.02, .30]); extra.set('bb', [-8.86, -8.46, -.40, .90]); rebuild(); P.dad.smile = .1; put('chairx', 'chair', 8.2, -.7, -.25, -30); mus('back', .65); hero.lock = 1; shot([.2, -3.7, 1.9], [-.75, .4, .6], 26); C.p.copy(C.fix.p); C.t.copy(C.fix.t);
  const open = await card('뒷면', '한숨 앞에 있던 하루', '1986년 가을, 같은 밤'); amb({ clock: .5, radio: .2, night: .2 }); await dark(0, 10); await open();
  await lines('어머니의 손. 연필을 쥐고 있다.\n숫자는 아무리 다시 더해도 모자란다.', '아이 방에서 라디오가 크게 울린다.\n왜 저렇게 크게 틀었는지, 안다.'); hero.lock = 0; follow(); hero.y = .72; hero.do('idle');
  ambFn = (x, y, r) => F().off ? (r == 'factory' ? { night: .35 } : { night: .25, clock: r == 'maru' ? .5 : .25, fridge: .2 }) : { radio: r == 'ai' ? .85 : r == 'an' ? .5 : r == 'maru' ? .22 : .06, night: .2, clock: r == 'maru' ? .4 : .1 };
  acts([
    { id: 'led', n: '가계부', p: [-.75, .12, .4], to: [-.75, .66], r: .8, do: () => lines('밀린 품삯. 밀린 외상. 해인이 바지.\n연필로 줄을 긋고, 고쳐 쓰고, 다시 긋는다.', '달력의 동그라미를 또 옮겨야 한다.') },
    { id: 'cal', n: '달력', p: [-.92, 1.45, 1.45], to: [-.95, .82], do: async () => { hero.do('reach', { h: 1.35 }); sfx('write', .7); CAL.at(1986, 10, { ...CAL.M86, 25: ['OO'] }); await wait(900); await lines('동그라미를 새로 그린다. 꾹 눌러 그린다. 이번에는 움직이지 말라고.'); } },
    { id: 'fr', n: '냉장고', p: [1.08, 1.0, .8], to: [1.08, .72], do: async () => { if (F().egg) return lines('한 알이 남았다. 둘로 나누면 된다. 나는 원래 계란을 안 좋아한다.\n식구들한테는 오래전부터 그렇게 말해 두었다.'); sfx('open', .5); hero.do('reach', { h: .95 }); await wait(500); put('fo', 'fopen', 1.08, .93, 0, 0, 1, true); hero.x = .72; hero.y = .5; hero.yaw = 145; hero.yawTo = undefined; hero.do('reach', { h: .75 }); shot([1.75, -1.7, 1.4], [1.0, .8, .62], 27); await wait(900); await lines('계란이 세 알 있다. 아이들 하나씩, 애 아버지 하나.', '한 알을 집는다. 그리고 잠깐 서 있다가, 한 알을 더 집는다.'); take('fo'); sfx('wood', .5); follow(); F().egg = 1; } },
    { id: 'pan', n: '가스대', p: [-.4, 1.1, .85], to: [-.4, .78], r: 1.0, do: async () => { if (F().fried) return lines('번철을 닦아 걸어 둔다.'); if (!F().egg) return lines('내일 도시락 반찬이 마땅치 않다. 냉장고에 계란이 있을 것이다.'); take('lunch'); put('lunch', 'dosi2', -.02, 1.12, .715, 10); take('lunch'); hero.keep = 1; hero.x = -.36; hero.y = .74; hero.yaw = 200; hero.yawTo = undefined; put('pan', 'pan', -.553, 1.215, .806, 215, .8); hero.do('cook'); sfx('dish', .3); shot([-1.45, -.35, 1.72], [-.42, 1.08, .86], 27); await wait(900); put('f1', 'fried', -.595, 1.185, .828, 0, .75); sfx('soft'); await wait(700); put('f2', 'fried', -.515, 1.25, .828, 60, .75); sfx('soft'); await wait(700); await lines('기름 소리가 라디오 소리에 묻힌다.\n묻히니까 조금 울어도 된다.', '가장자리가 타지 않게 한 번씩 돌려 준다. 그 양반은 탄 것도 말없이 먹으니까.'); await inspectClue('fried', { take: '도시락에 담기' }); clue('fried'); take('f1'); take('f2'); take('pan'); hero.do('cook', { tool: 0 }); put('lunch', 'dosi2', .02, 1.12, .712, 10, 1.2); shot([1.0, -.55, 1.7], [-.04, 1.1, .78], 25); await wait(1700); put('lunch', 'bundle', .02, 1.12, .71); sfx('soft', .5); await wait(1200); put('lunch', 'bundle', .3, 1.12, .71); hero.keep = 0; follow(); F().fried = 1; } },
    { id: 'dad', n: '공장에 앉은 사람', p: [5.95, -.55, .8], to: [7.15, -.45], r: 1.9, pri: .1, do: async () => { if (hero.x < 6.6) await hero.go(7.1, -.5); shot([6.2, -4.4, 1.5], [6.5, -.45, .55], 26); hero.face_(P.dad.x, P.dad.y); await lines('불도 하나만 켜고 쪼그려 앉아 있다. 사과할 말을 찾는 줄 알았더니, 상자 모서리를 갈고 있다.', '낮에 해인이가 밟고 올라간 디딤상자다.\n모서리를 갈고, 손바닥으로 쓸어 보고, 또 간다.', '어머니: ……그만하고 들어와요. 추워.', '아버지: 이것만 하고.', '뒤집어서 무어라 적는다. 불이 어두워 보이지 않는다.'); if (!F().dadphoto) { F().dadphoto = 1; await photo('모서리를 가는 사람'); } follow(); F().dad = 1; } },
    { id: 'radio', n: '라디오', p: [-6.95, 1.2, .75], to: [-6.5, .75], r: 1.0, pri: .1, when: () => !F().off, do: hush },
    { id: 'kid', n: '해인', p: [-7.98, -.35, .3], to: [-6.98, -.42], r: 1.0, pri: .1, do: async () => { if (!F().off) return lines('이불을 뒤집어쓰고 잔다. 눈가가 말라 있다. 먼저 라디오부터.'); hero.do('cover', { up: .08 }); await wait(900); if (F().dust) return lines('숨소리가 고르다.'); put('dust', 'sawdust', -7.42, -.72, .01, 0, .9); await lines('이불을 여미는데 톱밥이 떨어진다. 주머니마다 가득이다.', '벽 하나 건너갔다 온 것이 이렇게 많다.'); const i = await choose(['털어 준다', '그냥 둔다']); await lines(i ? '그냥 둔다. 아까워서.' : '털어 주려고 손을 댔다가 만다. 털면 다 없어질 것 같다. 아까워서.'); await photo('안 털었음'); F().dust = 1; } },
    { id: 'bro', n: '해준', p: [-8.62, .1, .3], to: [-8.25, .95], r: .8, do: () => lines('이불이 목까지 덮여 있다. 제 손으로 이렇게 덮었을 리가 없다.\n일곱 살짜리가 덮어 주고 잔 것이다.') },
  ]);
  async function hush() {
    hero.do('reach', { h: .75 }); shot([-7.9, -2.6, 1.9], [-7.4, .3, .5], 28); let L_ = [], s = 0; const now = () => performance.now() * (FAST.on ? 30 : 1); let woke = 0;
    await turn({ from: .95, ask: '한 번에 끄면 깬다. 아주 천천히 줄인다', tick(v, d, m) {
      ambFn = null; amb({ radio: v * .9, night: .15 }, .2); const t = now(); if (d < 0) L_.push([t, d]); L_ = L_.filter(q => t - q[0] < 450);
      if (L_.reduce((a, q) => a - q[1], 0) > .15) { L_ = []; woke++; sfx('soft', .8); P.kid.opt = { turn: woke % 2 ? 40 : -40 }; m('아이가 뒤척인다. 조금만 더 천천히.'); $('#dial').set(Math.min(.95, v + .16)); return; }
      if (s == 0 && v < .6) { s = 1; m('조금.'); } if (s == 1 && v < .3) { s = 2; m('또 조금.'); } return v < .03; } });
    sfx('click'); F().off = 1; await wait(600); await lines('딸깍.', '조용해지니 아이 숨소리가 들린다. 둘이다. 둘 다 고르다.'); follow(); ambFn = (x, y, r) => r == 'factory' ? { night: .35 } : { night: .25, clock: r == 'maru' ? .5 : .25, fridge: .2 }; }
  HINTS = [[() => F().fried, '엄마가 되어 보는 거야. 내일 도시락부터. 냉장고에 계란 있어.'], [() => F().off, '라디오. 형이 제일 크게 틀어 놨잖아.'], [() => F().dust, '형 이불 좀 봐 줘.'], [() => 0, '아버지는 아직 공장에 계셨을걸.']];
  const g = () => goal('어머니의 밤', [[F().fried, '내일 도시락'], [F().off, '아이 방의 라디오'], [F().dust, '아이들 이불'], [F().dad, '공장의 불빛']].map(([d, t]) => (d ? '*' : '') + t).join('\n')); g(); every.push(g); await did(() => F().fried && F().off && F().dust && F().dad); every = every.filter(f => f != g); goal(''); await dark(1);
  acts([]); ambFn = null; amb({ clock: .55, fridge: .3 }); hero.show(-.1, .72, 0); hero.lock = 1; shot([.35, -2.6, 1.6], [-.05, .7, 1.0], 25); C.p.copy(C.fix.p); C.t.copy(C.fix.t); await dark(0); await lines('빈 부엌. 하고 싶은 말이 있다.');
  await mute([['애쓴 거 안다', () => lines('어머니: 내가 못살아. 아주 그냥.')], ['나도 무서워', () => lines('어머니: 내가 이날 이때까지! 응!', '빈 부엌에서 혼자 말한다. 소리는 작다.')], ['다 그만두고 싶다', async () => { sfx('sigh'); await wait(1800); await lines('말 대신 숨이 나온다.\n아이가 물으면 숨 쉰 거라고 할 것이다.'); }]]);
  await dark(1); await led('10월 15일. (이어서) 해인이 라디오 틀고 잠. 끄고 나옴.\n이불에 톱밥. 안 털었음. 아까워서. 많이 컸음.'); box.hidden = true;
}
// ================================================================ 아무 일도 없던 여름날
async function summer87() {
  cast('kid87', 'bro87', 'mom87', 'dad87'); scene_('e87', 'dusk', { maru: 4 }); const K = P.kid87, B = P.bro87, M_ = P.mom87, D = P.dad87, SU = SUMMER; CLOCK.at(18, 40); for (const w of [K, B, M_]) w.wear = 'bare';
  const FN = SU.fan('fan', 1.20, -.70, -90, { on: 1, wire: [2.62, -.42, .26] }), air = v => amb({ fan: .8, cicada: .55, ...v }), G = { gz: -.25, seat: .25 };
  put('mat', 'mat', .10, -.98, 0); put('melon', 'melon', -1.52, -1.62, .024); put('tray', 'tray', -1.52, -1.62, 0); put('coil', 'coil', 1.10, -1.92, 0);
  as(K); K.show(-.10, -.95, 20); B.show(.36, -.50, 70, 'floor'); M_.show(-.1, .72, 180, 'cook'); K.smile = B.smile = .25; hero.lock = 1; shot([-1.5, -6.6, 1.55], [-.10, -.4, .62], 30); cut(); mus('child', .45);
  const op = await title('', '아무 일도 없던 여름날', '1987년 여름, 저녁'); air(); await op(); const dish = setInterval(() => { if (M_.on && M_.act == 'cook' && !FAST.on) sfx('dish', .22); }, 5200); tmp.push(() => clearInterval(dish));
  await wait(1200); await lines('방학이다. 덥다. 그것 말고는 아무 일도 없다.'); hero.lock = 0; follow(); HINTS = [];
  const both = async (kx, ky, ka, bx, by, ba) => { hero.lock = 1; B.do('idle'); await Promise.all([K.go(kx, ky), B.go(bx, by)]); K.yawTo = ka; B.yawTo = ba; }, back = () => { SU.gape(K, 0); SU.gape(B, 0); K.look = B.look = null; hero.lock = 0; follow(); }, quietKids = () => { K.smile = B.smile = 0; };
  const front = async () => {
    FN.to = 0; await both(.50, -.94, 90, .50, -.46, 90); K.x = .50; K.y = -.94; B.x = .50; B.y = -.46; K.do('squatfan'); B.do('squatfan'); shot([2.75, -1.02, .74], [.62, -.71, .50], 27); await wait(900); let v0 = 0, on = 0; const off = during(dt => { on = Math.max(0, on - dt * 4); SU.gape(K, on > .05 ? .72 + .28 * Math.sin(performance.now() / 45) : 0); });
    $('#stage').classList.add('trem'); await palm('hold', { n: 4, p: [.6, -.9, .5], ask: '선풍기에 대고 소리 내기', say: [[.02, '아'], [.14, '아아'], [.28, '아아아'], [.44, '아아아아'], [.62, '아아아아아'], [.80, '아아아아아아']], tick(v) { if (v > v0) { on = 1; amb({ fan: .8 * (.55 + .45 * Math.sin(performance.now() / 30)), cicada: .4 }, .03); } v0 = v; } }); $('#stage').classList.remove('trem'); off(); air();
    const aah = async (w, l) => { const q = during(() => SU.gape(w, .72 + .28 * Math.sin(performance.now() / 45))); box.classList.add('trem'); await lines(l); box.classList.remove('trem'); q(); SU.gape(w, 0); };
    await aah(K, '해인: 아아아아아.'); await lines('해준: 나도. 나도 할래.'); await aah(B, '해준: 아아아아아.'); K.look = { x: B.x, y: B.y, h: .8 }; await lines('해인: 너는 왜 침이 나와.'); await wait(500); F().fan = 1; back();
  };
  const btn = async () => {
    await both(.72, -1.10, 128, -.10, -1.02, 88); K.do('grip', { low: .92, sp: 30, R: () => FN.o.localToWorld(V3(.054, -.085, .135)), F: [.1, -.5, -1], g: 'soft' }); shot([2.95, -2.75, 1.0], [.74, -.66, .46], 27); await wait(900); let n = 0;
    await palm('tap', { n: 3, p: [1.13, -.76, .10], ask: '회전 단추를 누른다', tick() { sfx('click'); if (n++ < 3) { FN.to = 7; setTimeout(() => FN.to = 0, 260); } } }); await wait(900); await lines('회전 단추가 고장 났다. 바람은 한 사람한테만 온다.'); FN.to = 24; K.do('squatfan'); await wait(700); B.look = { x: K.x, y: K.y, h: .9 }; await lines('해준: 형아만 시원해!'); K.look = { x: B.x, y: B.y, h: .7 }; await lines('해인: 네가 이쪽으로 와.', '해준: 거긴 형아 자리잖아!');
    M_.look = { x: .6, y: -.8, h: .7 }; M_.do('idle'); M_.yawTo = 35; shot([1.9, -3.2, 1.45], [.30, .10, .72], 27); await wait(400); await lines('어머니: 둘 다 끈다!'); K.look = B.look = null; quietKids(); amb({ fan: .95, cicada: .25 }); await wait(3000); M_.look = null; M_.yawTo = 180; M_.do('cook'); air(); F().fan = 1; K.smile = B.smile = .25; back();
  };
  const melon = async () => {
    await both(-1.10, -1.78, 0, -.66, -1.78, 0); await dark(1, 260); take('melon'); put('melon', 'melon', -1.60, -1.80, .024); put('tray', 'tray', -1.60, -1.80, 0); K.show(-1.10, -2.22, 0, 'munch', { ...G, e: 0 }); B.show(-.66, -2.22, 0, 'munch', G); const s = [K, B].map((w, i) => put('sl' + i, 'slice__bite', 0, 0, 0, 0, i ? .78 : .92));
    const off = during(() => [K, B].forEach((w, i) => { if (!w.mun) return; w.root.updateWorldMatrix(true, false); const p = w.root.localToWorld(V3(0, w.mun[0] - .075, w.mun[1] - .020)); s[i].position.copy(p); s[i].rotation.z = rad(w.yaw); })), seeds = [], spit = (w, v, i) => { const id = 'sd' + seeds.length, o = put(id, 'seed', w.x, w.y - .26, .52), q = { x: w.x, y: w.y - .26, z: w.z + .86 * w.sc + .02, vx: rnd(-.12, .12), vy: -(.7 + v * 2.9), vz: 1.0 + v * .9 }; seeds.push(q); sfx('soft', .5); const f = during(dt => { dt *= timeK; if (q.z > -.246) { q.vz -= 6.2 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z = Math.max(-.247, q.z + q.vz * dt); o.rotation.x += 14 * dt; } else { o.rotation.x = 0; f(); } o.position.set(q.x, q.y, q.z); }); };
    shot([.75, -7.0, 1.75], [-.92, -2.7, .18], 27); cut(); await dark(0, 300); K.opt = { ...G }; await wait(2600);
    for (let i = 0; i < 3; i++) { K.opt = { ...G, e: 0 }; const v = await SU.puff({ p: [-1.10, -2.4, .52], ask: '수박씨 뱉기', hold: x => K.opt = { ...G, e: 0, down: -6 * x } }); spit(K, v); await wait(900); if (i < 2) { spit(B, rnd(.15, .75)); await wait(800); K.opt = { ...G }; await wait(1500); } }
    K.look = { x: B.x, y: B.y, h: .6 }; B.look = { x: K.x, y: K.y, h: .8 }; shot([-.55, -4.9, .85], [-.88, -2.1, .42], 24); await lines('해인: 내가 더 멀리 갔어.', '해준: 나는 삼켰어.', '해인: 배 속에서 수박 난다.'); B.look = null; B.opt = { ...G, e: 0 }; await wait(1500); B.look = { x: -.1, y: 1, h: 1.2 }; await lines('해준: ……엄마!', '어머니: 안 나. 형 말 듣지 마.'); await dark(1, 260); off(); for (let i = 0; i < 2; i++) take('sl' + i); K.show(-1.0, -1.35, 0); B.show(-.55, -1.3, 0); await dark(0, 300); F().melon = 1; back();
  };
  const coil = async () => { await hero.go(.98, -1.58); hero.lock = 1; hero.yawTo = 20; hero.do('squatfan'); shot([.40, -2.95, .62], [1.08, -1.90, .05], 20); await wait(900); await lines('재가 떨어지지 않고 동그랗게 남는다. 후 불면 혼난다.'); await wait(900); back(); };
  let lie = 0; acts([
    { id: 'fan', n: '선풍기 앞에 앉기', p: [1.0, -.70, .42], to: [.50, -.94], r: .8, do: front }, { id: 'btn', n: '선풍기 돌리기', p: [1.24, -.98, .12], to: [.80, -1.12], r: .8, do: btn },
    { id: 'melon', n: '수박', p: [-1.52, -1.62, .26], to: [-1.12, -1.40], r: .9, do: melon }, { id: 'coil', n: '모기향', p: [1.10, -1.92, .12], to: [.98, -1.58], r: .7, do: coil }, { id: 'lie', n: '마루에 눕기', p: [.05, -1.0, .08], to: [.05, -1.0], r: .7, pri: .1, do: async () => { lie = 1; } },
  ]); await did(() => lie); acts([]); hero.lock = 1; busy++;
  // ---------- 마루에 눕기, 아버지 ----------
  if (!F().fan) { await both(.05, -1.25, 0, .72, -.62, 90); B.x = .72; B.y = -.72; K.look = { x: 1.2, y: -.7, h: .3 }; let n = 0; B.do('grip', { low: .92, sp: 28, R: () => FN.o.localToWorld(V3(.054, -.085, .125 + .022 * Math.abs(Math.sin(performance.now() / 260)))), F: [.1, -.5, -1], g: 'soft' }); shot([.0, -2.5, .85], [1.0, -.72, .30], 23); for (; n < 4; n++) { await wait(800); sfx('click'); FN.to = 6; await wait(180); FN.to = 0; } await wait(900); K.look = null; }
  await dark(1, 500); FN.to = 0; K.show(-.12, -1.42, 0, 'sleep', { bed: .012, open: 1, turn: 24 }); B.show(.42, -1.28, 0, 'sleep', { bed: .012, open: 1, turn: -20 }); K.smile = B.smile = .3; shot([.15, -2.15, 2.75], [.15, -.90, .05], 34); cut(); C.fix.k = .4; shot([.20, -1.95, 2.45], [.15, -.88, .05], 34, .25); await dark(0, 700); await wait(4200);
  sfx('door', .8); await wait(700); D.show(-7.2, -4.7, 60); const bag = model('i_shopbag', true); D.hold(bag, 'R', [0, -.01, -.47], [0, 0, 90], .8); K.show(-.55, -1.75, -30); B.show(-.05, -1.70, -30); K.look = B.look = { x: -5, y: -5, h: 1.2 }; D.smile = .25; shot([-3.0, -9.4, 1.5], [-3.6, -4.0, .45], 30); cut(); D.speed = 1.35; const come = D.go(-3.35, -3.0); await wait(700); await lines('해인: 다녀오셨어요!', '아버지: 오냐.'); B.go(-1.1, -1.95); K.go(-1.65, -1.95); await come; await lines('해준: 아이스크림이다!');
  await dark(1, 450); take('melon'); D.drop(); const X = { dad87: -2.20, kid87: -1.66, bro87: -1.17, mom87: -.66 }, row = (k, o) => P[k].show(X[k], /kid|bro/.test(k) ? -2.20 : -2.12, 0, 'lick', { ...G, ...o }); row('dad87', { wait: 1 }); row('kid87', { wait: 1, swing: 1 }); row('bro87', { wait: 1, swing: 1 }); row('mom87', { wait: 1 }); for (const k in X) P[k].look = null; D.wear = null;
  put('tray', 'tray', -1.42, -1.72, 0); const ICE = [['ice__melt', -1.55, 100], ['ice__green', -1.47, 86], ['ice__pink', -1.38, 94], ['ice', -1.30, 80]], ices = ICE.map(([m, x, a], i) => { const o = put('ic' + i, m, x, -1.80, .026); o.rotation.set(Math.PI / 2, 0, 0); o.rotation.order = 'ZYX'; o.rotation.set(-Math.PI / 2, 0, rad(a - 90)); return o; }); D.look = K.look = B.look = M_.look = { x: -1.42, y: -1.9, h: .3 };
  shot([-1.42, -.98, .86], [-1.42, -1.80, .02], 25); cut(); await dark(0, 500); await wait(1800); shot([-1.25, -5.0, 1.0], [-1.42, -2.1, .54], 28); M_.look = { x: D.x, y: -2.3, h: 1.2 }; await lines('어머니: 웬 거예요?'); D.look = { x: M_.x, y: -2.6, h: 1.1 }; await lines('아버지: 품삯 받았어.', '어머니: ……다요?', '아버지: 다.'); M_.smile = 1; await wait(1500);
  const got = (k, i) => { take('ic' + i); P[k].hold(model('i_' + ICE[i][0], true), 'R', [.016, -.010, -.080], [90, 0, 0], k == 'kid87' || k == 'bro87' ? .92 : 1.05); sfx('soft', .5); }; D.look = null; got('dad87', 0); D.opt = { ...G, ph: 0, T: 5.2 }; D.t = 0; await wait(1300); await lines('아버지는 녹은 게 더 맛있다고 했다.');
  got('kid87', 1); await wait(350); got('bro87', 2); await wait(350); got('mom87', 3); for (const [k, ph, T] of [['kid87', .1, 4.2], ['bro87', .45, 3.6], ['mom87', .7, 5.0]]) { P[k].look = null; P[k].opt = { ...G, ph, T, swing: /kid|bro/.test(k) }; } take('tray'); D.smile = .55; M_.smile = .6; K.smile = B.smile = .6; mus('child', .6); shot([-.55, -8.8, 1.20], [-1.42, -2.0, .60], 25, .22); await wait(10500); await dark(1, 1500);
  // ---------- 밤, 업혀 들어감 ----------
  for (const w of [K, B, M_, D]) { w.drop(); w.look = null; w.wear = 'bare'; } take('coil'); mood('night', 1); EYE.k = .66; tmp.push(() => EYE.k = 1); lamps({ maru: 1.6 }); CLOCK.at(21, 50); amb({ night: .45, fan: .6, clock: .2 }); mus(null); FN.to = 0;
  K.show(-.30, -.95, 62, 'floor'); B.show(.30, -1.36, 0, 'sleep', { bed: .012, turn: 20 }); M_.show(-.05, .25, 75, 'floor'); D.show(.85, .22, 65, 'floor'); for (const w of [M_, D, K]) w.look = { x: 1.95, y: 1.0, h: .8 }; K.smile = 0; K.shut = .35; shot([-2.2, -4.6, 1.45], [.35, -.35, .42], 28); cut(); SU.lids(1); await dark(0, 1200); let v = 1; const lid = (to, ms) => new Promise(r => { const a = v, off = during(dt => { v = a < to ? Math.min(to, v + dt * timeK / ms * 1000 * Math.abs(to - a)) : Math.max(to, v - dt * timeK / ms * 1000 * Math.abs(to - a)); SU.lids(v); if (v == to) { off(); r(); } }); });
  await wait(900); await lid(.55, 2600); await lid(.72, 700); K.opt = { lean: 14, down: 10 }; K.shut = .8; await lid(.34, 2600); M_.look = { x: K.x, y: K.y, h: .7 }; await lines('어머니: 큰애도 자네. 들여다 눕혀요.'); D.look = null; await dark(1, 500); D.show(-.62, -1.10, -62, 'crouch'); D.look = null; K.show(-.30, -.95, -62, 'floor', { lean: 10 }); shot([-2.1, -3.5, 1.0], [-.42, -.95, .48], 25); cut(); v = .62; SU.lids(v); await dark(0, 500); await lines('해인: 아버지, 나 안 자.', '아버지: 그래.', '해인: 진짜 안 자.', '아버지: 알아.');
  await dark(1, 450); D.show(-.60, -1.02, -70, 'piggy'); D.speed = .62; K.show(-.60, -1.02, -70, 'ride', { open: 1 }); K.shut = .55; const off = SU.carryOn(D, K); shot([-2.0, -5.2, 1.15], [-1.0, -1.0, .72], 27); cut(); v = .8; SU.lids(v); let n = 0; const cnt = during(() => { n++; }); await until(() => n > 5); cnt(); sfx('soft', .6); await dark(0, 500); D.go(-2.10, -1.02); await wait(1900); const seat = during(() => { const a = rad(D.yaw), f = [Math.sin(a), -Math.cos(a)], r = [-Math.cos(a), -Math.sin(a)], s = Math.sin(D.phase) * .012, z = D.root.position.z + 1.31 * D.sc, w = [D.x - f[0] * .50 + r[0] * .20, D.y - f[1] * .50 + r[1] * .20]; C.fix = { p: V3(w[0] + r[0] * s, w[1] + r[1] * s, z + Math.abs(s) * .8), t: V3(D.x + f[0] * .9 + r[0] * -.02, D.y + f[1] * .9 + r[1] * -.02, z + .16), fov: 46, k: 9 }; }); await wait(60); put('ceil', 'ceil', 0, 0, 2.34); cut(); v = .52; SU.lids(v); K.root.visible = false; const hid = during(() => { K.root.visible = false; });
  await until(() => !D.moving); await wait(1300); await lines('안 잔다고 해야 조금 더 업혀 갈 수 있었다.'); lid(.30, 9000); for (const [x, y] of [[-1.75, -.62], [-1.60, -1.10], [.0, -1.12], [.62, -.55], [-.10, -1.12], [-2.05, -1.05]]) await D.go(x, y); await lid(0, 1400); await dark(1, 700); seat(); hid(); off(); take('ceil'); K.root.visible = true;
  // ---------- 이불 속 ----------
  for (const w of [K, B, M_, D]) w.hide(); for (const k of ['fan', 'fan_w', 'mat', 'tray']) take(k); lamps({ maru: .5 }); K.shut = 0; put('b1', 'blanket', -8.56, -.24, 0); put('b2', 'blanket', -7.66, -.24, 0); B.show(-8.56, -.66, 0, 'sleep', { cov: 1, turn: 14 }); K.show(-7.66, -.78, 0, 'sleep', { cov: 1, turn: -12 }); const s1 = SU.sheet('s1', -8.56, -.40, { w: .70, l: .72, k: .62, h: .19, s: '#6f9ac4' }), s2 = SU.sheet('s2', -7.66, -.46, { w: .74, l: .84, k: .75, h: .22, s: '#6f9ac4' });
  const N_ = SU.fan('fan2', -8.10, -1.18, 180, { on: 1, turn: -28, wire: [-9.22, -1.25, .24] }); N_.sp = 1; D.wear = 'bare'; D.show(-8.56, -1.20, 165, 'fanning', { fan: N_ }); D.smile = .15; let q = 0; during(dt => { q += dt * timeK; const s = Math.sin(q * TURN_); N_.to = -28 * clamp(s * 1.7, -1, 1); s2.wind = clamp(N_.turn / -28 * 1.6 - .35, 0, 1); s1.wind = clamp(N_.turn / 28 * 1.6 - .35, 0, 1); D.look = { x: s > 0 ? -7.7 : -8.6, y: .2, h: .3 }; });
  amb({ night: .4, fan: .7 }); K.root.visible = false; during(() => { K.root.visible = false; }); const eye = x => { shot([-7.86, .72, .86], [-8.12, -1.10, lerp(.02, .50, clamp((x - .2) / .7, 0, 1))], 40, 5); C.fix.wall = 1; }; eye(0); cut(); SU.lids(.19); await dark(0, 1400); await wait(6500); await lines('이상하다. 회전 단추는 고장 났는데.');
  await SU.peek({ p: [-7.0, .1, -.3], ask: '실눈 뜨기', seen: x => { eye(x); SU.lids(.19 + .56 * x); } }); await wait(2600); await dark(1, 2200); amb({}, 2.5); await wait(900); busy--; hero.lock = 0;
}
const TURN_ = 1.15;      // 아버지가 선풍기 머리를 이쪽저쪽으로 돌리는 빠르기
// ================================================================ 아버지 곁
async function two7() {
  clearStage(); setEra('gyeot'); cast('me', 'olddad'); mood('home', 1); lamps({ gyeot: 3 }); paper(0); U.all.value = 1; P.olddad.show(-.22, 40.95, 0, 'sit', { gz: 0, seat: .31 }); as(P.me); P.me.show(-.82, 40.92, 8, 'sit', { gz: 0, seat: .31 }); hero.lock = 1; P.me.look = { x: -.22, y: 40.6, h: 1.15 };
  shot([.55, 37.0, 1.45], [-.5, 40.75, .72], 25); C.p.copy(C.fix.p); C.t.copy(C.fix.t); mus('sit', .6); amb({ clock: .3, city: .15 }); await dark(0, 1600);
  await lines('해인: 아버지, 나 어릴 때 라디오 틀고 자면, 아침에 꺼져 있었거든요. 엄마가 끈 거였어요.'); P.olddad.look = { x: -.82, y: 40.5, h: 1.15 }; await wait(900); await lines('아버지: ……내가 껐지.', '해인: 네?', '아버지: 니 엄마가 켜고. 내가 끄고.', '내가 아는 것과 다르다. 가계부와도 다르다.\n어느 쪽이 맞는지는 이제 확인할 수 없다.');
  const i = await choose(['두 분이 다 껐겠네요', '그랬어요? 몰랐어요'], { warm: 1 }); P.olddad.smile = .8; await lines(i ? '해인: 그랬어요? 몰랐어요.' : '해인: 그럼 두 분이 다 껐겠네요.', '아버지: ……소리가 너무 커. 애 귀 상해.');
  shot([.9, 38.0, 1.5], [.35, 40.9, .72], 29); sfx('click'); await turn({ from: .9, side: 'r', ask: '곁에 있는 라디오를 줄인다. 아버지가 고개를 끄덕일 만큼만', tick(v, d, m) { amb({ radio: v * .8, clock: .25 }, .2); if (v < .5) { P.olddad.look = { x: .3, y: 40.2, h: 1.0 }; m('조금만 더.'); } return v < .2; } });
  P.olddad.do('sit', { gz: 0, seat: .31, dial: 1 }); await lines('아버지: ……됐다.', '아버지가 고개를 끄덕인다. 손이 다이얼을 돌리듯 조금 움직인다.\n많이 해 본 손이다.', '라디오 뒤의 금 세 줄이 생각난다. 여기까지만, 하고 그어 둔 자리였을까.'); P.olddad.look = { x: -.82, y: 40.5, h: 1.15 }; P.me.smile = .8; P.olddad.do('sit', { gz: 0, seat: .31 }); hero.do('sit', { gz: 0, seat: .31, hold: 1 }); shot([.35, 37.6, 1.35], [-.5, 40.8, .8], 24); await wait(900); sfx('soft', .6); await lines('그 손등 위에 내 손을 얹는다. 차다.'); await palm('hold', { n: 6, p: [-.36, 40.62, .60], ask: '따뜻해질 때까지 얹고 있는다', say: [[.3, '아버지의 손은 가만히 있다가, 조금 떨리다가 한다.'], [.7, '떨림이 잦아든다.']] }); await lines('조금 있으니 따뜻해진다.'); sfx('line', .7); await photo('내가 껐지');
  await lines('어쩌면 정말 그랬을 것이다.\n두 분이 서로 모르게, 번갈아 문을 열고 들어와 껐을 것이다.'); await dark(1, 1800); 
}
