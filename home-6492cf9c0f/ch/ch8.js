// 8장 '마흔아홉 날'
const Y8 = '2025년 겨울';
chapter({
  no: '8장', t: '마흔아홉 날', sub: '2025년 겨울',
  load: [...'house yard front front2 e25 gyeot bongan sup jandi bada myo'.split(' ').map(n => 'w_' + n), ...'me me_s hj js olddad'.split(' ').map(n => 'p_' + n), ...'urn wp stone pic0 pic1 pic2 nameplate filled petals buoy mound mum scarf banchan box1 radio shoes umbrella babycloth coat suitcase chair_new chairx table_food clock stool ledger ledger_blank'.split(' ').map(n => 'i_' + n)],
  words: { js: { text: '"정순이네"', from: '반찬통 바닥에 적힌 이름' } },
  things: { tongjs: { n: '정순이네 반찬통', m: 'banchan', text: '바닥에 "정순이네"라고 적힌 통. 씻어서 물기까지 닦아 두셨다.' } },
  clues: {
    bank: { n: '어머니의 통장', m: 'bankbook', doc: 'bank', year: Y8, room: '마루', where: '싱크대 서랍', text: '매달 삼만 원씩 들어온 줄이 끝까지 이어진다. 2006년 봄부터 한 달도 빠지지 않았다. 꺼내 쓴 줄은 없다.' },
    names: { n: '바닥의 이름들', m: 'box1', year: Y8, room: '마루', where: '반찬통 더미', text: '통을 뒤집으면 바닥마다 이름이 적혀 있다. 해인, 해준, 옆집. 그리고 가장 많은 이름, 정순이네.' },
    blank: { n: '빈 줄', m: 'ledger_blank', doc: 'ledger', arg: [['10월 1일', '무 한 단, 콩', '6,500'], ['10월 2일', '콩자반 함. 해인이 온다 함.', ''], ['10월 3일', '볕 좋음. 의자 내놓음.', ''], ['', ''], ['', ''], ['', ''], ['', '']], year: Y8, room: '마루', where: '마지막 가계부', text: '10월 3일에서 글씨가 멈췄다. 그다음은 줄만 있다.' },
    chairx: { n: '한 쪽이 빈 의자', m: 'chairx', year: Y8, room: '마당', where: '감나무 아래', text: '아버지가 만든 의자. 등받이 가로대 하나가 빠져 있다. 끊어진 것이 아니라 뽑은 것이다. 네모난 홈만 남았다.' },
    lastpill: { n: '맨 끝의 약봉지', m: 'pills', year: Y8, room: '마루', secret: 1, where: '숨은 기억', text: '냉장고 문의 약봉지는 모두 아버지 것인데 맨 끝 하나만 어머니 이름이다. 뜯지 않았다. 뒷면에 연필로 "나중에"라고 적혀 있다.' },
  },
  board: {
    js: { word: 'js', q: '"정순이네"', hint: '어디선가 한 번 본 이름이다. 두 가지를 골라 이어 본다.', need: ['env', 'names'], sol: '장례식장에 왔던 낯선 이름, 박정순.\n어머니는 여기서 누군가의 끼니를 오래 챙기고 계셨다.\n우리에게는 한 번도 말하지 않고.', no: { bank: '돈이 아니라 이름에 관한 일이다.', guide7: '그 이름은 수첩이 아니라 봉투에 적혀 있었다.' } },
  },
  parts: [
    { t: '마흔아홉째 날', f: eight0 },
    { t: '냉장고와 통장', f: eight1, words: ['js'], gain: ['bank', 'names', 'blank'], lit: ['js'] },
    { t: '얼려 둔 국', f: eight6, quiet: 1, load: ['i_soup', 'i_bowl', 'i_frozen', 'i_spoon', 'i_chops'] },
    { t: '남길 것, 보낼 것', f: eight2, load: ['w_minwon', 'p_oldmom', 'p_staff', 'i_paper', 'i_chair_p'] },
    { t: '눈 쌓인 의자', f: eight3, gain: ['chairx'], pocket: ['tongjs'] },
    { t: '다녀오겠습니다', f: eight4, quiet: 1, load: ['i_seuwichi2'] },
    { t: '아버지 곁', f: eight5, told: ['js', 0], quiet: 1 },
    { t: '같이 사는 집', f: eight8, quiet: 1, load: ['w_bam', ...'dtable dchair bathdoor cover suitcase walker'.split(' ').map(n => 'i_' + n)] },
    { t: '뒷면, 보자기', f: eightC, quiet: 1, load: ['w_e06', 'w_autumn', 'p_oldmom', ...'homephone block gido mukju memo songp songtray songcover dough foodset shopbag'.split(' ').map(n => 'i_' + n)] },
    { t: '뒷면, 별일 없는 날', f: eight7, quiet: 1, load: ['w_e06', 'w_autumn', 'p_oldmom', ...'gam basin homephone homephone_off handset pencil block seuwichi'.split(' ').map(n => 'i_' + n)] },
  ],
});
/** 모신 곳을 나중에 찾아뵐 때. set: 그곳에 놓을 것, see: 둘러볼 것, end: 인사 */
const AGAIN = {
  bongan: { hi: '봉안당은 겨울에도 온도가 같다.\n눈높이의 칸 앞에 섰다.', set: () => { put('u', 'urn', .335, 1.475, 1.095, 0, .72); put('wp', 'wp', .50, 1.482, 1.095, 0, .82); put('pp', 'pic' + J().photo, .60, 1.47, 1.152, 0, .46); shutCell(); }, at: [-1.6, -.7, 120], spot: [[.47, 1.4, 1.26], [.47, .78]], see: ['이웃한 칸', [-1.4, 1.4, 1.26], [-1.4, .8], '옆 칸에 새 사진이 하나 늘었다. 웃는 할아버지다.\n어머니는 벌써 인사를 나누셨을 것이다.'], bye: '유리에 이마를 댔다. 유리가 차가워서, 손바닥으로 한참 덥혔다.', cam: [[.5, -3.5, 1.5], [.48, 1.2, 1.1]], two: [-.10, .45, 1.05, .45], sn: 0 },
  sup: { hi: '숲에 눈이 왔다. 소나무는 겨울에도 푸르다.', set: () => { put('np', 'nameplate', .92, .635, .92); }, at: [-1.6, -1.4, 90], spot: [[.9, .7, 1.0], [.95, .05]], see: ['나무 둘레', [1.35, .2, .1], [1.6, -.45], '흙을 덮었던 자리에 솔잎이 내려앉아 있다.\n이불을 하나 더 덮은 것 같다.'], bye: '나무에 손을 댔다. 생각보다 따뜻했다.\n목도리를 풀어 나무에 둘렀다가, 가져가라고 하실 것 같아서 도로 내 목에 둘렀다.', cam: [[1.2, -5.2, 1.6], [1.2, .5, 1.15]], two: [.35, -.35, 2.15, -.35], sn: 1 },
  jandi: { hi: '잔디가 노랗게 쉬고 있다. 의자에서 세 칸.\n해준과 내가 같은 자리에 섰다. 둘 다 속으로 칸을 세며 걸은 것이다.', set: () => engrave(1), at: [-4.6, -1.5, 90], spot: [[-.6, .1, .1], [-.6, -.5]], see: ['이름돌', [-5.6, .8, .8], [-5.6, .3], '새로 새긴 이름은 아직 하얗다. 한정임.\n모르는 사람들 사이에서 이름이 반듯하다.'], bye: '쪼그려 앉아 손바닥으로 땅을 눌렀다. 이불 여미듯이.', cam: [[-.6, -5.2, 1.7], [-.6, .1, .65]], two: [-1.35, -.5, .15, -.5], sn: 1 },
  tteul: { hi: '둥근 뜰에 눈이 얇게 덮였다.\n어디라고 가리킬 자리가 없어서, 그냥 뜰 전체를 보았다.', set: () => { }, at: [2.2, -1.5, 90], spot: [[4.6, .2, .2], [4.6, -.9]], see: ['긴 의자', [1.6, .1, .4], [1.6, -.55], '의자의 눈을 털고 앉아 보았다.\n여기 앉으면 뜰이 다 보인다. 그날과 같다.'], bye: '바람이 불어서 눈이 조금 날렸다.\n해준이 아무 데나 보고 "엄마" 하고 불렀다.', cam: [[4.6, -5.8, 1.9], [4.6, .4, .65]], two: [3.75, -.95, 5.45, -.95], sn: 1 },
  bada: { hi: '추모하러 나가는 배를 탔다. 겨울 바다는 색이 짙다.\n부표가 보일 때까지 아무도 말하지 않았다.', set: () => { }, at: [-.4, -.6, 90], spot: [[4.2, .1, .8], [3.3, .0]], see: ['부표', [7.0, 3.0, .3], [3.2, .9], '27번. 해준이 먼저 찾았다.\n물결 때문에 자꾸 고개를 끄덕인다.'], bye: '꽃 한 송이를 물에 놓았다. 줄기는 떼고 꽃만.\n부표 쪽으로 천천히 흘러갔다.', cam: [[.8, -5.4, 1.9], [4.2, 1.4, .6]], two: [2.9, .55, 2.2, -.1], yaw: 120, sn: 0, sea: 1 },
  myo: { hi: '떼를 입힌 봉분에 눈이 얇게 앉았다.\n옆에 새 비석이 서 있다. 글씨가 아직 하얗다.', set: () => { plot(2); }, at: [-2.4, -2.4, 90], spot: [[-.60, .24, .3], [-.98, -.20]], see: ['이웃한 봉분', [4.4, .3, .5], [3.0, -1.0], '누가 먼저 다녀갔다. 두 사람 발자국인데, 하나는 작다.'], bye: '봉분의 눈을 손으로 쓸었다. 어깨를 쓸어 드리는 것 같았다.', cam: [[0, -5.8, 1.8], [0, .5, .6]], two: [-.95, -.75, .85, -.75], sn: 1 },
};
const placeOf = () => AGAIN[J().where] ? J().where : 'bongan';
async function again(k) { const V = AGAIN[k], E = VISIT[k]; scene_(k == 'tteul' ? 'jandi' : k, V.sea ? 'sea' : V.sn ? 'snow' : E.mood || 'day', E.lamps || {}, V.sn ? 'snow' : 0); COLD = 2; as(P.me_s); hero.show(...V.at); P.hj.show(V.at[0] - .6, V.at[1] - .15, V.at[2]); V.set(); camJump(); amb(V.sea ? { wind: .5, rain: .1 } : V.sn ? { wind: .3 } : { tube: .25 }); return V; }

