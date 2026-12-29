// 9장 '기다리는 속도'
const Y9 = '2026년 봄';
chapter({
  no: '9장', t: '기다리는 속도', sub: '2026년 봄',
  load: ['i_plane', ...'gyeot san house yard front front2 spring e79'.split(' ').map(n => 'w_' + n), ...'me olddad dad mom tod me27 bro'.split(' ').map(n => 'p_' + n), ...'cane phonebook shoes ledger_open chair_new chairx cloth basin calendar clock'.split(' ').map(n => 'i_' + n)],
  words: { slow: { text: '"천천히 와라. 안 도망간다."', from: '꽃길에서 아버지가 한 말' } },
  clues: {
    book: { n: '큰 글씨 전화번호부', m: 'phonebook', doc: 'phoneb', year: Y9, where: '아버지 머리맡', text: '한 쪽에 번호가 하나씩. 주먹만 한 글씨로 첫 장이 "해인", 둘째 장이 "해준". 셋째 장은 어머니 번호인데 이름이 "땡감 색시"다.' },
    step: { n: '네 발짝', m: 'ledger_open', doc: 'ledger', arg: [['', '해인이 마당에서 처음 걸음. 네 발짝. 애 아버지 일도 안 가고 쪼그리고 앉아 한나절 기다림. 다리 저려서 못 일어남.', '']], year: '1980년 봄', where: '어머니의 가계부', text: '"해인이 마당에서 처음 걸음. 네 발짝. 애 아버지 일도 안 가고 쪼그리고 앉아 한나절 기다림. 다리 저려서 못 일어남."' },
    diaper: { n: '기저귀 열두 장', m: 'ledger_open', doc: 'ledger', arg: [['', '애 아버지가 기저귀 열두 장 빨아 널었음. 물이 차서 손등이 다 텄음. 해인이가 또 쌌는데 웃음.', '']], year: '1979년 겨울', where: '어머니의 가계부', text: '"애 아버지가 기저귀 열두 장 빨아 널었음. 물이 차서 손등이 다 텄음. 해인이가 또 쌌는데 웃음."' },
    ant: { n: '개미', m: 'cane', year: Y9, secret: 1, where: '숨은 기억', text: '지팡이 끝 옆으로 개미가 지나갔다. 아버지가 비켜 주셨다.' },
  },
  board: { slow: { word: 'slow', q: '"천천히 와라. 안 도망간다."', hint: '아버지가 누군가의 걸음을 기다린 적이 있다. 하나를 골라 이어 본다.', need: ['step'], sol: '앞서간 사람에게 하는 말이 아니었다.\n마당에 쪼그리고 앉아, 저만치 선 아이에게 하던 말이었다.\n\n넘어져도 거기 있겠다는 말.\n기다리는 것은 아버지가 먼저 했다.', no: { book: '글씨가 커진 것도 기다림이다. 하지만 걸음은 아니다.', bank: '걸음에 관한 말이다.', shoes: '오래 걸은 신발이다. 이번에는 처음 걸은 날을 찾아본다.', diaper: '빨래하던 겨울이다. 이번에는 걸음을 찾아본다.', ant: '개미도 천천히 갔다. 하지만 그 말은 누군가에게 한 말이다.' } } },
  parts: [
    { t: '신발', f: nine0, gain: ['book'] },
    { t: '꽃길', f: nine1, words: ['slow'], quiet: 0 },
    { t: '긴 의자', f: nine2, gain: ['step'], lit: ['slow'] },
    { t: '뒷면, 한나절', f: nine3, quiet: 1 },
    { t: '네 발짝', f: nine4, told: ['slow', -1], quiet: 1 },
    { t: '두 송이', f: nine5, quiet: 1, load: [...'bongan sup jandi bada myo'.split(' ').map(n => 'w_' + n), ...'carn corsage urn wp stone pic0 pic1 pic2 nameplate buoy mound'.split(' ').map(n => 'i_' + n)] },
    { t: '흰 선', f: nine8, load: ['i_note', 'i_towel', 'i_umb_y', 'i_pills', 'p_kid', 'w_e06'] },
    { t: '톱밥이 모이는 쪽', f: nine9, quiet: 1, load: ['p_kid', 'i_block', 'i_blade', 'i_plank', 'i_mobile'] },
    { t: '주인이 바뀐 번호', f: nine6, quiet: 1, load: ['i_smart'] },
    { t: '몇 시에 깨심', f: nineD, quiet: 1, load: ['w_bam', 'i_note', ...'dtable dchair bathdoor commode pads cover walker nlight blanket'.split(' ').map(n => 'i_' + n)] },
    { t: '수첩에 적은 것', f: nineE, quiet: 1, load: ['w_jinryo', 'p_dr', 'i_note'] },
    { t: '집에 가자', f: nineF, quiet: 1, load: ['w_bam', 'i_note', 'i_smart', ...'dtable dchair bathdoor commode pads cover walker soup mug coat spoon chops'.split(' ').map(n => 'i_' + n)] },
    { t: '맑은 십 분', f: nine10, quiet: 1, load: ['i_note', 'i_mug', 'i_smart'] },
    { t: '새벽 세 시', f: nineG, quiet: 1, gain: ['diaper'], load: ['w_bam', 'i_note', 'i_ledger', ...'dtable dchair bathdoor commode pads cover walker wet basin'.split(' ').map(n => 'i_' + n)] },
    { t: '나 잘하고 있어?', f: nineH, quiet: 1, load: ['i_note', 'i_rack', 'i_rack0', 'i_pants'] },
    { t: '보자기 밑', f: nineC, quiet: 1, get load() { const R = J().rite; return [...R == 3 ? ['w_seong', 'p_js', 'p_sb'] : R == 1 ? ['w_jeol', 'p_js', 'p_su'] : [], 'p_hj', ...('songp songbad songcover dough chasang gido memo ledger portrait portrait_f portrait_p ' + ['candle hyangno jan namul gwail jegi', 'candle hyangno chat namul gwail jeoldal', 'kkot chansong paper', 'candle cross hyangno', 'banchan gam', 'kkot hyangno ilwon gyojeon'][R]).split(' ').map(n => 'i_' + n)]; } },
    { t: '꿈', f: nine7, quiet: 1, load: ['w_e06', 'w_autumn', 'p_oldmom', 'p_kid', 'p_bro', 'p_dad', ...'banchan soup sangcha spoon chops radio plank homephone'.split(' ').map(n => 'i_' + n)] },
  ],
});
async function nine0() {
  scene_('gyeot', 'spring', {}); CLOCK.at(9, 10); as(P.me); P.olddad.show(-.22, 40.95, 0, 'sit', SOFA); P.olddad.wear = 'sock'; P.olddad.smile = .3; P.me.show(1.6, 39.2, -90); put('bk', 'phonebook', -.28, 39.93, .313, 20); put('sh', 'velcro', 1.35, 39.75, 0, 90); put('c1', 'chair_new', .75, 40.95, 0, -10); put('c2', 'chairx', 1.32, 40.7, 0, -26); put('cane', 'cane', 1.72, 40.88, -.028).rotation.x = -.27; camJump(); amb({ clock: .25, birds: .3 });
  const op = await title('9장', '기다리는 속도', '2026년 4월, 일요일 아침'); mus('walk', .5); await op(); await lines('해인: 다녀왔습니다.'); P.olddad.look = { x: 1.2, y: 39.4, h: 1.2 }; await lines('아버지: ……어디 갔다 이제 와.', '오늘은 대답이 빠르다.'); P.olddad.look = null; let ask = 0, sh = 0;
  acts([
    { id: 'book', n: '전화번호부', p: [-.45, 39.95, .35], to: [-.55, 39.4], do: async () => { if (has('book')) return lines('"땡감 색시" 번호는 지우지 않았다.\n아버지가 가끔 그 장을 펴 놓으신다.'); await keep('book', .5)(); if (has('book')) await lines('어머니가 아버지 보시라고 만든 것이다. 글씨가 해마다 커졌을 것이다.', '해인: ……두 분이 참.'); } },
    { id: 'dad', n: '아버지', p: [-.22, 40.8, 1.1], lb: [.16, 40.8, .80], to: [.6, 39.42], r: 1.6, pri: .2, do: async () => { if (ask) return lines(sh ? '아버지가 현관 쪽을 보신다. 준비가 되셨다.' : '아버지: ……신발.', ...(sh ? [] : ['신발은 현관 쪽에 있다.'])); nowCam.dad(); lookAt9(); await lines('해인: 아버지, 꽃 폈대요. 나가실래요?', async () => wait(1500), '아버지: ……꽃은 거기서 피지.', '해인: 그러니까 우리가 가야지요.', '아버지: …….', '아버지: 신발.'); P.olddad.look = null; ask = 1; follow(); } },
    { id: 'win', n: '창밖', p: [.05, 41.6, 1.4], to: [.35, 39.42], do: () => lines('바람이 부드럽다. 이런 날은 며칠 안 된다.') },
    { id: 'chairs', n: '두 의자', p: [1.15, 40.95, .5], to: [1.3, 39.42], do: () => lines('겨울에 가져온 의자. 하나는 아직 가로대가 없다.\n아버지는 아침마다 그 홈을 만져 보신다.') },
    { id: 'shoe', n: '아버지 신발', p: [1.35, 39.75, .1], to: [1.2, 39.4], pri: .1, when: () => ask && !sh, do: async () => { hero.do('crouch'); await wait(700); take('sh'); hold2(hero, 'velcro', [0, -.33, -.14], .9); hero.do('idle'); await hero.go(.45, 39.75); await dark(1, 400); hero.keep = 1; hero.show(.46, 40.22, -100, 'crouch', { busy: 1 }); hero.drop(); put('sh', 'velcro', -.22, 40.30, .009, 0); shot([.45, 37.8, 2.15], [.08, 40.35, .42], 27); cut(); lookDown9(); await dark(0, 500); await wait(600); await lines('끈이 없는 신발이다. 그래도 쉽지 않다.\n발이 신발 앞에서 멈춘다.'); const T = ['발을 잡아 넣어 드리기', '기다리기'];
        for (let k = 0; k < 3;) { const i = await choose(T, { warm: 1 }); if (!i) { M().shoe = (M().shoe || 0) + 1; sfx('soft', .5); await lines(M().shoe > 1 ? '아버지: ……내가 해.' : '발가락이 꼭 오므라든다. 들어가지 않는다.\n서두르면 발이 먼저 안다.'); if (M().shoe > 1) T.shift(); if (T.length == 1) T.unshift('손 떼고 있기'); continue; } sfx('slow', .7); await wait(1500); await lines(['발끝이 들어갔다. 숨을 한 번 쉬신다.', '뒤꿈치가 걸렸다. 손가락으로 천천히 당기신다.\n그 손가락이 못을 줍던 손가락이다.', '다 됐다. 한 발에 칠 분 남짓 걸렸다. 두 발이니까 십오 분.'][k]); k++; }
        await lines('아버지: ……됐다.', '내가 어릴 때는 아버지가 신을 신겨 주셨을 것이다.\n그때 얼마나 걸렸는지는 아무도 적어 두지 않았다.'); sh = 1; take('sh'); P.olddad.wear = 'out'; P.olddad.look = null; hero.keep = 0; hero.show(.6, 39.6, -120); follow(); } },
  ].map(a => ({ r: 1.7, ...a })));
  HINTS = [[() => ask, '날 좋으면 모시고 나가 봐. 물어보고.'], [() => sh, '신발은 형이 갖다드려. 신는 건 아버지가 하시게 두고.'], [() => 0, '엄마가 만든 전화번호부, 탁자에 있어.']]; await todo('꽃 폈대요', [[() => ask, '아버지께 여쭙기'], [() => sh, '신발 신기'], [() => has('book'), '탁자 위의 전화번호부']]); acts([]); await dark(1); P.olddad.wear = null;
}
const lookDown9 = () => { P.olddad.look = { x: -.2, y: 40.1, h: .2 }; };
const lookAt9 = () => { P.olddad.look = { x: hero.x, y: hero.y, h: 1.4 }; };
const CANE = { h: .72, y: -.285, k: 1.07, e: .034 };      // 손잡이 높이, 몸 앞으로 나온 거리, 크기, 모양의 아래 빈틈
const caneOn = w => { w.cane = 0; w.carry(model('i_cane', true), [0, 0, 0], [0, 0, 0], CANE.k); caneStep(w, 9); };
/** 지팡이 끝은 바닥을 짚고 손잡이는 손바닥 안에 있음. 걸을 때는 짚고, 들어 옮기고, 다시 짚음 */
function caneStep(w, dt) {
  const c = w.phase / 6.2832 % 1, on = w.moving && c > .5, f = w.moving ? on ? 3 - c * 4 : c * 4 - 1 : 0, o = w.held; w.cane += (f * .26 - w.cane) * (1 - Math.exp(-dt * 14));
  const a = w.cane, H = CANE.h, L = H + CANE.e, z = H * Math.cos(a) + (on ? .035 * Math.sin((c - .5) * 6.2832) : 0);
  o.rotation.x = a; o.position.set(-.24, CANE.y + L * Math.sin(a), z - L * Math.cos(a)); w.arm = { R: [-.24, CANE.y + .055, z + .02] };
}
let push9 = 0; cv.addEventListener('pointerdown', () => push9 = 1);
/** 아버지와 팔을 끼고 걸음. 아무것도 누르지 않으면 걸으시고, 재촉하면 발이 멎음 */
async function stroll(to) {
  const d = P.olddad; hero.lock = 1; hero.stop(); hero.yaw = hero.yawTo = 90; d.yaw = d.yawTo = 90; hero.arm = { R: [-.27, -.23, .88] }; hero.speed = d.speed = .62; push9 = 0; let stuck = 0; const K = F();
  const off = during(dt => {
    hero.x = d.x - .37; hero.y = d.y + .42; if (busy) { d.moving = hero.moving = 0; return; }
    if (stuck > 0) { stuck -= dt; d.moving = hero.moving = 0; push9 = 0; return; }
    if (down.r || down.l || down.u || down.d || push9) { push9 = 0; stuck = 2.6; K.rush = (K.rush || 0) + 1; M().rush = (M().rush || 0) + 1; sfx('breath', .6); lines('해인: 아버지, 조금만 더요.', ['아버지의 발이 바닥에 붙는다. 길을 잃은 얼굴이 된다.', '발이 더 굳는다. 서두르면 더 멀어진다.', '손을 떼고 숨을 골랐다. 발은 저절로 떨어진다.'][Math.min(2, K.rush - 1)]); return; }
    d.x += dt * .40; d.moving = hero.moving = 1;
  }), cane = during(dt => caneStep(d, dt));
  let n = 0; const beat = during(() => { const k = Math.floor(d.phase / Math.PI); if (d.moving && k != n) { n = k; sfx(k % 2 ? 'slow' : 'soft', .35); } });
  await until(() => d.x >= to); off(); beat(); d.moving = 0; await wait(260); cane(); d.moving = hero.moving = 0; hero.speed = d.speed = 1.5;
}
async function nine1() {
  scene_('san', 'spring', {}, 'petal'); as(P.me); const d = P.olddad; d.show(-7.9, -.62, 90); caneOn(d); P.me.show(-8.9, -.2, 90); camJump(); amb({ birds: .6, wind: .1 }); mus('walk', .7); await dark(0, 1600); await lines('저기 긴 의자까지. 내 걸음으로는 이 분 거리다.'); let go = 0;
  acts([{ id: 'dad', n: '아버지', p: [-7.9, -.62, 1.1], to: [-7.9, -.12], r: 1.3, pri: .2, acts: { '팔 내어 드리기': async () => { await lines('팔을 내밀었다. 아버지가 팔꿈치 안쪽을 잡으신다.\n생각보다 가볍다.', '지팡이는 물리치료사가 정해 준 손에 쥐셨다.'); go = 1; }, '꽃 보기': () => lines('해인: 많이 폈죠.', '아버지: ……한꺼번에 폈네.', '아버지: 하나씩 피지.') } }, see('tree', '벚나무', [-6.4, 1.6, .9], [-6.4, .6], '한 주만 늦었어도 없었을 꽃이다.'), see('lamp', '가로등', [-5.0, 1.3, .8], [-5.0, .7], '여기까지 먼저 와 보았다. 스무 걸음.\n돌아보니 아버지는 아직 그 자리다. 이쪽을 보고 계신다.')]);
  HINTS = [[() => go, '형, 먼저 가지 말고. 팔 내어 드려.'], [() => 0, '아무것도 안 해도 돼. 그냥 옆에 있어.']]; goal('저기 긴 의자까지', '아버지께 팔 내어 드리기'); await did(() => go); acts([]); goal('저기 긴 의자까지', '재촉하지 않기'); $('#hint').textContent = '아무것도 누르지 않고 기다리면 아버지가 걸으십니다.'; $('#hint').hidden = false;
  await stroll(-5.7); $('#hint').hidden = true; await lines('한 발. 지팡이. 또 한 발.', '아버지의 숨소리가 들린다.'); await stroll(-3.4); shot([-2.6, -4.0, 1.35], [-3.5, -.4, .9], 27); await wait(700); await lines('꽃잎이 아버지 어깨에 앉았다.\n떼려다 그냥 두었다.'); await photo('어깨의 꽃잎'); follow(); await stroll(-1.35);
  d.look = { x: -.8, y: -1.0, h: 0 }; shot([-.2, -3.4, .95], [-1.05, -.75, .35], 28); await wait(600); await lines('아버지: ……개미.', '멈춰 서서 개미를 봤다. 언제부터 개미를 안 봤더라.'); clue('ant'); d.look = null; follow(); await stroll(.6);
  const r = P.me27, b = P.bro; r.show(-4.0, .45, 90); r.run_ = 1; r.speed = 2.6; r.go(9.6, .45).then(() => r.hide()); setTimeout(() => { if (era == 'san') { b.show(-4.4, .1, 90); b.run_ = 1; b.speed = 2.2; b.go(9.6, .5).then(() => b.hide()); } }, 1500); await stroll(2.0); await lines('사람들이 우리를 앞질러 간다. 한 사람, 또 한 사람.', '아무도 우리를 재촉하지 않는다.\n재촉하던 것은 나 하나였다.');
  { const b0 = PHYS.bodies.find(q => q.id == 'ph_ball'); if (b0) { b0.x = 5.4; b0.y = -.2; b0.vx = -2.1; b0.vy = -.25; b0.still = 0; b0.z = b0.r + .4; b0.vz = .8; shot([3.4, -4.6, 1.3], [2.7, -.45, .55], 28); await wait(2400); b0.x = 2.42; b0.y = -.72; b0.vx = b0.vy = 0; await lines('공이 하나 굴러와 아버지 발 앞에 멎었다.\n저쪽에서 아이가 손을 흔든다.', '아이: 아저씨! 공이요!'); const i = await choose(['아버지가 차실 때까지 기다리기', '내가 차 주기'], { warm: 1 }); d.look = { x: 2.42, y: -.72, h: 0 }; await wait(i ? 500 : 2400); if (!i) await lines('아버지가 공을 내려다본다. 오래 내려다본다.\n내 팔을 꼭 붙잡고, 발을 조금 든다.'); b0.vx = i ? 4.2 : 2.6; b0.vy = .5; b0.vz = i ? 1.6 : .7; b0.still = 0; sfx('soft', .7); await wait(1800); await lines(...(i ? ['공은 잘 갔다. 아이가 꾸벅 인사를 했다.', '아버지는 아직 발을 반쯤 들고 계셨다.\n차시려던 것이었다. 또 내가 빨랐다.'] : ['툭. 공이 세 걸음쯤 굴러갔다.\n아이가 달려와 주워 들고 꾸벅 인사를 했다.', '아버지: ……옛날에는 잘 찼어.', '해인: 지금도 잘 차시는데요.'])); d.look = null; follow(); } }
  await stroll(4.1);
  shot([4.9, -4.0, 1.35], [4.0, -.4, .9], 27); lookAt9(); await wait(700); await lines('아버지: 천천히 와라.', async () => wait(900), '아버지: ……안 도망간다.', '나는 바로 옆에서 걷고 있는데, 아버지는 그렇게 말씀하셨다.'); say1('slow'); d.look = null; follow(); await stroll(6.0); goal(''); await lines(M().rush ? '의자에 닿았다. 이십 분이 걸렸다.' : '의자에 닿았다. 이십 분이 걸렸다.\n한 번도 재촉하지 않았다. 그것이 조금 자랑스러웠다.'); await dark(1);
}
const BENCH = { gz: 0, seat: .40, fg: .06 };
function bench9() { scene_('san', 'spring', {}, 'petal'); as(P.me); put('cane', 'cane', 5.80, .985, -.012, 0, 1.07).rotation.x = -.19; P.olddad.show(6.12, 1.18, 0, 'sit', BENCH); P.olddad.smile = .3; P.me.show(6.72, 1.18, 0, 'sit', BENCH); hero.lock = 1; shot([5.6, -4.4, 1.5], [6.4, 1.0, .75], 28); cut(); amb({ birds: .55, wind: .1 }); mus('walk', .55); }
async function nine2() {
  bench9(); await dark(0, 1200); await lines('의자에 앉았다. 무릎에 가계부를 폈다.\n가져오길 잘했다.', '천천히 오라고 했다. 안 도망간다고.\n누구에게 하던 말일까.'); hero.hold(model('i_ledger_open', true), 'both', [0, -.30, -.06], [-22, 0, 0]); await palm('rub', { n: 6, p: () => [hero.x, hero.y - .35, .62], ask: '종이에 앉은 꽃잎을 쓸어 낸다', say: [[.5, '쓸어 내면 또 앉는다.'], [.9, '한 장은 그대로 끼워 두기로 했다.']] }); await lines('1980년 봄. 내가 돌을 막 지난 때다.');
  await pages({ '4월 6일': '4월 6일. 해인이 잡고 서는 건 하는데 손만 떼면 주저앉음. 옆집 애는 벌써 뜀.', '4월 15일': ['4월 15일. 해인이 마당에서 처음 걸음. 네 발짝.', '애 아버지 일도 안 가고 쪼그리고 앉아 한나절 기다림. 다리 저려서 못 일어남.'], '4월 21일': '4월 21일. 애 무릎 성할 날이 없음. 빨간약 한 병 다 씀. 이제 앉아 있질 않음.' }, '4월 15일', '누군가의 걸음을 기다린 날', { '4월 6일': '어머니도 재촉하고 싶으셨던 모양이다.', '4월 21일': '걷기 시작한 다음이다. 그 앞을 찾아본다.' });
  await inspectClue('step', { take: '기억하기' }); clue('step'); await join('slow'); await dark(1, 1600);
}
async function nine3() {
  scene_('e80', 'spring', {}); as(P.dad); const d = P.dad, t = P.tod; d.show(-4.15, -5.05, 90, 'open'); d.smile = .2; t.show(-1.75, -5.05, -90); t.speed = .5; P.mom.show(2.47, -4.07, -106, 'wash'); put('ba', 'basin', 2.0, -3.9, -.243); hero.lock = 1; const cam = (k = 1) => shot([-3.0, -5.05 - 4.6 * k, .95], [-2.95, -5.0, .22], 27); cam(); cut(); const op = await title('뒷면', '한나절', '1980년 4월 15일, 옛집 마당'); amb({ birds: .55, far: .4 }); mus('baby', .6); await op();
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
  bench9(); await dark(0, 1600); await touch([
    { n: '발치', p: [6.4, .35, .05], do: () => lines('개미가 한 줄로 지나간다. 아버지가 먼저 보고 계셨다.\n발을 조금 옆으로 옮기신다. 밟을까 봐.') },
    { n: '걸어온 길', p: [4.6, -.4, .1], do: () => lines('돌아보니 벚나무가 저만치 있다.\n이십 분을 걸었는데 여기서 다 보인다. 한 걸음도 빠짐없이.') },
    { n: '아버지의 무릎', p: [6.12, .72, .50], do: async () => { await lines('무릎에 꽃잎이 석 장. 아버지가 하나씩 집어 보려 하신다.\n손끝에서 자꾸 미끄러진다.'); await palm('hold', { n: 4, p: [6.12, .72, .50], ask: '손바닥을 받쳐 드린다', say: [[.6, '한 장이 내 손바닥으로 떨어진다.']] }); await lines('아버지: ……하나.', '하나를 다 세셨다.'); } },
  ]); P.me.look = { x: 6.1, y: .8, h: 1.1 }; await lines('해인: 아버지. 나 처음 걸을 때, 한나절 기다리셨다면서요.', '아버지: …….'); shot([5.9, -3.2, 1.4], [6.4, 1.0, .85], 25); await lines('해인: 오늘은 이십 분밖에 안 걸렸어요.'); P.olddad.look = { x: 6.7, y: .8, h: 1.2 }; await wait(1400); P.olddad.smile = 1; P.me.smile = 1; await lines('아버지: ……많이 늘었네.', '누구의 걸음을 말씀하신 것인지는 모르겠다.\n둘 다 웃었다.'); sfx('line', .7); await photo('많이 늘었네'); const i = await choose(['이제 갈까요', '조금 더 앉아 있어요'], { warm: 1 });
  if (i) { M().stay9 = 1; shot([5.6, -4.8, 1.6], [6.4, 1.0, .75], 28); mood('dusk'); await wait(2600); await lines('해가 기울 때까지 앉아 있었다. 꽃잎이 무릎에 쌓였다.\n아버지는 세고 계셨다. 셀 때마다 다른 수가 나왔다.'); }
  await lines('아버지: ……가자. 늦는다.', '해인: 안 늦어요. 천천히 가요.', '돌아가는 길에는 한 번도 시계를 보지 않았다.'); await dark(1, 1800);
}

