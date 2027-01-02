// 10장 '여기 앉아'와 끝
const Y10 = '2026년 가을';
chapter({
  no: '10장', t: '여기 앉아', sub: '2026년 가을',
  load: ['i_plane', ...'final gyeot house yard front front2 autumn e06 e97'.split(' ').map(n => 'w_' + n), ...'me olddad oldmom dad mom'.split(' ').map(n => 'p_' + n), ...'block slat chair_new chairx ledger ledger_open plank blade pencil calendar clock'.split(' ').map(n => 'i_' + n)],
  clues: {
    wood: { n: '나뭇조각', m: 'slat', year: Y10, where: '아버지의 두 손', text: '한 해 넘게 쥐고 계시던 나무. 손때를 닦으니 양쪽 끝이 네모나게 깎여 있다. 어딘가에 끼우려고 깎은 모양이다.' },
    two: { n: '우리 앉자고', m: 'chair_new', year: '1997년 겨울', room: '공장', where: '멎은 공장', text: '시계를 팔고, 일을 잃고, 말하지 못한 겨울에 아버지는 두 사람이 앉을 자리를 만들고 계셨다.' },
  },
  board: { block: { word: 'block', q: '"아직 덜 됐어."', hint: '끝이 네모나게 깎인 나무와, 네모난 홈. 두 가지를 골라 이어 본다.', need: ['wood', 'chairx'], sol: '고치려고 빼 두셨다가, 어디서 뺐는지를 잊으신 것이다.\n그래도 고쳐야 한다는 것은 잊지 않으셨다.\n일 년이 넘도록.', no: { shoes: '오래 돌아온 발이다. 하지만 이 나무의 자리는 아니다.', persimmon: '감나무 가지로는 의자를 만들지 않는다.', stool: '그 디딤상자는 다 된 것이다. 덜 된 것을 찾아본다.' } } },
  parts: [
    { t: '누구신가', f: ten0, thin: 1, gain: ['wood'], lit: ['block'] },
    { t: '뒷면, 두 개', f: ten1, gain: ['two'], quiet: 1 },
    { t: '끝까지 읽기', f: ten2, thin: 1, quiet: 1, lit: ['here'] },
    { t: '남은 말', f: ten3, thin: 1, quiet: 1 },
    { t: '다녀왔습니다', f: ten4, thin: 1, quiet: 1 },
  ],
});
const CH1 = [-.62, .55, 8], CH2 = [.02, .55, -8], S0 = { gz: 0 };
function final10(fixed, sat) { scene_('final', 'spring', { p1: 1.4 }); CLOCK.at(9, 40); as(P.me); put('c1', 'chair_new', CH1[0], CH1[1], 0, CH1[2]); put('c2', fixed ? 'chair_new' : 'chairx', CH2[0], CH2[1], 0, CH2[2]); put('led', 'ledger', 1.0, .35, .302, 14); P.olddad.show(...CH1, 'sit', S0); P.olddad.smile = .1; if (sat) { P.me.show(...CH2, 'sit', S0); hero.lock = 1; } }
const cam10 = (k = 1) => shot([-.3 + .25 * k, .55 - 4.2 * k, 1.05 + .3 * k], [-.3, .5, .78], 27);
async function ten0() {
  final10(0); const d = P.olddad; d.smile = 0; d.hold(model('i_block', true), 'both', [0, -.30, -.06]); P.me.show(1.55, -.7, -90); camJump(); amb({ birds: .3, clock: .3 }); const op = await title('10장', '여기 앉아', '2026년 10월 18일, 첫 기일 아침'); mus('sit', .5); await op(); await lines('해인: 다녀왔습니다.'); sfx('ask', .6); d.look = { x: 1.4, y: -.7, h: 1.4 }; await wait(2600);
  await lines('아버지가 고개를 든다. 나를 오래 본다.', async () => wait(1500), '아버지: ……누구신가.', '아버지는 오늘 많이 잊으셨다.', '해인: 해인이에요.', '아버지: 아, 예. ……앉으세요.', '손님에게 자리를 권하는 목소리였다.\n그래도 앉으라고 하셨다.'); d.look = null; let fit = 0;
  acts([
    { id: 'dad', n: '아버지', p: [-.62, .4, 1.05], to: [-.62, -.25], r: 1.1, pri: .2, when: () => !S.lit.includes('block'), do: async () => { if (has('wood')) return lines('아버지: 자리를 못 찾아서.', '아버지의 눈이 옆 의자에 잠깐 머물다 간다.'); hero.show(.05, -.15, -140); hero.look = { x: -.6, y: .3, h: .8 }; shot([-1.25, -3.2, 1.42], [-.34, .35, .93], 30); await lines('두 손에 아직 그 나뭇조각이 있다. 일 년 내내 놓지 않으셨다.', '해인: 아버지, 그거 아직 덜 됐어요?', '아버지: 덜 됐지.', async () => wait(900), '아버지: ……자리를 못 찾아서.', '처음으로 손을 펴서 보여 주신다.'); await inspectClue('wood', { take: '기억하기' }); clue('wood'); hero.look = null; hero.show(.15, -.3, -160); follow(); } },
    { id: 'c2', n: '빈 의자', p: [.02, .5, .7], to: [.15, -.25], r: .9, do: async () => { if (F().ch) return lines('네모난 홈이 하나. 엄지손가락이 꼭 들어간다.'); await inspectClue('chairx', { close: '내려놓기' }); await lines('옛집 마당에서 가져온 의자. 등받이 가로대 하나가 없다.\n앉으면 등이 조금 허전하다.'); F().ch = 1; } },
    { id: 'win', n: '창', p: [-.1, 1.5, 1.4], to: [.55, -.2], r: 1.6, do: async () => { await lines('어머니가 가신 지 일 년이다. 볕이 좋다.\n의자 내놓기 좋은 날이다.', ({ bongan: '점심에는 해준과 봉안당에 가기로 했다.', sup: '점심에는 해준과 어머니의 나무에 가기로 했다.', jandi: '점심에는 해준과 잔디밭에 가기로 했다. 의자에서 세 칸.', tteul: '점심에는 해준과 둥근 뜰에 가기로 했다.', bada: '점심에는 해준과 바다가 보이는 데까지 가기로 했다. 27번 쪽으로.', myo: '점심에는 해준과 산소에 가기로 했다. 풀이 많이 자랐을 것이다.' })[placeOf()]); F().win = 1; } },
    { id: 'led', n: '가계부', p: [1.0, .3, .35], to: [1.0, -.25], r: .9, do: () => lines('조금 있다가. 먼저 할 일이 있는 것 같다.') },
    see('jang', '자개장', [-1.5, .6, 1.0], [-1.45, -.2], '문을 열면 아직 그 집 냄새가 난다. 조금 옅어졌다.'),
    { id: 'fit', n: '의자의 빈자리', p: [.02, .72, .72], to: [.2, -.2], r: 1.1, pri: .3, when: () => S.lit.includes('block') && !fit, do: async () => {
        hero.keep = 1; hero.show(.62, .35, -75); shot([-.45, -2.8, 1.38], [-.08, .45, .83], 31); await lines('해인: 아버지. 이거, 여기 맞춰 봐도 돼요?'); d.look = { x: .02, y: .5, h: .7 }; await wait(1200); await lines('아버지는 나무를 내려다보고, 의자를 보고, 나를 본다.', '그리고 쥐고 있던 손을 다 편다.'); await choose(['두 손으로 받기'], { warm: 1 }); d.drop(); hold2(hero, 'slat', [0, -.33, -.05]); sfx('soft'); await wait(800); hero.do('reach', { h: .74, both: 1 }); await turn({ from: 0, side: 'r', ask: '홈에 맞추어 천천히 민다', tick: v => v > .94 }); sfx('wood'); hero.drop(); put('c2', 'chair_new', CH2[0], CH2[1], 0, CH2[2]); await wait(1100); hero.do('idle');
        await lines('꼭 맞는다.'); d.smile = .8; await wait(900); await lines('아버지: ……됐다.', '아버지가 빈 두 손을 무릎에 문지르신다.\n일이 끝났을 때 하시던 것이다.'); await photo('됐다'); d.look = null; hero.keep = 0; hero.show(.7, -.35, -120); follow(); fit = 1; } },
  ]);
  HINTS = [[() => has('wood'), '아버지 손에 있는 거, 한번 보여 달라고 해 봐.'], [() => F().ch, '그 의자도 봐. 빠진 데 있잖아.'], [() => fit, '아버지 손에 있는 거랑, 그 의자랑. ……설마.'], [() => 0, '창 열어. 볕 좋다.']];
  await todo('첫 기일 아침', [[() => has('wood'), '아버지가 쥐고 계신 것'], [() => F().ch, '빈 의자'], [() => F().win, '창밖의 볕']]); await join('block'); await todo('빈자리', [[() => fit, '의자의 빈자리에 맞춰 보기']]); acts([]); await dark(1, 1600);
}
/** 멎은 공장에서 혼자 의자를 만드는 밤 */
async function ten1() {
  scene_('e97', 'night', { factory: 7 }); as(P.dad); const d = P.dad, m = P.mom; d.show(4.6, -.9, 90); d.smile = 0; put('pl', 'plank', 6.2, .62, .38, 0); camJump(); const op = await title('뒷면', '두 개', '1997년 12월 24일 밤, 멎은 공장'); amb({ wind: .4 }); mus('back', .55); await op(); await lines('기계는 다 멎었다. 전등 하나만 켰다.\n손이 할 일을 찾는다.');
  await rites('의자 두 개', [
    ['나무 고르기', [3.5, 1.3, .8], [3.9, .7], async () => { hero.do('reach', { h: 1.0, both: 1 }); await wait(900); await lines('팔고 남은 참나무. 짧아서 아무도 안 가져간 것이다.\n의자 다리는 짧아도 된다.'); hero.do('idle'); }],
    ['대패질', [6.35, .75, .7], [6.35, .09], async () => { hero.yawTo = 180; hero.do('plane'); await turn({ from: 0, side: 'r', ask: '결을 따라 민다', tick: v => { if (Math.random() < .3) sfx('breath', .1); return v > .94; } }); sfx('wood', .5); await lines('대팻밥이 얇게 말린다. 불빛이 비친다.\n시계 자리가 허전한 왼쪽 손목이 가볍게 움직인다.'); hero.do('idle'); }],
    ['가로대 끼우기', [5.9, -.95, .3], [5.9, -1.5], async () => { hero.yawTo = 180; hero.do('crouch', { busy: 1 }); put('c1', 'chair_new', 5.9, -.85, -.25, 8); for (let i = 0; i < 3; i++) { sfx('wood', .7); await wait(650); } await lines('본드도 못도 쓰지 않는다. 꼭 맞으면 그것으로 된다.\n나중에 헐거워지면 빼서 고치면 된다.'); hero.do('idle'); }],
    ['하나 더', [6.7, -.95, .3], [6.7, -1.5], async () => { await dark(1, 800); await wait(500); put('c2', 'chair_new', 6.65, -.85, -.25, -8); hero.yawTo = 180; hero.do('crouch', { busy: 1 }); await dark(0, 1000); sfx('wood', .7); await wait(600); await lines('두 개째다. 하나는 앉아 보았고 하나는 아직이다.\n둘이 나란히 놓이니 비로소 의자 같다.'); hero.do('idle'); }],
  ]);
  m.show(5.2, -2.75, 180); hero.lock = 1; d.do('idle'); d.x = 6.1; d.y = -1.45; d.yaw = d.yawTo = 0; shot([6.9, -5.9, 1.5], [5.9, -1.2, .6], 30); sfx('open', .4); await m.go(5.15, -1.55); m.yawTo = 90; d.yawTo = -90; await wait(500);
  await lines('어머니: 아침마다 어디 가나 했더니.', '아버지: …….', '어머니: 팔 거예요?', '아버지: 아니.', '어머니: 그럼 누가 앉아요, 두 개를.'); const gone = [], T = ['시계 팔았어', '미안해', '우리 앉자고']; const A = [['손목을 소매 속으로 넣었다.', '어머니: 알아요. 추운데 소매나 내려요.'], ['입 안에서만 했다. 어머니는 의자 등을 쓸어 보고 있다.'], []]; for (let k = 0; k < 3; k++) { const i = k < 2 ? await choose(T.slice(0, 2), { gone, warm: 1 }) : await choose(['우리 앉자고'], { warm: 1 }); if (k < 2) { gone.push(i); sfx('breath', .5); await lines(...A[i]); } }
  await lines('아버지: ……우리 앉자고.'); await wait(900); d.keep = 1; await dark(1, 700); d.show(6.65, -.85, -8, 'sit', { gz: -.25 }); m.show(5.9, -.85, 8, 'sit', { gz: -.25 }); d.look = { x: 5.9, y: -1.3, h: .9 }; m.look = { x: 6.65, y: -1.3, h: .9 }; shot([6.1, -5.2, 1.15], [6.25, -.85, .45], 28); cut(); await dark(0, 1000); await lines('어머니: ……튼튼하네.', '아버지: 튼튼하지.', '어머니: 등도 안 배기고.'); m.smile = 1; d.smile = .8; await lines('멎은 공장에 둘이 앉아 있었다.\n갈 데가 없어서가 아니라, 앉을 자리가 있어서.'); sfx('line', .6); await photo('우리 앉자고'); d.keep = 0; clue('two'); await dark(1, 1600);
  await led('12월 24일. 애 아버지 아침마다 어디 가나 했더니 멎은 공장에서 의자 만듦. 두 개.'); await led('팔 거냐니까 아니라 함. 누구 앉을 거냐니까, 우리 앉자고.'); box.hidden = true;
}
/** 어머니가 적어 둔, 내가 실제로 한 일들 */
function rows10() {
  const m = M(), f = m.finger || '검지', r = [['1979. 3. 12.', trf('해인이 애 아버지 {0} 잡고 안 놓음. 팔 저리다면서 그냥 둠.', f)], ['1980. 4. 15.', '해인이 처음 걸음. 네 발짝. 이날은 하루 종일 자랑함.']]; if (m.sawdust) r.push(['1986. 10. 15.', '해인이 주머니에서 톱밥이 한 되. 동생한테 눈이라고 줌. 해준이 먹음.']); r.push(['1986. 10. 15.', m.radio ? '라디오 크게 틀어 놓고 잠. 우리가 시끄러웠나 봄.' : '해인이 동생 데리고 잠. 이불을 다 동생한테 덮어 줌.']);
  const u = m.umb || '문 옆'; r.push(['1991. 7. 3.', trf('우산 {0}에 있음.', u) + ' ' + tr(u == '문 옆' ? '말려서 넣어 둠.' : /냉장고|뒤/.test(u) ? '모르는 척 도로 넣어 둠.' : '펴 놔서 물난리. 그래도 말린다고 편 거.')]); r.push(['1997. 12. 19.', m.gyul == 'eat' ? '해인이 방 쓰레기통에 귤껍질. 먹었네. 애 아버지한테 말해 줌. 좋아함.' : '해인이 책상에 귤 그대로 있음. 안 버리고 올려 둠. 애 아버지한테 말해 줌.']); if (m.form) r.push(['1997. 12. 20.', '원서 구겨진 거 다시 펴 놓음. 다행.']);
  r.push(['2006. 4. 18.', m.took ? trf('해인이 전화 받음. {0}. 목소리 괜찮음.', ['', '한 번', '두 번', '세 번'][m.took]) : '해인이 전화 안 받음. 바쁜 거 좋은 거지. 신호 가는 소리 들음.']); r.push(['2023. 10. 21.', m.sat ? '해인이 흙바닥에 앉았다 감. 셋이 해 지는 거 봄.' : '해인이 왔다 감. 골목 나가다 한 번 돌아봄.']); return r;
}
/** 가계부 한 장. write: 맨 아래에 내가 한 줄 적음 */
function sheet10(R, write) {
  busy++; const o = el('div', 'over'), d = el('div', 'led2'); o.id = 'ask'; R.forEach(([a, t], i) => { const p = el('p'); p.append(el('small', '', a), t); p.style.animationDelay = i * .9 + 's'; d.append(p); }); let inp; if (write) { inp = el('input'); inp.maxLength = 34; inp.placeholder = '오늘 있었던 일 한 줄'; inp.setAttribute('aria-label', '가계부에 적을 한 줄'); d.append(inp); } const row = el('div', 'row'), B = write ? [['비워 두기', 0], ['적기', 1]] : [['다음 장', 0]]; d.append(row); o.append(d); $('#stage').append(o); sfx('page');
  return new Promise(fin => { const end = k => { o.remove(); busy--; fin(k && inp ? inp.value.trim() : ''); }; B.forEach(([t, k]) => { const b = el('button', 'btn' + (k || !write ? ' main' : ''), t); b.onclick = () => end(k); row.append(b); }); if (inp) { inp.onkeydown = e => { e.stopPropagation(); if (e.key == 'Enter' && !e.isComposing) end(1); }; inp.focus(); } else setTimeout(() => row.lastChild.focus({ preventScroll: true }), 600); if (PICK) setTimeout(() => { if (inp) inp.value = '볕 좋음. 여기 앉음.'; row.lastChild.click(); }, 60); });
}
async function ten2() {
  final10(1); P.me.show(.75, -.45, 210); hero.lock = 1; cam10(1.05); cut(); amb({ birds: .3 }); mus('sit', .6); await dark(0, 1600); await lines('의자 두 개가 다시 두 개가 되었다.', '어머니의 말투를 떠올린다. 손바닥으로 옆자리를 두드린다.'); sfx('soft'); await wait(350); sfx('soft'); P.olddad.look = { x: .5, y: -.4, h: 1.3 }; await choose(['여기 앉아'], { warm: 1 }); if (!S.lit.includes('here')) { S.lit.push('here'); save(); } sfx('link', .6); await dark(1, 600); P.me.show(...CH2, 'sit', S0); sfx('chair', .6); cam10(.95); cut(); P.olddad.look = null; await dark(0, 900);
  await lines('앉아 계신 아버지 옆에 내가 앉았다.\n"여기 앉아." 누가 누구에게 해도 뜻이 같은 말이었다.', '무릎 위에 가계부를 편다.\n이제 끝까지 읽을 수 있을 것 같다.'); take('led'); hero.hold(model('i_ledger_open', true), 'both', [0, -.30, -.06], [-22, 0, 0]); cam10(.72); const R = rows10(); for (let i = 0; i < R.length; i += 4) await sheet10(R.slice(i, i + 4));
  await lines('성적도, 효도도, 섭섭했던 일도 적혀 있지 않았다.', '나는 어떤 자식이었나.', async () => wait(1200), '그 집에서 하루하루를 함께 산 사람이었다.');
  M().mine = await sheet10([['2025. 9. 2.', '병원. 별말 없음. 해인이한테는 말 안 함. 바쁘니까.'], ['2025. 9. 20.', '감 좀 달림. 땡감 단추 또 어긋남.'], ['2025. 10. 3.', '볕 좋음. 의자 내놓음.']], 1); if (M().mine) sfx('write'); save(); await lines(M().mine ? tr('어머니의 글씨 아래에 내 글씨가 한 줄 생겼다.') + `\n"${tr(M().mine)}"` : '비워 두었다. 빈 줄도 한 줄이다.'); await dark(1, 1200);
}
async function ten3() {
  final10(1, 1); cam10(.78); cut(); amb({ birds: .25, clock: .2 }); mus('sit', .45); lookMe10(); P.me.look = { x: -.6, y: .2, h: 1.1 }; hero.do('beside', { ...S0, side: -1 }); await dark(0, 1200); await lines('상자에 모은 말들을 떠올린다.', '"돌아야 자."\u00a0"지나가던 길이다."\n"보일러 돌려놨다."\u00a0"반찬통 좀 가져와."', '하나같이 에둘러 온 말이었다. 나도 그랬다.', '사랑한다는 말 한마디가 뭐가 그렇게 어려웠을까.', ...(M().eve7 ? ['한 번은 했다.\n그날 저녁, 엄마에게.'] : []), '이번에는 에두르지 않기로 한다. 나는 숨을 들이쉰다.'); const T = ['미안해요, 아버지', '고맙습니다', '또 올게요. 내일도 올게요'], gone = [], A = [['해인: 미안해요, 아버지.', '아버지: …….', '아버지가 내 손을 내려다본다. 엄지가 내 손등을 한 번 문지른다.\n나무 모서리를 밀던 그 엄지다.'], ['해인: 고맙습니다.', '아버지: ……뭘.'], ['해인: 또 올게요. 내일도 올게요.', '아버지: 길 미끄럽다. 천천히 와라.']];
  for (let k = 0; k < 3; k++) { const i = await choose(T, { gone, warm: 1 }); gone.push(i); sfx('breath', .6); await wait(1300); await lines(...A[i]); if (!k) await lines('고른 말이, 그대로 나왔다.'); }
  await lines('말은 다 했다. 남은 것이 하나 있다.'); mus(null, 0, 3); amb({}, 3); await wait(2000); await choose(['안아드리기'], { warm: 1 }); sfx('bow', .5); P.olddad.look = P.me.look = null; shot([-.35, -2.9, 1.3], [-.33, .5, .9], 24, .5);
  { // 의자를 돌려 마주 앉고, 팔을 벌려 다가간 뒤 감쌈. 한 번에 움직이면 몸이 서로 지나감
    const a = P.olddad, b = P.me, seat = (w, c, x, y, r) => { w.x = c.position.x = x; w.y = c.position.y = y; w.yaw = r; w.yawTo = undefined; c.rotation.z = rad(r); }, soft_ = e => e * e * (3 - 2 * e);
    b.do('sit', S0); sfx('chair', .5); for (let i = 0; i <= 45; i++) { const e = soft_(i / 45); seat(a, PROPS.c1, CH1[0], lerp(CH1[1], .43, e), lerp(CH1[2], 96.6, e)); seat(b, PROPS.c2, lerp(CH2[0], .42, Math.min(1, e * 1.6)), lerp(CH2[1], .625, e), lerp(CH2[2], -91, e)); await wait(40); }
    b.do('embrace', { with: a, open: 'LR' }); a.do('embrace', { with: b, old: 1, open: 'R' }); await wait(250); for (let i = 0; i <= 45; i++) { seat(b, PROPS.c2, lerp(.42, -.022, soft_(i / 45)), .625, -91); await wait(40); } b.opt.open = '';
  }
  await palm('hold', { n: 9, p: [-.12, .34, .78], ask: '안고 있는다', say: [[.3, '등이 이렇게 작았나.'], [.65, '아버지의 손이 허공에 있다가, 천천히 내 등에 닿는다.']], tick: v => { if (v >= .65) P.olddad.opt.open = ''; } }); P.olddad.opt.open = ''; await wait(1500);
  await choose(['조금 더'], { warm: 1 }); await wait(7000); sfx('humwrong', .8); await wait(5600); await photo('안아드린 날'); await lines('아버지가 콧노래를 흥얼거린다. 음이 조금 틀린다.\n집에 들어설 때마다 대답 대신 들려오던 그 콧노래다.', '아버지: ……왔냐.', '해인: 네. 다녀왔습니다.'); await wait(900); mus('end', .9); await dark(1, 3200);
}
const lookMe10 = () => { P.olddad.look = { x: .02, y: .1, h: 1.2 }; };
async function ten4() {
  scene_('e23', 'dusk', { maru: 4 }, 'leaf'); as(P.oldmom); pairYard(); hero.lock = 1; P.oldmom.smile = .9; P.olddad.smile = .7; mus('end', .85); shot([-.8, -13.0, 1.9], [-.2, -5.4, .7], 29); cut(); await dark(0, 3200); yardCam(1.0); C.fix.k = .16; await wait(5000); P.oldmom.look = { x: .3, y: -6, h: .9 }; P.olddad.look = { x: -.4, y: -6, h: .9 }; await wait(3500); await dark(1, 2600);
  final10(1, 1); P.me.look = null; P.olddad.smile = .8; P.me.smile = .8; cam10(1.15); cut(); await dark(0, 2600); await lines('기억은 돌아오지 않는다.\n그래도 다시 앉을 수는 있다. 흩어지면, 또 이어 드리면 된다.', '상자의 마지막 말, "그거 거기 뒀다."는 끝내 풀지 못했다.', '그 칸은 비워 두기로 했다.'); await wait(1800); await dark(1, 2600); await roll10();
  const c = $('#card'); c.querySelector('small').textContent = '오늘 하실 수 있다면'; c.querySelector('h2').textContent = '여기, 앉아 보세요'; c.querySelector('p').innerHTML = '부모님 곁에 한 번. 이제 곁에 안 계신다면, 마음으로 한 번.<br><br>다녀왔습니다'; c.classList.remove('off'); c.hidden = false; S.done = 1; save(); award('CH10'); await wait(9000); while (await choose(['처음 화면으로', '자료와 출처'], { warm: 1, ask: ' ' })) { mk_ = 1; await new Promise(r => making('자료와 출처', r)); } if (!FAST.on) location.reload();
}
/** 지나온 날의 사진과 만든이 */
async function roll10() {
  busy++; const o = el('div', 'roll'), n = S.photos.length, L_ = S.photos.filter((_, i) => n <= 22 || Math.floor(i * 22 / n) != Math.floor((i - 1) * 22 / n)); $('#stage').append(o); let skip = 0; o.onclick = () => skip = 1; addEventListener('keydown', function k(e) { if (!o.isConnected) return removeEventListener('keydown', k); if ([' ', 'Enter'].includes(e.key) || e.code == 'KeyE') skip = 1; });
  for (const f of L_) { skip = 0; const g = el('figure'), i = el('img'); i.src = f.src; i.alt = ''; g.append(i, el('figcaption', '', f.t)); o.replaceChildren(g); for (let t = 0; t < 34 && !skip; t++) await wait(100); }
  // 만든이의 편지: 음악을 거두고 검은 화면에 글만. 다 떠오르기 전의 누름은 세지 않고, 그 뒤로는 저마다의 빠르기로 읽게 기다림
  o.classList.add('ink'); o.replaceChildren(); mus(null, 0, 3); amb({}, 3); await wait(3600); o.replaceChildren(el('p', 'by', '만든이의 편지')); await wait(4400);
  for (const t of LETTER) { o.replaceChildren(el('p', 'letter', t), el('small', '', '누르면 넘어갑니다')); await wait(1800); skip = 0; while (!skip && !FAST.on) await wait(100); }
  o.replaceChildren(); await wait(3000); mus('end', .4, 5);
  for (const t of [...tr(CREDIT).split('\n\n'), ...REFS]) { skip = 0; o.replaceChildren(el('p', 'credit', t), el('small', '', '누르면 넘어갑니다')); for (let k = 0, n = Math.max(75, t.split('\n').length * 18, readMs(tr(t)) / 100); k < n && !skip; k++) await wait(100); } o.remove(); busy--;
}
