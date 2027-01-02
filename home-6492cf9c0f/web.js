// 웹에서만 쓰는 코드: 눌러 담은 파일 받기, 손가락 조작, 소리 멈춤과 이어짐
const VER = 'fd31f831', LOOPS = {"a_argue":21.9,"a_birds":27.9,"a_boiler":21.9,"a_cicada":20,"a_city":27.9,"a_clock":11.52,"a_crowd":27.9,"a_factory":27.9,"a_fan":20,"a_far":27.9,"a_fridge":21.9,"a_heart":8.85,"a_night":27.9,"a_radio":17.9,"a_rain":27.9,"a_tube":17.9,"a_wind":27.9,"m_alone":91.9,"m_baby":81.61,"m_back":99.35,"m_busy":76.97,"m_child":64,"m_door":87.29,"m_end":151.19,"m_gam":132.31,"m_hall":86.39,"m_now":91.21,"m_rain":85.2,"m_sit":100.29,"m_title":151.41,"m_walk":98.41,"s_answer":0,"s_ask":0,"s_bow":0,"s_breath":0,"s_chair":0,"s_click":0,"s_coo":0,"s_cry":0,"s_dish":0,"s_door":0,"s_fridgeoff":0,"s_humwrong":0,"s_knob":0,"s_line":0,"s_link":0,"s_no":0,"s_open":0,"s_page":0,"s_peel":0,"s_pick":0,"s_ring":0,"s_sigh":0,"s_slow":0,"s_soft":0,"s_step":0,"s_tape":0,"s_ui":0,"s_umbrella":0,"s_vibe":0,"s_wood":0,"s_write":0};
// 한꺼번에 많이 달라고 하면 서버가 503 으로 거절하므로 여섯 개씩만 받음
let going_ = 0; const queue_ = [];
const enter_ = async must => { if (going_ < 6) going_++; else await new Promise(r => must ? queue_.unshift(r) : queue_.push(r)); }, leave_ = () => { const n = queue_.shift(); n ? n() : going_--; };
/** 한 번 받아 봄. 15초 동안 한 조각도 오지 않으면 끊음. 느려도 조금씩 오고 있으면 기다림 */
async function once_(url, again) {
  const c = new AbortController(), L = []; let t; const on = () => { clearTimeout(t); t = setTimeout(() => c.abort(), 15000); }; on();
  try { const r = await fetch(`${url}?v=${VER}`, { signal: c.signal, cache: again ? 'reload' : 'default' }); if (!r.ok) throw Error('응답 ' + r.status); for (const q = r.body.getReader(); ;) { const { done, value } = await q.read(); if (done) return await new Blob(L).arrayBuffer(); L.push(value); on(); } } finally { clearTimeout(t); }
}
const late_ = new Set;      // 두 번 넘게 못 받거나 답이 없는 모양 파일. 하나라도 있는 동안 안내를 보임
/** must 인 것(모양)은 받아서 풀릴 때까지 다시 해 봄. 첫 화면이 뜨기 전이면 다섯 번에서 그치고 오류 화면으로 넘김. 소리는 네 번에서 그치고 안내 없이 소리만 빠짐 */
async function get(url, must, open = b => b) {
  for (let i = 0; ; i++) {
    await enter_(must);
    try { const b = await open(await once_(url, i)); late_.delete(url); $('#net').hidden = !late_.size; return b; }
    catch (e) { console.error(`[다녀왔습니다] ${url} 받기 ${i + 1}번째 실패: ${e.message}`); if (must ? !window.ready && i >= 4 : i >= 3) throw Object.assign(Error('파일을 받지 못함: ' + url), { net: 1 }); if (must && (i || e.name == 'AbortError')) { late_.add(url); $('#net').hidden = false; } }
    finally { leave_(); }
    await nap_(Math.min(6000, 700 * 2 ** i));
  }
}
stage.append(Object.assign(el('div', '', '인터넷이 잠시 끊긴 것 같습니다. 다시 받는 중입니다.'), { id: 'net', hidden: true }));
function unpack(b, at, n, size, step) {
  const T = [, Uint8Array, Uint16Array, , Uint32Array][size], q = b.slice(at, at + n * size), a = new T(b.buffer, at, n);
  for (let i = 0; i < n; i++) { let d = q[i]; for (let k = 1; k < size; k++) d |= q[k * n + i] << (8 * k); a[i] = d + (i < step ? 0 : a[i - step]); }
}
const coming = {};
load = async (names, tick) => {
  await FONTS_; let n = 0; names = [...new Set(names.map(f => f.split('__')[0]))].filter(f => !RAW[f]);      // world.js 의 load 와 같게
  return Promise.all(names.map(f => (coming[f] ??= (async () => {
    const all = await get(`data/${f}.bin`, 1, z => new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), k = new DataView(all).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(all, 4, k))), b = new Uint8Array(all.slice(4 + k));
    for (const p of h.parts) { unpack(b, p.p, p.nv * 3, 2, 3); unpack(b, p.n, p.nv * 3, 1, 3); unpack(b, p.c, p.nv * 3, 1, 3); unpack(b, p.t, p.nt, 4, 1); }
    RAW[h.name] = { h, b: b.buffer };
  })().catch(e => { delete coming[f]; throw e; })).then(() => tick?.(++n / names.length))));
};
sound = n => (waits[n] ??= { p: get(`snd/${n}.m4a`).then(b => ac.decodeAudioData(b)).then(buf => bufs[n] = { buf, loop: LOOPS[n] }).catch(e => { delete waits[n]; console.error('소리 없음', n, e); }) }).p;

// 효과음은 짧아서, 시작한 뒤 한가할 때 미리 받아 둠
addEventListener('click', async () => { await new Promise(r => setTimeout(r, 6000)); if (ac) for (const n in LOOPS) if (n[0] == 's') await sound(n); }, { once: true });
if (navigator.audioSession) navigator.audioSession.type = 'playback';

if (matchMedia('(pointer:coarse)').matches) {
  document.documentElement.classList.add('touch');
  HELP = '걷기: 갈 곳을 누르거나, 누른 채로 끌기<br>다음에 갈 곳으로 저절로 걷기: 왼쪽 위 "그리로 걸어가기"<br>달리기: 먼 곳을 누르기<br>살펴보기: 주황 점이나 이름표를 누르기<br>말 넘기기: 화면 아무 곳이나 누르기';
  // 누르고 있으면 손가락을 따라 계속 걸음
  let last = 0; cv.addEventListener('pointermove', e => { if (!e.isPrimary || !(e.buttons & 1) || advance || busy || performance.now() - last < 260) return; last = performance.now(); cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: e.clientX, clientY: e.clientY })); });
  // 안드로이드: 처음 누를 때 전체 화면과 가로 화면. 아이폰은 이 기능이 없어 그냥 넘어감
  addEventListener('click', () => { document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).then(() => screen.orientation.lock?.('landscape')).catch(() => { }); }, { once: true });
}
addEventListener('contextmenu', e => e.preventDefault());