const TOUCH8 = { bongan: ['hold', '유리에 손을 대고 있는다', 1.24, 'against', 1.378, -.31], sup: ['hold', '나무에 손을 대고 있는다', 1.16, 'against', .655], jandi: ['hold', '땅에 손을 대고 있는다', .1, 'press'], myo: ['rub', '봉분의 눈을 쓸어 낸다', .40, 'sweep'] };
/** 손과 닿는 곳이 함께 보이는 옆자리 */
const CAM8 = { bongan: [[1.42, -.10, 1.44], [.30, 1.24, 1.13], 34], sup: [[2.3, -.75, 1.4], [.86, .42, 1.0], 32], jandi: [[1.25, -1.75, 1.05], [-.55, -.10, .34], 29], myo: [[1.55, -2.35, 1.5], [-.50, .12, .42], 29] };
const touch8 = async k => { const T = TOUCH8[k], q = AGAIN[k].spot[0]; if (!T) return; shot(...CAM8[k]); if (T[4]) await hero.go(q[0] + (T[5] || 0), T[4] - .47 * hero.sc); hero.face_(q[0] + (T[5] || 0), q[1]); hero.do(T[3], { h: T[2], gy: T[4], busy: 1 }); if (k == 'myo') U.sweep.value.set(q[0], q[1], 0, 1); await palm(T[0], { side: 1, tick: v => { if (T[0] == 'rub') { hero.opt.sw = v * 9 * Math.PI; U.sweep.value.z = v; } }, n: T[0] == 'rub' ? 9 : 6, p: [q[0], q[1], T[2]], ask: T[1] }); hero.do('idle'); };
async function eight0() {
  const k = placeOf(), V = await again(k); const op = await title('8장', '마흔아홉 날', '2025년 12월 5일, 마흔아홉째 날'); mus('alone', .5); await op();
  await lines([1, 5].includes(J().rite) ? '마흔아홉째 날이다. 이레마다 한 번씩 재를 올렸고, 오늘이 일곱 번째, 마지막이다. [관습]\n우리는 아침에 먼저 어머니에게 들르기로 했다.' : '마흔아홉째 날이다. 이레마다 한 번씩, 일곱 번 재를 올리는 집도 있다고 한다. [관습]\n우리는 아침에 먼저 어머니에게 들르기로 했다.', V.hi); let a = 0, b = 0;
  acts([{ id: 'see', n: V.see[0], p: V.see[1], to: V.see[2], r: 1.4, do: async () => { await lines(V.see[3]); a = 1; } }, { id: 'mom', n: '어머니', p: V.spot[0], to: V.spot[1], r: 1.4, pri: .3, acts: () => b ? { '한 번 더 인사하기': () => lines('해인: 또 올게요.') } : { '말 걸기': async () => { await lines('해인: 엄마, 왔어요. 밥은 먹었어요.', '물어보시기 전에 먼저 말했다.'); await touch8(k); await lines(V.bye); follow(); b = 1; }, '가만히 서 있기': async () => { hero.do('bow', { a: 16 }); await wait(2200); hero.do('idle'); await touch8(k); await lines(V.bye); follow(); b = 1; } } }]);
  HINTS = [[() => b, '형, 엄마한테 먼저 인사해.'], [() => 0, '여기도 한 바퀴 둘러보고 가자.']]; await todo('마흔아홉째 날', [[() => b, '어머니에게 인사하기'], [() => a, `${V.see[0]} 보기`]]); acts([]);
  await dark(1, 500); stand2(...V.two, ...V.cam, V.yaw ?? 180, 29); await dark(0, 700); await both(20); await photo('마흔아홉째 날'); await lines('해준: 형. 오늘 집 비우는 날이잖아.', '해인: 응. 가자.', '해준: 엄마한테 말했어?', '해인: ……방금 말하려고 했어.', '집 비울게요, 하고 마음으로 말했다.\n어머니라면 가스부터 잠갔느냐고 하셨을 것이다.'); await dark(1, 1600);
}
/** 비우는 날의 옛집 */
function empty8() { scene_('e25', 'snow', { maru: 2 }, 'snow'); as(P.me); put('clock', 'clock', 1.95, 1.46, 1.7); ambFn = A25; }
async function eight1() {
  empty8(); P.me.show(2.1, -.75, -60); P.hj.show(-1.5, -.2, 40); put('t1', 'banchan', -.45, .15, .0, 10); put('t2', 'box1', -.12, .22, .0, -8); put('t3', 'box1', -.45, .15, .219, 24); put('t4', 'box1', -.75, .1, .0, 30); put('led', 'ledger', -1.25, 1.03, .295, 20); camJump(); amb({ fridge: .5, wind: .2 }); mus('alone', .5); await dark(0, 1600);
  await lines('해인: 다녀왔습니다.'); sfx('ask', .5); await wait(2600); await lines('대답 대신 냉장고 소리가 났다.', '해준: 용달은 네 시에 온대. 천천히 해, 형. 나 방 쪽부터 볼게.'); life(P.hj, [[-1.7, .1, 180, 'crouch', { busy: 1 }, 6], [-1.6, -.5, 90, 'reach', { h: .8, both: 1 }, 5]]);
  acts([
    { id: 'fr', n: '냉장고', p: [1.08, 1.0, .8], to: [1.08, .72], acts: () => ({ '열기': async () => { if (F().fr) return lines('빈 칸에 불만 환하게 켜져 있다.'); sfx('open'); hero.do('reach', { h: 1.0 }); await wait(700); await lines('거의 비어 있다. 가운데 칸에 통이 하나 남아 있다.\n뚜껑에 "해인. 무말랭이."라고 적은 종이가 붙어 있다.'); const i = await choose(['한 입 먹기', '그대로 덮기']); M().ate = i ? 0 : 1; sfx('dish', .5); await lines(...(i ? ['열면 없어질 것 같아서 도로 덮었다.\n차에 실을 때 무릎에 올려놓기로 했다.'] : ['짜다. 어머니는 늘 짜다고 하면 덜 먹으라고 하셨다.', '그래도 덜 먹지는 못했다.'])); F().fr = 1; }, '문에 붙은 약봉지 보기': keep('lastpill', 1.1, '어머니가 말한 "나중에"는 언제였을까.') }) },
    { id: 'bank', n: '싱크대 서랍', p: [-.1, 1.0, .75], to: [-.1, .72], do: async () => { if (has('bank')) return lines('고무줄, 병뚜껑, 모아 둔 약숟가락. 버리지 않은 것들이다.'); await keep('bank', .75)(); if (!has('bank')) return; await lines('적요란에 두 글자. "해인".', '해인: 반찬값 하시라고 보낸 거잖아.', '해준: 얼마야?', '해인: ……칠백 조금 넘어. 하나도 안 쓰셨어.', '해준: 내가 물어봤어, 저번에. 엄마, 그 돈으로 형 반찬 산 거 아니냐고.', '해인: 뭐라셔?', '해준: 그걸 어떻게 쓰냐고. 해인이가 보낸 건데.'); } },
    { id: 'tongs', n: '반찬통 더미', p: [-.45, .15, .2], to: [-.45, -.4], do: async () => { if (has('names')) return lines('정순이네. 정순이네. 정순이네. 세어 보니 열한 개다.'); hero.do('crouch', { busy: 1 }); await wait(700); await lines('씻어서 엎어 둔 통이 스무 개가 넘는다. 하나를 뒤집어 보았다.'); await keep('names', .3)(); if (!has('names')) return; say1('js'); await lines('해준: 정순이가 누구야?', '해인: 몰라. ……아니. 어디서 봤는데.'); } },
    { id: 'led', n: '마지막 가계부', p: [-1.25, 1.03, .4], to: [-1.25, .3], r: 1.0, do: async () => { if (has('blank')) return lines('그 뒤는 빈 줄이다. 몇 번을 다시 보아도 비어 있다.'); hero.do('floor', { down: 14 }); await wait(500); await led('9월 2일. 병원. 별말 없음. 해인이한테는 말 안 함. 바쁘니까.'); await led('9월 20일. 감 좀 달림. 땡감 단추 또 어긋남.'); await led('10월 3일. 볕 좋음. 의자 내놓음.'); box.hidden = true; await inspectClue('blank', { take: '기억하기' }); clue('blank'); hero.do('idle'); } },
    { id: 'post', n: '문기둥의 눈금', p: [2.5, -.3, .9], to: [2.18, -.42], r: .8, do: () => lines('떼어 갈 수 없는 것도 있다.\n종이를 대고 문질러 간 자국이 아직 희미하다.') },
    see('clock', '벽시계', [1.95, 1.45, 1.7], [1.95, 1.1], '멎은 시계. 다음 사람은 떼어 낼 것이다.'), ...(WALL8() ? [see('gs', WALL8()[0], [-2.29, 1.45, 1.5], [-2.15, .95], ...WALL8()[1])] : []), see('cal', '달력 자리', [-.92, 1.45, 1.45], [-.95, .35], '달력을 뗀 자리가 하얗다. 네모난 만큼만 새 벽이다.'),
    { id: 'hj', n: '해준', p: () => [P.hj.x, P.hj.y, 1.2], r: 1.1, acts: { '말 걸기': () => chat(P.hj, '해준: 형은 엄마 물건 중에 뭐 갖고 싶어?', '해인: 모르겠어. 너는?', '해준: 목소리. 전화기에 음성 남은 거, 그거 안 지울 거야.'), '같이 쉬기': () => chat(P.hj, '해준: 이 집에서 뛰지 말라는 말을 만 번은 들었는데.', '해준: ……지금은 뛰어도 되네.', '둘 다 뛰지 않았다.') } },
  ].map(a => ({ r: 1.3, ...a })));
  HINTS = [[() => F().fr, '냉장고에 하나 남았던데. 형 거야.'], [() => has('bank'), '싱크대 서랍에 통장 있더라. 형이 봐.'], [() => has('names'), '저 통들, 바닥에 이름 써 있는 거 알았어?'], [() => 0, '엄마 마지막 가계부는 봤어?']];
  await todo('집 비우기', [[() => F().fr, '냉장고 안의 통'], [() => has('bank'), '싱크대 서랍'], [() => has('names'), '반찬통 더미'], [() => has('blank'), '마지막 가계부']]);
  await join('js'); halt(P.hj); await lines('해준: 그 봉투에 있던 이름이네. 얼굴도 못 뵀는데.', '해인: 밥도 안 드시고 가셨겠지.', '어머니가 아셨으면 붙잡으셨을 것이다.'); await dark(1);
}
/** 외투 모양에 함께 들어 있는 벽 못걸이를 뺌 */
const offPeg = o => o.traverse(m => { if (!m.geometry) return; const g = m.geometry = m.geometry.clone(), z = g.attributes.position, I = g.index.array, a = []; for (let i = 0; i < I.length; i += 3) if (Math.max(z.getZ(I[i]), z.getZ(I[i + 1]), z.getZ(I[i + 2])) < 0) a.push(I[i], I[i + 1], I[i + 2]); g.setIndex(a); });
const SORT8 = [
  { id: 'radio', n: '라디오', m: 'radio', at: [-1.15, -.45, 0], keep: '아버지 곁에 하나 더 두기로 했다. 하나가 꺼져도 하나는 켜져 있게.', send: '소리가 나니 누군가 쓸 것이다. 쪽지를 붙였다. "두드리면 나옵니다."' },
  { id: 'shoes', n: '작업화', m: 'shoes', at: [-.55, -.65, 0], keep: '왼쪽이 더 닳은 채로 두기로 했다. 고치지 않고.', send: '밤마다 걷던 길을 다 걸은 신발이다. 가지런히 묶었다.' },
  { id: 'umb', n: '부러진 우산', m: 'umbrella', at: [.05, -.45, 0], keep: '펴지지 않는 우산이다. 그래도 접어서 상자에 넣었다.', send: '우산은 보냈지만, 비 오던 날의 기억은 남았다.' },
  { id: 'cloth', n: '배냇저고리', m: 'babycloth', at: [.6, -.65, -.002], keep: '손바닥만 하다. 이 안에 내가 들어 있었다.', send: '어머니와 함께 보내 드리는 마음으로 접었다. 접는 법은 어머니가 하던 대로.' },
  { id: 'coat', n: '아버지 외투', m: 'coat', at: [1.2, -.45, .002], keep: '안주머니가 아직 불룩하다. 비어 있는데도 모양이 남았다.', send: '누군가의 겨울이 되라고 단추를 다 채워 보냈다.' },
];
async function eight2() {
  empty8(); P.me.show(.3, -1.05, 180); P.hj.show(1.9, -.2, -90); for (const q of SORT8) put(q.id, q.m, ...q.at, 0, q.id == 'umb' ? .9 : 1); PROPS.umb.rotation.set(rad(-90), 0, rad(24), 'ZYX'); PROPS.umb.position.set(.16, -.72, .038); PROPS.coat.rotation.set(rad(-90), 0, rad(8), 'ZYX'); PROPS.coat.position.set(1.15, -.10, .002); offPeg(PROPS.coat); put('kb', 'suitcase__h', -1.5, .55, 0, 8); put('sb', 'suitcase__cross', 1.6, .55, 0, -8); follow(); camJump(); amb({ fridge: .5, wind: .2 }); mus('alone', .45); await dark(0);
  await lines('버릴 것과 남길 것을 나눈다.\n버린다고 없던 일이 되지는 않고, 남긴다고 돌아오지도 않는다.', '해준: 왼쪽이 가져갈 상자, 오른쪽이 보낼 상자. 형이 골라. 나는 다 좋아.'); const K = [], O = [];
  acts(SORT8.map(q => ({ id: q.id, n: q.n, p: [q.at[0], q.at[1], .2], to: [q.at[0], q.at[1] - .42], r: .9, when: () => !K.includes(q.id) && !O.includes(q.id), acts: Object.fromEntries([['남기기', 1], ['보내기', 0]].map(([t, k]) => [t, async () => { hero.do('crouch', { busy: 1 }); await wait(600); take(q.id); hold2(hero, q.m, [0, -.33, { babycloth: -.03, coat: .03 }[q.m] ?? -.18], .7); if (q.m == 'coat') offPeg(hero.held); if (q.m == 'babycloth') hero.held.rotation.x = rad(40); hero.do('idle'); await hero.go(k ? -1.15 : 1.25, .1); hero.yawTo = k ? -140 : 140; hero.do('reach', { h: .5, both: 1 }); await wait(600); hero.drop(); sfx('soft', .8); (k ? K : O).push(q.id); await lines(k ? q.keep : q.send); hero.do('idle'); }])) })));
  HINTS = [[() => 0, '하나씩. 틀린 답 없어.']]; await todo('남길 것, 보낼 것', SORT8.map(q => [() => K.includes(q.id) || O.includes(q.id), q.n])); acts([]); M().keep = K;
  await lines(K.length == 5 ? '하나도 보내지 못했다. 상자를 다 차에 실었다. 괜찮다.' : K.length ? trf('남긴 것은 {0}.\n상자 하나에 다 들어갔다.', SORT8.filter(q => K.includes(q.id)).map(q => tr(q.n)).join(', ')) : '모두 보냈다. 손은 가벼운데, 하나도 사라지지 않았다.', '해준: 형, 이 통은 어떡하지. 정순이네.', '열한 개를 포개어 보자기에 쌌다.\n돌려줄 사람이 있는 통이다.'); await two8(); await dark(1);
}
/** 유품에서 나온 종이 두 장. 여는 장의 보건소 장면과 7장 응급실에서 이어짐 */
async function two8() {
  const h = P.hj, at = J().at; busy++; hero.stop(); await dark(1, 700);
  const room = () => { empty8(); P.me.show(-.68, -.35, 120); h.show(.68, -.35, -120); hero.lock = 1; shot([0, -4.4, 1.35], [0, -.2, .82], 25); cut(); amb({ fridge: .3, wind: .2 }); };
  room(); h.hold(model('i_paper__will', true), 'both', [0, -.32, -.03], [-22, 0, 0]); mus(null); await dark(0, 900); busy--;
  await lines('안방을 치우던 해준이 봉투를 하나 들고 나왔다.', '해준: 형. 이거, 이불장 맨 밑에 있었어.'); await doc_('사전연명의료의향서', 'will', '어머니 글씨였다. 2019년 4월 17일.\n글씨를 크게 쓰시는 분인데, 이름만 이상하게 작았다.');
  await lines(at ? '이런 종이가 있는 줄은 아무도 몰랐다.' : '응급실에서 의사가 물었던 것이 이 종이였다.', async () => wait(700), '해준: ……형. 한 장 더 있어.'); await doc_('사전연명의료의향서', 'will', '아버지 이름이었다. 같은 날 쓰신 것이다.\n작은 이름 두 개가 꼭 같은 크기였다.', {}, 1);
  await lines('해준: 두 분이 같이 가셨네.', '해준: 우리한테는 말도 안 하고.'); await dark(1, 1200);
  papers0(P.olddad, P.oldmom); shot([.40, -3.2, 1.75], [.50, .3, .93], 24); cut(); amb({ tube: .2 }); mus('now', .35); await dark(0, 1200);
  await lines('상담사: 혹시 자녀분들께 짐이 될까 봐 쓰시는 거면, 오늘 안 쓰셔도 돼요. 더 생각해 보고 오셔도 됩니다.', '어머니: 그래서가 아니에요. 줄 여러 개 달고 누워 있는 거, 내가 싫어요.', async () => wait(900), '어머니: 그리고 우리 큰애가요. 짜장면 먹을지 짬뽕 먹을지도 한참 걸리는 애예요.', '어머니: 그런 애한테 엄마 이제 그만할까요, 하고 묻게 해요?', async () => wait(1300), '어머니: 그걸 걔가 어떻게 정해. 내가 정하고 가야지.'); await wait(600); await dark(1, 1500);
  room(); P.me.do('floor', { down: 12 }); h.do('floor', { down: 12 }); mus('alone', .4); await dark(0, 1200);
  await lines(...(at ? ['해인: 여쭤봤으면 말씀해 주셨을까.', '해준: 나중에, 하셨겠지.', '해인: ……그러셨겠다.'] : ['해인: 응급실에서 의사가 물어봤어. 이거 맞냐고.', '해인: 나 그때 처음 알았는데, 맞다고 했어.', async () => wait(900), '해준: ……왜 이제 말해.', '해인: 내가 정한 것 같아서.', async () => wait(1200), '해준: 형이 정한 거 아니야. 여기 엄마 이름 있잖아.'])); await wait(1200);
  await lines('빈 마루에 앉아서 둘이 오래 울었다.\n종이가 젖을까 봐 해준이 먼저 접었다.', '아버지 것은 내가 맡아 두기로 했다.'); await wait(600);
}
async function eight3() {
  empty8(); give('tongjs', 1); P.me.show(.6, -3.05, 0); P.hj.show(2.2, -4.7, 60); put('c1', 'chair_new', -3.55, -5.7, -.25, 12); put('c2', 'chairx', -2.85, -5.7, -.25, -14); extra.set('ch', [-3.9, -2.5, -6.0, -5.4]); rebuild(); camJump(); amb({ wind: .55 }); mus('alone', .45); await dark(0); await lines('마당에 눈이 쌓였다. 감나무 아래에 의자 두 개가 그대로 있다.\n10월 3일에 내놓은 뒤로 아무도 들이지 않았다.');
  let js = 0;
  acts([
    { id: 'c1', n: '의자 하나', p: [-3.55, -5.7, .3], to: [-3.75, -6.35], do: async () => { hero.do('crouch', { busy: 1 }); await palm('rub', { n: 10, p: [-3.55, -5.7, .22], ask: '의자에 쌓인 눈을 쓸어 낸다', say: [[.3, '위는 푸석하고 아래는 얼어 있다.'], [.7, '결이 드러난다. 두 달 넘게 눈비를 맞았는데 틀어지지 않았다.']] }); await lines('눈을 털었다. 아직 튼튼하다.'); F().c1 = 1; } },
    { id: 'c2', n: '의자 또 하나', p: [-2.85, -5.7, .3], to: [-2.75, -6.35], do: async () => { hero.do('crouch', { busy: 1 }); await wait(600); if (has('chairx')) return lines('네모난 홈에 눈이 들어가 있다. 손톱으로 파냈다.'); await inspectClue('chairx', { take: '기억하기' }); clue('chairx'); await lines('해인: 고쳐야 된다더니.', '빼 두기만 하고, 어디 두셨을까.'); } },
    { id: 'wall', n: '공장 벽', p: [4.6, -2.6, .8], to: [4.4, -3.31], do: async () => { hero.do('listen'); await lines('벽에 귀를 대 본다.'); await palm('hold', { n: 6, p: [4.55, -2.7, 1.35], ask: '벽에 귀를 대고 있는다', say: [[.3, '바람 소리.'], [.65, '벽 안쪽에서 무언가 울리는 것 같다. 내 맥박이다.']] }); await lines('바람 소리뿐이었다.\n그래도 한참 대고 있었다.'); hero.do('idle'); F().wall = 1; } },
    see('tree', '감나무', [-4.7, -5.3, .7], [-5.4, -5.9], '까치밥 두 개가 아직 달려 있다.\n내년에는 다른 사람이 따겠지. 두 개는 남겨 두라고 쪽지를 적을까 하다 말았다.'), see('jang', '장독대', [1.75, -3.2, .3], [1.75, -4.0], '된장독 하나는 해준이 가져가기로 했다.\n담글 줄은 모르지만 비워 두지는 않겠다고 했다.'), see('tap', '수돗가', [-2.4, -3.75, .4], [-1.6, -4.62], '수도를 잠갔다. 얼면 터진다고, 겨울마다 헌 옷으로 감싸 두던 자리다.'),
    { id: 'hj', n: '해준', p: [2.2, -4.7, .95], r: 1.1, do: () => chat(P.hj, '해준: 의자 두 개 다 가져가자. 아버지가 만드신 거잖아.', '해인: 하나는 부러졌는데.', '해준: 부러진 게 아니라 빠진 거야. 봐, 자리가 멀쩡하잖아.') },
    { id: 'js', n: '대문 앞의 사람', p: [-8.9, -5.25, 1.2], to: [-8.15, -5.45], r: 1.2, when: () => js == 1, do: meet },
  ]);
  async function meet() {
    const w = P.js; w.yawTo = 90; shot([-8.5, -9.3, 1.25], [-8.5, -5.3, .72], 28); hero.keep = 1; if (hero.x < -7.75) await hero.step(-7.75, hero.y); hero.yawTo = -90; await wait(700); await lines('처음 보는 얼굴이다. 손에 반찬통을 하나 들고 있다.', '박정순: 저기, 통을 돌려드려야 해서요.', '박정순: 가을에 받은 것인데, 제가 늦었어요.', '해인: ……정순이네.', '그 사람이 놀란 얼굴을 하다가, 웃다가, 울었다.');
    await lines('박정순: 제가 이 골목 끝 방에 살 때요. 애 하나 데리고. 애가 네 살이었어요.', '박정순: 하루는 문 앞에 통이 있는 거예요. 뚜껑에 정순이네, 하고.', '박정순: 정순이는 제 이름인데, 애 이름인 줄 아셨나 봐요. 끝까지 애한테 정순아, 하셨어요.'); const n = await choose(['언제부터였어요?', '어머니가 뭐라고 하셨어요?'], { ask: '박정순 님께' }); const A = [['해인: 언제부터였어요?', '박정순: 삼십 년이요. 이사를 가도 가져오셨어요. 버스 타고.'], ['해인: 어머니가 뭐라고 하셨어요?', '박정순: 통이 모자라니까 다 먹으면 꼭 가져오라고요. 와서 받아 가라고.', '통은 한 번도 모자란 적이 없었다.']]; await lines(...A[n], ...A[1 - n]);
    await choose(['통 열한 개 건네기'], { warm: 1 }); hero.do('give', { h: .92 }); w.do('give', { h: .92 }); lose('tongjs'); sfx('soft'); await wait(900); await lines('해인: 이거, 씻어 두셨어요. 다 정순이네 거예요.', '박정순: ……이렇게 많이 갖다드렸던가요.', '해인: 다음 것 담으려고 두신 거예요.'); w.smile = .8; await photo('통을 돌려주러 온 사람'); w.do('bow', { a: 24 }); hero.do('bow', { a: 24 }); await wait(2000); w.do('idle'); hero.do('idle'); await lines('박정순: 밥은 드셨어요?', '어머니가 하던 말이었다.\n모르는 사람의 입에서 그 말이 나왔다.', '해인: 네. 먹었어요.'); hero.keep = 0; follow(); js = 2; w.go(-9.8, -5.25).then(() => w.hide());
  }
  HINTS = [[() => has('chairx'), '의자 두 개, 감나무 밑에. 한번 봐 봐.'], [() => F().wall, '공장 벽에는 인사 안 해?'], [() => js == 2, '대문에 누가 오셨어.']];
  await todo('마당 정리', [[() => F().c1 && has('chairx'), '감나무 아래의 두 의자'], [() => F().wall, '공장 벽']]); js = 1; P.js.show(-9.3, -5.25, 90); P.js.hold(model('i_banchan', true), 'both', [0, -.33, -.12]); sfx('knob', .6); await wait(500); await lines('대문 두드리는 소리가 났다.'); goal('누가 왔다', '대문 앞의 사람'); await did(() => js == 2); goal(''); acts([]);
  await lines('의자 둘을 차에 실었다.\n하나는 가로대가 없는 채로.'); sfx('chair'); await dark(1);
}
/** 옛집 마루 벽에 남은 것. 이름, 볼 때의 말, 떼고 난 뒤의 말 */
const WALL8 = () => [0,
  ['벽의 절 달력', ['절 달력이 시월에 멈춰 있다.\n초하루마다 동그라미가 있다. 십이월까지 미리 쳐 두셨다.', '해준: 절에 가시는 날이래. 이건 맨 나중에 떼자.'], '마루 벽에 못 하나가 남았다.\n절 달력은 접지 않고 말아서, 유품 상자에 넣었다.'],
  ['벽의 십자가', ['전화기가 있던 자리 위에 십자가가 그대로 걸려 있다.\n손이 닿는 데만 반들반들하다.', '해준: 지나갈 때마다 한 번씩 만지셨어. 이건 맨 나중에 떼자.'], '마루 벽에 못 하나가 남았다.\n십자가는 맨 나중에 떼어, 아버지 곁에 걸어 드리기로 했다.'],
  ['벽의 십자고상', ['전화기가 있던 자리 위에 십자고상이 그대로 걸려 있다.\n뒤에 꽂아 둔 나뭇가지가 바짝 말랐다.', '해준: 그 가지, 봄마다 성당에서 받아 오시던 거야. 이건 맨 나중에 떼자.'], '마루 벽에 못 하나가 남았다.\n십자고상은 맨 나중에 떼어, 아버지 곁에 걸어 드리기로 했다.'], 0,
  ['벽의 일원상', ['전화기가 있던 자리 위에 일원상이 그대로 걸려 있다.\n유리에 먼지가 없다.', '해준: 나갈 때마다 여기 고개 숙이고 나가셨어. 이건 맨 나중에 떼자.'], '마루 벽에 못 하나가 남았다.\n일원상은 맨 나중에 떼어, 아버지 곁에 걸어 드리기로 했다.']][J().rite];
