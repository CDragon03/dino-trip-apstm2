// 배경음 재생기: 단계마다 다른 곡을 겹쳐 넘기고, 끊김 없이 반복한다. (모든 게임 공용)
// 곡: audio/music/*.mp3 — 힉스필드(ElevenLabs Music v2.5)로 만든 연주곡, 마디 단위로 잘라 반복 처리. santa_* 는 최하용 님이 Suno 로 직접 만든 곡
window.Music = (() => {
  const LEN = { rally_day: 54.847, rally_sunset: 53.331, rally_night: 27.692, rally_storm: 30.014, rally_bonus: 22.326, rally_turbo: 16.182, run_1: 32.531, run_2: 36.362, run_3: 26.173, run_4: 38.719, run_5: 25.606, rest: 22.853, santa_play: 147, santa_menu: 92, santa_sneak: 34, santa_end: 34.8, lunch: 45, picnic: 20.004, jegi: 40, jegi_sky: 19.21, haunt: 50.76, haunt_chase: 34.78, jelly: 25.71, roof: 36.35, roof_run: 29.26, roof_menu: 31.31 };
  const BPM = { rally_day: 140, rally_sunset: 126, rally_night: 104, rally_storm: 160, rally_bonus: 172, rally_turbo: 178, run_1: 118, run_2: 132, run_3: 110, run_4: 124, run_5: 150, rest: 84, santa_play: 120, santa_menu: 90, santa_sneak: 110, santa_end: 120, lunch: 128, picnic: 96, jegi: 120, jegi_sky: 150, haunt: 104, haunt_chase: 138, jelly: 112, roof: 132, roof_run: 164, roof_menu: 92 };
  const url = n => 'audio/music/' + n + '.mp3';
  const raw = {}, pos = {}; let bufs = [];                 // raw: 받은 파일, bufs: 풀어 둔 소리(최근 3곡만)
  let A = null, out = null, want = null, cur = null, vol = .3, rate = 1, held = false, unlocked = false;

  const load = n => raw[n] || (raw[n] = fetch(url(n)).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(e => { delete raw[n]; throw e; }));
  async function decode(n) {
    const hit = bufs.find(b => b.n === n); if (hit) return hit.buf;
    const buf = await A.decodeAudioData((await load(n)).slice(0));
    if (!bufs.some(b => b.n === n)) { bufs.push({ n, buf }); if (bufs.length > 3) bufs.splice(bufs.findIndex(b => b.n !== want && b.n !== n && !(cur && b.n === cur.n)), 1); }
    return buf;
  }
  function drop(c, fade) {                                 // 듣던 자리를 기억하고 서서히 끔
    const t = A.currentTime; c.at += (t - c.t0) * c.rate; pos[c.n] = c.at % (LEN[c.n] || c.s.buffer.duration);
    c.g.gain.cancelScheduledValues(t); c.g.gain.setTargetAtTime(0, t, fade / 3); c.s.stop(t + fade * 2);
  }
  async function sync(fade) {
    if (!A || !unlocked) return; const n = held ? null : want;
    if (cur && cur.n !== n) { drop(cur, fade); cur = null; }
    if (!n || cur) return;
    let buf; try { buf = await decode(n); } catch (e) { console.warn('음악을 불러오지 못함, 다시 시도:', n, e); setTimeout(() => { if (want === n && !cur) sync(fade); }, 2000); return; }
    if (cur || held || want !== n) return;                 // 불러오는 사이 다른 곡으로 바뀜
    const s = A.createBufferSource(), g = A.createGain(), t = A.currentTime, len = LEN[n] || buf.duration, extra = Math.max(0, buf.duration - len);
    s.buffer = buf; s.loop = true; s.loopStart = extra > .02 ? Math.min(extra, .0251) : 0; s.loopEnd = Math.min(buf.duration, s.loopStart + len);
    s.playbackRate.value = rate; g.gain.setValueAtTime(0, t); g.gain.setTargetAtTime(1, t, fade / 3);
    const at = pos[n] || 0; s.connect(g).connect(out); s.start(t, s.loopStart + at); cur = { n, s, g, t0: t, at, rate };
  }
  function unlock() {
    if (!A) { A = new (window.AudioContext || window.webkitAudioContext)(); out = A.createGain(); out.gain.value = vol; out.connect(A.destination); }
    if (A.state === 'suspended') A.resume(); if (!unlocked) { unlocked = true; sync(.4); }
  }
  for (const e of ['pointerdown', 'pointerup', 'keydown']) addEventListener(e, unlock, true);   // 브라우저는 첫 입력 뒤에만 소리를 허락함

  return {
    play(n, fade = .5) { if (n === want) return; want = n; sync(fade); },
    fresh(n) { if (n) delete pos[n]; else for (const k in pos) delete pos[k]; },   // 처음부터 다시
    preload(...ns) { for (const n of ns) load(n).catch(() => {}); },
    hold(on) { if (on === held) return; held = on; sync(.15); },
    volume(v) { if (v === vol) return; vol = v; if (out) out.gain.setTargetAtTime(v, A.currentTime, .04); },
    rate(r) { if (r === rate) return; rate = r; if (cur) { const t = A.currentTime; cur.at += (t - cur.t0) * cur.rate; cur.t0 = t; cur.rate = r; cur.s.playbackRate.setTargetAtTime(r, t, .15); } },
    bpm: n => BPM[n],
    state: () => ({ want, now: cur && cur.n, held, rate, vol, ctx: A && A.state, cached: bufs.map(b => [b.n, +b.buf.duration.toFixed(3)]) }),
  };
})();
