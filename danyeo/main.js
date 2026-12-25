// 다녀왔습니다: 처음 화면
const CREDIT = `제작
Dragon Choi

이야기, 그림, 프로그램: Dragon Choi
글꼴: 마루 부리(네이버), 나눔손글씨 할머니의 나눔(네이버), 나눔손글씨 가람연꽃(네이버)
3D: three.js (MIT)
그림과 소리, 글의 일부는 인공지능 도구를 써서 만들고 사람이 고르고 다듬었습니다.

등장인물과 사건은 지어낸 것입니다.
7장의 장례 절차는 2026년 12월을 기준으로 조사했습니다. 법과 요금은 바뀔 수 있으니 실제로는 e하늘 장사정보시스템(1577-4129)이나 가까운 관청에 확인해 주세요.`;
// 만든이의 편지: 엔딩의 사진 뒤에 나옴. Dragon Choi 가 쓴 글 그대로이니 고치지 않는다
const LETTER = [
  `우리 어머니는 2026년 11월 29일 새벽에 돌아가셨습니다. 아프시다 가셔서 마음이 더 아팠습니다. 전날까지만 해도 돌아가실 것 같은 모습이 전혀 아니셨습니다. 새벽에 병원에서 연락이 왔을 때는 힘들고 괴로웠고, 이미 차갑게 식은 어머니를 뵈었을 때는 하늘이 내려앉는 것 같았습니다.`,
  `그 시간부터가 시작이었습니다. 모든 게 처음 겪는 일이었습니다.
저에게 알려 주는 사람은 하나도 없었습니다.`,
  `어디에, 누구에게 연락해서 무엇부터 해야 할지 아무 생각도 나지 않았습니다. 모든 일을 끝내고 나니 울음이 터져 나왔습니다.`,
  `텅 빈 어머니의 자리는 크고 깊었습니다. 어머니는 50년이 넘도록 저에게 곁을 내주셨는데, 이렇게 빨리, 그것도 화장으로 보내 드리니 죄송한 마음뿐이었습니다.`,
  `이 세상의 모든 자녀분들께. 이 게임을 하시면서, 부모님이 어디서 어떤 삶을 사셨는지 한 번쯤 기억 상자를 열어 보시면 어떨까요?

2026년 12월 Dragon`];
const OPEN_ALL = true;      // 살펴보기용: 모든 장면을 바로 고름. 팔 때는 false
async function start(i, fresh) { if (fresh) { S = NEW(); playTime = 0; } await play(i); }
function titleScreen() {
  const old = read(KEY); if (old && (old.v || 1) < 3) { for (const k of ['part', 'top']) { let n = old[k]; if (!old.v && n > 38) n++; old[k] = n + (n > 0) + (n > 41) + (n > 45) + 3 * (n > 50); } old.v = 3; }   // 장면이 늘기 전의 저장(7장 하나, 그다음 여는 장, 8장, 9장)
  if (old?.clues) { S = { ...NEW(), ...old }; playTime = S.time || 0; } const L_ = FLOW(), m = $('#title .m'); m.replaceChildren();
  const mk = (t, f, c = '') => { const b = el('button', 'btn ' + c, t); b.onclick = f; m.append(b); return b }, on = old && !old.done && old.part !== undefined;
  if (on) mk(`이어서 하기: ${L_[S.part].c.no} ${L_[S.part].t}`, () => start(S.part), 'main');
  mk('처음부터', () => { if (!on) return start(0, 1); sheet('처음부터 할까요', d => d.append(el('p', '', '지금까지 모은 기억과 사진, 고른 것이 모두 지워집니다.')), [['그만두기'], ['처음부터', c => { c(); start(0, 1) }, 1]]) }, on ? '' : 'main');
  if (OPEN_ALL) mk('장면 고르기', () => sheet('장면 고르기', d => { d.classList.add('wide'); d.append(el('p', '', '모든 장면이 열려 있습니다. 고르면 그 앞의 물건과 말은 모은 것으로 치고 시작하고, 이어서 하기도 그 장면으로 바뀝니다.')); CHS.forEach((c, i) => { const r = el('div', 'prt'), g = el('div'), h = el('p'); h.append(el('b', '', c.no), el('span', '', c.t), el('small', '', c.sub || '')); L_.forEach((q, f) => { if (q.ci != i) return; const b = el('button', '', q.t); b.onclick = () => { $('#panel').close(); start(f) }; g.append(b) }); r.append(h, g); d.append(r) }) }, [['닫기', null, 1]]));
  else if (old?.top > 0) mk('장 고르기', () => sheet('장 고르기', d => { d.append(el('p', '', '만난 장까지 열립니다. 전에 고른 것은 그대로 남고, 다시 고르면 바뀝니다.')); const g = el('div', 'chl'); CHS.forEach((c, i) => { const f = L_.findIndex(q => q.ci == i), b = el('button'); b.append(el('b', '', c.no), el('span', '', c.t), el('small', '', c.sub || '')); b.disabled = f > S.top; b.onclick = () => { $('#panel').close(); start(f) }; g.append(b) }); d.append(g) }, [['닫기', null, 1]]));
  if (S.clues.length) mk('기억 상자', () => { initAudio(); memory() });
  mk('설정', () => { initAudio(); sheet('설정', options, [['닫기', null, 1]]) }); mk('만든이와 알림', () => sheet('만든이와 알림', d => d.append(el('p', 'credit', CREDIT)), [['닫기', null, 1]]));
}
(async () => {
  look(); resize(); await load([...new Set(CHS[0].load.concat(['w_house', 'w_front', 'w_front2', 'w_yard', 'w_autumn', 'w_e06', 'p_oldmom', 'i_chair_new']))], v => $('#ld').textContent = `불러오는 중 ${Math.round(v * 100)}%`);
  cast('olddad', 'oldmom'); setEra('e23'); mood('dusk', 1); lamps({ maru: 5 }); weather('leaf'); put('c1', 'chair_new', -4.0, -6.05, -.25, 8); put('c2', 'chair_new', -3.3, -6.05, -.25, -8); P.oldmom.show(-4.0, -6.05, 8, 'sit', { gz: -.25 }); P.olddad.show(-3.3, -6.05, -8, 'sit', { gz: -.25 }); P.oldmom.smile = .9; as(P.oldmom); hero.lock = 1; shot([-6.4, -12.6, 1.7], [-5.0, -5.6, .75], 30, .5); cut();
  requestAnimationFrame(frame); titleScreen(); window.ready = 1;
  const go = () => { initAudio(); if (!$('#title').hidden) mus('title', .6); removeEventListener('pointerdown', go) }; addEventListener('pointerdown', go);
})().catch(e => { $('#ld').textContent = '파일을 불러오지 못했습니다. 게임 폴더가 온전한지 확인해 주세요.'; console.error(e) });
