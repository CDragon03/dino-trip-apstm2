// 다녀왔습니다: 언어. 화면에 올라오는 우리말을 한곳에서 고른 언어로 바꿈. 글의 원본은 언제나 우리말
const LANGS = { ko: ['한국어', 'ko'], en: ['English', 'en'], ja: ['日本語', 'ja'], tw: ['繁體中文（台灣）', 'zh-TW'], hk: ['繁體中文（香港）', 'zh-HK'], th: ['ไทย', 'th'] };
const FLAG = {
  ko: '<rect width="60" height="40" fill="#fff"/><g transform="translate(30 20) rotate(33.7)"><circle r="10" fill="#cd2e3a"/><path d="M-10 0a10 10 0 0 0 20 0a5 5 0 0 0-10 0a5 5 0 0 1-10 0" fill="#0047a0"/></g><g stroke="#111" stroke-width="1.7"><path d="M9.5 12.8l5.6-8.3M11.7 14.3l5.5-8.3M13.8 15.7l5.6-8.3M9.5 27.2l5.6 8.3M13.8 24.3l5.6 8.3M42.8 6l5.5 8.3"/><path stroke-dasharray="4.55 .9" d="M40.6 32.6l5.6-8.3M42.8 34l5.5-8.3M44.9 35.5l5.6-8.3M11.7 25.7l5.5 8.3M40.6 7.4l5.6 8.3M44.9 4.5l5.6 8.3"/></g>',
  en: '<rect width="60" height="40" fill="#fff"/>' + [0, 1, 2, 3, 4, 5, 6].map(i => `<rect y="${i * 6.154}" width="60" height="3.077" fill="#b22234"/>`).join('') + '<rect width="25" height="21.54" fill="#3c3b6e"/><g fill="#fff">' + Array.from({ length: 50 }, (_, i) => { const r = Math.floor(i / 11) * 2 + (i % 11 > 5 ? 1 : 0), c = i % 11 > 5 ? (i % 11 - 6) * 2 + 1 : (i % 11) * 2; return `<circle cx="${2.08 * (c + 1)}" cy="${2.154 * (r + 1)}" r=".72"/>` }).join('') + '</g>',
  ja: '<rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="12" fill="#bc002d"/>',
  tw: '<rect width="60" height="40" fill="#fe0000"/><rect width="30" height="20" fill="#000095"/><g transform="translate(15 10)" fill="#fff">' + Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M0-7.6L1.5-3.9H-1.5Z"/>`).join('') + '<circle r="4.3" fill="#000095"/><circle r="3.7"/></g>',
  hk: '<rect width="60" height="40" fill="#de2910"/><g transform="translate(30 20)" fill="#fff">' + Array.from({ length: 5 }, (_, i) => `<g transform="rotate(${i * 72})"><path d="M0-1.4C-6.4-3.6-5.6-11.6 1.6-12.4C-.4-10 3.6-8 3.1-4.8C2.8-2.9 1.4-2 0-1.4Z"/><path d="M.2-2.2C-1.5-4.6-1.4-7.6.2-9.6" fill="none" stroke="#de2910" stroke-width=".5"/></g>`).join('') + '</g>',
  th: '<rect width="60" height="40" fill="#a51931"/><rect y="6.667" width="60" height="26.667" fill="#f4f5f8"/><rect y="13.333" width="60" height="13.333" fill="#2d2a4a"/>',
};
const flag = k => `<svg viewBox="0 0 60 40" aria-hidden="true">${FLAG[k]}</svg>`;
let LANG = (() => { try { return localStorage.getItem('dany_lang') } catch { return null } })() || { koreana: 'ko', english: 'en', japanese: 'ja', thai: 'th' }[window.steam?.lang] || null, TR = {}, TRP = [];
const HAN = /[가-힣]/, MISS = new Set;
/** 우리말 -> 고른 언어. 꼭 같은 글이 없으면 {0} 이 든 틀에서 찾고, 그래도 없으면 우리말 그대로 두고 MISS 에 적음 */
function tr(s) {
  if (!LANG || LANG == 'ko' || typeof s != 'string' || !HAN.test(s)) return s; const k = s.trim(), v = TR[k]; if (v !== undefined) return s.replace(k, () => v);
  for (const [r, t] of TRP) { const m = k.match(r); if (m) return t.replace(/\{(\d)\}/g, (_, i) => tr(m[+i + 1])); }
  const q = k.match(/^([^:"]{1,8}): (.+)$/s); if (q && TR[q[1]] && TR[q[2]] !== undefined) return TR[q[1]] + ': ' + TR[q[2]];
  if (k.includes('\u00a0')) return k.split('\u00a0').map(x => tr(x.trim())).join(' \u00a0 ');
  if (k.includes('\n')) { const L = k.split('\n'); if (L.every(x => !HAN.test(x) || TR[x.trim()] !== undefined)) return L.map(tr).join('\n'); }
  if (k.includes(', ')) { const L = k.split(', '); if (L.every(x => TR[x] !== undefined)) return L.map(tr).join(LANG == 'en' || LANG == 'th' ? ', ' : '、'); }
  MISS.add(k); return s;
}
/** 끼워 넣을 것이 있는 글. {0} 자리에 넣을 말도 함께 옮김 */
const trf = (s, ...a) => tr(s).replace(/\{(\d)\}/g, (_, i) => tr(String(a[i])));
function trNode(n) {
  if (n.nodeType == 3) { if (HAN.test(n.data) && !n.parentElement?.closest('[data-raw]')) { const v = tr(n.data); if (v != n.data) n.data = v; } return; }
  if (n.nodeType != 1 || n.tagName == 'SCRIPT' || n.tagName == 'STYLE' || n.dataset.raw !== undefined) return;
  for (const a of ['aria-label', 'data-ask', 'placeholder', 'title']) { const v = n.getAttribute(a); if (v && HAN.test(v)) { const t = tr(v); if (t != v) n.setAttribute(a, t); } } n.childNodes.forEach(trNode);
}
async function setLang(k) {
  LANG = k; try { localStorage.setItem('dany_lang', k) } catch { } document.documentElement.lang = LANGS[k][1]; if (k == 'ko') return;
  await new Promise((ok, no) => { const s = document.createElement('script'); s.src = `lang/${k}.js` + (typeof VER == 'undefined' ? '' : '?v=' + VER); s.onload = ok; s.onerror = () => no(Error('언어 파일 없음: ' + k)); document.head.append(s); });
  TRP = Object.keys(TR).filter(s => s.includes('{0}')).map(s => [RegExp('^' + s.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\d\}/g, '([\\s\\S]+?)') + '$'), TR[s]]);
  document.title = tr(document.title); trNode(document.getElementById('stage')); const t = document.getElementById('turn'); if (t) trNode(t);
  new MutationObserver(ms => { for (const m of ms) if (m.type == 'childList') m.addedNodes.forEach(trNode); else trNode(m.target); }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'data-ask', 'placeholder'] });
}
/** 언어 고르기. 처음 켰을 때 맨 앞에 나오고, 처음 화면의 단추로 다시 부름 */
function pickLang() {
  return new Promise(fin => {
    const o = document.createElement('div'), g = document.createElement('div'); o.id = 'lang'; o.dataset.raw = ''; o.setAttribute('role', 'dialog'); const nl = navigator.language || '', me = LANG || (/^ko/i.test(nl) ? 'ko' : /^ja/i.test(nl) ? 'ja' : /^th/i.test(nl) ? 'th' : /HK|MO/i.test(nl) ? 'hk' : /^zh/i.test(nl) ? 'tw' : 'en');
    o.innerHTML = '<p>언어 · Language · 言語 · 語言 · ภาษา</p>'; o.append(g);
    for (const k in LANGS) { const b = document.createElement('button'); b.lang = LANGS[k][1]; b.innerHTML = flag(k) + `<span>${LANGS[k][0]}</span>`; if (k == me) b.className = 'me'; b.onclick = () => { o.remove(); fin(k); }; g.append(b); }
    document.getElementById('stage').append(o); g.querySelector('.me').focus({ preventScroll: true });
    o.onkeydown = e => { const d = /Right|Down/.test(e.key) ? 1 : /Left|Up/.test(e.key) ? -1 : 0; if (d) { const B = [...g.children]; B[(B.indexOf(document.activeElement) + d + B.length) % B.length].focus(); e.preventDefault(); } e.stopPropagation(); };
  });
}
