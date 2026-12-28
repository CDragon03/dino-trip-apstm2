// 다녀왔습니다: 시험판 설문. 답은 이 기기에만 있다가, 하는 사람이 복사해서 직접 보낸다. 저절로 보내는 것은 없음
const SKEY = 'danyeo3d.survey';
const SURVEY = [
  ['len', '길이는 어떠셨나요', ['짧았다', '알맞았다', '길었다']],
  ['story', '이야기를 알아듣기는', ['쉬웠다', '가끔 놓쳤다', '자주 놓쳤다']],
  ['play', '움직이고 찾는 것은', ['편했다', '가끔 헤맸다', '자주 막혔다']],
  ['trans', '번역된 글은', ['자연스러웠다', '가끔 어색했다', '자주 어색했다']],
  ['price', '판다면 알맞은 값은', ['무료', '5천 원쯤', '1만 원쯤', '1만 5천 원쯤']],
  ['stuck', '멈추거나 지루했던 곳'], ['heart', '마음에 남은 장면'], ['wrong', '틀렸거나 어색한 곳'],
];
// 실제로 걸린 시간. 다른 창을 보거나 5분 넘게 손을 떼면 세지 않음
let lastIn = 0, lastAt = 0; for (const k of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(k, () => lastIn = performance.now(), { passive: true, capture: true });
every.push(() => {
  const n = performance.now(), d = (n - lastAt) / 1000; lastAt = n; if (d > 2 || FAST.on || document.hidden || !$('#title').hidden || n - lastIn > 3e5) return;
  S.real = (S.real || 0) + d; const p = FLOW()[S.part], k = p.ci + '.' + p.pi; (S.tm ??= {})[k] = (S.tm[k] || 0) + d;
});
/** 보내는 글. 모아 보기 쉽게 어느 언어로 하든 물음과 고른 답은 우리말로 적음 */
function surveyText(a) {
  const L_ = FLOW(), top = L_[Math.max(S.top || 0, S.part || 0)], m = s => Math.round(s / 6) / 10, t = Object.entries(S.tm || {});
  return ['[다녀왔습니다 설문 1]', `판: ${typeof VER == 'undefined' ? '-' : VER} / 언어: ${LANG} / 기기: ${matchMedia('(pointer:coarse)').matches ? '휴대전화나 태블릿' : 'PC'}`,
    `끝까지: ${S.done ? '예' : '아니요'} / 가장 멀리 간 곳: ${top.c.no} ${top.t} / 걸린 시간: ${m(S.real || 0)}분`,
    ...SURVEY.filter(([k]) => a[k]).map(([k, q, o]) => `${q}: ${o ? o[a[k] - 1] : a[k].trim().replace(/\s*\n\s*/g, ' ')}`),
    '장면마다 머문 분: ' + (t.map(([k, s]) => `${k}=${m(s)}`).join(' ') || '-')].join('\n');
}
function survey() {
  const a = read(SKEY) || {}, keep = () => write(SKEY, a);
  sheet('설문', d => {
    d.classList.add('wide', 'srv'); d.append(el('p', '', '적고 싶은 것만 적으셔도 됩니다. 이름과 연락처는 적지 말아 주세요.\n걸린 시간과 장면마다 머문 시간이 함께 담깁니다. 저절로 보내지지 않으니, 복사해서 부탁한 분께 보내 주세요.'));
    for (const [k, q, o] of SURVEY) {
      if (k == 'trans' && LANG == 'ko') continue; const r = el('div', 'q'); r.append(el('span', '', q));
      if (o) { const g = el('div', 'o'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', q); o.forEach((t, i) => { const b = el('button', '', t); b.setAttribute('aria-pressed', a[k] == i + 1); b.onclick = () => { a[k] = a[k] == i + 1 ? 0 : i + 1; keep(); [...g.children].forEach((x, j) => x.setAttribute('aria-pressed', a[k] == j + 1)); }; g.append(b); }); r.append(g); }
      else { const t = el('textarea'); t.rows = 1; t.maxLength = 500; t.value = a[k] || ''; t.setAttribute('aria-label', q); t.dataset.raw = ''; t.oninput = () => { a[k] = t.value; keep(); }; t.onkeydown = e => { if (e.key != 'Escape') e.stopPropagation(); }; r.append(t); }
      d.append(r);
    }
  }, [['닫기'], ['복사하기', async () => {
    const t = surveyText(a); try { await navigator.clipboard.writeText(t); }
    catch { const x = el('textarea'); x.value = t; x.dataset.raw = ''; $('#panel').append(x); x.select(); document.execCommand('copy'); x.remove(); } toast('복사했습니다. 부탁한 분께 붙여 넣어 보내 주세요.');
  }, 1]]);
}
