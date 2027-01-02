// 1장 '빛과 손'
const BULB79 = [-4.75, .15, 1.86], V79 = '1979년 이른 봄';
chapter({
  no: '1장', t: '빛과 손', sub: '1979년 이른 봄',
  load: ['i_plane', 'w_house', 'w_yard', 'w_front', 'w_front2', 'w_e25', 'w_e79', 'w_gyeot', 'p_me', 'p_olddad', 'p_mom', 'p_dad', ...'shoes babycloth mobile baby bulb hand_dad hand_baby quilt cover clock ledger radio'.split(' ').map(n => 'i_' + n)],
  clues: {
    shoes: { n: '한쪽만 닳은 작업화', m: 'shoes', year: Y25, room: '마당', where: '툇마루', text: '아버지의 작업화. 왼쪽 밑창만 유난히 얇다. 한쪽으로만 아주 오래 돈 신발 같다.' },
    babycloth: { n: '배냇저고리', m: 'babycloth', year: Y25, room: '안방', where: '안방 상자 속', text: '내 것이라는데 믿기지 않게 작다. 1979년 봄.', hot: [{ id: 'bc1', at: [.06, .02, .03], n: [0, 0, 1], t: '어깨 쪽에 누런 자국. 토한 것을 급히 닦은 자국이다. 그 옆에 톱밥이 실밥처럼 박혀 있다. 빨아도 빠지지 않은 모양이다.' }] },
    mobile: { n: '나무 모빌', m: 'mobile', year: Y25, room: '공장', secret: 1, where: '숨은 기억', text: '공장 벽 못에 걸려 있던 나무 새 모빌. 나 다음에 해준이도 이것을 보고 누워 있었다.' },
    finger: { n: '놓지 않은 손', m: 'hand_dad', year: V79, room: '안방', where: '아기의 눈', text: '커다란 손이 다가오다 멈췄다. 닿아도 되는지 망설이는 손이었다. 내가 먼저 잡았다.' },
  },
  board: { turn: { word: 'turn', q: '"돌아야 자."', hint: '아주 어린 아기와, 그 아기를 재우던 사람의 물건. 두 가지를 골라 이어 본다.', need: ['shoes', 'babycloth'], sol: '아기는 안고 걸어야 잤다. 멈추면 울었다.\n그래서 아버지는 밤마다 방 안을 돌고, 마당을 돌았다. 왼쪽으로, 왼쪽으로만.\n신발 한 짝이 먼저 닳을 때까지.\n\n돌아야 잔다는 말은, 나를 재우던 말이었다.', no: { mobile: '누워서 보던 것이다. 재운 것은 이것이 아니라 사람이다.' } } },
  parts: [
    { t: '냄새가 나지 않는 집', f: one0, pocket: ['ledger'], gain: ['shoes', 'babycloth'], lit: ['turn'] },
    { t: '아기의 눈', f: one1, gain: ['finger'], quiet: 1 },
    { t: '뒷면, 밤 세 시', f: one2 },
    { t: '사포', f: one4, load: ['i_blade', 'i_plank'] },
    { t: '아버지 곁', f: one3, told: ['turn', 12], quiet: 1 },
  ],
});
async function one0() {
  scene_('e25', 'snow', {}, 'snow'); as(P.me); P.me.show(-9.3, -5.25, 90); put('clock', 'clock', 1.95, 1.46, 1.7); CLOCK.weak(1); put('radio', 'radio', -7.2, .92, .324); put('mob', 'mobile', 5.5, 1.5, 1.55); camJump(); ambFn = A25;
  const op = await title('1장', '빛과 손', '2025년 겨울, 옛집'); mus('alone', .55); await op();
  const smell = () => region(hero.x, hero.y) == 'maru';
  acts([
    { id: 'shoes', n: '작업화', p: [-.35, -1.9, .15], to: [-.05, -1.38], r: .8, do: keep('shoes', .3, '해인: 한쪽으로만 걸으셨나.') },
    { id: 'box', n: '안방 상자', p: [-4.9, .8, .4], to: [-4.7, .38], acts: () => has('babycloth') ? { '다시 보기': () => inspectClue('babycloth') } : { '테이프 뜯기': async () => { hero.do('crouch', { busy: 1 }); sfx('tape', .7); await wait(1300); sfx('tape', .5); await lines('이불 상자다. 어머니가 싸 두고 테이프를 두 번 감았다.', '이불 사이에 손을 넣으니 아주 작은 것이 잡힌다.'); await inspectClue('babycloth', { take: '기억하기' }); clue('babycloth'); await lines('해인: 이걸 여태 갖고 계셨네.'); } } },
    { id: 'mob', n: '벽에 걸린 것', p: [5.5, 1.5, 1.35], to: [5.4, 1.15], r: 1, do: async () => { await keep('mobile', 1.2)(); if (!has('mobile')) return; hero.do('reach', { h: 1.35 }); await wait(500); PHYS.nudge('mob', 1.4); await lines('손으로 툭 건드려 본다. 마흔 해가 넘어 새들이 다시 돈다.'); hero.do('idle'); } },
    see('fr', '냉장고', [1.08, 1.0, .8], [1.08, .72], '웅웅거리는 냉장고. 전기를 끊는 날까지는 켜 두기로 했다.', '문을 열려다 그만두었다. 어머니가 마지막으로 넣어 둔 것들이 아직 있다.', '해인: ……나중에.'),
    see('radio', '라디오 하나 더', [-7.2, .9, .55], [-7.78, .62], '똑같은 라디오가 하나 더 있었다. 하나가 고장 나면 쓰려고 사 두신 모양이다.'),
    see('an', '안방 바닥', [-3.75, -.4, .05], [-4.1, -.6], '내가 태어나 처음 잔 방이라고 들었다.\n장판이 한 자리만 둥그렇게 닳아 있다. 상을 놓던 자리는 아닌데.'),
    see('bench', '작업대', [6.35, .75, .4], [6.35, .2], '칼자국과 톱자국. 기계가 멎은 지 오래인데 이 앞에 서면 귀가 먹먹하다.'),
    see('gam', '감나무', [-5.4, -5.2, .8], [-5.4, -5.85], '눈이 가지마다 앉았다. 어머니는 감을 셀 때 늘 하나를 빼고 셌다. 까치 것이라고.'),
    see('tap', '수돗가', [-2.4, -3.75, .4], [-2.4, -4.62], '얼지 말라고 수도꼭지에 헌 옷이 감겨 있다. 매듭이 어머니 매듭이다.'),
    see('chairs', '마당의 의자', [-7.6, -4.2, .2], [-7.6, -4.98], '마당에 눈이 조금 쌓였다. 아직 오래 서 있을 마음이 들지 않는다.'),
  ]);
  HINTS = [[() => has('shoes'), '마루 앞에 아버지 신발 봤어? 그거 한쪽만 닳았잖아. 옛날부터 이상했어.'], [() => has('babycloth'), '안방에 이불 상자 있지? 엄마가 우리 어릴 때 옷을 버렸을 리가 없는데.'], [() => 0, '공장에도 가 봐. 벽에 뭐 걸려 있지 않아?']];
  sfx('ask', .55); await lines('해인: 다녀왔습니다.'); await wait(2600);
  goal('집 안으로 들어가기', '마당을 지나 마루로'); await did(smell); busy++; hero.stop(); busy--;
  await lines('대답이 없다는 것보다 먼저 알아차린 것이 있었다.\n벽 너머 가구 공장에서 늘 넘어오던 신너 냄새가 나지 않았다.', '그 냄새가 없으니 남의 집 같았다.');
  await todo('이 집에서 가장 오래된 것 찾기', [[() => has('shoes'), '마루 앞에 놓인 것'], [() => has('babycloth'), '안방 상자에 든 것']]);
  await lines('신발과 저고리. 둘 다 이 집에서 가장 오래된 물건이다.\n상자에 적힌 말 옆에 나란히 놓아 본다.', '"돌아야 자."');
  await join('turn'); await dark(1, 1800);
}
async function one1() {
  scene_('e79', 'night', { an: 7 }); cast('mom', 'dad'); as(P.dad); hero.on = false; const bx = -3.75, by = -.55; amb({ heart: .8, far: .25 }); mus('baby', .7);
  const lid = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 5), new THREE.MeshBasicMaterial({ color: '#4a3d4c', side: THREE.DoubleSide })); lid.position.set(-4.4, 0, 2.62); scene.add(lid); tmp.push(() => lid.removeFromParent());
  for (const [g, c, z] of [[new THREE.CircleGeometry(.168, 48), '#ffc677', 1.812], [new THREE.CircleGeometry(.118, 48), '#ffdc9c', 1.808], [new THREE.SphereGeometry(.062, 32, 24), '#fff6dc', 1.815]]) { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(BULB79[0], BULB79[1], z); scene.add(m); tmp.push(() => m.removeFromParent()); }      // 올려다본 전등: 불빛을 받은 갓 안쪽과 알전구
  const mob = put('mob', 'mobile', bx - .42, by + .82, 1.45, 0, 1.1); let t = 0, puff = .3; during(dt => { t += dt; puff += (.25 - puff) * dt * .5; mob.rotation.z = Math.sin(t * .6) * puff * 2; mob.rotation.x = Math.sin(t * 1.7) * puff * .2; });
  shot([bx, by - .5, .26], [bx, by + .42, 1.3], 46); cut(); blur(16, .1); const op = await title('뒷면', '빛', V79); await op();
  await nar('둥근 빛이 있다. 빛은 따뜻하고, 이름이 없다.'); blur(7, 3); box.hidden = true;
  await touch([
    { n: '빛', p: BULB79, do: () => lines('손을 뻗는다. 내 손이 어디까지인지 아직 모른다.\n빛은 잡히지 않는다. 눈을 감아도 남아 있다.') },
    { n: '흔들리는 것', p: [bx - .42, by + .82, 1.3], do: async () => { puff = 1.4; PHYS.nudge('mob', 1.2); await lines('빨강. 파랑. 노랑. 나무 냄새가 난다.\n누군가 깎아서 매단 것이다.', '닿지 않는다. 그런데 흔들린다.\n아래에서 누가 후, 하고 불었다.'); } },
  ]);
  await choose(['울기'], { warm: 1 }); sfx('cry', .7); C.shake = opt.calm ? 0 : .8; await wait(1700); blur(5, 2);
  P.mom.show(bx + .12, by + 1.35, 0, 'lean', { a: 34 }); P.mom.smile = .8; shot([bx, by - .42, .3], [bx + .06, by + .62, .92], 46, 1.2); await wait(700);
  await lines('어머니: 아이고, 그래그래. 배고파? 졸려?', async () => { sfx('sigh', .5); await wait(900); }, '어머니: 엄마도 처음이라 몰라. 응?', '목소리는 크고, 따뜻하고, 조금 떨린다.');
  await dark(1, 700); P.mom.hide(); P.dad.on = true; P.dad.show(bx + .02, by + 1.42, 0, 'lean', { a: 30 }); P.dad.smile = 0; blur(3, 2); await dark(0, 900);
  await lines('다른 얼굴이 나타났다. 말은 하지 않고\n한참을 보기만 한다.', '이 얼굴에서는 나무 냄새와, 코가 싸한 냄새가 난다.'); await dark(1, 500); P.dad.hide(); blur(0, 1);
  const big = put('hand', 'hand_dad', bx + .01, by + .27, .60, 0, 1.0); big.rotation.x = .22; shot([bx, by - .52, .92], [bx + .02, by + .16, .5], 34); cut(); await dark(0, 900);
  await lines('커다란 손이 내려온다. 가까이 오다가 멈춘다.\n거칠어서 닿아도 되는지 망설이는 손이다.');
  const N = ['엄지', '검지', '중지', '약지', '새끼손가락'], i = await choose(N, { ask: '손가락 하나를 잡는다' }); M().finger = N[i]; sfx('coo'); await clutch_(big, i);
  await lines(['엄지를 잡았다.', '검지를 잡았다.', '중지를 잡았다.', '약지를 잡았다.', '새끼손가락을 잡았다.'][i], '손은 움직이지 않는다. 숨도 쉬지 않는 것 같다.', '아버지: …….', async () => { box.hidden = true; await palm('hold', { n: 5, p: [bx, by + .12, .56], ask: '꼭 쥐고 있기', say: [[.3, '굳은살이 까칠하다. 따뜻하다.'], [.7, '손이 조금 떨린다. 어느 쪽 손인지 모르겠다.']] }); }, '아버지: 여보. 얘가 안 놔.', '어머니: 그럼 그러고 있어요. 나 좀 자게.'); await photo('안 놓음'); clue('finger'); await dark(1, 1800); blur(0);
}
/** 아기 손이 고른 손가락을 위에서 덮어 쥠. 아버지 손은 그 손가락만 남기고 천천히 접힘 */
async function clutch_(big, i) {
  const fold = HANDS.live(big, 'i_hand_dad', [{ a: 9, b: 13, c: 3, t: i ? [26, 16] : [-14, -34], u: i ? 20 : 2, x: i }]), h = put('me', 'hand_baby', 0, 0, 0, 0, .9); h.rotation.order = 'ZYX'; h.rotation.set(rad(-15), 0, rad(i ? 225 : 250)); h.visible = false;
  big.updateMatrixWorld(); const t = big.localToWorld(new THREE.Vector3(...HANDS.TIP['i_hand_dad' + i][i])); t.y += i ? .085 : .05; if (!i) { t.x -= .03; t.z += .012; }
  shot([t.x + .05, t.y - .56, t.z + .48], [t.x + .05, t.y - .06, t.z], 33, 1.2);
  for (let k = 0; k <= 30; k++) { const q = 1 - (1 - k / 30) ** 2; fold(Math.min(1, q * 1.5)); h.visible = true; h.position.set(t.x + .20 * (1 - q), t.y - .16 * (1 - q), t.z + .03 * (1 - q)); await wait(30); }
}
async function one2() {
  scene_('e79', 'night', { an: 5.5 }); cast('mom', 'dad'); as(P.dad); P.dad.show(-5.1, -.7, 180); P.dad.slow = 1; P.dad.speed = .85; P.dad.cradle(model('i_baby', true)); P.mom.show(-3.75, -.20, 0, 'sleep', { cov: 1, bed: .098 }); put('cv', 'cover', -3.75, -.20, .12); put('clock', 'clock', 1.95, 1.46, 1.7); CLOCK.at(3); put('mob', 'mobile', -4.9, 1.3, 1.6); camJump();
  const op = await title('뒷면', '밤 세 시', tr(V79) + ', ' + tr('안방')); amb({ clock: .7, night: .2 }); mus('back', .6); await op(); sfx('cry', .6);
  await lines('이번에는 내가 안고 있는 쪽이다.', '삼 킬로그램이 조금 넘는 아기가 내 팔 안에서 운다.\n아내는 이제 막 잠들었다.', '걸으면 울음이 잦아들고, 멈추면 다시 운다.\n그래서 방 안을 한 방향으로 계속 돈다.');
  const Q = [[-5.1, -.7], [-4.3, -1.1], [-3.4, -.75], [-4.3, -.38]]; let k = 0, cry = 1, idle = 0, bad = 0, left = 0;
  const lap = n => new Promise(fin => {
    let c = 0; const nx = () => Q[(k + 1) % 4], pv = () => Q[(k + 3) % 4], d = q => Math.hypot(hero.x - q[0], hero.y - q[1]);
    acts([{ id: 'st', n: '걷기', p: () => [...nx(), .05], to: 0, r: .3, color: 0, do: () => { } }]); ACT[0].to = undefined; ACT[0].go = () => nx();
    const off = during(dt => {
      if (busy) return; if (d(Q[k]) > .45) left = 1; if (hero.moving) idle = 0; else if ((idle += dt * timeK) > 4.2) { idle = 0; sfx('cry', .5 * cry); $('#hint').textContent = '멈추면 운다. 이름표가 뜨는 쪽으로 계속 걷는다'; $('#hint').hidden = false; }
      if (left && d(pv()) < .34) { left = 0; bad++; k = (k + 3) % 4; sfx('cry', .7 * cry); lines(bad > 1 ? '또 깼다. 왼쪽으로만 돌라는 뜻이다.' : '오른쪽으로 돌았더니 귀신같이 깬다.'); return; }
      if (d(nx()) < .34) { k = (k + 1) % 4; left = 0; sfx('soft', .25); if (++c >= n * 4) { off(); acts([]); hero.stop(); $('#hint').hidden = true; cry *= .55; fin(); } }
    });
  });
  HINTS = [[() => 0, '형 그때 진짜 별났대. 아빠가 한쪽으로만 돌아야 잤다던데?']]; goal('아기 재우기', '멈추지 않고, 왼쪽으로 돌기'); await lap(1);
  await mute([['무섭다', () => lines('아버지: ……거 참. 목청도 좋다.')], ['내가 잘할 수 있을까', () => lines('아버지: 어허. 그래그래.')]]); await lap(1);
  CLOCK.at(4, 0, 2.5); await lines('시계가 네 시를 가리킨다. 왼쪽으로 돌면 덜 운다는 것을 알았다.'); hero.stop(); hero.yawTo = 28; shot([hero.x + .25, hero.y - 2.7, 1.42], [hero.x + .12, hero.y, .92], 28); hero.pat = 1; await palm('tap', { n: 7, p: () => [hero.x + .58, hero.y - .1, 1.22], ask: '등을 천천히 토닥인다', say: [[.3, '손바닥 하나가 등을 다 덮는다.'], [.65, '숨이 조금씩 고르게 된다.\n나도 같이 숨을 고른다.']] }); await mute([['사랑한다', () => lines('아버지: …….', '아버지: 자라. 좀 자.')]]); hero.pat = 0; await photo('안 눕힘'); follow(); await lap(1); goal('');
  mood('dawn'); CLOCK.at(6, 0, 3); await lines('여섯 시. 창이 조금 파래진다. 아기가 잔다.', '눕히면 깰 것이다. 그래서 눕히지 않는다.\n왼발이 안쪽, 오른발이 바깥쪽. 같은 자리를 또 한 바퀴.', '한 시간 뒤면 벽 너머에서 톱이 돌기 시작한다.'); await dark(1, 1800);
}
async function one3() {
  await beside(); await lines('해인: 아버지. 나 아기 때요. 밤마다 안고 돌았다면서요.', '아버지: …….', '해인: 신발이 한쪽만 닳았던데. 왼쪽으로만 도셨어요?'); nowCam.hands(); const o = P.olddad.opt; P.olddad.opt = { ...o, swing: 1 }; sfx('slow', .5); await wait(1600); nowCam.two();
  await lines('아버지의 발이 또 조금씩 움직인다. 이번에는 나도 그것이 무엇인지 안다.'); P.olddad.opt = o; nowCam.dad(); await lines('아버지: 오른쪽으로 돌면 깨.', '해인: 네.', '아버지: ……애가 아주 별나.'); P.olddad.smile = 1; sfx('line', .7); await wait(700);
  await lines('그 별난 애가 옆에 앉아 있다는 것은 모르시는 것 같았다.\n그래도 웃으셨다.'); nowCam.near(); const i = await choose(['같이 발을 움직여 보기', '손을 얹기'], { warm: 1 });
  if (i) { await handOn(); await palm('hold', { n: 5, p: [-.42, 40.62, .60], ask: '손을 얹고 있는다', say: [[.5, '아버지의 발이 천천히 멎는다.']] }); await lines('손을 얹었다. 이제는 내 손이 더 크다.'); } else { nowCam.two(); P.olddad.opt = { ...o, swing: 1 }; P.me.opt = { ...P.me.opt, swing: 1 }; await palm('tap', { n: 8, p: [-.52, 40.3, .16], ask: '아버지 발에 맞추어 한 발씩', say: [[.25, '왼쪽으로 한 발.'], [.5, '또 한 발. 서두르면 어긋난다.'], [.8, '이제 맞는다.']] }); await lines('나란히 앉아서 왼쪽으로, 왼쪽으로 발을 옮겼다.\n아무 데도 가지 않고 한참을 돌았다.'); } await photo('돌아야 자'); await dark(1, 1800);
}