/** 모신 곳에 카네이션을 놓는 자리 [x, y, z, 기울기] */
const CARN = { bongan: [.62, 1.2, 1.095], sup: [.62, .2, .0], jandi: [-.6, .05, .0], tteul: [4.6, -.1, .0], bada: [2.9, .8, .0], myo: [0, -.70, .185] };
/** 왼쪽 가슴에 꽃을 달아 드림. 장면이 바뀌면 떨어짐 */
function pin_(w) { w.pin?.removeFromParent(); const o = w.pin = model('i_corsage', true); o.position.set(.085, -.165, .10); o.rotation.set(-.12, 0, .30); o.scale.setScalar(.8); w.B.chest.add(o); tmp.push(() => o.removeFromParent()); }
async function nine5() {
  const k = placeOf(), V = AGAIN[k], E = VISIT[k], sea = k == 'bada'; await beside('now'); put('c1', 'corsage', -.08, 40.02, .366, 20).rotation.x = -1.2; put('c2', 'carn', -.28, 40.20, .363).rotation.set(1.5, 0, 1.1); const op = await title('9장', '두 송이', '2026년 5월 8일, 어버이날'); await op();
  await lines('꽃집에서 두 송이를 달라고 했다.\n말하고 나서야 한 송이면 된다는 것을 알았다. 그래도 고쳐 말하지 않았다.', '작년에는 전화도 못 하고 그림 하나를 보냈다. 카네이션 그림.\n어머니의 답장은 "그래 고맙다 밥은"이었다.'); await choose(['아버지께 달아 드리기'], { warm: 1 }); await handOn(); take('c1'); pin_(P.olddad); await lines('아버지: ……곱네.', '해인: 어버이날이에요.', '아버지: 누가 줬나.', '해인: 제가요. 해인이가요.', '아버지: 해인이는 학교 갔지.', '아버지가 꽃을 한 번 더 들여다보셨다.\n해인이 오면 주겠다고 하셨다.'); await photo('곱네'); await lines('남은 한 송이를 들고 집을 나섰다.'); await dark(1);
  scene_(k == 'tteul' ? 'jandi' : k, sea ? 'sea' : E.mood || 'spring', E.lamps || {}); as(P.me); V.set(); hero.show(...V.at); hold2(hero, 'carn', [0, -.30, -.12]); camJump(); amb(sea ? { wind: .5 } : { birds: E.lamps ? 0 : .4, tube: E.lamps ? .2 : 0 }); mus('alone', .45); await dark(0); let on = 0;
  await lines('오늘은 사람이 많다. 다들 붉은 꽃을 한 송이씩 들고, 말이 없다.'); acts([{ id: 'mom', n: '어머니', p: V.spot[0], to: V.spot[1], r: 1.4, do: async () => on = 1 }]); goal('어버이날', '어머니에게 꽃 드리기'); await did(() => on); goal(''); acts([]);
  hero.do(E.lamps ? 'reach' : 'crouch', { h: 1.1, busy: 1 }); await wait(900); hero.drop(); const c = CARN[k]; if (E.lamps) put('cn', 'carn', .47, 1.425, 1.122, 0, .45).rotation.y = Math.PI / 2; else put('cn', 'carn', c[0], c[1] + .19, c[2] + .055).rotation.x = 1.5; sfx('soft', .6); const w = E.lamps ? 1 : 0; hero.keep = 1; hero.do('idle'); hero.show(c[0] - .72, c[1] - (w ? .5 : .35), 125); shot([c[0] + .7, c[1] - (w ? 3.7 : 5.0), c[2] + (w ? .55 : 1.6)], [c[0] - .3, c[1], c[2] + (w ? .02 : k == 'myo' ? .36 : .72)], 27); await wait(700); await lines(sea ? '뱃머리에 꽃을 놓았다. 돌아갈 때 물에 띄울 것이다.' : '꽃을 놓았다. 이제는 달아 드릴 수가 없어서, 앞에 놓아 드렸다.');
  await lines('할 말을 준비해 왔다.'); await mute([['보고 싶어요', () => lines('해인: 엄마, 오늘 날 좋네.')], ['전화 못 받아서 미안해요', () => lines('해인: 밥은 먹고 왔어요.')], ['아프다고 왜 말 안 했어요', () => lines('해인: 꽃 비싼 거야, 이거.', '어머니가 들으셨으면 "비싼 걸 뭐 하러 사" 하셨을 것이다.', async () => wait(2200))]]);
  await lines('옆에서 어떤 아이가 큰 소리로 노래를 불렀다. 유치원에서 배운 모양이었다.\n끝까지 부르고, 인사도 했다.', '나는 한 번도 끝까지 불러 드린 적이 없었다.'); hero.do('bow', { a: 34 }); await wait(3200); hero.do('idle'); await photo('두 송이'); hero.keep = 0; await dark(1, 1800);
}
/** 해지한 어머니의 번호에 다른 사람이 삶 */
async function nine6() {
  scene_('gyeot', 'night', { gyeot: 2.4, maru: 3 }); CLOCK.at(21); LAMPS.maru.position.set(-.3, 37.6, 1.9); as(P.me); P.me.show(.75, 39.4, 14); hero.lock = 1; shot([.1, 35.6, 1.5], [.35, 39.5, .92], 26); cut(); amb({ clock: .35, city: .2 }); mus('alone', .35); await dark(0, 1600);
  await lines('칠월. 아버지가 먼저 주무신다.', '오늘 아버지가 신발 끈을 혼자 매셨다. 끈 없는 신발인데, 매는 시늉을 끝까지 하셨다.\n말할 사람이 있었으면 했다.', '저녁 아홉 시였다.\n손이 먼저 눌렀다.'); CLK = '21:00'; hero.do('phone', { who: '엄마' }); await wait(700); await lines('어머니 번호는 지난겨울에 해지했다. 그건 안다.\n없는 번호라는 말이라도 듣고 끊으려고 했다.'); sfx('ring', .25); await wait(2300); sfx('ring', .22); await wait(2000); await lines('???: 여보세요?', async () => wait(900), '젊은 목소리였다.'); await choose(['잘못 걸었습니다'], { warm: 1 }); await lines('해인: 죄송합니다. 잘못 걸었습니다.', '???: 아, 네. ……저기요.', '???: 혹시, 어머니 찾으세요?'); await wait(1500);
  await lines('???: 이 번호 받고 나서요. 가끔 와요, 이 시간쯤에.', '???: 아무 말씀 안 하시고 한참 계시다가, "엄마" 한 번 하고 끊는 분이 계세요.', '해준이다.', '???: 처음엔 번호를 바꿀까 했는데요. ……그냥 쓰고 있어요.', '???: 그러니까, 또 거셔도 돼요.'); const i = await choose(['고맙습니다', '이제 안 걸게요']); await lines(i ? '해인: 이제 안 걸게요. 죄송합니다.' : '해인: 고맙습니다.', '끊으려다가, 말이 하나 더 나왔다.', '해인: 저, 밥은 드셨어요?', '???: ……네. 먹었어요.', '해인: 네. 그럼 됐어요.'); hero.do('idle'); sfx('click', .4); await wait(1800);
  hero.do('read'); TEL.show(phone_('smart', scr.chat('해준', [[1, '너 엄마한테 전화했지.', '21:14']]))); await lines('해준에게 문자를 썼다.', async () => { await wait(1700); sfx('vibe', .25); TEL.show(phone_('smart', scr.chat('해준', [[1, '너 엄마한테 전화했지.', '21:14'], [0, '형도?', '21:15']]))); await wait(1600); }); TEL.close(); await wait(1400); await photo('저녁 아홉 시, 다시'); await lines('그 번호로 다시 걸지는 않았다.\n아홉 시가 되면 해준에게 걸었다. 별일 없지, 하고.'); await dark(1, 1800);
}
/** 어머니가 적어 둔 종이. R 종교, add 해인이 써 넣은 줄, late 추석 밤에 어머니가 더 적은 줄까지. 줄마다 식구가 있는데 어머니만 없음 */
const NAMES9 = (R, add, late) => { const [t, L, a, l] = [
  ['상 차리는 자리', ['맨 뒤에 사진', '그 앞에 송편', '술은 한 잔만', '나물하고 과일', '절은 애 아버지, 해인이, 해준이'], '맨 뒤에 엄마'],
  ['등 켤 이름', ['애 아버지', '해인이', '해준이', '정순이', '옆집 할머니'], '연화심'],
  ['기도한 달', ['3월 해인이 생일', '5월 해준이 기침', '6월 애 아버지 병원', '8월 정순이 어깨', '10월 해인이 오는 길'], '9월 엄마 병원'],
  ['부를 이름', ['애 아버지', '해인이', '해준이', '정순이', '옆집 할머니'], '안젤라'],
  ['송편 나눌 데', ['해인이 깨 열 개', '해준이 콩 열 개', '애 아버지 다섯 개', '정순이네 한 통', '옆집 한 접시'], '엄마 깨 열 개'],
  ['고마운 일', ['해준이 전화', '정순이 단감', '옆집 할머니 무 두 개', '애 아버지 밥 다 먹음'], '엄마 송편', '해인이 왔다 감']][R]; return { t, L: late && l ? [...L, l] : L, add: add && a }; };
