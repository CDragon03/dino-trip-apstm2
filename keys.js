// 키캡 그림. 네 화면이 같이 쓴다.
//   <key-cap k="left"></key-cap>  : 키 하나 (left right up down space 또는 글자)
//   <key-cap k="arrows"></key-cap>: 방향키 네 개를 실제 배열대로
//   <key-arrow d="left"></key-arrow>: 터치 버튼용 화살표
// 진짜 키를 누르면 화면의 키캡도 같이 눌린다. 색은 --cap-ink(글자) --cap-side(옆면) --cap-on(눌렀을 때)으로 바꾼다.
(() => {
  const css = `
  key-cap{display:inline-block;position:relative;vertical-align:middle;box-sizing:border-box;padding:.09em .15em .36em;border-radius:.5em;line-height:1;white-space:nowrap;
    background:linear-gradient(90deg,rgba(0,0,0,.16),transparent 14%,transparent 86%,rgba(0,0,0,.16)),linear-gradient(180deg,color-mix(in srgb,var(--cap-side,#cdb3c0) 55%,#fff),var(--cap-side,#cdb3c0) 70%,color-mix(in srgb,var(--cap-side,#cdb3c0) 82%,#000));
    box-shadow:0 .1em 0 rgba(40,10,30,.35),0 .22em .3em rgba(40,10,30,.28);transition:transform .06s,padding .06s,margin .06s,box-shadow .06s;color:var(--cap-ink,#6b2a4c);text-shadow:none;font-weight:700}
  key-cap>span{display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:1.72em;height:1.6em;padding:.1em .42em 0;border-radius:.4em;
    background:radial-gradient(120% 90% at 50% 110%,#fff 0,#fff 35%,transparent 75%),linear-gradient(180deg,#f1e7ec,#fffdfd);box-shadow:inset 0 .06em 0 #fff,inset 0 0 0 .045em rgba(90,40,70,.12)}
  key-cap>span.ic{padding:0}
  key-cap svg{width:1.18em;height:1.18em;display:block}
  key-cap[k=space]>span{min-width:6.2em;font-size:.94em;height:1.7em}
  key-cap.on{transform:translateY(.22em);padding-bottom:.16em;margin-bottom:.2em;box-shadow:0 .05em 0 rgba(40,10,30,.35)}
  key-cap.on>span{background:var(--cap-on,#ff6f9c);color:#fff;box-shadow:inset 0 .1em .16em rgba(0,0,0,.22)}
  key-cap+key-cap{margin-left:.16em}
  key-cap[k=arrows]{display:inline-grid;grid-template-columns:repeat(3,auto);gap:.12em .14em;padding:0;background:none;box-shadow:none}
  key-cap[k=arrows] key-cap{margin-left:0} key-cap[k=arrows] key-cap[k=up]{grid-column:2} key-cap[k=arrows] key-cap[k=left]{grid-column:1}
  key-arrow{display:flex;align-items:center;justify-content:center;pointer-events:none} key-arrow svg{width:46%;height:auto;filter:drop-shadow(0 .06em 0 rgba(60,20,40,.35))}
  .how b:has(key-cap){text-align:center}
  .khelp{display:flex;align-items:center;gap:1.25em} .khelp>div{display:flex;align-items:center;gap:.6em} .khelp>div+div{position:relative}
  .khelp>div+div::before{content:'';position:absolute;left:-.66em;top:18%;bottom:18%;width:2px;border-radius:2px;background:currentColor;opacity:.22}
  .khelp span.tx{line-height:1.3} .khelp span.tx small{display:block;font-size:.8em;opacity:.85}
  .touch button{transition:transform .07s,filter .07s;box-shadow:0 .28em 0 rgba(60,20,30,.28)} .touch button:active{transform:translateY(.2em) scale(.96);box-shadow:0 .08em 0 rgba(60,20,30,.28);filter:brightness(1.18)}`;
  const st = document.createElement('style'); st.textContent = css; document.head.prepend(st);
  const TURN = { up: 0, right: 90, down: 180, left: 270 };
  const arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path transform="rotate(${TURN[d]} 12 12)" d="M12 4 L19.5 12.2 H14.9 V19.4 H9.1 V12.2 H4.5 Z" fill="currentColor" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
  const NAME = { left: '왼쪽 방향키', right: '오른쪽 방향키', up: '위 방향키', down: '아래 방향키', space: '스페이스', arrows: '방향키' };
  const CODE = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', Space: 'space', Escape: 'Esc', Enter: 'Enter' };
  customElements.define('key-cap', class extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return; const k = this.getAttribute('k'); this.setAttribute('role', 'img'); this.setAttribute('aria-label', NAME[k] || k + ' 키');
      this.innerHTML = k === 'arrows' ? ['up', 'left', 'down', 'right'].map(d => `<key-cap k="${d}"></key-cap>`).join('') : k in TURN ? `<span class="ic">${arrow(k)}</span>` : `<span>${k === 'space' ? '스페이스' : k}</span>`;
    }
  });
  customElements.define('key-arrow', class extends HTMLElement { connectedCallback() { this.innerHTML = arrow(this.getAttribute('d')); } });
  const mark = (e, on) => { const c = CODE[e.code] || (/^Key[A-Z]$/.test(e.code) ? e.code[3] : ''); if (c) for (const q of document.querySelectorAll(`key-cap[k="${c}"]`)) q.classList.toggle('on', on); };
  addEventListener('keydown', e => mark(e, true), true); addEventListener('keyup', e => mark(e, false), true);
  addEventListener('blur', () => { for (const q of document.querySelectorAll('key-cap.on')) q.classList.remove('on'); });
})();
