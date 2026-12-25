// 다녀왔습니다: 업적. 데스크톱판에서는 포장 쪽이 window.steam = { unlock(이름), quit() } 을 넣어 주고, 없으면 이 기기에만 적음
const AWARDS = {
  CH0: ['돌아야 자', '여는 장을 마치다'], CH1: ['뒷면을 처음 넘긴 날', '1장을 마치다'], CH2: ['도시락 냄새', '2장을 마치다'], CH3: ['한 걸음 앞', '3장을 마치다'], CH4: ['문 바깥의 귤', '4장을 마치다'], CH5: ['저녁 아홉 시', '5장을 마치다'],
  CH6: ['두 의자', '6장을 마치다'], CH7: ['보내 드리는 길', '7장을 마치다'], CH8: ['얼려 둔 국', '8장을 마치다'], CH9: ['네 발짝', '9장을 마치다'], CH10: ['다녀왔습니다', '끝까지 읽다'],
  WORD1: ['알아들은 말', '어머니의 말 하나를 뜻과 잇다'], WORDS: ['다 알아들은 말', '적어 둔 말을 모두 뜻과 잇다'], SECRET1: ['숨은 기억', '숨은 기억을 하나 찾다'], THINGS50: ['가득 찬 상자', '기억을 쉰 개 모으다'], GUIDE: ['미리 알아 둔 사람', '상조, 알아 둘 것을 펴 보다'],
};
const AKEY = 'danyeo3d.awards';
function award(id) {
  if (FAST.on || !AWARDS[id]) return; const L = read(AKEY) || []; if (L.includes(id)) return; write(AKEY, [...L, id]); window.steam?.unlock?.('ACH_' + id); if (!window.steam) toast(trf('업적: {0}', AWARDS[id][0]));
}
/** 모은 것이 늘 때마다 살핌 */
function awardCount() {
  if (S.lit.length) award('WORD1'); if (S.words.length > 8 && S.words.every(w => S.lit.includes(w.id))) award('WORDS');
  if (S.clues.some(i => CLUES[i]?.secret)) award('SECRET1'); if (S.clues.length >= 50) award('THINGS50');
}
function awards() {
  const L = read(AKEY) || []; sheet('업적', d => { const g = el('div', 'aws'); for (const k in AWARDS) { const r = el('div', L.includes(k) ? 'got' : ''); r.append(el('b', '', AWARDS[k][0]), el('span', '', AWARDS[k][1])); g.append(r); } d.append(g); }, [['닫기', null, 1]]);
}
