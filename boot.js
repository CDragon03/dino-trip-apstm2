// 게임 파일을 받는 동안 보이는 첫 장면. 준비되면 Boot.ready() 로 걷어 낸다. (모든 게임 공용)
// 준비 전에 시작 단추를 누르면 기억해 두었다가 준비되는 순간 시작한다.
(() => {
  let ok = false, wait = false, dead = false, label = ''; const go = () => document.getElementById('go');
  addEventListener('click', e => { const b = e.target.closest && e.target.closest('#go'); if (!b || ok) return; e.stopPropagation(); e.preventDefault(); if (dead) { location.reload(); return; } if (wait) return; wait = true; label = b.innerHTML; b.textContent = '곧 시작해요!'; }, true);
  const fail = () => { if (ok || dead) return; dead = true; const b = go(); if (b) { if (!wait) label = b.innerHTML; b.textContent = '다시 불러오기'; } };
  addEventListener('error', e => { if (e.target && e.target.tagName === 'SCRIPT') fail(); }, true);
  setTimeout(fail, 30000);
  window.Boot = { ready() { if (ok) return; ok = true; const p = document.getElementById('boot'), b = go(); if (p) { p.style.opacity = 0; setTimeout(() => p.remove(), 450); } if (b && label) b.innerHTML = label; if (wait && !dead && b) b.click(); } };
})();