/** 뒤의 추석에서 종이를 찾는 대목. b 꺼낸 것 [모형, 크기], f 찾은 말, d 서류 이름과 말, s 형제의 말, w 빠진 까닭, a 써 넣은 뒤, z 다시 읽고, p 사진 */
const Q9 = [
  { b: ['jegi', .8], f: '유품 상자에서 보자기에 싼 제기를 꺼냈다.\n맨 밑 그릇에 종이가 한 장 접혀 있었다.', d: ['상 차리는 자리를 적은 종이', '어머니 글씨다. 무엇을 어디에 놓는지, 누가 절하는지 적혀 있다.'], s: ['해준: 우리 거의 맞게 놓았네.', '해준: ……엄마 자리는?'], w: '무엇을 놓고 누가 절하는지는 다 적으면서 자기 자리만 없었다.\n빠진 줄도 모르셨을 것이다.', a: '맨 밑에 한 줄을 더했다. 맨 뒤에 엄마.', z: '처음부터 다시 읽었다.\n이번에는 빠진 자리가 없었다.', p: '맨 뒤에 엄마' },
  { b: ['memo', 1], f: '유품 상자에 말아 둔 절 달력을 폈다. 달마다 초하루에 동그라미가 있다.\n안쪽에서 종이 한 장이 떨어졌다.', d: ['등 켤 이름을 적은 종이', '어머니 글씨로 이름이 적혀 있다.\n접었다 편 자국이 여러 겹이다.'], s: ['해준: 우리 다 있네. 정순이도 있고.', '해준: ……엄마는?'], w: '남의 등은 다 켜 주면서 자기 등만 없었다.\n빠진 줄도 모르셨을 것이다.', a: '맨 밑에 한 줄을 더했다. 연화심.', z: '처음부터 다시 읽었다.\n이번에는 빠진 사람이 없었다.', e: ['다음 날 해준이 절에 전화했다.\n빈자리에 등이 하나 더 켜졌다고 했다.'], p: '연화심' },
  { b: ['gido', .9], f: '유품 상자에서 나온 성경을 폈다. 연필로 그은 밑줄이 많다.\n사이에서 종이 한 장이 떨어졌다.', d: ['성경 사이의 종이', '어머니 글씨다. 달마다 한 줄씩 적혀 있다.'], s: ['해준: 오월에 나 기침한 것도 있네. 말한 적도 없는데.', '해준: ……구월은?'], w: '구월은 가계부에서 보았다. 9월 2일, 병원. 별말 없음.\n식구 일은 다 적으면서 자기가 아픈 달만 비워 두셨다.', a: '맨 밑에 한 줄을 더했다. 구월, 엄마 병원.', z: '처음부터 다시 읽었다.\n이번에는 빠진 달이 없었다.', p: '9월 엄마 병원' },
  { b: ['gido', .9], f: '유품 상자에서 나온 기도서를 폈다. 귀퉁이가 닳아 둥글다.\n갈피에서 종이 한 장이 떨어졌다.', d: ['기도서 갈피의 종이', '어머니 글씨로 이름이 적혀 있다.\n접었다 편 자국이 여러 겹이다.'], s: ['해준: 우리 다 있네. 정순이도 있고.', '해준: ……엄마는?'], w: '남의 이름은 다 부르면서 자기 이름만 없었다.\n빠진 줄도 모르셨을 것이다.', a: '맨 밑에 한 줄을 더했다. 안젤라.', z: '처음부터 다시 읽었다.\n이번에는 빠진 사람이 없었다.', p: '안젤라' },
  { b: ['ledger', .9], f: '유품 상자에 있던 작년 가계부를 폈다.\n갈피에서 종이 한 장이 떨어졌다.', d: ['송편 나눌 종이', '어머니 글씨다. 누구에게 몇 개씩인지 적혀 있다.'], s: ['해준: 우리 다 있네. 정순이네도 있고.', '해준: ……엄마는?'], w: '남의 몫은 다 세면서 자기 몫만 없었다.\n빠진 줄도 모르셨을 것이다.', a: '맨 밑에 한 줄을 더했다. 엄마도 깨.', z: '처음부터 다시 읽었다.\n이번에는 빠진 사람이 없었다.', p: '엄마 깨 열 개' },
  { b: ['gido', .9], f: '유품 상자에서 나온 교전을 폈다. 책장 끝이 손때로 부드럽다.\n사이에서 종이 한 장이 떨어졌다.', d: ['교전 사이의 종이', '어머니 글씨다. 맨 끝 줄은 작년 추석에 적으신 것이다.'], s: ['해준: 사십 분 있다 간 것도 고마운 일이야?', '해준: ……근데 엄마가 한 일은 하나도 없네.'], w: '남에게 고마운 일만 적고, 자기가 해 준 일은 적지 않으셨다.\n적을 일인 줄도 모르셨을 것이다.', a: '맨 밑에 한 줄을 더했다. 엄마 송편.', z: '처음부터 다시 읽었다.\n이번에는 빠진 것이 없었다.', p: '엄마 송편' },
];
/** 어머니 없는 첫 추석. 형제가 송편을 빚어 보고서야 보자기 밑에 무엇이 있었는지 앎. 아버지의 마음은 짐작해 적지 않음 */
async function nineC() {
  const R = J().rite, ca = R == 3, q = Q9[R], me = P.me, h = P.hj, d = P.olddad, X = .98, Y = 40.62, T = .3135; let op;
  if (ca) {
    const PEW = { gz: 0, seat: .44 }; scene_('seong', 'hall', { p1: 2.6, p2: 2.6 }); as(me); hero.lock = 1; me.show(1.25, -1.40, 180, 'sit', PEW); h.show(1.92, -1.40, 180, 'sit', PEW); d.show(2.62, -1.40, 180, 'sit', PEW); d.shut = 1; P.js.show(-1.35, -1.40, 180, 'sit', PEW); P.sb.show(0, .95, 0, 'pray'); shot([.55, -7.4, 2.05], [.75, -.2, 1.12], 29); cut(); amb({}); mus('alone', .3);
    op = await title('9장', '보자기 밑', '2026년 9월 25일, 추석 아침'); await op(); await lines('추석 아침, 어머니가 다니시던 성당에 갔다.\n명절에는 먼저 간 사람들을 기억하며 미사를 드린다고 했다. [관습]', '해준: 우리 신자도 아닌데, 들어가도 되나.', '해인: 뒤에 조용히 앉아 있으면 된대.');
    await doc_('성당 입구에 붙은 종이', 'names', '오늘 함께 기억하는 사람들이라고 했다.\n성당마다 하는 방법은 다르다. [예시]', { close: '닫기' }, { t: '추석 위령미사', L: ['김복순 마리아', '이영호 요셉', '박상철 베드로', '한정임 안젤라', '최순덕 데레사'], on: 3 });
    await lines('해준: 내가 지난주에 전화해서 넣어 달라고 했어.\n세례명을 물어보는데, 몰라서 한참 찾았어.', '한정임은 안다. 엄마도 알고, 땡감 색시도 안다.\n안젤라는 처음 만나는 사람 같았다.'); await palm('hold', { n: 5, p: [1.25, -1.2, 1.25], ask: '이름이 불릴 때까지 기다린다', say: [[.25, '모르는 이름이 하나씩 지나간다'], [.6, '이름마다 누군가 고개를 든다'], [.93, '한정임 안젤라']] });
    me.look = { x: 1.92, y: -1.2, h: 1.1 }; h.look = { x: 1.25, y: -1.2, h: 1.1 }; await wait(1200); await lines('해준: 방금 엄마 맞지.', '해인: 응.', '어머니가 앉으시던 자리가 어디였는지는 모른다.\n물어본 적이 없었다.'); await photo('한정임 안젤라'); await dark(1, 1400);
  }
  if (R == 1) {
    scene_('jeol', 'hall', { p1: 2.6, p2: 2.6 }); as(me); hero.lock = 1; me.show(0, -1.55, 180, 'floor'); h.show(1.24, -1.55, 180, 'floor'); d.show(2.48, -1.55, 180, 'floor'); P.js.show(-1.24, -1.55, 180, 'floor'); P.su.show(0, .55, 180, 'pray'); shot([.55, -7.4, 2.05], [.75, -.2, 1.22], 29); cut(); amb({}); mus('alone', .3);
    op = await title('9장', '보자기 밑', '2026년 9월 25일, 추석 아침'); await op(); await lines('추석 아침, 어머니가 다니시던 절에 갔다.\n명절에는 여러 집이 모여 함께 차례를 지낸다고 했다. [관습]', '해준: 우리 절하는 법도 잘 모르는데, 괜찮나.', '해인: 옆 사람 보고 따라 하면 된대.');
    await doc_('법당 앞에 붙은 종이', 'names', '오늘 함께 모시는 이름이라고 했다.\n절마다 하는 방법은 다르다. [예시]', { close: '닫기' }, { t: '추석 합동차례', L: ['김복순 보현행', '이영호', '박상철', '한정임 연화심', '최순덕 자비행'], on: 3 });
    await lines('해준: 내가 지난주에 전화해서 넣어 달라고 했어.\n법명을 물어보는데, 입에서 바로 안 나오더라.', '한정임은 안다. 엄마도 알고, 땡감 색시도 안다.\n연화심은 장례 때 한 번 들은 이름이었다.'); await palm('hold', { n: 5, p: [0, -1.4, 1.0], ask: '이름이 불릴 때까지 기다린다', say: [[.25, '모르는 이름이 하나씩 지나간다'], [.6, '이름마다 누군가 고개를 든다'], [.93, '한정임 연화심']] });
    me.look = { x: 1.24, y: -1.2, h: .9 }; h.look = { x: 0, y: -1.2, h: .9 }; await wait(1200); await lines('해준: 방금 엄마 맞지.', '해인: 응.'); await photo('한정임 연화심');
    me.look = h.look = { x: 2.6, y: 1.5, h: 1.2 }; shot([1.9, -3.0, 1.5], [2.35, 1.5, 1.32], 32, 1.4); await wait(1800); await lines('옆벽에 작은 등이 줄지어 켜져 있었다.\n등마다 이름이 하나씩 붙어 있다. [예시]', '우리 이름이 나란히 있었다. 아버지, 나, 해준이.', '해준: 우리 거 누가 켰지.', '물어보지 않아도 알 것 같았다.\n그 아래 줄에 등 없는 자리가 하나 있었다.'); me.look = h.look = null; await dark(1, 1400);
  }
  scene_('gyeot', 'day', { gyeot: 3 }); as(me); hero.lock = 1; d.show(-.42, 40.95, 0, 'sit', SOFA); d.smile = .2; me.show(-1.24, 39.86, 58, 'floor', { down: 12 }); h.show(.38, 39.86, -58, 'floor', { down: 12 }); put('dg', 'dough', -.36, 39.88, T, 180); shot([-.42, 35.9, 1.72], [-.40, 40.10, .58], 26); cut(); amb({ clock: .3, birds: .2 }); mus('now', .4);
  if (ca || R == 1) await dark(0, 1000); else { op = await title('9장', '보자기 밑', '2026년 9월 25일, 추석'); await op(); await lines('어머니가 안 계신 첫 추석이다.'); }
  await lines('해준이 쌀가루하고 콩을 사 왔다.', '해인: 송편을 뭐하러 만들어. 사면 되는데.'); await wait(1300); await lines('말해 놓고 입을 다물었다.\n작년 이날에도 똑같은 말을 했다.', '해준: 그냥. 한 번은 해 보고 싶어서.');
  const S9 = [me, h].map(w => w.hold(model('i_songp', true), 'both', [0, -.30, -.10], [0, 0, 0], .8)); await palm('rub', { n: 8, p: [-.44, 39.80, .52], ask: '송편을 빚는다', say: [[.15, '반죽이 자꾸 갈라진다'], [.35, '콩을 많이 넣으면 옆구리가 터진다'], [.6, '형 것은 왜 만두 같아?'], [.85, '한 시간에 열세 개']] }); me.drop(); h.drop(); me.do('floor', { down: 12 }); h.do('floor', { down: 12 });
  await lines('해준: 엄마는 이걸 몇 시에 일어나서 했을까.', '대답할 수가 없었다. 물어본 적이 없어서.'); await dark(1, 700); take('dg'); put('sb', 'songbad', -.33, 39.92, T, 0, .92); await dark(0, 700);
  await lines('찌고 나니 김이 올랐다. 식으면 겉이 마른다고 봉투에 적혀 있었다.\n덮을 것을 찾아보니, 옛집에서 가져온 보자기가 있었다.'); await choose(['보자기 덮기'], { warm: 1 }); me.do('floor', { write: 1, down: 14 }); await wait(500); take('sb'); put('sc', 'songcover', -.33, 39.92, T, 0, .92); sfx('soft', .7); await wait(500); me.do('floor', { down: 14 }); mus(null, 0, 2); me.look = { x: -.42, y: 39.9, h: .4 }; me.smile = 0;
  shot([-.42, 37.6, 1.35], [-.42, 39.95, .42], 24, 1.2); await wait(2600); await lines('가운데가 볼록하고, 네 귀가 늘어졌다.', '본 적이 있다. 작년 추석에, 어머니 상 위에서.', '"저건 뭐예요?"', '"행주 말리는 거야."'); await wait(2400);
  h.look = { x: -1.12, y: 39.86, h: .95 }; shot([-.42, 35.9, 1.72], [-.40, 40.10, .58], 26, 1.2); await lines('해준: 형. 왜 그래.', '해인: ……행주가 아니었어.', '해준: 뭐가?'); await mute([['힘들게 뭐하러 만드냐고 했어', () => lines('해인: 아니야. 식기 전에 먹자.')], ['하나 먹어 볼 걸', () => lines('해인: 아니야. 먹자. 마르겠다.')], ['엄마는 맛있다고 하셨어', () => lines('해인: 아니야. 하나 먹어 봐.')]]);
  me.do('floor', { write: 1, down: 12 }); await wait(500); take('sc'); put('sb', 'songbad', -.33, 39.92, T, 0, .92); sfx('soft', .6); await wait(600); me.do('floor', { down: 12 }); h.look = null; mus('sit', .45); await lines('싱거웠다. 콩은 덜 익었다.\n하나를 다 먹고, 하나를 더 먹었다.', '해준: 맛없다, 그치.', '해인: 응. 하나 더 줘.', '아버지께도 작게 잘라 드렸다. 천천히, 끝까지 드셨다.', '아버지: 콩이네.', '해인: 네. 콩이에요.'); await photo('열세 개'); await dark(1, 1200);
  // 어머니 사진 앞
  const rice = R != 2 && R != 5; if (rice) take('sb'); put('cs', 'chasang', X, Y, 0, 0, .92); put('por', por7(), X, Y + .15, .30, 0, .60); const mid = R == 4; if (rice) put('sb', 'songbad', X + (mid ? 0 : .30), Y - (mid ? .10 : .06), .30, 0, mid ? .85 : .72); me.show(X - .80, 39.66, 180); h.show(X + .66, 39.66, 180); d.show(-.78, 40.95, 20, 'sit', SOFA); shot([.36, 34.2, 1.62], [.34, 40.3, .79], 18.4); cut(); if (ca) put('cr', 'cross', X - .30, Y + .13, .30, 0, .62); me.look = h.look = { x: X, y: Y + .15, h: .5 }; lamps({ gyeot: 1.2 }); amb({ clock: .3 }); mus('alone', .4); await dark(0, 1000);
  if (ca) {
    await lines('상에 십자가와 어머니 사진을 모셨다. 음식은 우리가 빚은 것만 놓았다. [관습]', '집에서 하는 예식은 꼭 해야 하는 것은 아니라고, 성당에서 준 종이에 적혀 있었다.\n할 수 있는 만큼만 하기로 했다. [관습]');
    await choose(['촛불 켜기']); await hand7(.55); for (const x of [-.43, .43]) put('cd' + x, 'candle', X + x, Y + .10, .30, 0, .78); sfx('soft', .3); idle9(); await wait(700);
    await choose(['성호 긋기']); for (let i = 0; i < 4; i++) { me.do('cross', { i }); h.do('cross', { i }); await wait(750); } me.do('pray'); h.do('pray'); await wait(1600); await lines('이마, 가슴, 왼쪽 어깨, 오른쪽 어깨.\n장례 때 배운 것을 손이 기억했다.'); idle9();
    await choose(['향 피우기']); await hand7(.55); put('hy', 'hyangno', X, Y - .10, .30, 0, .62); sfx('soft', .3); idle9(); await wait(900); await choose(['두 번 절하기']); await bows7(2); await lines('향을 피우고, 함께 큰절을 두 번 했다. [관습]');
    await palm('hold', { n: 6, p: [X, Y - .1, .95], ask: '잠시 말없이 어머니를 생각한다', say: [[.45, '무슨 말을 해야 할지 몰라서'], [.75, '말하지 않아도 되는 것이 좋았다']] });
  } else if (R < 2) {
    const fire = async () => { await choose(['촛불 켜기']); await hand7(.55); for (const x of [-.43, .43]) put('cd' + x, 'candle', X + x, Y + .10, .30, 0, .78); sfx('soft', .3); idle9(); await wait(700); }, inc = async () => { await choose(['향 피우기']); await hand7(.55); put('hy', 'hyangno', X, Y - .15, .30, 0, .62); sfx('soft', .3); idle9(); await wait(900); };
    put('gw', 'gwail', X - .30, Y - .06, .30, 0, .95); put('nm', 'namul', X, Y, .30, 0, .72);
    if (R) await lines('상에 어머니 사진을 모셨다. 고기와 술은 놓지 않았다.\n과일과 나물, 우리가 빚은 송편을 올렸다. [관습]'); else await lines('사진은 맨 뒤에, 송편은 그 앞에 놓았다.\n나물과 과일은 해준이 사 왔다.', '무엇을 어디에 놓을지 몰라 전화로 물어보니,\n자리는 꼭 지켜야 하는 것이 아니라고 했다. [관습]');
    await fire(); await inc(); await choose([R ? '차 올리기' : '술 한 잔 올리기']); await hand7(.55); put('jn', R ? 'chat' : 'jan', X + .13, Y - .15, .30, 0, .8); sfx('dish', .3); idle9(); await wait(700);
    if (R) { await lines('술 대신 맑은 차를 올렸다. [관습]\n어머니는 뜨거운 것을 식혀 드시던 분이라, 조금 기다렸다.'); await choose(['두 손 모으기']); pray7(); await wait(2400); idle7(); }
    else await lines('추석에는 술을 한 번만 올린다고 했다. [관습]\n한 잔이라, 넘치지 않게 오래 따랐다.');
    await choose(['두 번 절하기']); await bows7(2); await lines(R ? '두 손을 모으고, 함께 큰절을 두 번 했다. [관습]' : '함께 두 번 절했다. [관습]\n이번에는 해준이 나와 똑같이 일어났다.'); await palm('hold', { n: 6, p: [X, Y - .1, .95], ask: '잠시 말없이 어머니를 생각한다', say: [[.45, '무슨 말을 해야 할지 몰라서'], [.75, '말하지 않아도 되는 것이 좋았다']] });
  } else if (R == 2) {
    put('fl', 'kkot', X + .27, Y + .06, .30, 0, .95);
    await lines('상에는 어머니 사진과 꽃만 두었다. 향도 술도 놓지 않았다. [관습]\n송편은 거실 상에 그대로 두었다. 예배가 끝나면 먹을 것이다.'); await doc_('교회에서 받은 순서지', 'names', '어머니가 다니시던 교회에서 챙겨 주었다.\n적힌 순서는 교회마다 다르다. [예시]', { close: '닫기' }, { t: '추석 가정예배', L: ['찬송', '기도', '성경 읽기', '어머니 이야기 나누기', '찬송'] });
    await choose(['찬송 부르기']); hbook(me, 'paper'); hbook(h, 'paper'); await wait(1500); await lines('어머니가 설거지하며 부르시던 노래로 골랐다.\n가사는 종이를 보았고, 가락은 둘 다 알고 있었다.'); me.drop(); h.drop(); idle9();
    await choose(['고개 숙여 기도하기']); pray7(); await wait(2600); await lines('절은 하지 않는다. 눈을 감고 서서 기도했다. [관습]\n무슨 말로 끝내야 할지 몰라서, 해준이 먼저 고개를 들 때까지 기다렸다.'); idle7();
    await choose(['성경 읽기']); hbook(me); await wait(900); await lines('밑줄이 그어진 데를 폈다. 연필 줄이 두 번 지나간 자리였다.\n내가 한 줄, 해준이 한 줄 읽었다.'); me.drop(); idle9();
    await choose(['어머니 이야기 나누기']); me.look = { x: h.x, y: h.y, h: 1.4 }; h.look = { x: me.x, y: me.y, h: 1.4 }; await lines('해준: 엄마는 찬송 부를 때 꼭 한 박자씩 늦었어.', '해인: 물소리 때문에 그랬지.', '해준: 교회에서도 늦었대. 아까 전화받은 분이 그러시더라.'); await wait(700); me.look = h.look = { x: X, y: Y + .15, h: .5 }; await palm('hold', { n: 6, p: [X, Y - .1, .95], ask: '잠시 말없이 어머니를 생각한다', say: [[.45, '무슨 말을 해야 할지 몰라서'], [.75, '말하지 않아도 되는 것이 좋았다']] });
  } else if (R == 5) {
    put('iw', 'ilwon', X - .29, Y + .10, .30, 0, .82); put('fl', 'kkot', X + .29, Y + .06, .30, 0, .95);
    await lines('상에는 일원상과 어머니 사진, 꽃을 두었다.\n송편은 거실 상에 그대로 두었다. 끝나면 먹을 것이다. [예시]', '교당에 모여 함께 지내는 곳도 있다고 했다. 우리는 집에서 하기로 했다. [예시]');
    await choose(['마음 모으기']); pray7(); await wait(2800); await lines('눈을 감고 숨을 골랐다. 입정이라고 했다. [관습]\n장례 때 배운 것 가운데 이것이 제일 오래 남았다.'); idle7();
    await choose(['향 피우기']); await hand7(.55); put('hy', 'hyangno', X, Y - .12, .30, 0, .62); sfx('soft', .3); idle9(); await wait(900);
    await choose(['경전 읽기']); hbook(me); await wait(900); await lines('교전을 펴고 한 줄씩 돌아가며 읽었다. [관습]\n장례 때는 목이 잠겨 해준이 이어 읽었는데, 이번에는 내 줄을 끝까지 읽었다.'); me.drop(); idle9();
    await choose(['고개 숙이기'], { warm: 1 }); await both(28, 3000); await palm('hold', { n: 6, p: [X, Y - .1, .95], ask: '잠시 말없이 어머니를 생각한다', say: [[.45, '무슨 말을 해야 할지 몰라서'], [.75, '말하지 않아도 되는 것이 좋았다']] });
  } else {
    await lines('어머니 사진 앞에 우리가 빚은 것을 놓았다.\n모양은 이래도, 제일 고운 것으로 골랐다.', '정해진 순서가 없어서, 다음은 우리가 정했다.', '해준: 엄마 좋아하시던 거 하나만 더 놓자.'); const i = await choose(['콩자반', '단감 하나'], { warm: 1 }); await hand7(.55); put('gm', i ? 'gam' : 'banchan', X - .30, Y - .04, .30, 0, i ? 1 : .6); sfx('dish', .3); idle9(); await wait(700);
    await lines(...i ? ['해준: 아버지는 땡감이라고 부르시면서, 단감은 꼭 챙겨 드셨어.', '해인: 껍질까지 드셨지.'] : ['해준: 그건 형이 좋아하는 거잖아.', '해인: ……그러네.', '어머니가 무엇을 좋아하셨는지, 우리는 그것부터 몰랐다.\n그래도 치우지 않았다.']);
    await choose(['고개 숙이기'], { warm: 1 }); await both(24, 3000); await palm('hold', { n: 6, p: [X, Y - .1, .95], ask: '잠시 말없이 어머니를 생각한다', say: [[.45, '무슨 말을 해야 할지 몰라서'], [.75, '말하지 않아도 되는 것이 좋았다']] });
  }
  // 이름이 하나 빠진 종이
  await dark(1, 700); me.show(X - .58, 39.62, 36, 'floor', { down: 12 }); h.show(X + .52, 39.62, -40, 'floor', { down: 12 }); me.hold(model('i_' + q.b[0], true), 'both', [0, -.32, -.06], [R ? -22 : 0, 0, 0], q.b[1]); h.look = { x: X - .4, y: 39.4, h: .7 }; me.look = { x: X - .4, y: 39.2, h: .55 }; shot([.50, 34.6, 1.5], [.45, 39.95, .60], 18); cut(); await dark(0, 900);
  await lines(q.f); sfx('page', .4); await doc_(q.d[0], 'names', q.d[1], { close: '닫기' }, NAMES9(R, 0, 1)); me.drop(); me.hold(model('i_memo', true), 'both', [0, -.32, -.05], [-22, 0, 0], 1);
  await lines(q.s[0]); await wait(700); await lines(q.s[1]); await wait(900); await lines('뒤집어 보았다. 뒷면은 비어 있었다.', q.w); await choose(['연필로 써 넣기'], { warm: 1 }); me.drop(); me.do('floor', { write: 1, down: 16 }); sfx('write', .6); await wait(1700); me.do('floor', { down: 12 });
  await doc_(q.d[0], 'names', q.a, { close: '다시 끼우기' }, NAMES9(R, 1, 1)); await lines(q.z, ...q.e || []); await photo(q.p); await wait(1200); mus(null, 0, 2); await dark(1, 2000);
}
const idle9 = () => { P.me.do('idle'); P.hj.do('idle'); };
/** 첫 기일 전날 밤의 꿈. 모두가 저마다의 나이로 집에 있음 */
async function nine7() {
  await dark(1, 10); as(P.me); await lines(J().rite ? '시월 열이레. 첫 기일 전날 밤이다.\n내일 가져갈 것을 적다가 잠이 들었다.' : '시월 열이레. 첫 기일 전날 밤이다.\n제사상에 올릴 것을 적다가 잠이 들었다.'); scene_('e23', 'home', { maru: 6, an: 3, ai: 3, factory: 4 }, 'leaf'); put('tel', 'homephone', -2.34, .92, .580, 58); const m = P.oldmom; as(P.me); P.me.show(-8.9, -5.4, 90); m.show(-.1, .78, 180, 'cook'); m.smile = .9; put('clock', 'clock', 1.95, 1.46, 1.7); put('sp', 'sangcha', -.70, -.05, .302); put('pl', 'plank', 6.2, .62, .38); P.dad.show(6.35, .03, 180, 'plane'); P.kid.show(-1.6, -4.6, 60, 'crouch', { busy: 1 }); P.bro.show(-1.05, -4.25, -120, 'crouch', { busy: 1 }); P.olddad.show(.30, -5.55, -6, 'sit', { gz: -.25 }); put('c2', 'chair_new', .30, -5.55, -.25, -6); extra.set('ch', [.0, .65, -5.85, -5.25]); rebuild(); camJump(); ambFn = (x, y, r) => r == 'yard' ? { birds: .5 } : { fridge: .35, clock: .3 }; mus('sit', .6); await dark(0, 2600);
  await lines('대문이 열려 있었다. 어디서 국 끓는 냄새가 났다.'); await choose(['다녀왔습니다'], { warm: 1 }); sfx('ask', .5); await wait(1100); sfx('answer', .5); await lines('어머니: 왔어? 밥은?'); await wait(1600); const f = F();
  acts([
    { id: 'kids', n: '마당의 아이들', p: [-1.35, -4.4, .7], to: [-2.0, -5.0], r: 1.2, do: async () => { await lines('여덟 살의 내가 개미를 보고 있다. 옆에 해준이 붙어 있다.', '어린 해인: 아저씨, 엄마가 밥 먹으래요.', '해인: 응. 지금 가.', '어린 해인: 빨리요. 늦으면 식는댔어요.'); f.kids = 1; } },
    { id: 'od', n: '의자의 아버지', p: [.30, -5.55, .9], to: [.75, -6.2], r: 1.1, do: async () => { P.olddad.look = { x: hero.x, y: hero.y, h: 1.5 }; await lines('아버지: 해인이 왔냐.', '한 번에 알아보신다. 이름을, 틀리지 않고.'); P.olddad.look = null; f.od = 1; } },
    { id: 'fac', n: '공장의 아버지', p: [6.35, .3, .9], to: [5.5, -.6], r: 1.6, do: async () => { sfx('wood', .4); await lines('서른 몇 살의 아버지가 대패를 민다. 손이 하나도 떨리지 않는다.', '신너 냄새가 났다. 창피하지 않았다.'); f.fac = 1; } },
    { id: 'mom', n: '어머니', p: [-.1, .78, 1.3], to: [-.15, .1], r: 1.1, pri: .2, do: async () => f.mom = 1 },
  ]); goal('집에 왔다', '어머니에게 가기'); await did(() => f.mom); goal(''); acts([]); hero.stop(); hero.show(-.95, .52, 108); hero.lock = 1; shot([.9, -3.9, 1.5], [-.5, .5, .9], 27);
  await lines('등만 보인다. 앞치마 끈이 한쪽만 길다.\n늘 그랬다.', '하고 싶은 말이 목까지 찼다.'); await mute([['가지 마', () => lines('해인: 엄마, 배고파.', '어머니: 다 됐어. 앉아 있어.')], ['무서웠어', () => lines('해인: 국 냄새 좋다.', '어머니: 싱거울 거야. 네가 짜다며.')], ['미안해', () => lines('해인: ……간 봐 줄까?', '어머니: 됐어. 손이나 씻어.')]]);
  await wait(1500); await lines('해인: 엄마. 나 이거 꿈인 거 알아.', async () => wait(1800)); m.do('idle'); m.yawTo = 20; m.look = { x: hero.x, y: hero.y, h: 1.5 }; hero.face_(m.x, m.y); await wait(1500); await lines('어머니가 돌아보았다. 사진 속의 얼굴이 아니었다.\n그냥, 매일 보던 얼굴이었다.', '어머니: 알면 얼른 먹어. 깨면 식어.'); await photo('매일 보던 얼굴');
  await dark(1, 700); P.me.show(-1.0, .62, 8, 'floor', { eat: 1, bowl: [-1.01, .095] }); m.show(-.32, .62, -12, 'floor', {}); m.look = { x: -1.0, y: .3, h: .85 }; m.smile = 1; take('sp'); put('sc', 'sangcha', -.70, -.05, .302); shot([-.72, -3.7, 1.35], [-.72, .4, .5], 26); cut(); await dark(0, 900); await wait(2600); await lines('어머니는 드시지 않고, 먹는 것을 보고만 계셨다.\n언제나 그러셨다. 나는 그것을 한 번도 이상하게 여기지 않았다.', '어머니: 아버지는.', '해인: 잘 드셔. 꽃도 보러 갔어. 이십 분이나 걸으셨어.', '어머니: 욕본다, 네가.', '해인: 엄마가 더 했지. 말을 하지, 왜.', '어머니: 말하면 네가 오잖아. 바쁜데.');
  await wait(1200); await lines('어머니: 늦겠다. 이제 가 봐.'); const T = ['조금만 더 있다가 갈게', '다녀오겠습니다'], A = ['어머니: 그래. 조금만 더.', '어머니: 국 더 줘?', '어머니: ……해인아. 아버지 깨시겠다.'];
  for (let k = 0; k < 3; k++) { await choose([T[0]], { warm: 1 }); await wait(3400); await lines(A[k]); } await wait(1400); await choose([T[1]], { warm: 1 }); hero.do('floor', { down: 10, meal: 1, bowl: [-1.01, .095] }); m.do('floor', { down: 0 }); sfx('answer', .5); await wait(900); await lines('어머니: 그래. 차 조심하고.', '어머니: 밥 잘 챙겨 먹고.'); await wait(2600); mus(null, 0, 3); amb({}, 3); await dark(1, 3400);
  await lines('눈을 떴다. 아직 새벽이었다. 베개가 젖어 있었다.', '그날 새벽에는 하지 못한 인사였다.', '옆방에서 아버지 기침 소리가 났다.\n일어나서, 보일러를 돌렸다.'); await wait(900);
}