async function eight4() {
  scene_('e25', 'dusk', { maru: 3 }); take('sac_gs'); put('sw', 'seuwichi2', 2.745, -.44, 1.16, 90); as(P.me); P.me.show(.55, -.5, 140); camJump(); amb({ fridge: .9 }); mus(null, 0, 2); await dark(0, 1600); await lines('짐이 다 나갔다. 마지막으로 남은 것은 냉장고다.', ...(WALL8() ? [WALL8()[2]] : [])); let off = 0, out = 0; const W8 = [];
  acts([{ id: 'fr', n: '냉장고 끄기', p: [1.08, 1.0, .8], to: [1.08, .72], when: () => !off, do: async () => { hero.do('reach', { h: .95 }); shot([2.5, -3.6, 1.6], [.8, .8, .75], 28); await wait(1100); amb({}, .25); sfx('fridgeoff'); await wait(7500); await lines('조용하다.', '멎고 나서야 그 소리가 늘 있었다는 것을 알았다.'); await wait(1600); hero.do('idle'); follow(); off = 1; } },
    ...[['ai', '아이방 창문', [-8.25, 1.45, 1.4], [-8.05, 1.05], '창을 잠갔다. 이불 두 채를 펴면 발 디딜 데가 없던 방이다.\n지금은 끝에서 끝까지 다섯 걸음이다.'], ['an', '안방 바닥', [-4.0, -.4, .05], [-4.1, -.6], '장판이 닳은 둥근 자리를 한 바퀴 걸어 보았다. 왼쪽으로.\n마룻널이 삐걱, 하고 대답했다.'], ['gas', '가스 밸브', [-.4, 1.1, .85], [-.4, .75], '잠갔다. 한 번 더 돌려 보았다.\n어머니라면 이것부터 물으셨을 것이다.'], ['fac', '공장 스위치', [2.78, -.44, 1.2], [3.17, -.44], '스위치를 내렸다. 둘레가 손 모양으로 까맣다.\n스무 해 가까이 하루에 두 번씩 짚은 자리다.']].map(([id, n, p, to, t]) => ({ id, n, p, to, r: 1.3, when: () => off && !W8.includes(id), do: async () => { hero.do(id == 'an' ? 'idle' : 'reach', { h: 1.1 }); sfx(id == 'an' ? 'step' : 'click', .5); await wait(700); await lines(t); hero.do('idle'); W8.push(id); } })),
    { id: 'out', n: '툇마루로 나가기', p: [.0, -1.6, .4], to: [.0, -1.15], when: () => W8.length > 3, do: async () => out = 1 }]);
  HINTS = [[() => 0, '천천히 나와. 차에서 기다릴게.']]; goal('냉장고 끄기'); await did(() => off); await todo('마지막으로 한 바퀴', [['ai', '아이방 창문'], ['an', '안방'], ['gas', '부엌의 가스'], ['fac', '공장 스위치']].map(([k, n]) => [() => W8.includes(k), n])); goal('툇마루로 나가기'); await did(() => out); goal(''); acts([]); hero.yawTo = 180; shot([.2, -5.0, 1.45], [.1, .4, .85], 30); await wait(1200); await choose(['다녀오겠습니다'], { warm: 1 }); sfx('ask', .6); await wait(5200); await lines('대답은 없었다.'); hero.do('bow', { a: 34 }); await wait(2600); hero.do('idle'); await photo('비운 집'); await dark(1, 1800); sfx('door', .25); await wait(900); await lines('문을 닫을 때, 쾅 소리가 나지 않게 닫았다.');
}
async function eight5() {
  await beside('now'); put('c1', 'chair_new', .75, 40.95, 0, -10); put('c2', 'chairx', 1.32, 40.7, 0, -26, .98); await lines('옛집에서 가져온 의자를 거실 한쪽에 놓았다.\n아버지는 의자를 한참 보셨다.'); P.olddad.look = { x: 1.0, y: 40.6, h: .6 }; await wait(1600); await lines('아버지: ……문은.'); { const T = ['잠갔어요', '껐어요', '두 번 봤어요', '제가 다 봤어요'], A = [['해인: 잠갔어요. 아이방 창문까지요.', '아버지: 불은.'], ['해인: 껐어요. 다 껐어요.', '아버지: 가스는.'], ['해인: 잠그고, 한 번 더 돌려 봤어요.', '아버지: ……공장은.'], ['해인: 스위치 내렸어요. 벽에 손자국이 그대로 있던데요.', '아버지가 당신 손바닥을 한 번 펴 보신다.']]; for (let q = 0; q < 4; q++) { await choose([T[q]], { warm: 1 }); await lines(...A[q]); await wait(500); } } await lines('아버지: ……그래. 욕봤다.'); lookAtMe(); await handOn(); await lines('밤마다 공장을 한 바퀴 돌던 사람에게\n마지막 한 바퀴를 보고한 셈이었다.'); await photo('마지막 한 바퀴'); await dark(1, 1800);
}

