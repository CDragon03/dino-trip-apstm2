// 다녀왔습니다: 처음 화면
const CREDIT = `제작
Dragon Choi

이야기, 그림, 프로그램: Dragon Choi
글꼴: 마루 부리(네이버), 나눔손글씨 할머니의 나눔(네이버), 나눔손글씨 가람연꽃(네이버), Jua, Do Hyeon, Yeon Sung, Black Han Sans, Noto Serif Thai, Noto Serif TC (SIL OFL 1.1)
3D: three.js (MIT)
인트로 효과음: Joseph SARDIN - BigSoundBank.com
인트로 피아노: VSCO 2 CE - Versilian Studios, Ivy Audio
그림과 소리, 글의 일부는 인공지능 도구를 써서 만들고 사람이 고르고 다듬었습니다.

음악: Dragon Choi (Suno로 만듦)
나도 아직 엄마의 아들인데
손가락
비 오는 날
갈대 너머, 가을 호수
고등어가 먼저 간 집
그 밖의 배경 음악: Higgsfield로 만듦

등장인물과 사건은 지어낸 것입니다.
7장의 장례 절차는 2026년 12월을 기준으로 조사했습니다. 법과 요금은 바뀔 수 있으니 실제로는 e하늘 장사정보시스템(1577-4129)이나 가까운 관청에 확인해 주세요.`;
// 엔딩의 만든이 소개 뒤에 나오는 참고 자료. 실제로 읽고 쓴 것만 적음. 주소는 making.js
const REFS = [
  '법령과 행정 서식\n국가법령정보센터: 장사 등에 관한 법률과 시행령, 의료법, 연명의료결정법\n법제처: 찾기 쉬운 생활법령정보\n대법원: 전자가족관계등록시스템',
  '화장과 장지, 비용\n보건복지부: e하늘 장사정보시스템, 장례식장 가격정보\n산림청, 국립하늘숲추모원, 한국수목장문화진흥재단\n서울시설공단, 성남시',
  '병과 돌봄\n질병관리청, 파킨슨 재단, 제주광역치매센터: 파킨슨병과 치매\n국민건강보험공단, 노인장기요양보험법: 장기요양\n의료법 시행규칙: 중환자실의 시설 기준',
  '종교와 집안 의식\n서울시설공단: 종교별 제례\n천주교 의정부교구와 부산교구, 법보신문, 원불교신문\n한국학중앙연구원: 한국민족문화대백과사전',
  '체험의 설계\n카네기멜런대 에벌리센터: 목표와 해 보는 일 맞추기\n미국 교육과학연구소, 2007: 본보기와 직접 하기\nCAST, 2024: 고를 수 있게 하기',
  '참고한 기관의 감수나 추천을 받았다는 뜻은 아닙니다.\n자료의 주소와 확인하지 못한 것은 \'자료와 출처\'에서 다시 읽을 수 있습니다.',
];
// 만든이의 편지: 엔딩의 사진 뒤에 나옴. Dragon Choi 가 쓴 글 그대로이니 고치지 않는다
const LETTER = [
  `우리 어머니는 2026년 11월 29일 새벽에 돌아가셨습니다. 아프시다 가셔서 마음이 더 아팠습니다. 전날까지만 해도 돌아가실 것 같은 모습이 전혀 아니셨습니다. 새벽에 병원에서 연락이 왔을 때는 힘들고 괴로웠고, 이미 차갑게 식은 어머니를 뵈었을 때는 하늘이 내려앉는 것 같았습니다.`,
  `그 시간부터가 시작이었습니다. 모든 게 처음 겪는 일이었습니다.
저에게 알려 주는 사람은 하나도 없었습니다.`,
  `어디에, 누구에게 연락해서 무엇부터 해야 할지 아무 생각도 나지 않았습니다. 모든 일을 끝내고 나니 울음이 터져 나왔습니다.`,
  `텅 빈 어머니의 자리는 크고 깊었습니다. 어머니는 50년이 넘도록 저에게 곁을 내주셨는데, 이렇게 빨리, 그것도 화장으로 보내 드리니 죄송한 마음뿐이었습니다.`,
  `이 세상의 모든 자녀분들께. 이 게임을 하시면서, 부모님이 어디서 어떤 삶을 사셨는지 한 번쯤 기억 상자를 열어 보시면 어떨까요?

2026년 12월 Dragon`];
const OPEN_ALL = !window.TESTER && !BOX_ && location.protocol != 'dany:';      // 살펴보기용: 모든 장면을 바로 고름. 시험용 주소와 파는 판(스팀, 안드로이드, 애플 앱)에서는 꺼짐
// 차례: 큰 묶음 셋. 추억하기는 누구와의 추억인지로 다시 나눔. '장.차례' 로 적음
const PARTS = [
  { t: '돌아가시기 전', s: '태어나서 자라고, 부모님의 하루를 알아 갑니다', chs: [0, 1, 2, 3, 4, 5, 6] },
  { t: '장례 절차', s: '새벽의 전화부터 사망신고까지, 미리 겪어 봅니다', chs: [7] },
  { t: '추억하기', s: '돌아가신 뒤, 보고 싶은 사람을 골라 만납니다', mem: [
    ['어머니와의 추억', ['2.0', '6.4', '8.0', '8.1', '8.2', '8.3', '8.4', '8.9', '9.8', '9.14', '9.15', '9.16']], ['아버지와의 추억', ['1.1', '1.3', '2.7', '3.1', '3.3', '4.3', '5.2', '5.5', '6.2', '6.3', '6.5', '6.6', '8.5', '8.6', '8.7', '8.8', '9.0', '9.1', '9.2', '9.4', '9.5', '9.6', '9.7', '9.9', '9.10', '9.11', '9.12', '9.13', '10.0']], ['부부의 추억', ['2.5', '5.4', '6.0', '6.1', '8.10', '9.3', '10.1']], ['내 마음', ['10.2', '10.3', '10.4']]] },
];
let part_ = 0;
function contents(top) {
  const L_ = FLOW(), ok = f => OPEN_ALL || f <= top;
  sheet('차례', d => {
    d.classList.add('wide', 'toc'); const nav = el('div', 'tabs'), sub = el('p', 'tocs'), body = el('div', 'tocb'); d.append(nav, sub, body);
    const go = (i, seq) => { $('#panel').close(); S.M.skip7 = 0; start(i, 0, seq) }, scene = f => { const b = el('button', '', L_[f].t); b.disabled = !ok(f); b.onclick = () => go(f); return b };
    const row = (no, t, s, fs, all) => { const r = el('div', 'prt'), h = el('p'), g = el('div'); if (no) h.append(el('b', '', no)); h.append(el('span', '', t)); if (s) h.append(el('small', '', s)); if (all && fs.some(ok)) { const b = el('button', 'all', '이어서 보기'); b.onclick = () => { const l = fs.filter(ok); go(l[0], l) }; h.append(b); } g.append(...fs.map(scene)); r.append(h, g); return r };
    const show = k => { part_ = k; const q = PARTS[k]; [...nav.children].forEach((b, i) => { b.classList.toggle('sel', i == k); b.setAttribute('aria-pressed', i == k) }); sub.textContent = tr(q.s); body.replaceChildren(...(q.mem ? q.mem.map(([t, fs]) => row('', t, '', fs.map(k => L_.findIndex(p => p.ci + '.' + p.pi == k)), 1)) : q.chs.map(c => row(CHS[c].no, CHS[c].t, CHS[c].sub, L_.flatMap((p, f) => p.ci == c ? [f] : []))))); body.scrollTop = 0; };
    PARTS.forEach((q, k) => { const b = el('button', '', q.t); b.onclick = () => { sfx('page', .5); show(k) }; nav.append(b) }); show(part_);
  }, [['닫기', null, 1]]);
}
async function start(i, fresh, seq) { initAudio(); if (fresh && !FAST.on) await intro(); if (!FAST.on && !fresh && !opt.help && i > 0) await help('시작하기');   /* 처음부터 하면 첫 방에서 하나씩 해 보며 익힘 */ if (fresh) { S = NEW(); playTime = 0; } await play(i, seq); }
function titleScreen() {
  const old = read(KEY); if (old && (old.v || 1) < 3) { for (const k of ['part', 'top']) { let n = old[k]; if (!old.v && n > 38) n++; old[k] = n + (n > 0) + (n > 41) + (n > 45) + 3 * (n > 50); } old.v = 3; }   // 장면이 늘기 전의 저장(7장 하나, 그다음 여는 장, 8장, 9장)
  if (old?.at) { for (const k of ['part', 'top']) { const n = FLOW().findIndex(p => p.ci + p.t == old.at[k]); if (n >= 0) old[k] = n; } } else if (old) for (const k of ['part', 'top']) { const n = old[k]; let m = n + (n > 5) + (n > 17) + (n > 21) + (n > 24) + 4 * (n > 27) + 3 * (n > 53); m += m > 55; m += m > 67; m += (m > 55) + 5 * (m > 67); old[k] = { 64: 65, 65: 66, 66: 71, 67: 64, 68: 67, 69: 68, 70: 69, 71: 70 }[m] ?? m; old[k] += old[k] >= 15; old[k] += 2 * (old[k] >= 31); old[k] += old[k] >= 55; old[k] += old[k] >= 37; }   // 장면이 늘어도 하던 자리에서 이어짐
  if (old?.clues && !old.linked) { old.linked = Object.fromEntries((old.lit || []).map(w => [w, 1])); old.got = { ...Object.fromEntries(old.clues.map(c => [c, 'old'])), ...old.got }; }   // 직접 찾은 것을 따로 세기 전의 저장은 모두 직접 찾은 것으로
  if (old?.clues) { S = { ...NEW(), ...old }; if (S.from && !sessionStorage.getItem('dany_go')) { back_(); Object.assign(old, S); } playTime = S.time || 0; } const L_ = FLOW(), m = $('#title .m'); m.replaceChildren();
  const mk = (t, f, c = '') => { const b = el('button', 'btn ' + c, t); b.onclick = f; m.append(b); return b }, on = old && !old.done && old.part !== undefined;
  if (on) mk(trf('이어서 하기: {0} {1}', L_[S.part].c.no, L_[S.part].t), () => start(S.part), 'main'), m.append(el('p', 'cont', '이 장면의 처음부터 이어집니다'));
  mk('처음부터', () => { if (!on && !S.clues.length && !S.photos.length) return start(0, 1); sheet('처음부터 할까요', d => d.append(el('p', '', '지금까지 모은 기억과 사진, 고른 것이 모두 지워집니다.')), [['그만두기'], ['처음부터', c => { c(); start(0, 1) }, 1]]) }, on ? '' : 'main');
  if (OPEN_ALL || old?.top > 0) mk('차례', () => contents(old?.top || 0));
  if (S.clues.length) mk('기억 상자', () => { initAudio(); memory() });
  mk('설정', () => { initAudio(); sheet('설정', options, [['닫기', null, 1]]) }); if (window.TESTER) mk('설문', survey); mk('업적', awards); mk('제작기', making); mk('만든이와 알림', () => sheet('만든이와 알림', d => d.append(el('p', 'credit', CREDIT)), [['닫기', null, 1]]));
  const lb = mk('', async () => { const k = await pickLang(); if (k != LANG) { try { localStorage.setItem('dany_lang', k); sessionStorage.setItem('dany_np', 1) } catch { } location.reload(); } }, 'lng'); lb.innerHTML = lmark(LANG) + `<span data-raw>${lname(LANG)}</span>`; lb.setAttribute('aria-label', 'Language'); $('#title').append(lb); if (window.steam?.quit) mk('게임 끝내기', () => steam.quit()); { const b = document.querySelectorAll('#title .m .btn:not(.main)'); if (b.length) b[b.length - 1].style.gridColumn = 'span ' + (3 - (b.length - 1) % 3); }      // 마지막 버튼이 남은 칸을 채움
  fitTitle(); document.fonts.ready.then(fitTitle);
  if (window.TESTER && old?.done && !opt.srv) { opt.srv = 1; write(OPT, opt); survey(); }
  let go; try { go = JSON.parse(sessionStorage.getItem('dany_go')); sessionStorage.removeItem('dany_go') } catch { } if (go?.length && on) start(go[0], 0, !S.from && go.at(-1) == L_.length - 1 && go.length == L_.length - go[0] ? null : go);
}
(async () => {
  if (!LANG && !window.NOLANG) LANG = await pickLang(); await setLang(LANG || 'ko'); const pre = pre_(LANG || 'ko'); await preOk_.shown;
  await Promise.all(Object.entries(FRAME).map(async ([k, u]) => { const i = FIMG[k] = new Image; i.src = u; await i.decode(); })); PIMG.push(...await Promise.all(PHOTO.map(async u => { const i = new Image; i.src = u; await i.decode(); return i; }))); look(); resize(); gfx(); await load([...new Set(CHS[0].load.concat(['w_house', 'w_front', 'w_front2', 'w_yard', 'w_autumn', 'w_e06', 'p_oldmom', 'i_chair_new']))], v => $('#ld').textContent = trf('불러오는 중 {0}%', Math.round(v * 100)));
  cast('olddad', 'oldmom'); setEra('e23'); mood('dusk', 1); lamps({ maru: 5 }); weather('leaf'); put('c1', 'chair_new', -4.0, -6.05, -.25, 8); put('c2', 'chair_new', -3.3, -6.05, -.25, -8); P.oldmom.show(-4.0, -6.05, 8, 'sit', { gz: -.25 }); P.olddad.show(-3.3, -6.05, -8, 'sit', { gz: -.25 }); P.oldmom.smile = .9; as(P.oldmom); hero.lock = 1; shot([-6.4, -12.6, 1.7], [-5.0, -5.6, .75], 30, .5); cut();
  step(.016); await POST.warm(); requestAnimationFrame(frame); setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(preOk_._ready)), 60); { const g = sessionStorage.getItem('dany_go'); pre.then(() => handTitle(g)); }
  if (!sessionStorage.getItem('dany_go')) {      // 브라우저가 소리를 막고 있으면 한 번 누르게 한 뒤 음악과 함께 메뉴를 보임
    initAudio(); mus('title', .6); await Promise.race([ac.resume(), new Promise(r => setTimeout(r, 400))]);
    if (ac.state != 'running') { $('#title .m').replaceChildren(el('button', 'btn main', '화면을 눌러 주세요')); await new Promise(r => { for (const k of ['click', 'keydown']) addEventListener(k, r, { once: true }) }); ac.resume(); }
  }
  $('#title').classList.remove('fail'); titleScreen(); window.ready = 1;
})().catch(fail_);