/** 닿아도 되는지 망설이던 손이 되기까지. 신발이 닳기 며칠 전, 공장 */
async function one4() {
  scene_('e79', 'dusk', { factory: 5 }); cast('mom', 'dad'); as(P.dad); const d = P.dad, m = P.mom; d.smile = m.smile = 0; d.show(6.1, .1, 180); put('blade', 'blade', 4.4, .65, .32); put('pl', 'plank', 6.15, .68, .375); camJump(); const op = await title('뒷면', '사포', '1979년 이른 봄, 아기가 온 지 사흘'); amb({ far: .3, clock: .2 }); mus('back', .5); await op();
  await lines('모두 돌아간 공장에 혼자 남았다.\n아기가 온 지 사흘. 아직 한 번도 안아 보지 못했다.', '안아 보라고 하면 손을 씻고 온다고 했다.\n씻고 와서는, 덜 씻겼다고 했다.'); const G = {};
  const once = (id, f) => async () => { if (G[id]) return lines('다 됐다. 한 번 더 만져 볼 뿐이다.'); hero.keep = 1; await f(); G[id] = 1; hero.do('idle'); hero.keep = 0; follow(); }; const N = ['빨강', '파랑', '노랑'];
  acts([
    { id: 'pl', n: '남은 나무', p: [6.35, .75, .4], to: [6.35, .2], do: once('cut', async () => { hero.yawTo = 180; hero.do('plane'); shot([8.2, -1.7, 1.3], [6.3, .25, .62], 28); await lines('책상다리를 자르고 남은 토막이다. 새를 다섯 마리 뜬다.', '도면은 없다. 아침에 공장 지붕에 앉던 것들이 도면이다.'); await palm('rub', { n: 14, p: [6.3, .62, .5], ask: '새를 깎는다', say: [[.2, '한 마리. 부리가 너무 길다. 황새가 됐다.'], [.45, '두 마리, 세 마리. 이제 좀 참새 같다.'], [.7, '네 마리. 결을 따라가면 날개는 저절로 나온다.'], [.98, '다섯 마리. 마지막 것은 한쪽 날개가 짧다.']] }); await lines('짧은 것도 같이 매단다.\n그런 새도 어디서 날고 있을 것이다.'); }) },
    { id: 'pa', n: '칠 통', p: [7.75, 1.2, .1], to: [7.4, .75], when: () => G.cut && !G.paint, do: once('paint', async () => { hero.do('crouch', { busy: 1 }); await lines('뚜껑을 열자 신너 냄새가 난다. 남들은 코가 싸하다는데\n나는 이제 잘 모르겠다. 너무 오래 맡았다.'); const i = await choose(N, { ask: '첫 새의 색' }); M().bird = N[i]; await lines(['빨강. 아기 눈에 제일 먼저 보이는 색이라고 들었다.', '파랑. 하늘에서는 잘 안 보일 색이지만, 방 안이니까 괜찮다.', '노랑. 병아리 색이라 아기가 무서워하지 않을 것이다.'][i], '칠한 새를 창가에 두고 냄새가 빠지기를 기다린다.\n아기 머리맡에 걸 것이니 사흘은 말려야 한다.'); }) },
    { id: 'win', n: '창문', p: [7.6, 1.6, 1.2], to: [7.4, .9], do: () => lines('집 쪽 창에 불이 켜져 있다. 우는 소리가 여기까지 들린다.\n목청이 좋다. 그건 나를 안 닮았다.') },
    { id: 'saw', n: '멈춘 기계', p: [4.4, .65, .4], to: [4.4, .1], do: () => lines('낮에는 이것이 종일 운다.\n이제 집에도 종일 우는 것이 하나 생겼다.') },
  ]);
  HINTS = [[() => G.cut, '형 모빌 말이야, 아버지가 나무토막 남은 걸로 만든 거래.'], [() => 0, '칠은 구석에 있었을걸. 통이 세 개.']]; await todo('남은 나무로', [[() => G.cut, '작업대의 나무토막'], [() => G.paint, '구석의 칠 통']]); acts([]);
  shot([6.7, -2.6, 1.15], [6.35, .1, .75], 25); d.show(6.35, .1, 0); d.do('read', { palm: 1 }); await wait(500); await lines('일이 끝나고, 손을 들여다본다.', '손바닥에 옹이 같은 굳은살이 박였다. 나무가 이랬으면 도로 물렸을 것이다.', '아기 얼굴을 어제 처음 가까이서 봤다. 볼이 대팻밥보다 얇았다. 이 손으로 만져도 될까.');
  await choose(['사포 집기'], { warm: 1 }); sfx('soft'); await palm('rub', { n: 18, p: () => [d.x, d.y - .34, 1.0], ask: '손바닥을 사포로 문지른다', say: [[.12, '거친 것부터. 굳은살 모서리가 하얗게 일어난다.'], [.35, '손가락 하나씩. 나무라면 결을 따라가면 되는데, 손에는 결이 없다.'], [.6, '고운 사포로 바꾼다. 장롱 안쪽에나 쓰는 것이다.'], [.85, '볼에 대 본다. 아직 걸린다. 조금 더.']] });
  await lines('손이 얼얼하다. 피가 조금 비친다.\n그래도 걸리는 데는 없다.'); halt(m); m.show(3.2, -.3, 90); await m.go(5.45, -.05); m.yawTo = 90; m.look = { x: 6.35, y: .1, h: 1.0 }; shot([5.9, -3.7, 1.35], [5.9, 0, .85], 27); await lines('어머니: 여기서 뭐 해요. 밥 다 식었어.', async () => wait(700), '어머니: ……손이 왜 그래요.', '아버지: 나무에 쓸렸어.', '어머니가 작업대를 본다. 사포가 두 장. 톱밥은 하얗고, 나무 색이 아니다.', async () => { sfx('sigh', .5); await wait(900); });
  if (await choose(['손을 뒤로 감추기', '손을 내밀어 보이기'])) await lines('어머니가 아버지 손바닥을 자기 볼에 대 본다. 아기 볼 대신이다.', '어머니: 됐네. 안 걸리네.'); else await lines('어머니가 뒤로 돌아가 손을 끌어내더니, 아기 볼 대신 자기 볼에 대 본다.', '어머니: 됐네. 안 걸리네.'); m.smile = .8; await lines('어머니: 근데요. 걔는 그런 거 몰라. 거칠어도 돼.', '아버지: …….', '어머니: 가요. 오늘은 당신이 안고 재워 봐.'); d.smile = .4; await photo('사포 두 장'); await dark(1, 900);
  await lines('며칠 뒤 밤, 아기는 그 손가락을 잡았다.\n사포로 간 것은 다음 날이면 도로 거칠어졌다.', '그래서 저녁마다 갈았다.\n아기가 걸을 때까지, 저녁마다.'); await wait(500);
}