/** 냉동실에서 나온 마지막 국 */
async function eight6() {
  empty8(); const h = P.hj; P.me.show(.75, .3, 180); h.show(-.2, -.85, 40); camJump(); amb({ fridge: .5, wind: .2 }); mus('alone', .4); await dark(0);
  await lines('해준: 형. 냉동실은 봤어?', '거기는 아직 열어 보지 않았다.'); let f = 0; acts([{ id: 'fz', n: '냉동실', p: [1.08, 1.0, 1.3], to: [1.08, .72], do: async () => { sfx('open'); hero.do('reach', { h: 1.2 }); await wait(900); f = 1; } }]); goal('점심때', '냉동실 열어 보기'); await did(() => f); goal(''); acts([]);
  await lines('성에 낀 통이 하나. 뚜껑에 종이가 붙어 있다.'); sfx('soft'); await inspect({ n: '얼린 통', m: 'frozen', text: '어머니 글씨.\n"해인. 미역국. 생일에."' }, { close: '두 손으로 들기' }); hero.do('idle');
  await lines('해준: 형 생일 삼월이잖아.', '해인: ……응.', '가을에 끓여서, 봄에 먹으라고 얼려 두신 것이었다.\n그때 바쁠까 봐. 못 올까 봐.'); const T = ['도로 넣어 두기', '데우기'];
  for (; ;) { const i = await choose(T, { warm: 1 }); if (T[i] == '데우기') break; T.shift(); sfx('open', .5); await lines('도로 넣고 문을 닫았다. 문에 손을 대고 서 있었다.', '냉장고는 오늘 저녁에 끈다.\n이 국은 먹으면 없어지고, 먹지 않아도 상해서 없어진다.'); }
  await dark(1, 700); const TOP = .275; put('bx', 'suitcase', -.4, -.55, 0).scale.set(1.6, 1.2, .8); put('s1', 'soup', -.54, -.6, TOP, 0, 1.1); put('s2', 'soup', -.12, -.6, TOP, 0, 1.1); put('kong', 'banchan', -.33, -.67, TOP, 12, .62); const ME = { bowl: [-.54, -.6], top: TOP, meal: 1 }, HJ = { bowl: [-.12, -.6], top: TOP, meal: 1 }; P.me.show(-.86, .02, 14, 'floor', ME); h.show(.08, .02, -14, 'floor', HJ); hero.lock = 1; shot([-.4, -4.3, 1.45], [-.4, -.1, .45], 26); cut(); amb({ fridge: .35 }); mus(null, 0, 2); await dark(0, 1200);
  await lines('상도 나갔다. 상자를 엎어 놓고 둘이 앉았다.\n김이 올라왔다.', '이 집에서 어머니가 해 준 밥을 먹는 것은, 이것이 마지막이다.'); const B = [
    ['해준: ……뜨겁다.', '해인: 불어서 먹어.'],
    ['맛이 이상했다. 한 숟갈 더 먹고서야 알았다.', '싱겁다.', '해인: 엄마 국이 원래 이렇게 싱거웠나?', '해준: 아니. 형이 맨날 짜다고 했잖아.'],
    ['어머니는 그때마다 "그럼 덜 먹어" 하셨다.', '그래 놓고, 소금을 줄이고 계셨다.'],
    ['해준이 고개를 숙이고 국만 떴다.\n어깨가 조금씩 흔들렸다.', '해준: 맛있네.', '해인: 응.', '해준: 맛있다, 형.']];
  for (const t of B) { if (t == B[0]) await choose(['한 숟갈'], { warm: 1 }); hero.do('floor', { ...ME, eat: 1 }); h.do('floor', { ...HJ, eat: 1 }); hero.t = h.t = 0; hero.phase = 0; h.phase = .5; await wait(3700); hero.do('floor', ME); h.do('floor', HJ); await lines(...t); }
  await lines('바닥이 보인다. 한 숟갈이 남았다.'); const U = ['남겨 두기', '마지막 한 숟갈']; for (; ;) { const i = await choose(U, { warm: 1 }); if (U[i] == '마지막 한 숟갈') break; U.shift(); await wait(2600); await lines('숟가락을 내려놓고 기다렸다. 무엇을 기다리는지는 몰랐다.\n국이 식어 갔다.', '식은 국은 못 먹게 하시던 분이다.'); }
  hero.do('floor', { ...ME, eat: 1 }); hero.t = hero.phase = 0; await wait(3700); put('s1', 'bowl', -.54, -.6, TOP, 0, 1.1); put('s2', 'bowl', -.12, -.6, TOP, 0, 1.1); hero.do('floor', { ...ME, meal: 'end', down: 16 }); h.do('floor', { ...HJ, meal: 'end', down: 16 }); await wait(2400); await lines('해인: 잘 먹었습니다.', async () => wait(2600), '냉장고 소리만 났다.', '빈 그릇을 한참 들고 있었다.\n아직 따뜻했다.'); await photo('마지막 국'); await lines('통은 씻었다. 종이가 젖지 않게, 뚜껑은 두고.'); await dark(1, 1800);
}
/** 어머니의 평범한 하루. 무엇을 하든 내일로 미룸 */
/** 추석 새벽에 어머니가 꺼내 보는 종이. pr 상에 두는 것, bk 손에 든 것, say 그 앞의 말, doc 서류, end 덮은 뒤, day 낮에 서랍장 앞에서, eve 자기 전. 종이의 줄은 ch9 의 NAMES9 */
const Q8 = [
  { pr: ['jegi', 20, .9], bk: ['memo', 1], say: ['차례는 해 뜨면 애 아버지하고 둘이 지낸다.\n송편 한 접시, 술 한 잔이면 된다. [관습]', '나중에 애들이 보고 하라고, 상 차리는 자리를 적어 두었다.'], doc: ['상 차리는 자리를 적은 종이', '순서가 조금 틀려도 괜찮다고 말해 줘야지.'], end: ['빠진 것 없나, 한 번 더 본다.', '어머니: 됐다. 다 적었다.'],
    day: ['제기', ['차례를 지내고 닦아서 말려 두었다.\n나무라서 젖은 채로 두면 갈라진다.', '어머니: 해인이 절은 설에 받으면 되지.']], eve: '자기 전에 제기를 보자기에 쌌다.\n설에 다시 꺼내면 된다.' },
  { pr: ['yeomju', 20, 1.15], bk: ['memo', 1], say: ['절에 등을 켤 이름을 적어 두었다.\n등 하나에 한 사람씩이다. [예시]'], doc: ['등 켤 이름을 적은 종이', '애 아버지, 해인이, 해준이.\n그리고 정순이.'], end: ['빠진 사람 없나, 한 번 더 본다.', '어머니: 됐다. 다 적었다.'],
    day: ['절 달력', ['초하루마다 동그라미를 쳐 두었다.\n절에 가는 날이다.', '어머니: 애들 조심해서 오게 해 주세요.'], 1], eve: '자기 전에 이름을 한 번 더 읽는다.\n오늘은 해인이를 두 번 읽었다.' },
  { pr: ['chansong', 14, .85], bk: ['gido', .9], say: ['성경 사이에 종이를 한 장 끼워 두었다.\n누구를 위해 기도했는지, 달마다 한 줄씩 적는다.'], doc: ['성경 사이의 종이', '한 줄이면 그달이 다 생각난다.'], end: ['빠진 달 없나, 한 번 더 본다.', '어머니: 됐다. 다 적었다.'],
    day: ['십자가', ['벽에 십자가를 걸고, 밑에 성경을 두었다.\n아침마다 여기 서서 기도한다.', '어머니: 애들 조심해서 오게 해 주세요.'], 1], eve: '자기 전에 기도를 한 번 더 했다.\n오늘은 해인이 이름이 두 번 나왔다.' }, 0,
  { bk: ['memo', 1], say: ['송편 나눌 데를 적어 두었다.\n안 적으면 꼭 하나를 빠뜨린다.'], doc: ['송편 나눌 종이', '몇 개 안 되니 잘 나누어야 한다.'], end: ['빠진 집 없나, 한 번 더 본다.', '어머니: 됐다. 다 적었다.'] },
  { pr: ['yeomju', 20, 1.15], bk: ['gido', .9], say: ['교전 사이에 종이를 한 장 끼워 두었다.\n고마운 일이 있으면 그날 바로 적는다.'], doc: ['교전 사이의 종이', '작은 일일수록 적어 두어야 안 잊는다.'], end: ['빠진 것 없나, 한 번 더 본다.', '어머니: 됐다. 다 적었다.'],
    day: ['일원상', ['벽에 일원상을 모셔 두었다.\n나갈 때 한 번, 들어와서 한 번 고개를 숙인다. [관습]', '어머니: 애들 조심해서 오게 해 주세요.'], 1], eve: '자기 전에 한 줄을 더 적었다.\n해인이 왔다 감.' },
];
/** 어머니의 마지막 추석. 새벽에 빚은 송편을 보자기로 덮어 둔 날 */
async function eightC() {
  const R = J().rite, ca = R == 3, Q = Q8[R], m = P.oldmom, d = P.olddad, me = P.me, f = F(), T = .302, floor = (o = {}) => m.do('floor', { down: 14, ...o });
  const table = () => { m.show(-.75, .62, 0, 'floor', { down: 14 }); hero.lock = 1; shot([-.75, -3.5, 1.42], [-.75, .30, .52], 25); cut(); };
  scene_('e23', 'dawn', { maru: 9 }, 'leaf'); as(m); m.smile = .2; d.show(...YARD.dad, 'sit', SEAT); d.hold(model('i_block', true), 'both', [0, -.30, -.06]); put('c1', 'chair_new', YARD.mom[0], YARD.mom[1], -.25, 6); put('c2', 'chairx', YARD.dad[0], YARD.dad[1], -.25, -6); extra.set('ch', [-.75, .65, -5.85, -5.25]); rebuild(); put('clock', 'clock', 1.95, 1.46, 1.7); CLOCK.at(5, 10); put('tel', 'homephone', -2.34, .92, .580, 58); put('dg', 'dough', -.98, -.06, T); put('st', 'songtray', -.50, -.10, T); table(); amb({ fridge: .4, clock: .4 });
  const op = await title('뒷면', '보자기', '2025년 10월 6일, 추석 새벽'); mus('back', .4); await op(); await lines('해 뜨기 전이다. 송편은 조금만 한다.\n올해는 손가락이 잘 안 오므라진다.');
  m.hold(model('i_songp', true), 'both', [0, -.30, -.10], [0, 0, 0], .8); await palm('rub', { n: 6, p: [-.75, .22, .55], ask: '송편을 빚는다', say: [[.2, '콩을 넣고, 반달로 접어서\n가장자리를 꼭꼭 누른다'], [.5, '해인이 것은 깨. 해준이 것은 콩.'], [.8, '터진 것은 내가 먹으면 된다'] ] }); m.drop(); floor();
  await lines('솔잎을 깔고 쪘다. 식으면 겉이 마르니까, 올 때까지 덮어 둔다.'); await choose(['보자기 덮기'], { warm: 1 }); m.do('floor', { write: 1, down: 14 }); await wait(500); take('st'); put('sc', 'songcover', -.50, -.08, T); sfx('soft', .7); await wait(700); floor(); await wait(900);
  await dark(1, 600); take('dg'); if (ca) { put('mj', 'mukju', -1.0, -.10, T, 20, 1.25); m.hold(model('i_gido', true), 'both', [0, -.32, -.06], [-22, 0, 0], .9); } else { if (Q.pr) put('mj', Q.pr[0], -1.0, -.10, T, Q.pr[1], Q.pr[2]); m.hold(model('i_' + Q.bk[0], true), 'both', [0, -.32, -.055], [-22, 0, 0], Q.bk[1]); } await dark(0, 700);
  if (ca) { await lines('기도서 갈피에 종이를 한 장 끼워 두었다.\n아침마다 이 이름들을 부른다.'); await doc_('기도서 갈피의 종이', 'names', '애 아버지, 해인이, 해준이.\n그리고 정순이.', { close: '다시 끼우기' }, NAMES9(3)); for (let i = 0; i < 4; i++) { m.drop(); m.do('floor', { down: i ? 10 : 16 }); const E = () => V3(-.6, i ? -.1 : -.2, i ? -.8 : -.6).normalize(); m.arm = { R: [[-.04, -.52, 1.13, [.3, .1, .93], E(), [.1, 1, -.1], 'flat'], [-.05, -.30, .90, [.85, .2, .45], E(), [.2, 1, 0], 'soft'], [.10, -.27, 1.0, [.9, .3, .3], E(), [0, 1, 0], 'soft'], [-.17, -.29, .98, [.1, .5, .85], E(), [.2, 1, 0], 'soft']][i] }; await wait(650); } m.arm = null; await lines('빠진 사람 없나, 한 번 더 본다.', '어머니: 됐다. 다 불렀다.'); }
  else { await lines(...Q.say); await doc_(Q.doc[0], 'names', Q.doc[1], { close: '접어 두기' }, NAMES9(R)); m.drop(); floor(); await lines(...Q.end); }
  // 기다리는 아침
  await dark(1, 700); mood('day', 1); CLOCK.at(10, 30); lamps({}); take('mj'); hero.lock = 0; hero.stop(); m.show(-.2, .3, 180); follow(); camJump(); ambFn = (x, y, r) => r == 'yard' ? { birds: .5 } : { fridge: .4, clock: .4 }; await dark(0, 800);
  acts([
    { id: 'gate', n: '대문', p: [-8.9, -5.4, 1.0], to: [-7.9, -5.4], r: 1.2, do: async () => { await lines(f.gate ? '아직이다.' : '골목을 내다본다. 차 소리가 나면 고개가 먼저 간다.', '어머니: 길이 막히겠지. 명절인데.'); f.gate = 1; } },
    { id: 'dad', n: '땡감', p: [YARD.dad[0], YARD.dad[1], .7], to: [-1.15, -5.80], r: 1.2, do: async () => { d.look = { x: m.x, y: m.y, h: 1.3 }; await lines('어머니: 땡감, 해인이 온대요.', '아버지: ……학교 갔지.', '어머니: 그래요. 끝나면 온대요.'); d.look = null; f.dad = 1; } },
    ...(ca ? [{ id: 'sm', n: '성모상', p: [-2.40, 1.25, .75], to: [-1.90, 1.12], r: 1.0, pri: -.1, opt: 1, do: async () => { hero.do('pray'); await wait(1400); await lines('십자고상 밑에 성모상을 모셔 두었다.\n초는 기도할 때만 켠다.', '어머니: 애들 조심해서 오게 해 주세요.'); hero.do('idle'); } }] : Q.day ? [{ id: 'sm', n: Q.day[0], p: [-2.36, 1.20, .75], to: [-1.90, 1.12], r: 1.0, pri: -.1, opt: 1, do: async () => { if (Q.day[2]) { hero.do('pray'); await wait(1400); } await lines(...Q.day[1]); hero.do('idle'); } }] : []),
    { id: 'sc', n: '보자기', p: [-.50, -.08, .4], to: [-.45, .62], r: .9, do: async () => { floor(); await wait(700); await lines('귀퉁이를 들추고 하나를 눌러 본다. 아직 말랑하다.'); hero.do('idle'); f.sc = 1; } },
  ]); HINTS = [[() => f.gate, '엄마는 꼭 대문까지 나가 보셨어.'], [() => f.dad, '아버지는 마당에 계시지.'], [() => 0, '상 위에 덮어 둔 거, 그거 뭐였을까.']]; await todo('해인이 오기 전에', [[() => f.gate, '대문 내다보기'], [() => f.dad, '땡감에게 말하기'], [() => f.sc, '덮어 둔 것 보기']]); acts([]);
  // 해인이 다녀감
  await dark(1, 800); hero.stop(); m.show(-1.2, .42, 55); hero.lock = 1; me.show(1.25, .30, -90); me.smile = .4; me.hold(model('i_shopbag', true), 'R', [0, -.01, -.47], [0, 0, 90], .95); shot([.15, -4.3, 1.55], [-.02, .3, .82], 28); cut(); m.look = { x: .9, y: .3, h: 1.5 }; me.look = { x: -1.2, y: .4, h: 1.2 }; await dark(0, 800); sfx('ask', .5);
  await lines('해인: 다녀왔습니다.'); m.smile = .9; sfx('answer', .5); await lines('어머니: 왔어? 밥은?', '해인: 먹었어요. 이거, 전이랑 송편이랑 사 왔어요.');
  await dark(1, 500); me.drop(); put('sc', 'songcover', -1.00, -.08, T); put('fs', 'foodset', -.51, -.07, T); m.show(-1.20, .70, 16, 'floor', { down: 6 }); me.show(-.25, .72, -18, 'floor', { down: 6 }); m.look = { x: -.3, y: .5, h: .85 }; me.look = { x: -1.1, y: .5, h: .8 }; shot([-.68, -3.7, 1.42], [-.68, .30, .52], 25); cut(); await dark(0, 700);
  await lines('어머니: 뭘 이런 걸 다 사 와. 돈 쓰게.', '해인: 사는 게 싸요. 엄마도 이제 하지 마세요.', '해인: 힘들게 뭐하러 만들어요. 요즘 누가 집에서 빚어요.'); m.smile = .3; await wait(900); await lines('어머니: 안 했어. 이제 안 해.'); me.look = { x: -1.0, y: -.05, h: .4 }; await wait(900); await lines('해인: 저건 뭐예요?', '보자기를 보고 있다.'); m.look = { x: -1.0, y: -.05, h: .4 };
  await mute([['새벽에 했어. 먹어 봐', () => wait(700)], ['네 것은 깨 넣었어', () => wait(700)], ['하나도 안 힘들었어', () => wait(700)]]); m.look = { x: -.3, y: .5, h: .85 }; m.smile = .7; await lines('어머니: 행주 말리는 거야.', '해인: 무슨 행주를 상에다 말려요.', '어머니: 볕이 여기가 좋잖아.'); await photo('행주 말리는 거야'); me.look = { x: -1.1, y: .5, h: .8 };
  await lines('해인이 사 온 것을 하나 집어 먹었다.\n하나도 안 터지고, 크기가 다 똑같다.', '어머니: 맛있네. 달고.', '해인: 그렇죠? 내년부터 이렇게 해요.', '어머니: 이거 얼마 줬어.', '해인: 됐어요. 얼마 안 해요.'); sfx('vibe', .3); me.look = { x: -.2, y: .2, h: .5 }; await wait(900); await lines('해인: 막히기 전에 가 봐야겠다.', '어머니: 콩자반 해 놨는데.', '해인: 다음에 가져갈게요. 오늘은 바로 회사 들러야 해서.', '어머니: 그래. 다음에 가져가.');
  await dark(1, 700); m.look = me.look = null; me.show(-8.6, -5.35, -90); m.show(-7.35, -5.35, -90); shot([-7.2, -10.4, 1.35], [-7.75, -5.3, .72], 27); cut(); amb({ birds: .4 }); await dark(0, 700); me.yawTo = 90; me.look = { x: -7.35, y: -5.35, h: 1.2 }; await lines('해인: 갈게요. 들어가세요.', '어머니: 차 조심하고. 밥 잘 챙겨 먹고.', '해인: 네.'); me.look = null; me.yawTo = -90; await wait(500); await Promise.race([me.go(-9.75, -5.4), wait(4200)]); me.hide(); await lines('차 소리가 골목을 돌아 나간다.\n다 갈 때까지 서 있었다.', '사십 분 있다 갔다.\n그래도 얼굴을 봤으니 됐다.'); await dark(1, 900);
  // 저녁, 보자기를 걷음
  mood('home', 1); CLOCK.at(12, 30); lamps({ maru: 3 }); take('fs'); take('sc'); put('sc', 'songcover', -.98, -.08, T); put('bc', 'banchan', -.50, -.02, T); put('led', 'ledger_blank', -.40, .02, T, 8); PROPS.led.visible = false; table(); amb({ fridge: .45, clock: .4 }); mus('alone', .35); await dark(0, 900); await lines('이제 치운다.'); await choose(['보자기 걷기'], { warm: 1 }); m.do('floor', { write: 1, down: 16 }); await wait(500); take('sc'); put('st', 'songtray', -.98, -.08, T); sfx('soft', .6); await wait(700); floor(); await lines('한나절 덮어 두었더니 겉이 말랐다.\n다시 찌면 된다. 먹을 사람이 있으면.');
  await palm('tap', { n: 6, p: [-.50, -.02, .52], ask: '통에 옮겨 담는다', say: [[.3, '정순이네 통이다'], [.65, '정순이가 깨 든 것을 잘 먹었지.\n그 애도 이제 서른이 넘었다']] }); take('st'); sfx('dish', .3); await lines('내일 버스 타고 갖다주면 된다.', '터진 것 하나는 내가 먹었다. 싱겁다.');
  take('bc'); PROPS.led.visible = true; m.do('floor', { write: 1, down: 16, lean: 10 }); sfx('page', .4); await wait(700); await lines('장 본 것이 나흘째 밀렸다.\n명절 쓴 것은 한꺼번에 셈하려고 비워 두었다.', '해인이가 사 온 것도 적어야 셈이 맞는다.\n얼마냐고 물으니 됐다고만 했다.', '어머니: 다음에 물어보고 적지, 뭐.'); m.do('floor', { down: 10 }); sfx('soft', .3); await wait(900);
  await lines('하나 먹여 볼 걸 그랬나.', '어머니: ……설에 또 하면 되지.'); await wait(1600); if (ca) { await lines('자기 전에 이름을 한 번 더 부른다.\n오늘은 해인이를 두 번 불렀다.'); await wait(900); } else if (Q.eve) { await lines(Q.eve); await wait(900); } mus(null, 0, 2); await dark(1, 2200);
}
async function eight7() {
  scene_('e23', 'dusk', { maru: 5 }, 'leaf'); const m = P.oldmom, d = P.olddad; as(m); m.smile = .3; m.show(-1.2, -4.9, 0); put('c1', 'chair_new', YARD.mom[0], YARD.mom[1], -.25, 6); put('c2', 'chairx', YARD.dad[0], YARD.dad[1], -.25, -6); extra.set('ch', [-.75, .65, -5.85, -5.25]); rebuild(); d.show(...YARD.dad, 'sit', SEAT); d.hold(model('i_block', true), 'both', [0, -.30, -.06]); put('clock', 'clock', 1.95, 1.46, 1.7); CLOCK.at(17, 20); put('tel', 'homephone', -2.34, .92, .580, 58); put('t1', 'banchan', -.95, -.02, .302); put('led', 'ledger', -.5, -.1, .302, 14); camJump(); ambFn = (x, y, r) => r == 'yard' ? { birds: .3, night: .15 } : { fridge: .45, clock: .4 };
  const op = await title('뒷면', '별일 없는 날', '2025년 10월의 어느 저녁, 옛집'); mus('back', .5); await op(); await lines('별일 없는 날이다.\n저녁 해가 길게 들어온다.'); const f = F(), N = []; const later = t => { N.push(t); sfx('write', .4); };
  acts([
    { id: 'tree', n: '감나무', p: [-4.7, -5.3, .7], to: [-4.55, -5.85], do: async () => { if (f.tree) return lines('꼭대기 두 개는 까치 것.'); hero.do('up'); await wait(1000); hero.do('idle'); await lines('제일 잘 익은 것은 해인이 것. 그다음은 해준이 것.\n꼭대기 두 개는 까치 것.', '하나는 아직 덜 익었다.', '어머니: 너는 다음 주에 따자.'); later('감 하나 마저 따기'); f.tree = 1; } },
    { id: 'tb', n: '상 위의 반찬통', p: [-.95, -.02, .4], to: [-.95, .6], r: .9, do: async () => { if (f.tb) return lines('"해인. 콩자반."'); hero.do('floor', { write: 1, down: 14, lean: 12 }); sfx('write'); await wait(1200); await lines('"해인. 콩자반." 이름표를 붙인다.', '무말랭이도 해야 하는데 무가 없다.', '어머니: 내일 장에 가지, 뭐.'); hero.do('idle'); later('무 사 오기'); f.tb = 1; } },
    { id: 'led', n: '가계부', p: [-.5, -.1, .4], to: [-.35, .6], r: .9, do: async () => { if (f.led) return lines('빈 줄이다. 급할 것은 없다.'); hero.do('floor', { write: 1, down: 14, lean: 12 }); await wait(900); await lines('10월 3일 다음이 비어 있다. 며칠째 눈이 침침하다.', '오늘은 뭐라고 적나. 별일이 없었는데.\n별일 없는 날이 제일 좋은 날인데, 그런 날은 적을 말이 없다.', '어머니: 내일 쓰지, 뭐.'); hero.do('idle'); later('가계부 밀린 것 쓰기'); f.led = 1; } },
    { id: 'tel', n: '전화기', p: [-2.33, .92, .8], to: [-1.85, .85], do: async () => { if (f.tel) return lines('전화기는 조용하다.'); hero.do('phone', { who: '해인', st: '번호 누르는 중' }); hero.yawTo = -28; await wait(600); for (let i = 0; i < 4; i++) { sfx('click', .35); await wait(230); } await lines('번호를 누르다가 시계를 본다. 아직 회사에 있을 시간이다.', '어머니: ……밥 먹는데 방해되지.', '수화기를 도로 놓는다.'); hero.do('idle'); later('해인이한테 전화하기'); f.tel = 1; } },
    { id: 'dad', n: '옆자리', p: [-.40, -5.55, .5], to: [-.70, -6.25], r: 1.1, when: () => N.length > 3, do: async () => { f.sit = 1; } },
  ]); await todo('저녁 하기 전에', [[() => f.tree, '감 따기'], [() => f.tb, '반찬통에 이름 붙이기'], [() => f.led, '가계부 쓰기'], [() => f.tel, '해인이한테 전화하기']]); goal('다 했다', '땡감 옆에 잠깐 앉기'); await did(() => f.sit); goal(''); acts([]);
  await dark(1, 600); m.show(...YARD.mom, 'sit', SEAT); hero.lock = 1; yardCam(.8); cut(); mood('dusk', 1); await dark(0, 900); await lines('어머니: 아이고, 다리야.', '의자 하나는 등받이가 허전하다. 저 사람은 아까부터 뭘 쥐고 놓지를 않는다.'); await wait(900); m.look = { x: .3, y: -6, h: .9 }; d.look = { x: -.4, y: -6, h: .9 };
  await lines('어머니: 땡감~', '아버지: ……왜.', '어머니: 내일은 뭐 해 먹을까.', '아버지: ……밥.', '어머니: 밥이지, 그럼. 누가 돌 먹재요?'); d.smile = m.smile = .9; await wait(900); await lines('어머니: 내일은 의자도 좀 들여놓읍시다. 비 온대.', '아버지: 응.', '어머니: 해인이도 또 오라고 하고.', '아버지: ……바쁘지.', '어머니: 바쁘지. 바쁜 게 좋은 거지.'); later('의자 들여놓기'); await photo('별일 없는 날'); await wait(1600); await lines('해가 담을 넘어간다. 이제 들어가서 밥을 해야 한다.', '어머니: ……조금만 더 있다 들어갈까.'); await choose(['조금만 더'], { warm: 1 }); mood('night'); await wait(5200); await dark(1, 1500);
  scene_('e23', 'night', { maru: 10 }); as(m); m.show(-2.14, -.86, -90); hero.lock = 1; put('clock', 'clock', 1.95, 1.46, 1.7); CLOCK.at(20, 50); put('tel', 'homephone', -2.34, .92, .580, 58); put('sw', 'seuwichi', -2.575, -.95, 1.0, 90); shot([.3, -4.7, 1.75], [-1.45, .2, 1.12], 33); cut(); amb({ fridge: .45, clock: .4 }); mus(null, 0, 1); goal('내일', N.join('\n')); await dark(0, 1200); await wait(2200); await lines('설거지도 했고, 문도 잠갔다.\n남은 것은 내일 하면 된다.'); await choose(['불 끄기'], { warm: 1 }); hero.do('reach', { h: 1.10, left: 1 }); await wait(500); sfx('click'); lamps({}); await wait(1600); await lines('어머니: 내일 하자, 내일.'); await wait(5600); goal(''); await dark(1, 2600); await wait(1200);
}
/** 옛집을 비운 뒤, 같이 사는 집을 아버지에게 맞추는 저녁 */
async function eight8() {
  scene_('bam', 'dusk', { maru: 1.6, an: 2 }); const d = P.olddad, me = P.me; as(me); me.smile = d.smile = 0; put('dt', 'dtable', .35, .95, 0); put('dc', 'dchair', .35, .42, 0, 180); put('bd', 'bathdoor', 1.5, .35, 0, 40); put('cov', 'cover', -3.18, -.42, .42); d.show(-2.62, .30, 90, 'sit', { gz: 0, seat: .42 }); me.show(.95, -.85, -90); put('sc', 'suitcase', 1.0, -1.25, 0, 80); put('wk', 'walker', .0, -.95, 0, 90); hero.lock = 1; d.look = { x: .5, y: -.8, h: 1.3 }; shot([-.7, -7.2, 2.3], [-.75, .1, .85], 28); cut();
  const op = await title('8장', '같이 사는 집', '2026년 1월, 저녁'); mus('now', .45); amb({ city: .2, clock: .25 }); await op();
  await lines('이제 여기가 아버지 집이다.\n옛집에서 마지막으로 가져온 짐은 가방 하나가 다였다.', '해인: 아버지, 이제 옛집은 비웠어요. 여기서 저랑 계속 살아요.', async () => wait(1300), '아버지: ……방세는.'); const i = await choose(['옛날얘기로 받을게요', '깎아 드릴게요'], { warm: 1 }); await lines(i ? '해인: 깎아 드릴게요.' : '해인: 옛날얘기로 받을게요.', '아버지: 그럼 됐고.'); d.smile = .5; await wait(700); d.look = null; const f = F(); hero.lock = 0; follow();
  acts([
    { id: 'wk', n: '보행기', p: [0, -.95, .8], to: [.55, -1.0], r: 1.0, when: () => !f.wk, do: async () => { take('wk'); sfx('click', .4); await lines('접는 보행기다. 해준이 사 왔다.'); await dark(1, 350); put('wk', 'walker', -1.98, .42, 0, 90); await dark(0, 400); await lines('침대에서 손을 뻗으면 닿는 자리에 세웠다.', '아버지: 이건 뭐 하는 거냐.', '해인: 짚고 다니시는 거예요.', '아버지: ……다리가 약하네. 못을 다시 박아야겠다.'); f.wk = 1; } },
    { id: 'bar', n: '안전 손잡이', p: [2.95, 1.43, .9], to: [2.92, .62], r: 1.0, do: async () => { await lines(f.bar ? '당겨 본다. 꿈쩍도 하지 않는다.' : '변기 옆 벽에 손잡이를 달았다.\n수건걸이는 힘을 받으면 빠진다고 했다.'); f.bar = 1; } },
    { id: 'bed', n: '아버지 방', p: [-3.18, .5, .6], to: [-2.0, -.75], r: 1.2, do: async () => { await lines(f.bed ? '문을 조금 열어 두기로 했다.' : '아버지 방과 내 방은 벽 하나 사이다.\n어릴 때는 벽 너머로 톱 소리가 났다.'); f.bed = 1; } },
  ]); await todo('주무시기 전에', [[() => f.wk, '보행기 놓기'], [() => f.bar, '안전 손잡이 당겨 보기'], [() => f.bed, '아버지 방 들여다보기']]); acts([]);
  await dark(1, 900); mood('night'); lamps({ maru: 1.6 }); d.show(-3.18, -.34, 0, 'sleep', { bed: .42, cov: 1 }); hero.lock = 1; me.show(-.55, -.55, -60); shot([-.4, -5.6, 1.6], [-1.6, .1, .8], 30); cut(); mus('sit', .4); await dark(0, 1100); await lines('불을 끄고 누웠다가, 다시 나와서 숨소리를 들었다.', '이 정도면 할 수 있을 것 같았다.\n한 달이면 손에 익을 줄 알았다.'); await wait(900); await photo('같이 사는 집'); await dark(1, 1600);
}
