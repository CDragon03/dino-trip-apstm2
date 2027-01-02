// 4장 '닫힌 문'
const Y97 = '1997년 겨울', DOOR = [-7.67, -1.5, 0];
chapter({
  no: '4장', t: '닫힌 문', sub: '1997년 12월',
  load: ['w_house', 'w_yard', 'w_front', 'w_front2', 'w_e97', 'w_e25', 'w_gyeot', 'p_me18', 'p_mom', 'p_dad', 'p_me', 'p_olddad', ...'door sawdust form form2 gyul0 gyul1 gyul2 gyul3 coat ticket radio clock calendar ledger ledger_open blade'.split(' ').map(n => 'i_' + n)],
  words: { boiler: { text: '"보일러 돌려놨다."', from: '닫힌 문 너머에서' } },
  clues: {
    quiet: { n: '멎어 있던 벽', m: 'blade', year: Y97, room: '아이방', where: '그날 밤의 방', text: '늘 울리던 벽이 그날 밤에는 조용했다. 톱도, 대패도.' },
    gyul: { n: '까다 만 귤', m: 'gyul2', year: Y97, room: '아이방', where: '문 앞', text: '문 앞에 놓여 있던 귤. 껍질이 반쯤 까져 있었다.' },
    form2: { n: '다시 편 원서', m: 'form2', doc: 'apply', year: Y97, room: '아이방', secret: 1, where: '숨은 기억', text: '구겨진 원서를 손바닥으로 문질러 폈다. 접힌 자국은 남았다. 그대로 냈다.' },
    ticket: { n: '전당표', m: 'ticket', doc: 'pawn', year: Y25, room: '안방', where: '아버지 외투 안주머니', text: '품목, 손목시계. 1997년 12월. 외투 안주머니에 이십팔 년 동안 있었다.' },
    dust: { n: '마른 톱밥', m: 'sawdust', year: Y97, room: '공장', where: '문 닫은 공장', text: '갓 켠 톱밥은 축축하고 달다. 이것은 마른 톱밥이다. 어머니는 옷을 털 때마다 알았을 것이다.' },
    dent: { n: '문고리 자국', m: 'door', year: Y25, room: '아이방', secret: 1, where: '숨은 기억', text: '문기둥에 움푹 들어간 자국. 내가 그렇게 세게 닫았다. 누가 사포로 갈아 둔 흔적이 있다.' },
  },
  board: { boiler: { word: 'boiler', q: '"보일러 돌려놨다."', hint: '그 겨울, 아버지가 말하지 않은 두 가지. 하나는 물건이고 하나는 소리다.', need: ['ticket', 'quiet'], sol: '공장은 이미 멎어 있었다. 원서비는 손목시계였다.\n아버지는 문 앞에서 무슨 말부터 할까 고르다가, 끝내 그 이야기를 하지 못했다.\n\n보일러를 돌려놨다는 말은,\n춥지 않게 있으라는 말이었다. 미안하다는 말이기도 했다.', no: { gyul: '귤은 아직 이르다. 왜 반만 까져 있었는지 모른다.', umb: '우산을 들고 왔던 사람과 같은 사람이다. 하지만 그날은 비가 아니라 진눈깨비였다.', wet: '어깨가 젖던 사람이다. 그 겨울에는 다른 것을 내주었다.', phone: '밀린 품삯 전화. 그때부터 이어진 일이다. 1997년의 물건을 찾아본다.' } } },
  parts: [
    { t: '문 닫는 소리', f: four0, words: ['boiler'], gain: ['quiet', 'gyul'] },
    { t: '이십팔 년 뒤, 같은 방', f: four1, pocket: ['ledger'], gain: ['ticket'], lit: ['boiler'] },
    { t: '뒷면, 문 바깥', f: four2, quiet: 1 },
    { t: '아침마다', f: four4, gain: ['dust'], load: ['w_gil97', 'i_lunch', 'i_egg'] },
    { t: '아버지 곁', f: four3, told: ['boiler', 6], quiet: 1 },
  ],
});
const shutDoor = () => { put('door', 'door', ...DOOR); extra.set('door', [-7.8, -6.7, -1.7, -1.25]); rebuild(); };
async function four0() {
  scene_('e97', 'sleet', { ai: 5 }, 'sleet'); TV.off(); as(P.me18); P.me18.show(-7.75, -.45, 10); P.dad.show(-7.2, -1.2, 165); P.dad.smile = 0; P.me18.smile = 0; put('fm', 'form', -6.95, 1.1, .588, 10); put('radio', 'radio', -7.27, 1.28, .597, 6); shot([-6.4, -5.6, 2.2], [-7.4, -.6, .85], 28); cut();
  const op = await title('4장', '닫힌 문', '1997년 12월, 열여덟의 방'); amb({ wind: .5, radio: .22 }); mus('door', .6); await op();
  await lines('비가 진눈깨비로 바뀌는 밤. 책상 위에 구겨진 미술대학 원서.\n라디오에서는 뉴스가 작게 흐른다.'); P.dad.look = { x: -7.75, y: -.45, h: 1.4 };
  await lines('아버지: 가까운 데 써라. 집에서 다닐 수 있는 데.', '해인: 내가 뭐 그리는지는 알아요?', '아버지: …….', '해인: 관심도 없으면서.'); await choose(['문 닫기'], { warm: 1 });
  P.dad.hide(); shutDoor(); sfx('door'); C.shake = opt.calm ? 0 : 1; mus(null, 0, .3); hero.yawTo = 180; follow(); await wait(1300); await lines('쾅. 벽의 그림이 비뚤어진다.');
  acts([
    { id: 'radio', n: '라디오', p: [-7.27, 1.24, .75], to: [-7.5, .72], do: async () => { if (F().off) return lines('꺼 두었다. 다시 켤 마음은 없다.'); await grab(.8); sfx('click'); F().off = 1; ambFn = null; amb({ wind: .45, fridge: .25 }); await lines('나라가 돈이 없다는 이야기. 공장들이 문을 닫는다는 이야기.\n남의 이야기 같아서 껐다.', '라디오를 끄니 부엌의 냉장고 소리만 남는다.'); } },
    { id: 'wall', n: '벽', p: [-6.35, .5, 1.1], to: [-6.65, .45], r: .8, when: () => F().off, do: async () => { hero.do('listen'); await wait(900); await lines('늘 울리던 집이 조용하다. 톱 소리도 대패 소리도 없다.\n밤이라 그런가 보다 했다.'); if (!has('quiet')) clue('quiet'); } },
    { id: 'form', n: '구겨진 원서', p: [-6.95, 1.1, .65], to: [-7.0, .72], acts: () => M().form ? { '다시 보기': () => inspectClue('form2') } : { '펴기': async () => { sfx('page'); await grab(.8); M().form = 1; put('fm', 'form2', -6.95, 1.1, .588, 10); await lines('손바닥으로 문질러 폈다. 접힌 자국은 남는다.'); clue('form2'); }, '그냥 두기': () => lines('보기 싫다. 그런데 버리지는 못하겠다.') } },
    { id: 'pic', n: '벽에 붙인 그림', p: [-9.15, .3, 1.35], to: [-8.95, -.62], r: 1.3, do: () => lines('손을 그린 그림이다. 누구 손인지는 아무에게도 말하지 않았다.\n아무도 묻지 않았으니까.') },
    { id: 'win', n: '창문', p: [-8.25, 1.45, 1.4], to: [-7.95, 1.05], do: () => lines('진눈깨비가 창에 닿아 녹는다.\n공장에 불이 꺼져 있다. 요즘은 자주 꺼져 있다.') },
    { id: 'bed', n: '이불', p: [-8.55, .1, .15], to: [-8.2, -.6], r: 1, do: () => lines('차갑다. 보일러가 꺼진 것 같다.') },
    { id: 'shelf', n: '책장', p: [-6.52, -.45, .8], to: [-6.95, -.45], do: () => lines('미술 잡지가 문제집 뒤에 숨어 있다.\n숨긴 것은 나인데, 앞뒤가 가지런히 맞춰져 있다. 누가 맞췄을까.') },
    { id: 'door', n: '닫힌 문', p: [-7.25, -1.4, 1.0], to: [-7.25, -.98], do: () => lines('손잡이를 잡았다가 놓았다.\n지금 열면 진 것 같다.') },
  ]);
  HINTS = [[() => F().off, '라디오부터 꺼 봐. 그날 이상하게 조용하지 않았어?'], [() => 0, '벽에 귀 대 봐. 공장 쪽에서 무슨 소리 나?']]; goal('혼자 있기', '시끄러운 라디오'); await did(() => F().off); goal('혼자 있기', '너무 조용한 벽'); await did(() => has('quiet')); goal(''); busy++; hero.stop(); hero.yawTo = 0; hero.look = { x: -7.25, y: -1.5, h: 1 };
  sfx('slow', .6); await wait(900); sfx('slow', .7); await wait(900); shot([-7.9, 1.0, 1.5], [-7.25, -1.6, .7], 34); await wait(600); await lines('발소리. 느리다. 문 앞에서 멈춘다.'); sfx('knob'); await wait(1500); await lines('문고리가 아주 조금 돌아가다 만다.', '아버지: ……보일러 돌려놨다.'); say1('boiler'); amb({ wind: .45, fridge: .2, boiler: .55 }); await lines('한참 서 있던 기척이 멀어진다.'); busy--; follow(); hero.look = null;
  acts([{ id: 'open', n: '문', p: [-7.25, -1.4, 1.0], to: [-7.25, -.98], do: async () => { hero.do('reach', { h: .95 }); sfx('open'); await wait(500); take('door'); extra.clear(); rebuild(); put('g', 'gyul2', -7.25, -1.86, .004, 20); shot([-6.6, -4.6, 1.5], [-7.25, -1.5, .5], 27); await lines('바깥에는 아무도 없다.'); F().open = 1; follow(); } }, { id: 'g', n: '바닥의 귤', p: [-7.25, -1.86, .05], to: [-7.25, -1.45], when: () => F().open, acts: { '먹기': async () => { await got_(); M().gyul = 'eat'; sfx('peel'); await lines('남은 껍질을 마저 까서 먹었다. 시고, 달고, 조금 따뜻했다.'); F().g = 1; }, '책상에 올려 두기': async () => { await got_(); M().gyul = 'keep'; await lines('책상 위에 올려 두었다. 마를 때까지 거기 있었다.'); F().g = 1; } } }]);
  async function got_() { hero.do('crouch', { busy: 1 }); await wait(700); take('g'); await inspectClue('gyul', { take: '집어 들기' }); clue('gyul'); await lines('해인: 먹다 만 걸 주고 가.'); }
  HINTS = [[() => F().open, '문 열어 봐. 이제 안 계실 거야.'], [() => 0, '바닥에 귤 있잖아. 형 방 앞에.']]; goal('문 열어 보기'); await did(() => F().open); goal('문 앞에 놓인 것'); await did(() => F().g); await dark(1);
}
async function four1() {
  scene_('e25', 'snow', {}, 'snow'); as(P.me); P.me.show(-7.4, -.9, 180); put('clock', 'clock', 1.95, 1.46, 1.7); camJump(); ambFn = A25; mus('alone', .5); await dark(0);
  await lines('2025년 겨울, 같은 방.', '아버지 옷 가운데 남은 것이 있는지 보러 왔다.\n신너 냄새는 이제 나지 않는다.');
  acts([
    { id: 'jagae', n: '자개장', p: [-5.7, .55, 1], to: [-5.4, .5], do: async () => { if (F().coat) return lines('빈 옷걸이 하나가 아직 흔들린다.'); hero.do('reach', { h: 1.2 }); sfx('open'); await wait(700); await lines('뻑뻑한 문을 힘껏 당긴다. 안쪽 끝에 외투 한 벌이 걸려 있다.'); await inspect({ n: '아버지의 외투', m: 'coat', text: '겨울마다 입으시던 외투. 소매 끝이 반질반질하다.', hot: [{ id: 'co1', at: [.045, -.112, -.255], n: [0, -1, 0], t: '안주머니가 두툼하다. 접힌 종이가 만져진다.' }] }, { take: '안주머니 보기' }); await inspectClue('ticket', { take: '기억하기' }); clue('ticket'); F().coat = 1; await lines('해인: 아버지 시계. ……잃어버렸다고 하셨는데.'); } },
    { id: 'wall', n: '공장 쪽 벽', p: [2.6, .7, 1.1], to: [2.32, .7], do: async () => { hero.do('listen'); hero.yawTo = 90; await wait(900); await lines('어릴 때는 이 벽이 늘 울렸다. 톱 소리, 대패 소리.', '해인: 그러고 보니 그날 밤은, 조용했네.'); F().wall = 1; } },
    { id: 'read', n: '앉아서 가계부 펴기', p: [-7.9, -.3, .4], to: [-7.9, -.5], r: .9, pri: .1, do: read },
    { id: 'post', n: '문기둥의 자국', p: [-6.85, -1.4, .85], to: [-7.0, -1.0], r: .7, do: async () => { if (has('dent')) return lines('손끝으로 만지면 매끈하다. 여러 번 간 자리다.'); await lines('문고리가 부딪힌 자리가 움푹 들어가 있다.\n내가 그렇게 세게 닫았구나.', '거친 데가 없다. 누가 사포로 갈아 두었다. 손 다치지 말라고.'); clue('dent'); } },
    see('win', '창문', [-8.25, 1.45, 1.4], [-8.05, 1.05], '진눈깨비가 아니라 눈이다. 조용히 온다.'),
    see('radio', '책상이 있던 자리', [-7.2, 1.1, .3], [-7.78, .62], '책상 다리 자국 네 개. 여기 앉아서 손을 그렸다.\n대패를 쥔 손이었다.'),
    see('fr', '냉장고', [1.08, 1.0, .8], [1.08, .72], '그날 밤에도 이 소리만 들렸다.'),
    see('bench', '작업대', [6.35, .75, .4], [6.35, .2], '그 겨울에 이 위에는 아무것도 없었을 것이다.\n그런데 톱밥이 한 겹 새로 앉아 있다. 나중에라도 무언가를 만드셨나.'),
  ]);
  async function read() {
    if (F().read) return lines('같은 줄을 한 번 더 읽는다. 시계는 찾지 말라 함.'); hero.keep = 1; hero.x = -7.9; hero.y = -.3; hero.yaw = 0; hero.yawTo = undefined; hero.do('floor', { down: 14 }); hero.hold(model('i_ledger_open', true), 'both', [0, -.36, -.08], [-22, 0, 0]); close(hero, 3.3, .3); C.fix.t.z -= .3; await wait(600); await lines('1997년. 십이월. 숫자가 점점 작아진다.');
    await pages({ '12월 3일': '12월 3일. 텔레비전에서 온종일 돈 얘기. 외상값 받으러 갔더니 그 집도 문 닫음.', '12월 8일': '12월 8일. 애 아버지 공장 문 닫음. 마지막 날도 청소하고 옴. 애들한테는 말하지 말라 함.', '12월 22일': ['12월 22일. 해인이 원서 냄. 원서비는 애 아버지가 줌. 시계는 찾지 말라 함.', '아침마다 나가서 어디로 가는지, 나도 안 물음.'] }, '12월 22일', '원서를 낸 날은 언제였을까', { '12월 3일': '온 나라가 그랬다고, 나는 나중에 책에서 읽었다.', '12월 8일': '문을 닫고 있었다. 내가 문을 닫던 밤에는 이미.' });
    await lines('원서비를 달라고 했을 때, 아버지는 하루만 기다리라고 했다.\n그 하루에 어디를 다녀오신 것인지 이제 안다.'); hero.keep = 0; hero.drop(); follow(); F().read = 1; }
  HINTS = [[() => F().coat, '아버지 외투? 자개장 제일 안쪽에 있을걸. 안주머니까지 봐.'], [() => F().read, '엄마 가계부. 그해 십이월.'], [() => 0, '마루 오른쪽 벽. 거기 귀 대면 공장 소리 다 들렸잖아.']];
  await todo('그 겨울을 찾아서', [[() => F().coat, '안방 자개장의 외투'], [() => F().read, '1997년 십이월의 가계부'], [() => F().wall, '마루 끝, 공장 쪽 벽']]); await join('boiler'); sfx('knob'); await dark(1, 1800);
}
async function four2() {
  scene_('e97', 'sleet', { ai: 4, maru: 1 }, 'sleet'); TV.off(); shutDoor(); as(P.dad); const d = P.dad; d.show(-6.95, -1.92, 180); d.smile = 0; hero.lock = 1; let g = 0; const orange = k => d.hold(model('i_gyul' + k, true), 'both', [0, -.33, -.02]); orange(0);
  const side = () => { shot([-4.55, -2.75, 1.45], [-7.05, -1.85, 1.0], 38); C.fix.wall = 1; }; side(); cut(); const op = await title('뒷면', '문 바깥', '1997년 12월, 같은 밤'); amb({ fridge: .7, wind: .3 }); mus('back', .6); await op();
  await lines('이번에는 내가 문 바깥에 서 있다.\n손에 귤이 하나 있다.'); shot([-5.3, -2.3, 1.4], [-7.05, -1.88, 1.25], 38); C.fix.wall = 1; const T = ['미안하다', '공장, 닫게 됐다', '그림, 봤다. 잘 그렸더라'], A = [['엄지가 귤껍질을 누른다.', '아버지: …….'], ['껍질이 조금 더 벗겨진다. 문고리에 손을 올린다. 조금 돌린다. 놓는다.'], ['껍질이 반쯤 벗겨진다. 입이 열린다.', '아버지: ……보일러 돌려놨다.']], gone = [];
  for (let k = 0; k < 3; k++) { gone.push(await choose(T, { gone, ask: '문 너머에 할 말' })); sfx('breath'); await wait(900); await palm('rub', { n: 6, p: [-7.05, -1.62, .98], ask: '할 말 대신 귤을 깐다', tick: v => { if (v >= 1) { sfx('peel'); orange(Math.min(2, k + 1)); } } }); if (k == 1) sfx('knob'); await lines(...A[k]); }
  await lines('고를 수 있는 말이 하나씩 흐려진다. 남은 것은 하나.'); await choose(['귤 내려놓기'], { warm: 1 }); side(); d.do('crouch'); await wait(800); d.drop(); put('g', 'gyul2', -7.25, -1.9, .004, 20); sfx('soft'); await wait(600); await photo('문 앞의 귤'); await dark(1, 900);
  P.mom.show(-.75, .62, 0, 'floor', { down: 6 }); d.keep = 0; d.show(.55, -.1, -50); follow(); shot([.6, -4.0, 1.8], [-.2, .25, .75], 27); cut(); amb({ fridge: .6, clock: .4, boiler: .35 }); await dark(0, 1000); P.mom.look = { x: .55, y: -.1, h: 1.5 }; await lines('불 꺼진 부엌에 앉아 있던 어머니가 묻는다.', '어머니: 말했어?', '아버지: 응.', '어머니: 뭐라고.', '아버지: ……따뜻하게 자라고.'); P.mom.smile = 1; await lines('어머니가 웃는다. 소리는 내지 않는다.'); await dark(1, 1600);
}
async function four3() {
  await beside(); const d = P.olddad; d.hold(model('i_gyul0', true), 'both', [0, -.33, -.02]); await lines('귤을 쥐여 드리고 옆에 앉았다.', '먹다 만 귤이 아니었다.\n할 말을 고르는 동안 거기까지 까다가 만 귤이었다.'); await choose(['들려드리기: 그 겨울밤'], { warm: 1 });
  await lines('해인: 아버지, 나 고등학교 때요. 문 쾅 닫고 들어간 날.', '아버지: …….', '해인: 아버지가 문 앞에 귤 놔두고 가셨잖아요.'); lookAtMe(); nowCam.first(); sfx('peel'); d.hold(model('i_gyul1', true), 'both', [0, -.33, -.02]); await lines('아버지는 나를 한참 본다. 알아보는 것인지는 알 수 없다.\n귤을 천천히 깐다. 손이 느리다. 나는 기다린다.'); sfx('peel'); d.hold(model('i_gyul2', true), 'both', [0, -.33, -.02]); await wait(1200);
  await lines('반쯤 까서, 내게 내민다.', '아버지: ……춥다. 보일러 돌려라.'); nowCam.near(); await choose(['그때 미안했어요'], { warm: 1 }); sfx('breath'); await wait(1400); await lines('해인: ……네. 돌려놨어요, 아버지.'); sfx('line', .8); d.drop(); P.me.hold(model('i_gyul3', true), 'both', [0, -.33, -.02]); P.me.smile = .8; await palm('rub', { n: 8, p: [-.70, 40.6, .62], ask: '하얀 실을 하나씩 떼어 낸다', say: [[.4, '아버지가 내 손을 보고 계신다.'], [.75, '아버지: ……그냥 먹어. 그게 약이야.']] }); d.smile = .8; await lines('둘이 귤을 나눠 먹는다.\n상자의 그 말에 작은 불이 켜진다.'); await photo('반쯤 깐 귤'); await dark(1, 1800);
}