/** 어머니가 배운 것을 내가 다시 배움: 같은 말, 같은 실수, 같은 테이프 */
async function nine8() {
  scene_('gyeot', 'dusk', { gyeot: 5 }); const d = P.olddad, me = P.me; as(me); me.smile = 0; d.smile = 0; d.old = 1; d.show(1.55, 39.12, -90); me.show(.35, 39.3, 90); put('nt', 'note', -.16, 40.05, .313, 15); put('pill', 'pills', -.42, 39.9, .31); shot([.9, 35.3, 1.45], [.85, 39.3, .75], 28); cut(); const op = await title('9장', '흰 선', '2026년 5월, 저녁'); amb({ clock: .3, city: .15 }); mus('now', .5); await op();
  await lines('화장실에 다녀오시던 아버지가 멈췄다.\n소파까지 세 걸음 남은 자리다.', '해인: 아버지, 이리 오세요.', async () => { sfx('slow', .4); await wait(900); }, '무릎이 잘게 떨린다. 발은 그대로다.'); let k = 0; const bad = ['빨리요, 아버지. 약 드셔야 해요', '팔을 잡아당기기'];
  for (; k < 2; k++) { const i = await choose([...bad.slice(k), '어머니 수첩 펴기'], { warm: 1 }); if (i == 2 - k) break; if (bad[k + i][0] == '빨') await lines('해인: 빨리요, 아버지. 약 드셔야 해요.', '빨리, 하는 말에 아버지 어깨가 올라간다. 발이 더 굳는다.'); else { d.do('lean', { a: 20 }); sfx('breath', .4); await wait(700); d.do('idle'); await lines('몸이 먼저 딸려 왔다. 발은 오지 않았다.\n둘이 같이 넘어질 뻔했다.'); } if (i == 1) k++; }
  busy++; await me.go(.1, 39.42); me.yawTo = 180; me.do('reach', { h: .5 }); await wait(600); take('nt'); me.do('read'); me.hold(model('i_note', true), 'both', [0, -.32, -.02], [-22, 0, 0]); busy--; sfx('page', .5); await lines('어머니의 약 수첩. 2024년 4월.'); await talk('어머니의 약 수첩', '문지방에 흰 테이프. 넘을 것이 있으면 넘어감. 빨리 오라고 하지 말 것. 그 말에 더 굳음.', 'led'); box.hidden = true; await lines('옛집 안방 문 앞에 흰 테이프가 있었다. 석 줄.\n장판이 뜯어져서 붙인 줄 알았다.', '해인: ……엄마도 처음에는 빨리 오라고 했구나.'); me.drop(); me.do('idle');
  busy++; await me.go(.95, 39.4); busy--; me.yawTo = 90; me.do('crouch', { busy: 1 }); const T = []; for (let i = 0; i < 3; i++) { sfx('tape', .45); await wait(600); const s = new THREE.Mesh(new THREE.PlaneGeometry(.05, .62), new THREE.MeshToonMaterial({ color: '#f4f1e8', gradientMap: SOFT, polygonOffset: true, polygonOffsetFactor: -2 })); s.position.set(1.34 - i * .36, 39.12, .012); s.rotation.z = rad([1, -2, 1.5][i]); scene.add(s); T.push(s); } tmp.push(() => T.forEach(s => { s.removeFromParent(); s.geometry.dispose(); s.material.dispose(); })); me.do('idle'); busy++; await me.go(-.28, 39.42); me.yawTo = 90; busy--; me.look = { x: 1.5, y: 39.1, h: .1 }; d.look = { x: 1.1, y: 39.1, h: 0 };
  await lines('해인: 아버지, 여기 선이 있네. 하나씩 넘어 볼까요.', '재촉하지 않는다. 빨리 세지도 않는다.\n먼저 기다린다.'); await palm('hold', { n: 6, p: [1.45, 39.05, .3], ask: '기다린다', say: [[.5, '아버지가 선을 보신다.'], [.95, '무릎이 떨림을 멈췄다.']] }); let to = d.x; const off = during(dt => { d.moving = d.x > to + .01 ? 1 : 0; if (d.moving) d.x = Math.max(to, d.x - dt * timeK * .42); }); d.speed = .42;
  await palm('tap', { n: 6, p: () => [d.x - .2, 39.0, .14], ask: '박자를 맞추어 드린다', tick: v => { to = 1.55 - v * .92; sfx('wood', .25); }, say: [[.16, '해인이 무릎을 친다. 톡.'], [.33, '한 발이 선을 넘는다.'], [.66, '톡. 또 한 발. 대패질하던 박자다.'], [.99, '세 줄을 다 넘으셨다.']] }); await until(() => d.x <= to + .02); off(); d.moving = 0; d.smile = .7; me.smile = .8; d.look = null; await lines('해인: 넘었네요.', '아버지: ……그럼. 선수지, 선수.', async () => wait(900), '어디서 들은 말을 하시는 것 같았다.\n누가 해 준 말인지 나는 안다. 수첩에는 적혀 있지 않아도.'); await photo('세 줄'); await dark(1, 1000);
  // 밤, 아버지에게만 보이는 아이
  mood('night'); CLOCK.at(20, 30); lamps({ gyeot: 2 }); d.show(-.56, 40.95, 0, 'sit', SOFA); d.smile = 0; me.show(.10, 40.95, 0, 'sit', SOFA); me.smile = 0; d.look = { x: 1.5, y: 39.0, h: .6 }; shot([.7, 35.6, 1.6], [.35, 40.4, .75], 27); cut(); amb({ clock: .35 }); mus('sit', .45); await dark(0, 900); await lines('약을 드시고, 둘이 앉아 있는데 아버지가 현관 쪽을 보신다.', '아버지: 애가 왔네.', '아무도 없다.', '수첩에는 이렇게도 적혀 있었다.'); await talk('어머니의 약 수첩', '없다고 하지 말 것. 무서우냐고 물을 것. 불 켤 것.', 'led'); box.hidden = true;
  await choose(['무서워요?'], { warm: 1 }); await lines('해인: 무서워요, 아버지?', '아버지: 아니.'); await choose(['불 켜기'], { warm: 1 }); sfx('click', .5); lamps({ gyeot: 12 }); await wait(700); await lines('해인: 그 애, 우산은 있어요?'); await wait(1500); const c = P.kid; c.size(c.sc0 * 1.22); c.smile = 1; c.show(1.45, 39.3, -60); brolly(c, 'umb_y', 0); shot([.9, 35.6, 1.5], [.8, 40.0, .8], 27, 1.2); await wait(900); d.smile = .9; await lines('아버지: 있네. 노란 거.', async () => wait(1400), '아버지: 새 거야.', '나도 그쪽을 봤다. 불 켜진 마룻바닥이 있었다.\n이번에는, 조금 보이는 것도 같았다.'); mus('back', .5); crumble(c, { s: 5, fall: .06, wind: [.14, 0, .3], from: [0, 0, 1] }); await wait(3200); await lines('해인: ……다행이네요.', '아버지: 다행이지.'); await wait(1600); await photo('새 우산'); await dark(1, 1600);
}
/** 다 흩어진 자리에서 손이 하는 일. 톱밥이 거꾸로 모임 */
async function nine9() {
  scene_('gyeot', 'night', { gyeot: 8 }); CLOCK.at(2, 10); const d = P.olddad; as(d); d.smile = 0; d.show(-.22, 40.95, 0, 'sit', SOFA); hero.lock = 1; const wood = () => d.hold(model('i_block', true), 'both', [0, -.32, -.06]); shot([.4, 35.9, 1.45], [0, 40.6, .75], 26); cut(); const op = await title('뒷면', '톱밥이 모이는 쪽', '2026년 5월, 한밤'); amb({ clock: .4 }); mus('alone', .35); await op(); await lines('잠이 깼다. 여기가 어디인지 모르겠다.', '하나씩 이름을 대 본다. 대는 족족 흩어진다.\n이제는 놀라지도 않는다.'); amb({}); crumble(SETS.gyeot, { s: 6, n: 6000, floor: .012 }); await wait(4200); await dark(1, 1500);
  scene_('e79', 'dawn', { factory: 5 }); as(d); d.smile = 0; const Q = PLACE.e79.sets.map(k => SETS[k]).filter(Boolean); Q.forEach(o => o.visible = false); tmp.push(() => Q.forEach(o => o.visible = true)); FAR.show?.(''); d.show(6.35, .1, 0); hero.lock = 1; wood(); d.do('read'); shot([6.8, -3.2, 1.2], [6.35, .15, .7], 27); cut(); amb({}); await dark(0, 1600); await wait(700);
  await lines('아무것도 없다. 이름도, 방도.', '그런데 손에 무엇이 있다.', '나무다. 모서리가 덜 됐다.'); await palm('rub', { n: 10, p: () => [d.x, d.y - .35, .95], ask: '모서리를 만져 본다', say: [[.3, '이건 안다.'], [.65, '머리는 모르겠다는데, 손이 먼저 가 있다.'], [.95, '결을 따라 민다. 톱밥이 조금 떨어진다.']] }); sfx('wood', .4); await wait(500); await lines('떨어진 톱밥이 바닥에 앉지 않는다.\n거꾸로 올라온다.'); mus('back', .6); lamps({ factory: 6 }); mood('dusk'); shot([6.2, -6.4, 1.7], [6.0, .2, .7], 32, 2.2); const go = Q.map(o => gather(o, { s: 6.5, n: 2600, wind: [-.5, -.3, .35] })); await palm('rub', { n: 22, p: () => [d.x, d.y - .35, .95], ask: '계속 문지른다', say: [[.15, '기둥이 선다.'], [.35, '벽이 온다. 벽돌을 세어 쌓은 벽이다.'], [.6, '작업대. 다리 하나가 짧아서 종이를 괴었다.'], [.85, '대패가 걸린다. 다섯 자루. 제자리다.']] }); await Promise.all(go); FAR.show?.(era);
  amb({ far: .3, birds: .2 }); put('mob', 'mobile', 5.5, 1.5, 1.55); await gather(PROPS.mob, { n: 700, s: 2.2 }); PHYS.nudge('mob', 1.2); await lines('새 다섯 마리. 한 마리는 날개가 짧다.', '여기는 안다. 여기서는 할 일이 있다.'); cast('kid'); const t = P.kid; t.size(t.sc0); t.smile = .4; t.show(4.75, -.55, 70); t.hide(); t.on = true; t.root.visible = true; t.look = { x: 6.3, y: .1, h: .9 }; shot([5.6, -4.3, 1.3], [5.55, -.1, .65], 28, 1.4); await gather(t, { s: 4.2, n: 2600, from: [0, 0, -1], wind: [-.3, -.2, .1] }); d.look = { x: 4.75, y: -.55, h: 1.0 }; d.yawTo = -60; await lines('톱밥이 한 번 더 모인다. 문간에 아이가 하나 서 있다.', '이름은 모르겠다. 몰라도 되는 아이다.\n저 자리는 늘 저 애 자리였으니까.', '아버지: 거기 섰지 말고. 이리 와서 봐라.'); busy++; await t.go(5.55, -.25); t.yawTo = 70; busy--; d.smile = .7; await lines('아버지: 모서리를 이렇게 굴려야 된다. 앉다가 손 다친다.', '아이: 누가 앉는데요?', async () => wait(1500), '아버지: ……너.'); sfx('line', .7); await wait(1500); await dark(1, 1800);
  // 돌아온 방
  scene_('gyeot', 'dawn', { gyeot: 5 }); as(P.me); const me = P.me; me.smile = 0; d.show(-.22, 40.95, 0, 'sit', SOFA); d.smile = .4; wood(); me.show(1.35, 39.3, -120); hero.lock = 1; shot([.7, 35.4, 1.5], [.35, 40.2, .75], 28); cut(); amb({ clock: .3, birds: .15 }); await dark(0, 1300); await lines('소리에 깨서 나왔다. 사각, 사각.', '아버지가 불도 켜지 않고 앉아 나뭇조각을 문지르고 계셨다.\n무릎에 톱밥이 하얗다.', '해인: 아버지. 안 주무셨어요?', '아버지가 옆자리를 손바닥으로 툭툭 턴다.'); busy++; me.lock = 0; await dark(1, 500); me.show(.55, 40.95, 0, 'sit', SOFA); hero.lock = 1; await dark(0, 600); busy--; d.look = { x: .55, y: 40.7, h: 1.1 }; await lines('아버지: 모서리가 덜 됐어.', '해인: 뭐 만드시는 건데요?', async () => wait(1600), '아버지: ……자리를 찾아야 돼.', '무슨 자리냐고는 묻지 않았다.\n물었으면 무어라고 하셨을지, 나중에도 가끔 생각했다.'); me.smile = .5; await photo('덜 된 모서리'); await dark(1, 1600);
}
/** 하루 가운데 잠깐 맑아지는 시간. 물어볼 것은 넷, 시간은 셋만큼 */
async function nine10() {
  scene_('gyeot', 'dawn', { gyeot: 3 }); CLOCK.at(9, 28); const d = P.olddad, me = P.me; as(me); me.smile = d.smile = 0; d.show(-.22, 40.95, 0, 'sit', SOFA); me.show(1.35, 39.55, 130); put('nt', 'note', -.16, 40.05, .313, 15); put('mug', 'mug', -.45, 39.95, .31); hero.lock = 1; d.look = { x: -1.6, y: 39.5, h: 1.0 }; shot([.9, 35.7, 1.5], [.45, 40.2, .85], 28); cut(); const op = await title('9장', '맑은 십 분', '2026년 9월 초, 아침'); amb({ clock: .35, city: .15 }); mus('now', .45); await op();
  await lines('열이 내린 뒤에도 아버지는 하루에 몇 번씩\n멀리 갔다가 돌아오신다.', '언제 오시는지 알고 싶어서,\n맑은 시간도 수첩에 적기 시작했다.'); await talk('약 수첩, 해인의 글씨', '맑은 시간. 아침 약 드시고 두 시간 반쯤 뒤, 아홉 시 반. 길면 십 분. 못 오시는 날도 있음.', 'led'); box.hidden = true; await lines('아홉 시 이십팔 분.', async () => { sfx('ring', .3); await wait(1500); }, '휴대전화가 울린다. 회사다.');
  if (!await choose(['전화 받기', '전화 꺼 두기'])) {
    me.do('phone'); me.yawTo = 60; await lines('해인: 네, 부장님. 아니요, 말씀하세요.'); await wait(700); mood('day', 1); lamps({ gyeot: 6 }); d.look = { x: me.x, y: me.y, h: 1.4 }; d.smile = .5; await lines('아버지: 해인아.', '들었다. 손가락을 하나 들어 보였다.\n잠깐만요, 아버지. 금방 끝나요.', async () => { sfx('slow', .4); await wait(1600); }, '해인: 네. 네, 오후까지 보내겠습니다.'); mood('dawn', 1); lamps({ gyeot: 3 }); d.look = { x: -1.6, y: 39.5, h: 1.0 }; d.smile = 0; await wait(900); me.do('idle'); me.yawTo = 130; await lines('해인: 아버지, 부르셨어요?', async () => wait(1700), '아버지: ……누구신가.', '사 분이었다.', '그날은 더 오지 않으셨다.'); await dark(1, 1300); await wait(500); await dark(0, 1000); await lines('다음 날, 아홉 시 이십팔 분.', async () => { sfx('ring', .3); await wait(1400); }); await choose(['전화 꺼 두기'], { warm: 1 });
  }
  sfx('click', .5); await lines('화면이 까매졌다. 방이 조용하다.\n시계 소리만 난다.'); me.lock = 1; await dark(1, 500); d.show(-.56, 40.95, 0, 'sit', SOFA); me.show(.10, 40.95, 0, 'sit', SOFA); shot([.35, 36.4, 1.45], [-.2, 40.6, .8], 27); cut(); await dark(0, 700); CLOCK.at(9, 30, 5); await palm('hold', { n: 6, p: [-.2, 40.5, .9], ask: '기다린다', say: [[.4, '아홉 시 삼십 분.'], [.9, '창으로 해가 든다.']] }); mood('day', 1); lamps({ gyeot: 6 }); d.look = { x: .10, y: 40.7, h: 1.2 }; d.smile = .6; me.look = { x: -.56, y: 40.7, h: 1.2 }; mus('back', .5); await wait(1200);
  await lines('아버지: 해인아.', '눈이 맞았다. 멀리서 돌아온 눈이었다.', '해인: 네, 아버지.', '아버지: 출근 안 하냐.', '해인: 오늘은 늦게 가요.', '묻고 싶은 것이 넷이다.\n다 물을 수 있을지는 모른다.');
  const Q = [
    ['비를 만들어 주신 토요일', ['해인: 비 안 오던 토요일에요. 저 우산 쓰라고 물 뿌려 주셨잖아요.', async () => wait(1000), '아버지: 노란 거.', '아버지: ……네가 자꾸 내 쪽으로 기울였어. 쪼그만 게.', '나는 기억하지 못하는 것을, 아버지가 갖고 계셨다.']],
    ['공장이 닫힌 뒤의 아침', ['해인: 공장 닫고 나서요. 아침마다 어디 가셨어요?', async () => wait(1200), '아버지: 공원.', '아버지: 겨울 해가 길더라.', '짧은 해를 길다고 하셨다.\n나는 그 겨울에 새 운동화를 사 달라고 했었다.']],
    ['문 앞의 보자기', ['해인: 자취방 문 앞에 국 두고 가신 거, 아버지였죠. 왜 안 두드리셨어요?', async () => wait(1000), '아버지: 자판 소리가 나더라.', '아버지: 일하는 소리는 건드리는 게 아니다.', '어릴 때 나도 벽 너머로 톱 소리가 나면 아버지를 부르지 않았다.']],
    ['무서우신지', ['해인: 무서우세요, 아버지? 자꾸 잊어버리는 거.', async () => wait(1800), '아버지: 잊어버리는 건 괜찮아.', '아버지: 네가 불렀는데 내가 대답을 못 할까 봐.', async () => wait(900), '아버지: 그게 좀 그렇다.']],
  ]; const L = [6, 4.6, 3.2, 2];
  for (let k = 0; k < 3; k++) { const i = await choose(Q.map(q => q[0]), { warm: 1, ask: ['무엇부터 물을까', '해가 구름에 들어간다', '하나쯤 더 물을 수 있다'][k] }); await lines(...Q[i][1]); Q.splice(i, 1); lamps({ gyeot: L[k + 1] }); if (k == 1) mood('dawn', 1); sfx('slow', .25); await wait(900); d.smile = .6 - k * .25; }
  d.smile = 0; d.look = { x: -1.6, y: 39.5, h: 1.0 }; mus('sit', .4); await lines('하나를 남겨 두고, 아버지 눈이 창 쪽으로 간다.', '물어보지 못한 것은 이것이었다.', { '비를 만들어 주신 토요일': '비가 오지 않던 토요일.', '공장이 닫힌 뒤의 아침': '공장이 닫힌 뒤의 아침.', '문 앞의 보자기': '문 앞에 놓여 있던 보자기.', '무서우신지': '무서우신지.' }[Q[0][0]], async () => wait(1200), '아버지: ……이름이.'); d.look = { x: .10, y: 40.7, h: 1.2 }; unname('해인', [.10, 40.8, 1.75]); await wait(3000);
  if (!await choose(['해인이에요, 아버지', '수첩에 적힌 대로'], { warm: 1 })) { await lines('해인: 해인이에요, 아버지.', '아버지: 아, 예.', '맞는 말을 했는데, 남의 이름처럼 들으신다.'); await choose(['수첩에 적힌 대로'], { warm: 1 }); } await talk('어머니의 약 수첩', '이름이 안 나올 때는 기다렸다가 첫 글자만.', 'led'); box.hidden = true;
  await palm('hold', { n: 5, p: [-.25, 40.5, 1.0], ask: '기다린다', say: [[.6, '아버지 입술이 움직인다. 찾고 계신다.']] }); await lines('해인: 해…….', async () => wait(2200)); unname('해인', [.10, 40.8, 1.75], 2.4, 1); sfx('ask', .4); await wait(2500); d.smile = .8; me.smile = .8; await lines('아버지: ……해인이.', '해인: 네.', '내가 알려 드린 이름이 아니었다.\n아버지가 찾아낸 이름이었다.'); await photo('찾아낸 이름'); await lines('해인: 여기 있어요. 대답 안 하셔도 돼요.\n제가 할게요.'); await dark(1, 1000);
  await talk('약 수첩, 해인의 글씨', '맑은 시간 구 분. 전화는 꺼 둘 것. 하나를 못 물어봄. 내일 아홉 시 반.', 'led'); box.hidden = true; await lines('저녁에 전화를 켜니 부재중이 일곱이었다.\n하나도 급한 일이 아니었다.'); me.look = d.look = null; hero.lock = 0; await dark(1, 1300);
}
/** 아버지 집의 안쪽. 돌보는 밤이 다 여기서 지나감. o: {wk 보행기 자리, bd 문 각도} */
const BED = { gz: 0, seat: .42 }, CH9 = { gz: 0, seat: .400 };
function home9(md, l, o = {}) {
  scene_('bam', md, l); const d = P.olddad, me = P.me; as(me); me.smile = d.smile = 0; d.old = 1; put('dt', 'dtable', .35, .95, 0); if (o.dc !== 0) put('dc', 'dchair', .35, .42, 0, 180); put('bd', 'bathdoor', 1.5, .35, 0, o.bd ?? 40); put('cm', 'commode', -2.02, 1.10, 0); put('pd', 'pads', -4.0, .30, 0); if (o.cov !== 0) put('cov', 'cover', -3.18, -.42, .42); if (o.wk !== 0) put('wk', 'walker', -1.98, .42, 0, 90); hero.lock = 1; return [d, me];
}
const memo9 = async t => { await talk('약 수첩, 해인의 글씨', t, 'led'); box.hidden = true; };
/** 밤마다 깨시는 아버지. 일으키는 차례, 보행기, 넘어지신 뒤에 할 일 */
async function nineD() {
  let [d, me] = home9('night', { maru: 1.4 }); CLOCK.at(23, 30); d.show(-3.18, -.34, 0, 'sleep', { bed: .42, cov: 1 }); me.show(-.55, -.55, -60); shot([-.6, -6.2, 1.8], [-1.6, .1, .8], 30); cut(); const op = await title('9장', '몇 시에 깨심', '2026년 8월, 한밤'); amb({ clock: .4, night: .25 }); mus('alone', .3); await op();
  await lines('아버지와 같이 산 뒤로 잠귀가 밝아졌다.\n이불 스치는 소리만 나도 눈이 먼저 떠진다.', '몇 시에 깨시는지 알고 싶어서,\n어머니 수첩 뒤쪽에 이어 적기 시작했다.'); await memo9('밤에 깨신 시간. 열한 시 사십 분, 한 시 이십 분, 세 시 오 분.'); await lines('소변이 급해서, 몸이 굳어 돌아눕지 못해서, 약 기운이 떨어져서.\n밤마다 까닭이 달랐다.');
  await dark(1, 500); CLOCK.at(23, 40); take('cov'); d.show(-2.62, .30, 90, 'sit', BED); me.show(-1.75, -.55, -60); lamps({ maru: 3.5 }); put('bl', 'blanket', -3.24, .14, .42); shot([-2.0, -4.3, 1.5], [-2.2, .1, .8], 30); cut(); sfx('soft', .5); await dark(0, 600); d.look = { x: -1.75, y: -.55, h: 1.4 }; await lines('열한 시 사십 분.', '아버지: 화장실.');
  if (!await choose(['바로 일으켜 드리기', '잠깐 앉아 계시게 하기'], { warm: 1 })) { await dark(1, 260); d.show(-2.25, .02, 90, 'lean', { a: 16 }); sfx('breath', .5); await dark(0, 260); await lines('벌떡 일어서신 아버지가 휘청한다.', '아버지: ……어지러워.', '얼른 도로 앉혀 드렸다.'); await dark(1, 260); d.show(-2.62, .30, 90, 'sit', BED); await dark(0, 260); }
  await palm('hold', { n: 6, p: [-2.5, -.05, .95], ask: '잠깐 앉아 계시게 한다', say: [[.3, '누웠다가, 앉았다가, 그다음에 선다.'], [.7, '갑자기 일어서면 혈압이 뚝 떨어진다고 했다.']] }); await lines('해인: 이제 천천히요. 이거 잡으시고.'); await dark(1, 450); take('wk'); d.look = null; d.show(-2.05, -.88, 90, 'walker'); d.carry(model('i_walker', true), [0, -.24, 0]); me.show(-2.75, -1.12, 80); shot([-1.2, -4.9, 1.5], [-1.4, -.4, .8], 32); cut(); busy++; d.speed = me.speed = .30; dark(0, 500); me.go(-1.85, -1.12); await d.go(-1.15, -.88); d.yawTo = 90; busy--; d.speed = me.speed = .9; await lines('보행기를 잡으시면 걸음이 한결 낫다.\n그런데 잡아 드려야 잡으신다.'); await wait(600);
  // 세 시 오 분
  await dark(1, 900); [d, me] = home9('night', { maru: 1.2 }); CLOCK.at(3, 5); take('cov'); put('bl', 'blanket', -3.24, .14, .42); d.show(-1.05, -.10, 60); me.hide(); shot([-.2, -5.4, 1.5], [.1, .1, .8], 32); cut(); d.speed = .32; busy++; dark(0, 900); await d.go(-.14, .40); d.yawTo = 90; busy--; d.speed = .9; await wait(450); d.arm = { L: [.275, -.14, .765, [.1, -1, -.10], V3(.5, .8, 0), [0, 0, -1], 'flat'] }; await lines('세 시 오 분.', '보행기는 침대 옆에 그대로 있다.', '식탁 모서리. 문틀. 화장실 문.\n벽에 새로 단 손잡이는 그냥 지나치신다.'); d.arm = null; sfx('slow', .4); await dark(1, 260); sfx('wood', .7); await wait(1200);
  await lines('문은, 잡으면 움직인다.'); PROPS.bd.rotation.z = rad(78); take('dc'); const c = put('dc', 'dchair', 1.05, .22, .188); c.rotation.order = 'ZYX'; c.rotation.set(-Math.PI / 2, 0, 1.45); d.show(.80, -.50, -62, 'fell'); me.show(-1.75, -.80, 84); me.look = { x: .8, y: -.5, h: .7 }; lamps({ maru: 9, an: 4 }); shot([-.1, -4.2, 1.35], [.25, -.1, .6], 32); cut(); sfx('click', .5); dark(0, 300); me.speed = 1.5; busy++; await me.go(-.45, -.62); busy--; me.speed = .9; me.yawTo = 84; await wait(150); me.do('crouch'); d.look = { x: -.45, y: -.62, h: .9 }; await lines('해인: 아버지!');
  if (!await choose(['얼른 안아 일으키기', '다친 데부터 보기'], { warm: 1 })) await lines('겨드랑이에 손을 넣으려다 멈췄다.\n다친 데가 있으면, 일으키다가 더 다치신다.');
  for (const [q, a] of [['머리는요', ['해인: 머리는요? 부딪치셨어요?', '아버지: ……아니.']], ['목이랑 등은요', ['해인: 목이랑 등은요?', '아버지: 괜찮아.']], ['엉덩이는요', ['해인: 엉덩이는요. 다리 움직여 보세요.', '발끝이 까딱한다. 이쪽도, 저쪽도.']]]) { await choose([q], { warm: 1 }); await lines(...a); }
  await lines('머리를 부딪치셨거나, 목이나 엉덩이가 아프시거나, 못 일어나시면 바로 119다.\n오늘은 셋 다 아니었다.'); await dark(1, 450); take('dc'); d.look = null; d.show(.10, -.55, 90, 'prop'); put('dc', 'dchair', .55, -.55, 0, -90); me.show(-.70, -.95, 60); me.look = { x: .1, y: -.5, h: .9 }; shot([-.1, -4.2, 1.35], [.05, -.3, .65], 32); cut(); await dark(0, 500);
  let up = 0; const x9 = d.x, upOff = during(dt => { d.opt.rise = lerp(d.opt.rise || 0, up, 1 - Math.exp(-dt * 3.2)); const c = clamp((d.opt.rise - .18) / .62, 0, 1); d.x = x9 + .045 * d.sc * c * c * (3 - 2 * c); }); await palm('hold', { n: 7, p: [.1, -.9, .95], ask: '옆에서 기다린다', tick: v => up = clamp((v - .30) / .62, 0, 1), say: [[.2, '옆으로 돌아서, 무릎을 꿇고.'], [.5, '의자를 짚고, 한 발 먼저.'], [.8, '들어 올리지 않는다. 아버지가 일어나신다.']] }); await wait(900); await dark(1, 400); upOff(); PROPS.dc.position.set(.35, -.30, 0); PROPS.dc.rotation.z = 0; d.show(.35, -.37, 0, 'sit', CH9); d.look = { x: -.6, y: -.9, h: 1.3 }; await dark(0, 500); await lines('아버지: ……문이 왜 거기 있나.', '해인: 그러게요. 문이 잘못했네.'); d.smile = .4; await wait(900);
  await dark(1, 700); take('dc'); put('dc', 'dchair', .35, .42, 0, 180); PROPS.bd.rotation.z = rad(88); d.show(-3.18, -.34, 0, 'sleep', { bed: .42, cov: 1 }); d.look = null; d.smile = 0; put('cov', 'cover', -3.18, -.42, .42); [[-2.35, 1.49], [-.85, 1.49], [.98, 1.49], [1.95, 1.49]].forEach(([x, y], i) => put('nl' + i, 'nlight', x, y, .32)); me.show(.55, -.60, 170); me.look = null; lamps({ maru: 3, an: 2 }); shot([-.3, -7.4, 2.1], [-.4, .1, .8], 29); cut(); mus('sit', .4); await dark(0, 1000); await lines('침대에서 화장실까지 밤등을 네 개 꽂았다.\n화장실 문은 활짝 열어 묶어 두었다.', '식탁, 문틀, 문.\n옛집에서도 그 차례로 짚고 다니셨다. 안방 문틀, 상 모서리, 부엌문.', '손이 아는 길을 가시는 것 같았다.\n정말 그런지는 모른다. 그렇게 생각하면 덜 속상했다.');
  await memo9('세 시 오 분. 화장실 앞에서 넘어지심. 다치신 데 없음. 보행기는 침대 옆에 있었음. 병원에 말할 것.'); await photo('세 시 오 분'); await dark(1, 1400);
}
/** 진료실. 수첩에 적은 것을 하나씩 말함 */
async function nineE() {
  scene_('jinryo', 'hall', { p1: 2.2, p2: 2.2 }); const d = P.olddad, me = P.me, Z = { gz: 0, seat: .385 }; as(me); hero.lock = 1; me.smile = d.smile = 0; d.show(-.05, -.30, 62, 'sit', Z); me.show(-.78, -.12, 48, 'sit', Z); P.dr.show(1.45, -.20, -78, 'sit', Z); const all = () => shot([.3, -4.9, 1.6], [.33, .1, .86], 27, 2.6), doc = async () => shot([.70, -2.95, 1.34], [1.50, -.1, .96], 25, 2.6), fam = async () => shot([.75, -2.9, 1.30], [-.38, -.15, .96], 27, 2.6); all(); cut(); const op = await title('9장', '수첩에 적은 것', '2026년 8월, 진료실'); amb({ tube: .3 }); mus('hall', .35); await op();
  await lines('의사: 그동안 어떠셨어요?', '별일 없었다고 하려다가, 수첩을 폈다.'); sfx('page', .5); const Q = [
    ['밤에 자꾸 넘어지세요', ['의사: 넘어질 뻔하신 것까지 다 말씀해 주세요. 중요합니다.', '의사: 보행기는 어떤 걸 쓰세요?', fam, '해인: 접는 거요. 바퀴 없는 거.', doc, '의사: 들었다 놓을 때 휘청하는 분들이 계세요. 물리치료사가 걸음을 보고, 맞는 것으로 같이 고르시지요.']],
    ['일어서면 어지러워하세요', ['의사: 누워서 한 번, 서서 한 번 혈압을 재 보겠습니다.', '의사: 병 때문일 수도 있고, 약 때문일 수도 있어요.\n약은 마음대로 줄이지 마시고 저하고 상의하세요.']],
    ['물을 드시다가 사레가 드세요', ['의사: 삼키는 힘이 약해지신 겁니다. 폐렴이 될 수 있어서 검사를 해 봐야 해요.', '의사: 바로 앉아서, 조금씩, 천천히. 드실 때는 텔레비전을 끄시고요.']],
    ['화장실을 며칠씩 못 가세요', ['의사: 변비도 이 병의 증상이에요. 손이 떨리기 몇 해 전부터 있기도 합니다.', fam, '어머니 수첩이 떠올랐다. 고구마, 하루 하나.\n그게 그 말이었다.']],
    ['저녁이면 집을 낯설어하세요', ['의사: 파킨슨병이 오래되면 치매가 같이 오기도 합니다. 맑은 날과 흐린 날이 섞여 와요.', '의사: 일부러 그러시는 게 아닙니다. 따지지 마시고, 먼저 안심시켜 드리세요.', '의사: 다만 하루 이틀 사이에 갑자기 나빠지시면, 그건 치매가 아니라 다른 병이 겹친 것일 수 있어요. 기다리지 말고 오세요.']],
  ]; let n = 0; while (Q.length) { const i = await choose(Q.map(q => q[0]), { warm: 1, ask: n++ ? '' : '수첩에 적은 것' }); doc(); await lines(...Q[i][1]); Q.splice(i, 1); sfx('write', .3); all(); }
  mus('sit', .4); P.dr.look = { x: me.x, y: me.y, h: 1.1 }; doc(); await lines('의사: 보호자분은요. 좀 주무세요?', async () => { fam(); await wait(1500); }, '수첩에 그 칸은 없었다.', '해인: ……네. 자요.'); d.look = { x: me.x, y: me.y, h: 1.1 }; shot([.30, -2.35, 1.22], [-.12, -.22, 1.00], 25, 1.5); await wait(1600); await lines('아버지: 얘가 잠을 못 자요.', async () => { await wait(900); shot([.62, -2.75, 1.24], [-.42, -.15, 1.00], 26, 1.5); await wait(1100); }, '알고 계셨다.'); me.look = { x: d.x, y: d.y, h: 1.0 };
  doc(); await lines('의사: 장기요양 등급은 신청하셨어요?', '해인: 아직요. 제가 하면 되니까요.', '의사: 건강보험공단에 신청하시면 집으로 와서 봐 드려요. 낮에 도와주실 분이 오실 수 있고요.', '의사: 오래 하셔야 하는 일이에요. 혼자 다 하지 마세요.'); all(); await choose(['신청하기'], { warm: 1 }); await memo9('장기요양 신청함. 공단에서 집으로 온다고 함. 삼킴 검사, 혈압 두 번. 보행기 다시 고르기.'); await lines('맨 밑에 한 줄이 비어 있었다.\n해인, 잠. 거기까지 쓰고 말았다.'); d.look = P.dr.look = me.look = null; await dark(1, 1300);
}
/** 저녁이 되면 집에 가자고 하심. 그리고 갑자기 나빠지신 아침 */
async function nineF() {
  let [d, me] = home9('dusk', { maru: 2 }, { bd: 88 }); CLOCK.at(19, 10); d.show(.95, -.75, 90); me.show(-.35, -.85, 90); shot([.2, -5.6, 1.6], [.25, -.1, .85], 32); cut(); const op = await title('9장', '집에 가자', '2026년 8월 끝, 저녁'); amb({ clock: .3, city: .15 }); mus('now', .4); await op();
  await lines('해가 지면 아버지가 겉옷을 찾으신다.', '아버지: 가야지. 어두워지기 전에.', '해인: 어디를요?', '아버지: 집에.'); if (!await choose(['여기도 집이에요', '어떤 집인데요?'], { warm: 1 })) { await lines('해인: 여기도 집이에요, 아버지.', '아버지: 아니야. 남의 집에 오래 있으면 못써.', '맞는 말을 할수록 아버지 목소리가 급해진다.'); await choose(['어떤 집인데요?'], { warm: 1 }); }
  d.look = { x: me.x, y: me.y, h: 1.4 }; await lines('해인: 어떤 집인데요?', async () => wait(1300), '아버지: 감나무 있는 집.', '해인: 좋은 집이네요. 저도 같이 가요.'); d.look = null; d.speed = me.speed = .45; busy++; d.yawTo = -90; await wait(700); d.go(-.75, -.75); await me.go(-1.0, -1.25); await d.go(.30, -.75); await me.go(-.45, -1.15); busy--; d.speed = me.speed = .9; await lines('복도를 두 번 오갔다. 문 잠그셨냐고 묻고, 불 끄셨냐고 물었다.', '아버지: 다 껐지. 내가 두 번 봤어.', '걸음이 조금 느려지셨다.', '해인: 저녁 드시고 갈까요?', async () => wait(1200), '아버지: ……그럴까.');
  await dark(1, 700); mood('night'); CLOCK.at(20, 10); lamps({ maru: 3 }); take('dc'); put('dc', 'dchair', -.42, .92, 0, 90); put('d2', 'dchair', 1.12, .92, 0, -90); put('s1', 'soup', .08, .90, .718); put('mu', 'mug', .30, 1.05, .718); put('ct', 'coat', .36, 1.470, 1.73); d.show(-.35, .92, 90, 'sit', CH9); me.show(1.05, .92, -90, 'sit', CH9); shot([.35, -3.3, 1.5], [.35, .8, .85], 30); cut(); await dark(0, 700); d.look = { x: .36, y: 1.40, h: 1.40 }; await lines('아버지: 저 사람은 왜 저기 서 있나.', '벽에 걸어 둔 내 겉옷이었다.\n어두우면 옷이 사람이 된다.'); await choose(['불 켜기'], { warm: 1 }); sfx('click', .5); lamps({ maru: 11 }); await wait(700); d.look = null; await lines('아버지: 갔네.', '해인: 네. 갔어요.');
  d.do('sit', { ...CH9, eat: 1, bowl: [.08, .90], top: .718 }); me.look = { x: d.x, y: d.y, h: 1.1 }; await palm('tap', { n: 6, p: [.08, .80, .95], ask: '한 숟갈씩, 삼키실 때까지 기다린다', say: [[.3, '바로 앉으시게 하고, 조금씩.'], [.6, '목이 한 번 움직이는 것을 보고, 다음 숟갈.'], [.95, '사십 분 걸렸다. 사레는 한 번도 안 드셨다.']] }); d.do('sit', { ...CH9, meal: 1, bowl: [.08, .90], top: .718 }); me.look = null; await lines('아버지: 이 집 밥이 맛있네.', '해인: 그렇죠. 자주 오세요.'); d.smile = me.smile = .6; await wait(1000); await photo('감나무 있는 집');
  // 갑자기 나빠지신 아침
  await dark(1, 1300); [d, me] = home9('dawn', { maru: 3 }, { bd: 88 }); d.show(-3.18, -.34, 0, 'sleep', { bed: .42, cov: 1 }); me.show(-2.35, -.45, -70, 'crouch'); shot([-2.4, -4.4, 1.7], [-2.7, .2, .6], 32); cut(); mus('alone', .4); await dark(0, 900); await lines('이튿날 아침은 달랐다.', '불러도 눈을 잘 못 뜨시고, 말이 하나도 이어지지 않았다.\n손이 자꾸 없는 것을 집었다.', '어제저녁에는 밥을 다 드신 분이었다.');
  if (!await choose(['오늘은 푹 주무시게 두기', '병원에 전화하기'], { warm: 1 })) { await lines('흐린 날인가 보다. 하루만 더 보자.\n그러다가 수첩에 눈이 갔다.'); await memo9('하루 이틀 사이에 갑자기 나빠지시면 기다리지 말 것.'); await choose(['병원에 전화하기'], { warm: 1 }); } me.do('phone', { who: '병원' }); await lines('해인: 어제부터 갑자기요. 네. 지금 모시고 갈게요.'); await dark(1, 1000); me.do('idle');
  await lines('소변에 염증이 있었다. 물도 모자랐다고 했다.', '며칠 치료를 받고 열이 내리자, 아버지는 다시 감나무 집을 찾으셨다.\n그 말이 그렇게 반가울 줄 몰랐다.'); await memo9('갑자기 나빠지신 것은 치매가 아니었음. 열, 소변, 물 드신 것 같이 적을 것.'); await dark(1, 900);
}
/** 새벽의 바닥. 아버지는 문 너머에 계시고 모습은 비추지 않음 */
async function nineG() {
  let [d, me] = home9('night', { maru: 3, an: 4 }, { bd: 88 }); CLOCK.at(3); d.hide(); put('wt', 'wet', .35, -.55, 0, 20); put('bs', 'basin', .95, -.95, 0); me.show(-.05, -.75, 70, 'crouch', { busy: 1 }); shot([.45, -4.9, 1.30], [.22, -.2, .80], 29); cut(); const op = await title('9장', '새벽 세 시', '2026년 9월'); amb({ clock: .45 }); await op();
  await lines('바닥이 젖어 있었다.', '보행기도, 이동변기도 침대 옆에 그대로 있었다.\n잠결에 일어나셨다가, 늦으신 것이다.'); await palm('rub', { n: 14, p: [.25, -.75, .25], ask: '바닥을 닦는다', say: [[.25, '오늘 밤만 세 번째다.'], [.5, '이불도 빨아야 한다. 어제 빤 이불이다.'], [.8, '네 시간 뒤에는 출근해야 한다.']] }); await lines('방에서 침대가 삐걱했다. 또 혼자 일어나신다.'); me.do('idle'); me.yawTo = -90; sfx('slow', .5); await wait(500);
  await lines('해인: 아버지! 제가 부르시라고 했잖아요!', '해인: 왜 자꾸 혼자 일어나세요. 왜!', async () => { amb({}); await wait(2300); }, '소리가 복도 끝까지 갔다가 돌아왔다.\n내 목소리 같지 않았다.', async () => wait(1200), '아버지: ……미안합니다.', async () => wait(2000), '아버지가 나에게 존댓말을 하셨다.'); mus('alone', .45); me.do('crouch'); await wait(1500); await lines('화를 낸 것도 나고, 우는 것도 나였다.'); await wait(900);
  await choose(['괜찮아요, 아버지'], { warm: 1 }); me.do('idle'); busy++; await me.go(-.66, -.55); me.yawTo = -90; busy--; shot([.75, -4.5, 1.45], [-.36, -.2, .88], 25, 1.4); await lines('해인: 괜찮아요, 아버지.', '해인: 괜찮아요. 제가 잘못했어요. 바닥은 닦으면 돼요.', async () => wait(1500), '아버지: ……물은 빨리 닦아야 돼. 나무 들떠.', '해인: 네. 다 닦았어요.', '아버지: 그럼 됐다.'); amb({ clock: .4 });
  await lines('마른 옷을 문틈으로 넣어 드렸다.\n갈아입으시는 동안 돌아서서 기다렸다. 오래 걸렸다.'); await dark(1, 900); take('wt'); take('bs'); take('dc'); put('dc', 'dchair', -.42, .92, 0, 90); put('ld', 'ledger', .06, .92, .718, 90); me.show(-.35, .92, 90, 'sit', CH9); shot([.3, -3.2, 1.5], [.1, .8, .85], 28); cut(); lamps({ maru: 4 }); mus('back', .45); await dark(0, 900); await lines('수첩을 찾다가 어머니 가계부가 손에 잡혔다.\n내가 태어난 해의 것이다.'); sfx('page', .5); await inspectClue('diaper', { take: '기억하기' }); clue('diaper');
  await lines('열두 장.\n나는 오늘 세 번이었다.', async () => wait(1000), '아버지가 아이가 되어 가신다고 생각한 밤이 많았다.', '하지만 아이는 미안하다고 하지 않는다.\n미안해하시는 분은, 내 아버지다.'); await memo9('새벽 세 시. 소변. 큰 소리 냄. 내가.'); await photo('열두 장'); await dark(1, 1500);
}
/** 빨래를 널며 어머니에게 묻는 새벽. 대답은 여기에 없음 */
/** 빨래를 두 손으로 들어 털고 줄에 거는 손. next 는 한 장, end 는 손을 내림 */
function hang_(w) {
  const geo = new THREE.PlaneGeometry(.32, .36, 14, 12), P = geo.attributes.position, base = P.array.slice(), M = ['#f1ead9', '#8fa9bd', '#e9e2d2', '#c9d3da'].map(c => new THREE.MeshToonMaterial({ color: c, gradientMap: SOFT, side: THREE.DoubleSide })), c = new THREE.Mesh(geo, M[0]); c.name = 'wash'; c.castShadow = true; let ph = 0, n = 0, on = 1;
  w.hold(c, 'both', [0, -.36, 0], [90, 0, 0]); w.look = { x: 1.0, y: 39.75, h: .98 };
  const off = during(dt => {
    ph = Math.min(1, ph + dt * timeK * 1.1); const s = Math.sin(ph * Math.PI), z = .055 + .185 * s, y = -.30 - .03 * s, fl = s * .05;
    for (let i = 0; i < P.count; i++) { const x = base[i * 3], v = .18 - base[i * 3 + 1]; P.setZ(i, Math.sin(x * 34 + v * 4) * .010 * (.3 + v * 3) + Math.sin(v * 16 - ph * 9) * fl * v * 3.3); } P.needsUpdate = true; geo.computeVertexNormals();
    c.position.set(0, y - .035, z - .16); for (const [k, q] of [['L', 1], ['R', -1]]) w.gs[k] = [q * .145, y + .035, z + .035, [-q * .12, -1, -.18], 0, [-q, 0, -.25], 'pinch', 1];
  });
  const bye = () => { if (!on) return; on = 0; off(); w.drop(); w.look = null; geo.dispose(); M.forEach(m => m.dispose()); }; tmp.push(bye);
  return { next() { ph = 0; c.material = M[++n % 4]; }, async end() { await wait(500); bye(); await wait(300); } };
}
async function nineH() {
  scene_('gyeot', 'dawn', { gyeot: 2.4 }); CLOCK.at(4, 50); const me = P.me; as(me); me.smile = 0; hero.lock = 1; put('rk', 'rack0', 1.0, 39.75, -.016, 66); put('pt', 'pants', .15, 39.35, 0, 20); me.show(.28, 39.62, 90); shot([.5, 35.5, 1.45], [.5, 39.7, .85], 27); cut(); const op = await title('9장', '나 잘하고 있어?', '같은 새벽'); amb({ clock: .3, birds: .1 }); mus('sit', .4); await op();
  me.yaw = me.yawTo = 48; const wash = hang_(me); await palm('tap', { n: 8, p: [1.25, 39.5, .42], ask: '빨래를 넌다', tick: v => { wash.next(); if (v > .5 && PROPS.rk.name != 'i_rack') { take('rk'); put('rk', 'rack', 1.0, 39.75, -.016, 66); take('pt'); } sfx('soft', .3); }, say: [[.25, '요, 바지, 양말 두 켤레.'], [.55, '탁탁 털어서 널어야 주름이 안 간다.\n누가 가르쳐 줬는지는 안다.'], [.9, '창밖이 파랗게 밝아 온다.']] }); if (PROPS.rk.name != 'i_rack') { take('rk'); put('rk', 'rack', 1.0, 39.75, -.016, 66); }
  await wash.end(); me.yawTo = 90; await lines('어머니도 이 시간에 빨래를 너셨을 것이다.\n아무한테도 말하지 않고.'); await wait(1200); shot([.75, 36.7, 1.4], [.50, 39.7, 1.02], 24, 2.4); await wait(1200); await lines('해인: 엄마.'); await wait(2200); await choose(['나 잘하고 있어?'], { warm: 1 }); amb({}); mus(null, 0, 2); await lines('해인: 나 잘하고 있어?'); await wait(4200); await lines('빨래에서 물이 한 방울 떨어졌다.'); await wait(1800); amb({ clock: .3, birds: .25 }); await lines('방에서 아버지 기침 소리가 났다.', '해인: 네, 가요.');
  me.yawTo = -90; await wait(600); mus('now', .4); mood('day', 2); CLOCK.at(6, 40, 3); await wait(1500); await photo('새벽 빨래'); await lines('그날 낮에 공단에서 전화가 왔다. 등급이 나왔다고 했다.\n다음 주부터 낮에는 요양보호사가 오신다.', '수첩에 비워 둔 칸을 마저 채웠다.'); await memo9('해인, 잠. 네 시간. 오늘은 한 시간 더 잘 것.'); hero.lock = 0; await dark(1, 1500);
}
