// "처음부터"를 눌렀을 때 나오는 인트로. 영상 여섯 개를 이어 재생하고, 글은 게임이 띄움 (영상: intro/출처.md)
// 줄마다 [글, 나타나기 시작, 다 보임, 사라지기 시작, 다 사라짐]. 사라지는 때가 0 이면 씬 끝까지. 한 묶음은 한 줄에 나란히
const INTRO = [
  [[['가구 공장이 딸린 작은 집이 있었습니다.', 2.4, 3.4, 0, 0]]],
  [[['해인은 그 집에 올 때마다 말했습니다.', 1.2, 2.1, 0, 0], ['"다녀왔습니다."', 3.8, 4.2, 0, 0]]],
  [[['아버지는 마음과 다른 말을 하는 사람이었습니다.', .3, 1.1, 6.5, 7.1], ['"보일러 돌려놨다."', 3.6, 4, 6.5, 7.1]], [['해인은 그 말의 뜻을 묻지 않았습니다.', 7.4, 8.3, 0, 0]]],
  [[['이제 아버지는 기억을 조금씩 잃어 갑니다.', 2, 2.9, 0, 0]]],
  [[['집에 남은 물건을 찾아, 알아듣지 못했던 말의 뜻을 이어 주세요.', .5, 1.3, 7.1, 7.7]], [['그리고 아버지 곁에 앉아 들려드리세요.', 8, 8.8, 0, 0]]],
  [[['다녀왔습니다', 2.6, 3.5, 0, 0]]],
];
let introOn = 0;   // 켜져 있는 동안 뒤의 3D 화면은 그리지 않음
function intro() {
  return new Promise(fin => {
    const o = el('div'), skip = el('button', 'btn', '건너뛰기'), V = INTRO.map((_, i) => { const v = el('video'); v.playsInline = true; v.preload = i < 2 ? 'auto' : 'none'; v.src = `intro/${i + 1}.mp4`; v.load(); return v; }); o.id = 'intro';   // 누른 그 순간에 load 를 불러 두어야 아이폰에서 다음 씬도 소리와 함께 이어짐
    o.append(skip); $('#stage').append(o); introOn = 1; mus(null, 0, 1); amb({}); $('#dark').style.transition = 'none'; $('#dark').style.opacity = 1;
    let n = -1, v, bad, rows = [], still = 0, at = 0, last = performance.now(), over = 0;
    const next = () => {
      if (over) return; if (++n == INTRO.length) return close(); const old = v; v = V[n]; still = at = 0; for (const { e } of rows) e.parentNode.remove(); rows = [];
      for (const line of INTRO[n]) { const p = el('p', n == INTRO.length - 1 ? 'top' : ''); for (const L of line) { const e = el('span', '', L[0]); e.style.opacity = 0; p.append(e, ' '); rows.push({ e, L }); } o.append(p); }
      o.prepend(v); const k = n, drop = () => old?.remove(); v.onplaying = drop; v.onended = next; v.onerror = bad = () => { if (over || n != k) return; drop(); next(); }; v.play().catch(() => { if (!document.hidden) v.onerror?.(); }); if (V[n + 1]) V[n + 1].preload = 'auto';
    };
    const stop = () => { for (const m of V) { m.onended = m.onerror = m.onplaying = null; m.pause(); } };
    const close = async () => { if (over) return; over = 1; stop(); removeEventListener('keydown', key, true); document.removeEventListener('visibilitychange', hide); introOn = 0; o.classList.add('off'); await sleep(700); o.remove(); for (const m of V) { m.removeAttribute('src'); m.load(); } fin(); };
    const key = e => { if (e.key == 'Escape') close(); if (e.key != 'Tab' && !(e.target == skip && /^( |Enter)$/.test(e.key))) e.preventDefault(); e.stopImmediatePropagation(); };
    const hide = () => { if (document.hidden) v.pause(); else { last = performance.now(); v.play().catch(() => { }); } };
    const tick = t => {
      if (over) return; requestAnimationFrame(tick); const s = v.currentTime, d = Math.min(200, t - last); last = t;
      still = s == at ? still + d : 0; at = s; if (still > 8000) bad();   // 받다가 멈추면 다음 씬으로
      for (const { e, L: [, a, b, c, z] } of rows) e.style.opacity = Math.max(0, Math.min(1, (s - a) / (b - a), c ? (z - s) / (z - c) : 1));
      v.volume = Math.min(1, opt.snd ** 2 / .72);
    };
    skip.onclick = close; addEventListener('keydown', key, true); document.addEventListener('visibilitychange', hide); next(); $('#title').hidden = true; requestAnimationFrame(tick);
  });
}