/** 공장이 문을 닫은 뒤, 일하러 가는 척한 사람의 하루 */
async function four4() {
  scene_('gil97', 'snow', {}, 'sleet'); as(P.dad); const d = P.dad; d.smile = 0; d.speed = 1.15; d.show(-9.6, -.6, 90); camJump(); const op = await title('뒷면', '아침마다', '1997년 12월, 아침 일곱 시'); amb({ wind: .4, city: .2 }); mus('alone', .5); await op();
  await lines('일곱 시에 집을 나선다. 도시락을 들고.\n갈 데는 없다.', '공장이 문을 닫은 지 열흘이 넘었다.\n애들은 모른다. 모르게 하라고 했다.'); const G = {}; let n = 0; const one = (id, f) => async () => { if (G[id]) return lines('아까 섰던 자리다. 하루에 두 번 서면 눈에 띈다.'); await f(); G[id] = 1; n++; };
  acts([
    { id: 'wall', n: '벽보', p: [-4.65, 1.5, 1.2], to: [-4.65, 1.05], r: 1, do: one('wall', async () => { hero.do('read'); await lines('사람 구한다는 종이가 한 장. 그 위에 연필로 줄이 그어져 있다.', '"구했음." 아래에 날짜. 지난달이다.', '그래도 전화번호를 외워 둔다. 한 줄은 지워질 수도 있으니까.'); hero.do('idle'); }) },
    { id: 'shop', n: '문방구', p: [-.8, 1.7, 1.0], to: [-.8, 1.0], r: 1, do: one('shop', async () => { await lines('유리에 대학 원서 봉투가 붙어 있다.', '해인이 방에 붙은 그림을 본 적이 있다. 손이었다.\n내 손이었다.', '아버지: ……잘 그렸더라.', '유리에 대고 말하니 김이 서린다. 소매로 닦았다.'); }) },
    { id: 'watch', n: '빈 손목', p: () => [hero.x + .2, hero.y - .1, 1.0], r: 3, color: 0, pri: -1, when: () => n > 0 && !G.watch, do: one('watch', async () => { hero.do('read'); await lines('몇 시인가 보려고 손목을 들었는데, 시계는 없고 하얀 자국만 있다.', '시계가 없으니 하루가 더 길다.\n학교 종소리로 센다. 두 번째 종.'); hero.do('idle'); }) },
    { id: 'car', n: '세워 둔 차', p: [7.4, -2.4, .6], to: [7.4, -1.7], r: 1, do: one('car', async () => { await lines('창에 내가 비친다. 작업복에 도시락. 누가 봐도 일하러 가는 사람이다.', '그렇게 보이면 됐다.'); }) },
  ]);
  HINTS = [[() => n > 1, '그때 아버지 매일 나가셨잖아. 난 공장 가시는 줄 알았어.'], [() => 0, '하루가 길었을 거야. 천천히 걸어 봐.']]; await todo('여섯 시까지', [[() => n > 0, '서 있을 자리 하나'], [() => n > 1, '서 있을 자리 둘'], [() => n > 2, '서 있을 자리 셋']]); acts([]); await dark(1, 900); await lines('열두 시. 두 시. 네 시.\n걷는 것도 일이다. 품삯이 없을 뿐이다.');
  scene_('e97', 'dusk', { factory: 2 }, 'sleet'); CLOCK.at(17); as(d); d.smile = 0; d.show(5.3, -1.1, 90); put('lu', 'lunch', 6.2, .66, .353, 10); camJump(); amb({ wind: .35 }); await dark(0, 900); await lines('다섯 시. 뒷문으로 공장에 들어왔다. 열쇠는 아직 받아 가지 않았다.', '기계에 천이 덮여 있다. 조용하다.\n벽 너머가 우리 집이다.'); let eat = 0, dusted = 0;
  acts([
    { id: 'lu', n: '도시락', p: [6.2, .66, .5], to: [6.2, .15], r: .9, when: () => !eat, do: async () => { shot([6.8, -2.7, 1.1], [6.25, .4, .5], 26); hero.do('lean', { a: 20 }); await lines('다 식었다. 뚜껑을 여니 계란이 두 개다.', '계란을 줄이라고, 한 개만 넣으라고 분명히 말했는데.'); if (await choose(['두 개 다 먹기', '하나 남기기'])) await lines('하나는 남겼다. 남겨 가면 배가 덜 고팠던 날이 된다.\n일이 쉬웠던 날.'); else await lines('두 개 다 먹었다. 싹 비워 가면 일을 많이 한 날이 된다.'); hero.do('idle'); follow(); eat = 1; } },
    { id: 'wall', n: '집 쪽 벽', p: [2.75, .7, 1.1], to: [3.1, .7], r: .9, do: async () => { hero.yawTo = -90; hero.do('listen'); await wait(900); await lines('벽에 귀를 댄다. 도마 소리. 라디오.\n쿵쿵 발소리도 난다. 해준이가 뛰는 것이다.', '저쪽에서도 이 벽을 듣고 있을 것이다.\n톱을 한 번 켤까 하다가 그만두었다.'); hero.do('idle'); } },
    { id: 'dust', n: '작업대 밑', p: [6.1, .1, -.15], to: [6.0, -.45], r: .9, when: () => eat && !dusted, do: async () => { hero.keep = 1; hero.do('crouch', { busy: 1 }); shot([6.6, -3.3, 1.0], [6.0, -.3, .25], 26); await lines('쓸어 두었던 톱밥이 남아 있다.\n마지막 날에도 청소를 했는데, 구석은 늘 남는다.'); await palm('rub', { n: 9, p: [6.05, -.25, 0], ask: '톱밥을 모은다', say: [[.4, '한 줌. 마른 것은 손가락 사이로 샌다.'], [.9, '두 줌이면 하루치가 된다.']] }); hero.do('idle'); shot([6.9, -3.6, 1.5], [6.0, -.35, .85], 28); await wait(900); await palm('rub', { n: 10, p: () => [hero.x - .14, hero.y - .15, .93], ask: '어깨와 소매에 바른다', say: [[.3, '왼쪽 어깨. 오른쪽 소매.'], [.6, '머리에도 조금. 톱질을 하면 머리부터 앉는다.'], [.95, '다 됐다. 일하고 온 사람이다.']] }); clue('dust'); hero.keep = 0; follow(); dusted = 1; } },
  ]);
  HINTS = [[() => eat, '도시락 남겨 오신 날 있었지. 엄마가 아무 말 안 했어.'], [() => 0, '작업대 밑에 톱밥 좀 남아 있지 않아?']]; goal('일이 끝날 때까지', '식은 도시락'); await did(() => eat); goal('집에 갈 준비', '작업대 밑'); await did(() => dusted); goal(''); acts([]); await dark(1, 1000);
  lamps({ maru: 14 }); mood('night'); CLOCK.at(18, 25); const m = P.mom; m.show(-.06, -.55, 90); m.smile = .2; d.show(.66, -.55, -90); shot([.3, -4.3, 1.45], [.1, -.4, .8], 27); cut(); amb({ fridge: .4, clock: .3, boiler: .25 }); mus('back', .55); await dark(0, 900); await lines('아버지: 다녀왔다.', '어머니: 바빴나 보네. 아주 톱밥을 뒤집어썼네.', '어머니가 마당 쪽으로 돌려세우고 어깨를 턴다.'); d.yawTo = 40; await m.step(.10, -.57); m.yawTo = 90; m.do('reach', { h: 1.08 }); await wait(600); { const q = m.root.worldToLocal(V3(.49, -.66, 1.13)); m.arm = { R: [q.x, q.y, q.z, [.15, -1, -.10], 0, [.25, -.2, -1], 'soft'] }; } await palm('hold', { n: 5, p: [.4, -.6, 1.2], ask: '가만히 서 있는다', say: [[.25, '툭, 툭. 아내 손이 어깨에서 멈춘다.'], [.55, '손가락으로 톱밥을 비벼 본다.\n마른 톱밥이다. 갓 켠 것은 이렇지 않다.'], [.85, '다시 턴다. 툭, 툭. 아까보다 약하게.']] }); m.arm = null; m.do('idle');
  await lines('어머니: ……내일은 추우니까 목도리 해요.', '아버지: 공장은 안 추워.', '어머니: 알아요. 그래도.', async () => wait(1000), '두 사람은 같은 것을 알고 있으면서, 서로 모르는 척했다.'); await photo('마른 톱밥'); await dark(1, 900); await lines('다음 날 도시락에도 계란은 두 개였다.\n그 옆에 목도리가 개어져 있었다.');
}
