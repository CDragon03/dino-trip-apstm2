// 다녀왔습니다: 간판, 비석, 이름표의 글씨와 진열된 물건. 사람 이름과 상표는 모두 지어낸 것
(() => {
  const B = board, W = (x, t, X, Y, w, s, c = '#3a2f28', al, wt = 600) => word_(x, t, X, Y, w, s, c, al, wt), F = (x, c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
  const RR = (x, c, a, b, w, h, r = 8) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); x.strokeStyle = '#4a3428'; x.lineWidth = 3; x.stroke(); };
  const add = (n, f) => { const o = SIGN[n]; SIGN[n] = (...a) => [...(o ? o(...a) : []), ...f(...a)]; };
  // ---------- 돌과 나무에 새긴 이름 ----------
  const grave = (k, bg, L) => B('gr' + k, 272, 640, x => { F(x, bg, 0, 0, 272, 640); const ink = bg == '#4a4d52' ? '#f1eee2' : '#2f3236'; vert_(x, L[0], 136, 46, 594, 66, ink, 600); if (L[1]) vert_(x, L[1], 226, 90, 560, 28, ink); if (L[2]) vert_(x, L[2], 46, 90, 560, 28, ink); });
  const G_ = [[-7.4, .9, 1, ['김만식의 묘', '1931년 태어남', '1998년 떠남']], [-4.4, .9, 1, ['孺人密陽朴氏之墓', '1928. 3. 2.', '2004. 11. 19.']], [4.4, .9, 1, ['오상덕의 묘', '1940년 태어남', '2016년 떠남']], [7.4, .9, 1, ['이점례 마리아', '1936년 태어남', '2019년 떠남']],
    [-6, 4.6, .8, ['學生全州李公之墓', '1922. 5. 8.', '1989. 1. 30.']], [-2.9, 4.6, .8, ['정복순의 묘', '1934년 태어남', '2011년 떠남']], [0, 4.6, .8, ['윤재호의 묘', '1945년 태어남', '2020년 떠남']], [2.9, 4.6, .8, ['孺人慶州崔氏之墓', '1919. 9. 14.', '1993. 4. 6.']], [6, 4.6, .8, ['서길남의 묘', '1938년 태어남', '2008년 떠남']]];
  const KIN = ['아들 성호 · 며느리 은주 · 딸 미경', '아들 영철, 영수 · 딸 영숙', '아내 순임 · 딸 지은, 지현', '아들 요셉 · 딸 안나'];
  add('w_myo', () => G_.flatMap(([x, y, s, L], i) => [[x - .95 * s, y - s - .0635, .53, .29, .68, grave(i, '#8f949a', L)], ...(i < 4 ? [[x, y - 1.25 * s - .2335, .13, .78, .10, B('kin' + i, 780, 100, q => { F(q, '#a3a7a8', 0, 0, 780, 100); W(q, KIN[i], 390, 52, 740, 40, '#2f3236'); })]] : [])]));
  const N54 = '강순덕 김갑수 이영자 박춘식 최말순 정태호 조옥희 윤병철 장금례 임종수 한봉자 오달수 서정애 신동식 권분남 황인호 안순옥 송기태 유점순 전상철 홍복례 고만수 문옥자 양재석 손귀남 배정숙 백승기 허말례 남궁연 심재덕 노금자 하태수 곽영순 성기호 차복희 주경식 우정자 구본수 민춘자 진용태 지순이 엄기철 채옥분 원대식 천금순 방인수 공말자 현덕호 함정옥 변상수 염순애 여운식 추길자 도병수'.split(' ');
  /* 잔디장 이름돌 */ add('w_jandi', () => [[-5.6, .818, .62, 1.12, 1.12, B('stone54', 1120, 1120, x => name54(x, 0))]]);
  const name54 = (x, on) => { F(x, '#8f949a', 0, 0, 1120, 1120); W(x, '함께 잠드신 분들', 560, 66, 1000, 56, '#f4f2ea'); F(x, '#c9ccca', 60, 112, 1000, 3); [...N54.slice(0, 53), on ? '한정임' : ''].forEach((n, i) => W(x, n, 122 + i % 6 * 175, 170 + (i / 6 | 0) * 104, 160, 44, i > 52 ? '#ffffff' : '#dcdcd4', 'center', i > 52 ? 800 : 600)); };
  /** 겨울에 다시 가면 어머니 이름이 새겨져 있음 */
  window.engrave = on => { const t = TEX.stone54; if (t) { name54(t.image.getContext('2d'), on); t.needsUpdate = true; } };
  const TR = [['서봉수', '1941', '2017'], ['김영례', '1939', '2020'], ['장태식', '1948', '2022'], 0, ['박정분', '1935', '2018'], ['이기남', '1944', '2021'], ['조말녀', '1937', '2019']];
  add('w_sup', () => [[-6.2, 1.6, 1.1], [-3.9, .9, .95], [-1.7, 1.9, 1.15], 0, [3.2, 1.8, 1.1], [5.4, .9, .95], [7.6, 1.9, 1.1]].flatMap((q, i) => q ? [[q[0] + .02, q[1] - .16 * q[2] - .0068, .92, .094, .144, B('tr' + i, 376, 576, x => { F(x, '#e6d3a8', 0, 0, 376, 576); vert_(x, TR[i][0], 188, 70, 506, 104, '#4a3324', 600); vert_(x, TR[i][1] + '년 태어남', 306, 80, 496, 36, '#6b5240'); vert_(x, TR[i][2] + '년 떠남', 70, 80, 496, 36, '#6b5240'); })]] : []));
  const WP = [2, 2, -1, 1, -1, 0, 0, 2, -1, 0, 2, 2, 0, -1, 2, -1, 1, 1, -1, 1, 2, 2, 0, 1, -1, 2, 0, 1, -1, 2, 1, 0, 0, 0, 1, 2, 1, 1, 1, 2, 0, 0, 1, 0, 2, -1, 0, 1, 0, 2, 1, 2, 2, 0];     // 칸마다 놓인 위패의 색(places.py w_bongan 차례)
  add('w_bongan', () => { let k = 0; const L = []; for (let i = 0; i < 11; i++) for (let j = 0; j < 5; j++) { if (i == 6 && j == 2) continue; const w = WP[k], n = N54[(k * 7 + 3) % 54], y = 1934 + k * 5 % 22; k++; if (w < 0) continue; L.push([-2.35 + i * .47 + .033, 1.4725, .42 + j * .42 - .100, .069, .104, B('wp' + k, 138, 208, x => { F(x, ['#e6eef0', '#3a3a40', '#f1efe9'][w], 0, 0, 138, 208); const c = w == 1 ? '#f1e6c8' : '#2f2c2a'; vert_(x, '故 ' + n, 74, 12, 196, 44, c, 600); vert_(x, y + '년', 118, 30, 178, 17, c); vert_(x, 2014 + k % 11 + '년', 22, 30, 178, 17, c); })]); } return L; });
  // ---------- 학교 앞 가게 ----------
  const sign = (k, t, sub, bg, fg) => B('sg' + k, 1200, 156, x => { F(x, bg, 0, 0, 1200, 156); W(x, t, sub ? 400 : 600, 84, sub ? 640 : 1100, 112, fg, 'center', 800); if (sub) W(x, sub, 940, 84, 420, 50, fg); });
  const PACK = [['국어', '#e8a59a'], ['산수', '#9fc0d6'], ['자연', '#a9c99a'], ['일기장', '#f2d58a'], ['종합장', '#d9b8d6'], ['받아쓰기', '#f0c39a']];
  const pane = (k, a, b) => B('pane' + k, 1040, 1240, x => {
    F(x, '#fbe9b8', 0, 0, 1040, 1240); for (const y of [410, 800, 1200]) { F(x, '#a8693c', 0, y, 1040, 26); F(x, '#8a5230', 0, y + 26, 1040, 8); }
    if (!k) {
      PACK.forEach(([t, c], i) => { RR(x, c, 30 + i * 168, 180, 148, 230); F(x, '#fffdf4', 48 + i * 168, 214, 112, 62); W(x, t, 104 + i * 168, 246, 104, 34); F(x, '#ffffff88', 48 + i * 168, 300, 112, 5); F(x, '#ffffff88', 48 + i * 168, 324, 112, 5); });
      [['크레파스', '24색', '#d9705a'], ['그림물감', '12색', '#6f9ab0'], ['색연필', '12색', '#8aa05e'], ['색종이', '스무 장', '#e6a35a']].forEach(([t, u, c], i) => { RR(x, c, 26 + i * 252, 630, 234, 170); F(x, '#fffdf4', 44 + i * 252, 652, 198, 62); W(x, t, 143 + i * 252, 684, 186, 44); W(x, u, 143 + i * 252, 756, 186, 36, '#fff'); });
      ['연필', '지우개', '자', '풀', '가위'].forEach((t, i) => { RR(x, ['#f2d58a', '#e6a3ac', '#a9c99a', '#9fc0d6', '#d9b8d6'][i], 34 + i * 200, 1040, 176, 160, 14); if (!i) for (let j = 0; j < 7; j++) F(x, ['#d9705a', '#e6b23c', '#5f8a70'][j % 3], 52 + j * 21, 960, 14, 82); RR(x, '#fffdf4', 50 + i * 200, 1084, 144, 66, 6); W(x, t, 122 + i * 200, 1118, 130, 42); });
      W(x, '학용품', 520, 84, 900, 92, '#8a4a3c', 'center', 800);
    } else {
      x.strokeStyle = '#5a3d2b'; x.lineWidth = 9; x.lineCap = 'round'; [['#4f7fae', 130], ['#d9705a', 330]].forEach(([c, X]) => { x.beginPath(); x.moveTo(X, 446); x.lineTo(X, 726); x.arc(X + 22, 726, 22, Math.PI, 0, true); x.stroke(); x.fillStyle = c; x.beginPath(); x.moveTo(X, 460); x.lineTo(X - 54, 670); x.quadraticCurveTo(X, 702, X + 54, 670); x.closePath(); x.fill(); x.stroke(); }); RR(x, '#fffdf4', 430, 540, 250, 92, 6); W(x, '새 우산', 555, 588, 230, 62, '#b9402f', 'center', 800);
      x.save(); x.beginPath(); x.arc(847, 693, 106, 0, 7); x.fillStyle = '#d9543f'; x.fill(); x.clip(); x.translate(847, 693); x.rotate(-.45); F(x, '#f6e3a0', -120, -30, 240, 60); F(x, '#4f7fae', -120, -9, 240, 18); x.fillStyle = '#ffffff99'; x.beginPath(); x.ellipse(-20, -66, 30, 15, 0, 0, 7); x.fill(); x.restore(); x.strokeStyle = '#4a3428'; x.lineWidth = 4; x.beginPath(); x.arc(847, 693, 106, 0, 7); x.stroke(); W(x, '고무공', 847, 540, 220, 44);
      [['알사탕', '#e6a3ac'], ['별사탕', '#f2d58a'], ['박하사탕', '#cfe3dc'], ['누룽지', '#d9a868']].forEach(([t, c], i) => { const X = 28 + i * 252; RR(x, '#eef4ee', X, 170, 228, 240, 30); x.save(); x.beginPath(); x.roundRect(X + 6, 220, 216, 184, 26); x.clip(); for (let a = 0; a < 44; a++) { x.fillStyle = a % 3 ? c : '#fffdf4'; x.beginPath(); x.arc(X + 14 + a % 8 * 29, 242 + (a / 8 | 0) * 30, 14, 0, 7); x.fill(); x.stroke(); } x.restore(); RR(x, '#b9543f', X + 14, 140, 200, 40, 8); RR(x, '#fffdf4', X + 24, 282, 180, 64, 6); W(x, t, X + 114, 316, 168, 44); });
      [['보름달빵', '#f0c39a'], ['쫄쫄이', '#d9705a'], ['뻥과자', '#f2d58a'], ['라면땅', '#e6a35a']].forEach(([t, c], i) => { const X = 28 + i * 252; RR(x, c, X, 960, 228, 240, 16); F(x, '#ffffff66', X + 6, 968, 216, 20); F(x, '#ffffff66', X + 6, 1172, 216, 20); W(x, t, X + 114, 1052, 200, 58, '#3a2f28', 'center', 800); W(x, '백 원', X + 114, 1126, 180, 38, '#8a4a3c'); });
    }
  });
  const show = (k, L, c) => B('show' + k, 960, 720, x => { F(x, c, 0, 0, 960, 720); L.forEach(([t, w, s, col], i) => W(x, t, 480, 720 / L.length * (i + .55), w, s, col, 'center', 800)); });
  add('w_gil97', () => [[-7.35, 1.6115, 1.10, .17, .95, B('gate97', 170, 950, x => { F(x, '#f0e6cc', 0, 0, 170, 950); vert_(x, '해솔초등학교', 85, 40, 910, 118, '#2b2420', 800); })], ...SIGN.w_gyomun().slice(1)]);      // 1996년부터 초등학교
  add('w_gyomun', () => [[-7.35, 1.6115, 1.10, .17, .95, B('gate', 170, 950, x => { F(x, '#f0e6cc', 0, 0, 170, 950); vert_(x, '해솔국민학교', 85, 40, 910, 118, '#2b2420', 800); })],
    [-.8, 1.946, 1.78, 2.50, .32, sign('mun', '햇살 문방구', '학용품 · 완구 · 과자', '#f0e6cc', '#b9402f')], ['창', -1.35, 2.070, .85, 1.04, 1.26, pane(0)], ['창', -.25, 2.070, .85, 1.04, 1.26, pane(1)], ['유리', -1.35, 2.066, .85, 1.04, 1.26], ['유리', -.25, 2.066, .85, 1.04, 1.26],
    [2.6, 1.987, 2.06, 2.6, .29, sign('ssal', '풍년 쌀집', '쌀 · 보리 · 연탄 배달', '#e9efe0', '#3f6b46')], [3.2, 2.066, 1.25, .76, .56, show(0, [['햅쌀 들어왔습니다', 880, 110, '#b9402f'], ['찹쌀 · 보리쌀 · 콩', 880, 84, '#3a2f28']], '#fbf3dc')], [1.9, 2.051, 1.18, .50, .30, show(1, [['배달 됩니다', 860, 170, '#fbf6e6']], '#4f6e7a')],
    ...[0, 1].flatMap(j => [0, 1].map(i => [1.45 + i * .34, 1.735, .15 + j * .27, .22, .15, show('b' + (i + j * 2), [[['쌀', '보리', '쌀', '콩'][i + j * 2], 700, 420, '#3f6b46'], ['20kg', 700, 170, '#8a4a3c']], '#f6efdc')])),
    [6.0, 1.987, 1.90, 2.7, .29, sign('iba', '중앙 이발관', '이발 · 면도', '#e6edf2', '#2f4a6b')], [6.6, 2.066, 1.25, .76, .56, show(2, [['어른 · 학생', 800, 120, '#2f4a6b'], ['이발 면도 머리감기', 880, 84, '#b9402f'], ['쉬는 날 화요일', 820, 74, '#3a2f28']], '#fbf6e6')], [5.3, 2.051, 1.25, .46, .28, show(3, [['영업 중', 800, 260, '#fbf6e6']], '#8a4a3c')],
    [4.86, 1.9035, 1.285, .108, .54, B('pole', 108, 540, x => { F(x, '#fbfaf4', 0, 0, 108, 540); for (let i = -2; i < 12; i++) { x.fillStyle = i % 2 ? '#c0392b' : '#2f5f9a'; x.beginPath(); x.moveTo(0, i * 56); x.lineTo(108, i * 56 - 62); x.lineTo(108, i * 56 - 34); x.lineTo(0, i * 56 + 28); x.fill(); } }), 1],
    [9.6, 2.051, 1.30, .28, .10, show(4, [['임재문', 860, 420, '#2b2420']], '#e6d3a8')],
    ...[0, 1, 2, 3].flatMap(k => [[-1.9 + k * .30, 1.6585, .40, .19, .19, show('p' + k, [['뽑기', 860, 330, '#b9402f'], ['50원', 800, 240, '#2b2420']], '#fbf6e6')]])]);
  // ---------- 집과 공장 ----------
  add('w_front2', () => [[5.95, -2.4465, 2.24, 1.82, .30, sign('gong', '맞춤 가구', '의자 · 밥상 · 장롱', '#efe5cc', '#5a3324')]]);
  add('w_house', () => [['소금', .07, .09], ['설탕', .055, .12], ['깨', .075, .06], ['고춧가루', .05, .10]].map(([t, r, h], k) => [-.445 + k * .95 / 4.2, 1.39 - r - .010, 1.335 + h / 2, r * 1.5, Math.min(.05, h * .7), B('jar' + k, 240, 120, x => { F(x, '#fbf6e6', 0, 0, 240, 120); W(x, t, 120, 62, 220, 72); })]));
  const hang = B2 => (x0, y0, z0, w, h) => [x0, y0, z0, w, h, B2];
  const words = () => B('gahun', 700, 500, x => { F(x, '#f7efdc', 0, 0, 700, 500); [...'家和萬事成'].forEach((c, i) => word_(x, c, 610 - i * 130, 236, 130, 116, '#2b2420', 'center', 700)); F(x, '#b9402f', 66, 380, 44, 44); });
  const view = () => B('calpic', 400, 280, x => { const g = x.createLinearGradient(0, 0, 0, 280); g.addColorStop(0, '#bcd6dc'); g.addColorStop(1, '#f3e3c0'); x.fillStyle = g; x.fillRect(0, 0, 400, 280); for (const [c, h, o] of [['#8fb0a4', 120, 0], ['#6f947a', 80, 1.7]]) { x.fillStyle = c; x.beginPath(); x.moveTo(0, 280); for (let i = 0; i <= 40; i++) x.lineTo(i * 10, 250 - h + Math.sin(i * .28 + o) * 34); x.lineTo(400, 280); x.fill(); } x.fillStyle = '#e8793a'; x.beginPath(); x.arc(300, 62, 26, 0, 7); x.fill(); });
  const gift = () => B('calft', 480, 56, x => { F(x, '#f7efd9', 0, 0, 480, 56); W(x, '풍년 쌀집', 240, 30, 440, 42, '#3f6b46'); });
  const cal = (x, z, y = 1.48) => [[x, y - .0115, z + .08, .196, .136, view()], [x, y - .0075, z - .148, .20, .024, gift()]];
  const memo = L => [[.08, .95, '#f3d77c'], [.16, 1.12, '#d98a7c'], [-.02, 1.14, '#a9c4b0']].map(([dx, z, c], i) => [1.08 + dx, .9575, z, .070, .070, B('memo' + L[i], 140, 140, x => { F(x, c, 0, 0, 140, 140); const q = tr(L[i]).split(' '); q.forEach((t, k) => W(x, t, 70, 140 * (k + .55) / q.length, 128, 44)); })]);
  const fr = () => [[-5.2, 1.4565, 1.62, .348, .248, words()]];
  add('w_e86', () => [...cal(-.92, 1.45), ...memo(['우유 두 개', '쌀 배달', '육성회비 봉투']), ...fr()]);
  add('w_e97', () => [...cal(-.92, 1.45), ...memo(['가스 점검', '전기 요금', '도시락 두 개']), ...fr()]);
  const box_ = (t, x, y, s, yaw, z = 0) => [x + Math.sin(yaw) * (s * .4 + .008), y - Math.cos(yaw) * (s * .4 + .008), z + s * .36, s * .62, s * .26, B('ct' + t, 310, 130, q => { F(q, '#f3e9d2', 0, 0, 310, 130); W(q, t, 155, 68, 290, 64, '#2f3a5a'); }), 0, yaw];
  add('w_e06', () => [...cal(-.92, 1.45), ...memo(['가스 잠그기', '병원 화요일', '해인 전화']), ...fr(), box_('겨울옷', -8.6, 1.1, .4, .2), box_('책', -8.15, 1.15, .34, -.2)]);
  add('w_e25', () => [...memo(['가스 잠그기', '병원 화요일', '해준 전화']), box_('그릇', -1.75, .85, .46, .2), box_('반찬통', -1.25, 1.05, .36, -.3), box_('사진첩', -4.9, .8, .44, .1), box_('엄마 옷', -4.35, .95, .36, -.4), box_('이불', -7.2, .95, .40, .3)]);
  add('w_jachwi', () => [...cal(.78, 1.62), box_('해인 책', -2.05, .30, .36, .1)]);
  add('w_sangdam', () => [...cal(2.35, 1.5, 1.58), ...[['수의', -2.32], ['관', -1.06], ['유골함', .20]].map(([t, x]) => [x, 1.3175, .46, .36, .075, plate_('sd' + t, t, 360, 75, '#46536b')])]);
  add('w_byeong', () => [[.1, 1.5565, 1.55, .428, .288, B('hush', 856, 576, x => { F(x, '#dcead6', 0, 0, 856, 576); W(x, '환자의 안정을 위해', 428, 200, 780, 76, '#3f6b56'); W(x, '조용히 걸어 주세요', 428, 330, 780, 84, '#2f4a3b', 'center', 800); W(x, '면회 시간은 간호사실에', 428, 470, 760, 48, '#5a6b60'); })]]);
  add('i_fopen', () => [[.10, -.0965, .635, .12, .055, plate_('kim', '김치', 240, 110, '#fbf6e6', '#b9402f')], [.06, -.0965, .385, .12, .045, plate_('kong', '콩자반', 240, 90, '#fbf6e6', '#3a2f28')], [-.14, -.0905, .41, .052, .050, plate_('bori', '보리차', 130, 125, '#fbf6e6', '#8a5230')]]);
  // ---------- 냉장고와 자판기의 마실 것 ----------
  /** 병과 캔. [옆모습(반지름, 높이), 높이, 이름, 바탕, 글씨색, 띠] */
  const CAN = [[.024, 0], [.029, .006], [.029, .104], [.024, .112], [.022, .112], [0, .110]], PET = [[.024, 0], [.029, .008], [.029, .135], [.024, .162], [.012, .186], [.012, .200], [.014, .200], [.014, .214], [0, .214]], GLASS = [[.026, 0], [.029, .006], [.029, .118], [.013, .166], [.012, .200], [.014, .202], [.014, .212], [0, .212]];
  const D = { saida: [GLASS, '사이다', '#4f9a64', '#fbfaf4', '#2f7a48'], cola: [CAN, '콜라', '#b5342a', '#fbfaf4', '#7a1f1a'], sik: [CAN, '식혜', '#e6c98a', '#7a3f22', '#c98a4e'], mul: [PET, '생수', '#cfe6ee', '#2f5f8a', '#8fc0d6'], orange: [CAN, '오렌지', '#f0a23c', '#fffaf0', '#d97a2a'], soju: [GLASS, '소주', '#6fae86', '#fbfaf4', '#4f8a68'], beer: [GLASS, '맥주', '#8a5a2c', '#fbf0cf', '#5f3a1c'], coffee: [CAN, '커피', '#6b4430', '#f6e3c0', '#3f281c'], yul: [CAN, '율무차', '#d9cdb0', '#5a4632', '#b9a27a'], cocoa: [CAN, '코코아', '#8f5a48', '#fff3e0', '#5a3328'] };
  const made = {};
  function drink(k) {
    return made[k] ??= (() => {
      const [P, t, bg, fg, band] = D[k], H = P[P.length - 1][1], pts = P.map(([r, h]) => new THREE.Vector2(r, h)), g = new THREE.LatheGeometry(pts, 20, Math.PI), u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < p.count; i++) u.setY(i, p.getY(i) / H); g.rotateX(Math.PI / 2);
      const tall = P != CAN, y0 = tall ? .42 : .14, y1 = tall ? .90 : .88, tx = B('dr' + k, 512, 512, x => { F(x, bg, 0, 0, 512, 512); if (P == CAN) { F(x, '#c9ccd0', 0, 0, 512, 34); F(x, '#c9ccd0', 0, 486, 512, 26); } else F(x, band, 0, 0, 512, 44); F(x, band, 0, y0 * 512, 512, 12); F(x, band, 0, y1 * 512 - 12, 512, 12); if (tall) F(x, k == 'mul' ? '#fbfeff' : '#fbf6e6', 0, y0 * 512 + 12, 512, (y1 - y0) * 512 - 24); x.save(); x.translate(256, (y0 + y1) * 256); x.scale(1, tall ? .82 : 1.35); W(x, t, 0, 0, 168, 92, tall ? band : fg, 'center', 800); x.restore(); F(x, '#ffffff55', 172, 0, 10, 512); });
      return [g, new THREE.MeshToonMaterial({ map: tx, gradientMap: SOFT, side: THREE.DoubleSide }), g.clone().translate(0, 0, -H / 2).scale(1.09, 1.09, 1.022).translate(0, 0, H / 2)];
    })();
  }
  const INK = new THREE.MeshBasicMaterial({ color: '#4a3428', side: THREE.BackSide });
  const fridge = (N, cx) => { const R = [['soju', 'beer'], ['mul', 'mul'], ['sik', 'orange'], ['cola', 'saida']]; return R.flatMap((q, j) => [0, 1, 2, 3, 4, 5, 6].map(i => [0, 1].map(b => [q[i < 4 ? 0 : 1], cx - .237 + i * .079, N - .30 + b * .10, .279 + j * .33, 1.12])).flat()); };
  const vend = () => [['cola', 'saida', 'orange', 'mul'], ['coffee', 'cocoa', 'yul', 'sik'], ['cola', 'orange', 'sik', 'coffee']].flatMap((q, j) => q.map((k, i) => [k == 'mul' || k == 'saida' ? 'cola' : k, 2.2025 + i * .105, 1.236, .965 + j * .23, 1.12]));
  GOODS.w_binso = GOODS.w_binso2 = () => [...fridge(1.66, 3.42), ...fridge(1.66, 4.16)]; GOODS.w_hwajang = vend;
  const top = () => [...[3.42, 4.16].map(x => [x, 1.2715, 1.665, .56, .060, plate_('cold', '시원한 음료', 560, 60, '#2f5f8a', '#fff'), 1]), [5.28, 1.3485, 1.90, .90, .10, plate_('mulgot', '따뜻한 차 · 커피', 900, 100, '#3a3d46', '#f4efe2')]]; add('w_binso', top);
  add('w_hwajang', () => [[2.42, 1.1555, .68, .50, .20, B('vend', 750, 300, x => { F(x, '#f3efe2', 0, 0, 750, 300); W(x, '시원한 음료', 375, 96, 700, 92, '#2f5f8a', 'center', 800); W(x, '따뜻한 차 · 커피', 375, 214, 700, 74, '#b9402f', 'center', 800); })], ...[0, 1, 2].flatMap(j => [0, 1, 2, 3].map(i => [2.2025 + i * .105, 1.1785, .951 + j * .23, .078, .026, plate_('w' + (j == 1 ? 5 : 8), j == 1 ? '500' : '800', 156, 52, '#2b2a30', '#ffcf7a')]))]);
  // ---------- 사무실의 이름표 ----------
  add('w_jrye', () => [0, 1, 2].flatMap(j => ['삼베', '명주', '무명'].map((t, i) => [.76 + i * .29, 2.6465, .72 + j * .45, .15, .07, plate_('su' + t, t, 300, 140, '#fbfaf4', '#4a3428')])));
  add('w_hwajang', () => [...['접수', '예약', '화장', '수골', '보관'].map((t, k) => [3.25 + k * .10, 2.5265, 1.62, .056, .19, B('fl' + k, 112, 380, x => { F(x, '#fbfaf4', 0, 0, 112, 380); vert_(x, t, 56, 40, 340, 74, '#2f3a5a', 700); })]), [4.55, 2.6965, 1.65, .28, .36, B('hcal', 560, 720, x => { F(x, '#fffdf6', 0, 0, 560, 720); W(x, '10', 280, 100, 300, 130, '#b9402f', 'center', 800); for (let d = 1; d < 32; d++) { const p = d + 2; W(x, String(d), 62 + p % 7 * 73, 250 + (p / 7 | 0) * 92, 60, 44, p % 7 ? '#3a2f28' : '#b9402f'); } })]]);
  // ---------- 유리: 비스듬한 빛 줄기, 테두리의 두께, 옆에서 볼수록 밝아지는 면. 걸으면 빛이 따라 움직임 ----------
  const V_ = 'attribute vec2 sz;varying vec2 q,z;varying vec3 w,n;void main(){q=uv;z=sz;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}';
  const PANE_ = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uAll: U.all, uGlow: U.glow }, vertexShader: V_, fragmentShader: `uniform float uAll;uniform vec3 uGlow;varying vec2 q,z;varying vec3 w,n;
float band(float t,float a,float b){float f=fwidth(t)*1.5;return smoothstep(a-f,a+f,t)-smoothstep(b-f,b+f,t);}
void main(){vec3 v=normalize(cameraPosition-w);vec2 u=q/z+.5;float k=clamp(z.y,.4,1.3),t=fract((q.x+q.y*.55)/k*.62-(cameraPosition.x-w.x+q.x)*.16+.62);
float a=.20*band(t,.30,.47)+.13*band(t,.51,.555)+.05+.09*smoothstep(.45,1.,u.y)+.42*pow(1.-abs(dot(v,normalize(n))),3.);
vec2 e=z*.5-abs(q);float m=min(e.x,e.y),l=min(.007,min(z.x,z.y)*.02);a=max(a,.42*(1.-smoothstep(l*.6,l,m)));
gl_FragColor=vec4(mix(vec3(.80,.92,.95),vec3(1.),.6)*mix(vec3(.55),vec3(1.),uGlow),min(a,.7)*uAll);}` });
  const flat = (x, y, z, w, h, m) => { const g = new THREE.PlaneGeometry(w, h), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i), p.getY(i)); g.setAttribute('sz', new THREE.Float32BufferAttribute(Array(p.count).fill([w, h]).flat(), 2)); const o = new THREE.Mesh(g, m); o.rotation.x = Math.PI / 2; o.position.set(x, y, z); return o; };
  window.glass = (x, y, z, w, h) => { const o = flat(x, y, z, w, h, PANE_); o.renderOrder = 2; return o; };
  /** 납작한 벽 안에 깊이가 있는 진열장: 눈의 방향대로 안쪽 벽과 선반 윗면을 셈해서 그림 */
  const boxMat = {}, D_ = .24;
  window.showcase = (x, y, z, w, h, map) => flat(x, y, z, w, h, boxMat[map.uuid] ??= new THREE.ShaderMaterial({ uniforms: { map: { value: map }, uGlow: U.glow }, vertexShader: V_, fragmentShader: `uniform sampler2D map;uniform vec3 uGlow;varying vec2 q,z;varying vec3 w,n;
void main(){vec3 d=normalize(w-cameraPosition);d.y=max(d.y,.05);vec2 h=z*.5,s=d.xz/d.y;const float D=${D_};float t=D;vec3 c;vec2 p=q+s*D;
c=texture2D(map,p/z+.5).rgb*.80;vec2 e=h-abs(p);c*=.72+.28*smoothstep(0.,.10,min(e.x,e.y));c*=1.-.30*smoothstep(.55,1.,p.y/h.y);
float tx=(sign(s.x)*h.x-q.x)/s.x,tz=(sign(s.y)*h.y-q.y)/s.y;if(tx<t){t=tx;c=vec3(.62,.45,.25)*(.95-.40*t/D);}if(tz<t){t=tz;c=(s.y<0.?vec3(.60,.42,.22):vec3(.40,.28,.16))*(1.-.35*t/D);}
for(int i=0;i<3;i++){float k=h.y-z.y*(i==0?.331:i==1?.645:.968),g=(k-q.y)/s.y;if(g>.05&&g<t){t=g;c=vec3(.52,.29,.13)*(s.y<0.?1.08-.45*g/D:.55);}}
gl_FragColor=vec4(c*uGlow,1.);}` }));
  /** 뽑기의 둥근 통 */
  const BALL = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uAll: U.all }, vertexShader: 'varying vec3 w,n;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: 'uniform float uAll;varying vec3 w,n;void main(){vec3 v=normalize(cameraPosition-w),m=normalize(n);float a=.06+.62*pow(1.-max(dot(v,m),0.),2.2);vec3 r=reflect(-v,m);a=max(a,.85*smoothstep(.955,.965,dot(r,normalize(vec3(-.55,-.62,.56)))));gl_FragColor=vec4(.95,.99,1.,min(a,.85)*uAll);}' });
  const PUT = { 유리: glass, 창: showcase, 공: (x, y, z, r) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), BALL); o.position.set(x, y, z); o.renderOrder = 2; return o; } };
  /** 같은 모양 여러 개를 한 덩어리로: at 은 [x, y, z, 도] 의 줄 */
  PUT.여럿 = (name, at) => {
    const o = new THREE.Group(), T = at.map(([x, y, z, d = 0]) => new THREE.Matrix4().makeRotationZ(rad(d)).setPosition(x, y, z));
    for (const { g, k } of geos(name)) {
      const n = g.attributes.position.count, P = new Float32Array(n * 3 * T.length), N = new Float32Array(P.length), C = new g.attributes.color.array.constructor(P.length), I = new Uint32Array(g.index.count * T.length), v = new THREE.Vector3();
      T.forEach((m, t) => { for (let i = 0; i < n; i++) { v.fromBufferAttribute(g.attributes.position, i).applyMatrix4(m).toArray(P, (t * n + i) * 3); v.fromBufferAttribute(g.attributes.normal, i).transformDirection(m).toArray(N, (t * n + i) * 3); } C.set(g.attributes.color.array, t * n * 3); for (let i = 0; i < g.index.count; i++) I[t * g.index.count + i] = g.index.array[i] + t * n; });
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.BufferAttribute(N, 3)); q.setAttribute('color', new THREE.BufferAttribute(C, 3, true)); q.setIndex(new THREE.BufferAttribute(I, 1));
      const e = new THREE.Mesh(q, mat(k)); e.receiveShadow = k != 'ink' && k != 'glow'; o.add(e);
    }
    return o;
  };
  /** 접객실 식탁: 가운데 음식과 손님 자리. 첫 식탁 안쪽 왼자리는 상주가 앉을 자리라 비워 둠 */
  const feast = big => {
    const H = .7065, T = Array.from({ length: big ? 5 : 3 }, (_, k) => [4.25 + k * 1.55, -.15]), S = [];
    T.forEach(([x, y], i) => { for (const [a, b, d] of [[-.33, .20, 0], [.33, .20, 0], [-.33, -.20, 180], [.33, -.20, 180]]) if ((i || a > 0) && !(i == 1 && a > 0 && b < 0)) S.push([x + a, y + b, H, d]); });
    return [['여럿', 'i_jeop', T.map(([x, y]) => [x, y, H])], ['여럿', 'i_jari', S]];
  };
  add('w_binso', b => feast(b));
  add('w_binso', () => [0, 1, 2, 3].map(k => ['여럿', 'i_shoe' + k, [[0, 1], [1, 3], [2, 0], [3, 2], [4, 1], [5, 3]].flatMap(([j, q]) => [0, 1].filter(n => (j * 3 + n * 2 + q + k) % 4 < 2).map(n => [2.70, .38 + (k + n * 4) * .155, -.024 + j * 1.49 / 7, 90]))]));
  window.pieces = (o, L) => L.filter(q => { if (!PUT[q[0]]) return true; o.add(PUT[q[0]](...q.slice(1))); });
  /** 창밖. 때(mood)에 따라 아침, 낮, 저녁, 불 켜진 밤으로 바뀜 */
  const SKYV = { uA: { value: new THREE.Color('#f3b983') }, uB: { value: new THREE.Color('#f7d9a0') }, uH: { value: new THREE.Color('#b98a86') }, uN: { value: 0 }, uS: { value: new THREE.Vector3(.6, .4, 0) }, uAll: U.all, uP: U.blobs };
  const VIEWS = { day: ['#9cc9e6', '#e9f3ee', '#a9b9c0', 0, [.72, .82, .5]], spring: ['#a5d0ea', '#f3f4e6', '#a7bdb8', 0, [.30, .80, .6]], home: ['#9fc8de', '#f7ecd2', '#b3b4b0', 0, [.72, .74, .6]], dawn: ['#8fa6d2', '#f6cfae', '#8c8ea8', .12, [.24, .34, 1]], dusk: ['#d98f7c', '#f8d59c', '#a47c80', .3, [.62, .38, 1]], night: ['#1b2342', '#39446e', '#232a45', 1, [.76, .80, .35]], rain: ['#93a4b0', '#c9d3d6', '#8b99a1', .15, [0, 0, 0]] };
  const VIEW = [0, 1].map(r => new THREE.ShaderMaterial({ defines: { SAN: r }, uniforms: SKYV, vertexShader: 'varying vec2 q;varying vec3 vW;void main(){q=uv;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 q;varying vec3 vW;uniform vec3 uA,uB,uH,uS;uniform vec4 uP[24];uniform float uN,uAll;
float h(float n){return fract(sin(n*127.1)*43758.5);}
float block(vec2 p,float n,float lo,float hi,out vec2 w){float i=floor(p.x*n),f=fract(p.x*n);float t=lo+(hi-lo)*h(i+n);w=vec2(floor(f*4.)+i*4.,floor(p.y*34.));return step(.05,f)*step(f,.95)*step(p.y,t);}
void main(){vec3 c=mix(uB,uA,smoothstep(.15,1.,q.y));float cl=0.;for(int i=0;i<3;i++){float k=float(i);vec2 p=(q-vec2(.22+.31*k,.66+.12*h(k+3.)))*vec2(3.2,11.);cl=max(cl,smoothstep(1.,.35,length(p+vec2(0.,.35*sin(q.x*26.+k)))));}c=mix(c,mix(vec3(1.),uB,.3),cl*.55*(1.-uN));
if(uS.z>0.){float d=length((q-uS.xy)*vec2(1.05,1.));c=mix(c,vec3(1.,.95,.82),smoothstep(.062,.054,d)*uS.z);c+=vec3(.25,.18,.08)*uS.z*smoothstep(.4,0.,d)*(1.-uN);}
#if SAN
float m1=.40+.09*sin(q.x*5.+1.)+.04*sin(q.x*13.),m2=.27+.06*sin(q.x*7.+4.)+.03*sin(q.x*17.+1.);
c=mix(c,mix(uH,uB,.5),smoothstep(.006,-.006,q.y-m1));c=mix(c,mix(uH,vec3(.36,.45,.34)*(1.-.75*uN),.42),smoothstep(.006,-.006,q.y-m2));
for(int i=0;i<3;i++){float k=float(i);vec2 p=q-vec2(.16+.33*k,.05+.04*h(k+2.));float ro=step(abs(p.x),.15-max(p.y-.10,0.)*.75)*step(.10,p.y)*step(p.y,.175),wa=step(abs(p.x),.115)*step(p.y,.10);
c=mix(c,mix(uH,vec3(.93,.88,.78),.45)*(1.-.45*uN),wa);c=mix(c,vec3(.95,.72,.38),wa*uN*step(abs(p.x-.03),.028)*step(abs(p.y-.055),.026));c=mix(c,mix(uH,(i==1?vec3(.32,.42,.50):vec3(.52,.34,.27))*(1.-.7*uN),.7),ro);}
#else
vec2 w;float b=block(q,7.,.16,.36,w);vec3 far=mix(uH,uB,.42);c=mix(c,far+step(.62,h(w.x*3.1+w.y*7.7))*uN*vec3(.55,.42,.2)*step(.3,fract(q.y*34.))*step(.3,fract(q.x*28.)),b);
b=block(q+vec2(.07,0.),5.,.06,.24,w);vec3 near=uH;float lit=step(.55,h(w.x*5.3+w.y*2.9))*step(.35,fract(q.y*34.))*step(.35,fract((q.x+.07)*20.));c=mix(c,near+lit*mix(vec3(.05),vec3(.95,.72,.38),uN),b);
#endif
float on=uAll;for(int i=0;i<24;i++){if(distance(vW,uP[i].xyz)<uP[i].w)on=1.;}
gl_FragColor=vec4(mix(vec3(dot(c,vec3(.3,.59,.11)))*.25+.72,c,on),1.);}` }));
  VIEWS.snow = ['#c3cfdf', '#eef1f4', '#aab6c4', .1, [0, 0, 0]]; VIEWS.sleet = ['#262f4c', '#46506e', '#2c344e', .9, [0, 0, 0]];
  const viewTo = n => { const v = VIEWS[n] || VIEWS.day; SKYV.uA.value.set(v[0]); SKYV.uB.value.set(v[1]); SKYV.uH.value.set(v[2]); SKYV.uN.value = v[3]; SKYV.uS.value.set(...v[4]); };
  { const m_ = mood; mood = (n, now) => { m_(n, now); mood.name = n; viewTo(n); }; }
  PUT.밖 = (x, y, z, w, h, san = 0) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), VIEW[san]); o.rotation.x = Math.PI / 2; o.position.set(x, y, z); return o; };
  add('w_gyeot', () => [['밖', -.1, 1.708, 1.42, 1.38, 1.28]]); add('w_house', () => [['밖', -1.62, 1.476, 1.35, .95, .75, 1], ['밖', -4.05, 1.476, 1.42, 1.0, .75, 1], ['밖', -8.25, 1.476, 1.42, .9, .75, 1], ['밖', 7.35, 1.776, 1.2, .9, .7, 1]]); add('w_jachwi', () => [['밖', -.95, 1.476, 1.45, 1.0, .85]]);
  const G = (n, ...L) => add(n, () => L.map(q => ['유리', ...q]));
  add('w_gyomun', () => [0, 1, 2, 3].map(k => ['공', -1.9 + k * .30, 1.78, .685, .118]));
  G('w_binso', [3.42, 1.26, .90, .58, 1.36], [4.16, 1.26, .90, .58, 1.36]);
  G('w_hwajang', [2.36, 1.168, 1.28, .44, .72], [3.475, 1.70, 1.54, 1.0, .90], [4.525, 1.70, 1.54, 1.0, .90], [-1.65, 1.703, 1.02, .55, 1.95], [-1.05, 1.703, 1.02, .55, 1.95], [-4.667, 1.70, 1.25, .71, 1.34], [-3.9, 1.70, 1.25, .71, 1.34], [-3.133, 1.70, 1.25, .71, 1.34]);
  G('w_ipgwan', [-1.475, 1.61, 1.485, 1.47, 1.05]);
  G('w_lobby', [-3.925, 1.724, 1.02, .79, 1.95], [-3.075, 1.724, 1.02, .79, 1.95]);
  G('w_jrye', [1.975, 1.70, 1.05, .90, 2.0], [1.025, 1.70, 1.60, .90, .92]);
  G('w_sugol', [-.735, 1.69, 1.49, .53, 1.02], [.735, 1.69, 1.49, .53, 1.02]);
  add('w_bongan', () => Array.from({ length: 55 }, (_, k) => [k / 5 | 0, k % 5]).filter(([i, j]) => i != 6 || j != 2).map(([i, j]) => ['유리', -2.35 + i * .47, 1.388, .42 + j * .42, .42, .335]));
  /** 어머니 칸의 유리문 */
  window.shutCell = () => { const o = glass(.47, 1.388, 1.26, .42, .335); scene.add(o); tmp.push(() => scene.remove(o)); };
  /** 물건 놓기: 같은 물건끼리 한 번에 그림 */
  window.stock = (o, name) => { const by = {}; for (const q of GOODS[name]()) (by[q[0]] ??= []).push(q); const M = new THREE.Matrix4(); for (const k in by) { const [g, m, gi] = drink(k); for (const [a, b] of [[g, m], [gi, INK]]) { const I = new THREE.InstancedMesh(a, b, by[k].length); by[k].forEach(([, x, y, z, s], i) => I.setMatrixAt(i, M.makeScale(s, s, s).setPosition(x, y, z))); I.frustumCulled = false; o.add(I); } } };
})();
