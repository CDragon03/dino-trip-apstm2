// 9장 '기다리는 속도'
const Y9 = '2026년 봄';
chapter({
  no: '9장', t: '기다리는 속도', sub: '2026년 봄',
  load: [...'gyeot san house yard front front2 spring e79'.split(' ').map(n => 'w_' + n), ...'me olddad dad mom tod me27 bro'.split(' ').map(n => 'p_' + n), ...'cane phonebook shoes ledger_open chair_new chairx cloth basin calendar clock'.split(' ').map(n => 'i_' + n)],
  words: { slow: { text: '"천천히 와라. 안 도망간다."', from: '꽃길에서 아버지가 한 말' } },
  clues: {
    book: { n: '큰 글씨 전화번호부', m: 'phonebook', year: Y9, where: '아버지 머리맡', text: '한 쪽에 번호가 하나씩. 주먹만 한 글씨로 첫 장이 "해인", 둘째 장이 "해준". 셋째 장은 어머니 번호인데 이름이 "땡감 색시"다.' },
    step: { n: '네 발짝', m: 'ledger_open', year: '1980년 봄', where: '어머니의 가계부', text: '"해인이 마당에서 처음 걸음. 네 발짝. 애 아버지 일도 안 가고 쪼그리고 앉아 한나절 기다림. 다리 저려서 못 일어남."' },
    ant: { n: '개미', m: 'cane', year: Y9, secret: 1, where: '숨은 기억', text: '지팡이 끝 옆으로 개미가 지나갔다. 아버지가 비켜 주셨다. 나는 언제부터 개미를 안 보았을까.' },
  },
  board: { slow: { word: 'slow', q: '"천천히 와라. 안 도망간다."', hint: '아버지가 누군가의 걸음을 기다린 적이 있다. 하나를 골라 이어 본다.', need: ['step'], sol: '앞서간 사람에게 하는 말이 아니었다.\n마당에 쪼그리고 앉아, 저만치 선 아이에게 하던 말이었다.\n\n넘어져도 거기 있겠다는 말.\n기다리는 것은 아버지가 먼저 했다.', no: { book: '글씨가 커진 것도 기다림이다. 하지만 걸음은 아니다.', bank: '걸음에 관한 말이다.', shoes: '오래 걸은 신발이다. 이번에는 처음 걸은 날을 찾아본다.', ant: '개미도 천천히 갔다. 하지만 그 말은 누군가에게 한 말이다.' } } },
  parts: [
    { t: '신발', f: nine0, gain: ['book'] },
    { t: '꽃길', f: nine1, words: ['slow'], quiet: 0 },
    { t: '긴 의자', f: nine2, gain: ['step'], lit: ['slow'] },
    { t: '뒷면, 한나절', f: nine3, quiet: 1 },
    { t: '네 발짝', f: nine4, quiet: 1 },
  ],
});
async function nine0() {
  scene_('gyeot', 'spring', {}); as(P.me); P.olddad.show(-.22, 40.95, 0, 'sit', SOFA); P.olddad.smile = .3; P.me.show(1.6, 39.2, -90); put('bk', 'phonebook', -.45, 39.95, .31, 20); put('sh', 'shoes', 1.35, 39.75, 0, 90); put('c1', 'chair_new', .85, 41.05, 0, -10); put('c2', 'chairx', 1.42, 40.9, 0, -26); put('cane', 'cane', 1.75, 39.95, 0); camJump(); amb({ clock: .25, birds: .3 });
  const op = await title('9장', '기다리는 속도', '2026년 4월, 일요일 아침'); mus('walk', .5); await op(); await lines('해인: 다녀왔습니다.'); P.olddad.look = { x: 1.2, y: 39.4, h: 1.2 }; await lines('아버지: ……어디 갔다 이제 와.', '오늘은 대답이 빠르다.'); P.olddad.look = null; let ask = 0, sh = 0;
  acts([
    { id: 'book', n: '전화번호부', p: [-.45, 39.95, .35], to: [-.55, 39.4], do: async () => { if (has('book')) return lines('"땡감 색시" 번호는 지우지 않았다.\n아버지가 가끔 그 장을 펴 놓으신다.'); await keep('book', .5)(); if (has('book')) await lines('어머니가 아버지 보시라고 만든 것이다. 글씨가 해마다 커졌을 것이다.', '해인: ……두 분이 참.'); } },
    { id: 'dad', n: '아버지', p: [-.22, 40.8, 1.1], to: [.6, 39.42], r: 1.6, pri: .2, do: async () => { if (ask) return lines(sh ? '아버지가 현관 쪽을 보신다. 준비가 되셨다.' : '아버지: ……신발.', ...(sh ? [] : ['신발은 현관 쪽에 있다.'])); nowCam.dad(); lookAt9(); await lines('해인: 아버지, 꽃 폈대요. 나가실래요?', async () => wait(1500), '아버지: ……꽃은 거기서 피지.', '해인: 그러니까 우리가 가야지요.', '아버지: …….', '아버지: 신발.'); P.olddad.look = null; ask = 1; follow(); } },
    { id: 'win', n: '창밖', p: [.05, 41.6, 1.4], to: [.35, 39.42], do: () => lines('바람이 부드럽다. 이런 날은 며칠 안 된다.') },
    { id: 'chairs', n: '두 의자', p: [1.15, 40.95, .5], to: [1.3, 39.42], do: () => lines('겨울에 가져온 의자. 하나는 아직 가로대가 없다.\n아버지는 아침마다 그 홈을 만져 보신다.') },
    { id: 'shoe', n: '아버지 신발', p: [1.35, 39.75, .1], to: [1.2, 39.4], pri: .1, when: () => ask && !sh, do: async () => { hero.do('crouch'); await wait(700); take('sh'); hold2(hero, 'shoes', [0, -.33, -.14], .9); hero.do('idle'); await hero.go(.45, 39.75); await dark(1, 400); hero.keep = 1; hero.show(.46, 40.22, -100, 'crouch', { busy: 1 }); hero.drop(); put('sh', 'shoes', -.22, 40.30, .02, 0); shot([.45, 37.8, 2.15], [.08, 40.35, .42], 27); cut(); lookDown9(); await dark(0, 500); await wait(600); await lines('끈이 없는 신발이다. 그래도 쉽지 않다.\n발이 신발 앞에서 멈춘다.'); const T = ['발을 잡아 넣어 드리기', '기다리기'];
        for (let k = 0; k < 3;) { const i = await choose(T, { warm: 1 }); if (!i) { M().shoe = (M().shoe || 0) + 1; sfx('soft', .5); await lines(M().shoe > 1 ? '아버지: ……내가 해.' : '발가락이 꼭 오므라든다. 들어가지 않는다.\n서두르면 발이 먼저 안다.'); if (M().shoe > 1) T.shift(); if (T.length == 1) T.unshift('손 떼고 있기'); continue; } sfx('slow', .7); await wait(1500); await lines(['발끝이 들어갔다. 숨을 한 번 쉬신다.', '뒤꿈치가 걸렸다. 손가락으로 천천히 당기신다.\n그 손가락이 못을 줍던 손가락이다.', '다 됐다. 한 발에 칠 분 남짓 걸렸다. 두 발이니까 십오 분.'][k]); k++; }
        await lines('아버지: ……됐다.', '나 어릴 때는 아버지가 신겨 주셨을 텐데,\n얼마나 걸렸는지 누구도 적어 두지 않았다.'); sh = 1; P.olddad.look = null; hero.keep = 0; hero.show(.6, 39.6, -120); follow(); } },
  ].map(a => ({ r: 1.7, ...a })));
  HINTS = [[() => ask, '날 좋으면 모시고 나가 봐. 물어보고.'], [() => sh, '신발은 형이 갖다드려. 신는 건 아버지가 하시게 두고.'], [() => 0, '엄마가 만든 전화번호부, 탁자에 있어.']]; await todo('꽃 폈대요', [[() => ask, '아버지께 여쭙기'], [() => sh, '신발 신기'], [() => has('book'), '탁자 위의 전화번호부']]); acts([]); await dark(1);
}
const lookDown9 = () => { P.olddad.look = { x: -.2, y: 40.1, h: .2 }; };
const lookAt9 = () => { P.olddad.look = { x: hero.x, y: hero.y, h: 1.4 }; };
const caneOn = w => { w.arm = { R: [-.24, -.22, .80] }; w.carry(model('i_cane', true), [-.24 * w.sc, -.24 * w.sc, 0], [0, 0, 0], .92); };
let push9 = 0; cv.addEventListener('pointerdown', () => push9 = 1);
/** 아버지와 팔을 끼고 걸음. 아무것도 누르지 않으면 걸으시고, 재촉하면 발이 멎음 */
async function stroll(to) {
  const d = P.olddad; hero.lock = 1; hero.stop(); hero.yaw = hero.yawTo = 90; d.yaw = d.yawTo = 90; hero.arm = { R: [-.26, -.34, .92] }; hero.speed = d.speed = .62; push9 = 0; let stuck = 0; const K = F();
  const off = during(dt => {
    hero.x = d.x - .40; hero.y = d.y + .34; if (busy) { d.moving = hero.moving = 0; return; }
    if (stuck > 0) { stuck -= dt; d.moving = hero.moving = 0; push9 = 0; return; }
    if (down.r || down.l || down.u || down.d || push9) { push9 = 0; stuck = 2.6; K.rush = (K.rush || 0) + 1; M().rush = (M().rush || 0) + 1; sfx('breath', .6); lines('해인: 아버지, 조금만 더요.', ['아버지의 발이 바닥에 붙는다. 길을 잃은 얼굴이 된다.', '발이 더 굳는다. 서두르면 더 멀어진다.', '손을 떼고 숨을 골랐다. 발은 저절로 떨어진다.'][Math.min(2, K.rush - 1)]); return; }
    d.x += dt * .40; d.moving = hero.moving = 1;
  });
  let n = 0; const beat = during(() => { const k = Math.floor(d.phase / Math.PI); if (d.moving && k != n) { n = k; sfx(k % 2 ? 'slow' : 'soft', .35); } });
  await until(() => d.x >= to); off(); beat(); d.moving = hero.moving = 0; hero.speed = d.speed = 1.5;
}
async function nine1() {
  scene_('san', 'spring', {}, 'petal'); as(P.me); const d = P.olddad; d.show(-7.9, -.62, 90); caneOn(d); P.me.show(-8.9, -.2, 90); camJump(); amb({ birds: .6, wind: .1 }); mus('walk', .7); await dark(0, 1600); await lines('저기 긴 의자까지. 내 걸음으로는 이 분 거리다.'); let go = 0;
  acts([{ id: 'dad', n: '아버지', p: [-7.9, -.62, 1.1], to: [-7.9, -.12], r: 1.3, pri: .2, acts: { '팔 내어 드리기': async () => { await lines('팔을 내밀었다. 아버지가 팔꿈치 안쪽을 잡으신다.\n생각보다 가볍다.'); go = 1; }, '꽃 보기': () => lines('해인: 많이 폈죠.', '아버지: ……한꺼번에 폈네.', '아버지: 하나씩 피지.') } }, see('tree', '벚나무', [-6.4, 1.6, .9], [-6.4, .6], '한 주만 늦었어도 없었을 꽃이다.'), see('lamp', '가로등', [-5.0, 1.3, .8], [-5.0, .7], '여기까지 먼저 와 보았다. 스무 걸음.\n돌아보니 아버지는 아직 그 자리다. 이쪽을 보고 계신다.')]);
  HINTS = [[() => go, '형, 먼저 가지 말고. 팔 내어 드려.'], [() => 0, '아무것도 안 해도 돼. 그냥 옆에 있어.']]; goal('저기 긴 의자까지', '아버지께 팔 내어 드리기'); await did(() => go); acts([]); goal('저기 긴 의자까지', '재촉하지 않기. 아무것도 누르지 않으면 걸으십니다'); $('#hint').textContent = '아무것도 누르지 않고 기다리면 아버지가 걸으십니다.'; $('#hint').hidden = false;
  await stroll(-5.7); $('#hint').hidden = true; await lines('한 발. 지팡이. 또 한 발.', '아버지의 숨소리가 들린다.'); await stroll(-3.4); shot([-2.6, -4.0, 1.35], [-3.5, -.4, .9], 27); await wait(700); await lines('꽃잎이 아버지 어깨에 앉았다.\n떼려다 그냥 두었다.'); await photo('어깨의 꽃잎'); follow(); await stroll(-1.35);
  d.look = { x: -.8, y: -1.0, h: 0 }; shot([-.2, -3.4, .95], [-1.05, -.75, .35], 28); await wait(600); await lines('아버지: ……개미.', '멈춰 서서 개미를 봤다. 언제부터 개미를 안 봤더라.'); clue('ant'); d.look = null; follow(); await stroll(.6);
  const r = P.me27, b = P.bro; r.show(-4.0, .45, 90); r.run_ = 1; r.speed = 2.6; r.go(9.6, .45).then(() => r.hide()); setTimeout(() => { if (era == 'san') { b.show(-4.4, .1, 90); b.run_ = 1; b.speed = 2.2; b.go(9.6, .5).then(() => b.hide()); } }, 1500); await stroll(2.0); await lines('사람들이 우리를 앞질러 간다. 한 사람, 또 한 사람.', '아무도 우리를 재촉하지 않는다.\n재촉하던 것은 나 하나였다.'); await stroll(4.1);
  shot([4.9, -4.0, 1.35], [4.0, -.4, .9], 27); lookAt9(); await wait(700); await lines('아버지: 천천히 와라.', async () => wait(900), '아버지: ……안 도망간다.', '나는 앞서간 것도, 뒤처진 것도 아닌데 그렇게 말씀하셨다.'); say1('slow'); d.look = null; follow(); await stroll(6.0); goal(''); await lines(M().rush ? '의자에 닿았다. 이십 분이 걸렸다.' : '의자에 닿았다. 이십 분이 걸렸다.\n한 번도 재촉하지 않았다. 그것이 조금 자랑스러웠다.'); await dark(1);
}
const BENCH = { gz: 0, seat: .40 };
function bench9() { scene_('san', 'spring', {}, 'petal'); as(P.me); P.olddad.show(6.12, 1.18, 0, 'sit', BENCH); P.olddad.smile = .3; P.me.show(6.72, 1.18, 0, 'sit', BENCH); hero.lock = 1; shot([5.6, -4.4, 1.5], [6.4, 1.0, .75], 28); cut(); amb({ birds: .55, wind: .1 }); mus('walk', .55); }
async function nine2() {
  bench9(); await dark(0, 1200); await lines('의자에 앉았다. 무릎에 가계부를 폈다.\n가져오길 잘했다.', '천천히 오라고 했다. 안 도망간다고.\n누구에게 하던 말일까.'); hero.hold(model('i_ledger_open', true), 'both', [0, -.30, -.06], [40, 0, 0]); await lines('1980년 봄. 내가 돌을 막 지난 때다.');
  await pages({ '4월 6일': '4월 6일. 해인이 잡고 서는 건 하는데 손만 떼면 주저앉음. 옆집 애는 벌써 뜀.', '4월 15일': ['4월 15일. 해인이 마당에서 처음 걸음. 네 발짝.', '애 아버지 일도 안 가고 쪼그리고 앉아 한나절 기다림. 다리 저려서 못 일어남.'], '4월 21일': '4월 21일. 애 무릎 성할 날이 없음. 빨간약 한 병 다 씀. 이제 앉아 있질 않음.' }, '4월 15일', '누군가의 걸음을 기다린 날', { '4월 6일': '어머니도 재촉하고 싶으셨던 모양이다.', '4월 21일': '걷기 시작한 다음이다. 그 앞을 찾아본다.' });
  await inspectClue('step', { take: '기억하기' }); clue('step'); await join('slow'); await dark(1, 1600);
}
async function nine3() {
  scene_('e80', 'spring', {}); as(P.dad); const d = P.dad, t = P.tod; d.show(-4.15, -5.05, 90, 'open'); d.smile = .2; t.show(-1.75, -5.05, -90); t.speed = .5; P.mom.show(2.2, -2.85, -40); put('ba', 'basin', 2.0, -3.9, -.2); hero.lock = 1; const cam = (k = 1) => shot([-3.0, -5.05 - 4.6 * k, .95], [-2.95, -5.0, .22], 27); cam(); cut(); const op = await title('뒷면', '한나절', '1980년 4월 15일, 옛집 마당'); amb({ birds: .55, far: .4 }); mus('baby', .6); await op();
  await lines('마당에 쪼그리고 앉아 두 팔을 벌린다.\n아이가 저만치 서서 이쪽을 본다.'); t.look = { x: -4.1, y: -5.05, h: .7 }; let k = 0, tired = 0; const T = ['아이가 한 발을 든다. 도로 내린다.\n다리가 저려 온다. 움직이면 놀랄 것이다.', '한 발. 넘어질 뻔한다.\n손이 먼저 나가려는 것을 참는다.', '또 한 발.', '세 발짝.', '네 발짝.'];
  const step9 = async () => { const x0 = t.x, x1 = x0 + (-.42); t.moving = 1; for (let i = 0; i <= 24; i++) { t.x = lerp(x0, x1, i / 24); await wait(38); } t.moving = 0; sfx('soft', .6); };
  while (k < 5) {
    const i = await choose(k < 4 ? ['손 뻗기', '기다리기'] : ['기다리기'], { warm: 1 });
    if (k < 4 && !i) { d.do('give', { h: .5 }); d.do('crouch', { busy: 1 }); await wait(700); t.do('floor', {}); sfx('soft'); await wait(500); await lines(['아이가 손을 보고 그만 주저앉는다.\n잡을 것이 있으면 걷지 않는다.', '손을 뻗으면 그리로 넘어진다.\n도로 거두고 처음 자리로 돌아간다.', '아버지: ……아직이다.\n나에게 하는 말이다.'][Math.min(2, tired++)]); t.do('idle'); d.do('open'); await wait(500); continue; }
    await wait(1100); if (k) await step9(); if (k == 1) { sfx('no', .15); await lines(T[1], '아버지: 천천히 와. 안 도망가. 여기 있다.'); }
    else if (k == 2) { await lines('또 한 발. 벽 너머에서 누가 나를 찾는다.', '공장: 윤 씨! 윤 씨 어디 갔어!', '대답하지 않는다.'); P.mom.look = { x: -3, y: -5, h: .7 }; }
    else if (k == 3) { await lines(T[3]); cam(.8); P.mom.go(-.3, -4.4).then(() => P.mom.yawTo = -100); } else await lines(T[k]); k++;
  }
  sfx('coo'); const x0 = t.x; t.speed = 1; t.moving = 1; for (let i = 0; i <= 14; i++) { t.x = lerp(x0, -3.72, i / 14); await wait(28); } t.moving = 0; t.look = null; t.lean = 1; sfx('bow', .5); await wait(900); await lines('품에 들어온 것이 뜨끈하다.\n톱밥 묻은 손을 등에 댈까 말까 하다가, 댄다.', '아버지: ……됐다.'); await photo('네 발짝'); P.mom.smile = 1; await lines('어머니: 여보, 일어나요. 다 왔잖아.', '아버지: 못 일어나.', '어머니: 왜.', '아버지: ……다리가 저려.', '어머니가 웃었다. 아이도 따라 웃었다.\n아버지만 그대로 앉아 있었다.'); await dark(1, 1800);
}
async function nine4() {
  bench9(); await dark(0, 1600); P.me.look = { x: 6.1, y: .8, h: 1.1 }; await lines('해인: 아버지. 나 처음 걸을 때, 한나절 기다리셨다면서요.', '아버지: …….'); shot([5.9, -3.2, 1.4], [6.4, 1.0, .85], 25); await lines('해인: 오늘은 이십 분밖에 안 걸렸어요.'); P.olddad.look = { x: 6.7, y: .8, h: 1.2 }; await wait(1400); P.olddad.smile = 1; P.me.smile = 1; await lines('아버지: ……많이 늘었네.', '누구의 걸음을 말씀하신 것인지는 모르겠다.\n둘 다 웃었다.'); sfx('line', .7); await photo('많이 늘었네'); const i = await choose(['이제 갈까요', '조금 더 앉아 있어요'], { warm: 1 });
  if (i) { M().stay9 = 1; shot([5.6, -4.8, 1.6], [6.4, 1.0, .75], 28); mood('dusk'); await wait(2600); await lines('해가 기울 때까지 앉아 있었다. 꽃잎이 무릎에 쌓였다.\n아버지는 세고 계셨다. 셀 때마다 다른 수가 나왔다.'); }
  await lines('아버지: ……가자. 늦는다.', '해인: 안 늦어요. 천천히 가요.', '돌아가는 길에는 한 번도 시계를 보지 않았다.'); await dark(1, 1800);
}
