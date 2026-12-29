// 다녀왔습니다: 간판, 비석, 이름표의 글씨와 진열된 물건. 사람 이름과 상표는 모두 지어낸 것
(() => {
  const B = board, W = (x, t, X, Y, w, s, c = '#3a2f28', al, wt = 600, ff) => word_(x, t, X, Y, w, s, c, al, wt, ff), F = (x, c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
  const RR = (x, c, a, b, w, h, r = 8) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); x.strokeStyle = '#4a3428'; x.lineWidth = 3; x.stroke(); };
  const add = (n, f) => { const o = SIGN[n]; SIGN[n] = (...a) => [...(o ? o(...a) : []), ...f(...a)]; };
  // ---------- 돌과 나무에 새긴 이름 ----------
  const grave = (k, bg, L) => B('gr' + k, 272, 640, x => { PRT.stone(x, 272, 640, bg, k); const ink = bg == '#4a4d52' ? '#f1eee2' : '#2f3236'; vert_(x, L[0], 137.5, 47.5, 595.5, 66, bg == '#4a4d52' ? '#00000099' : '#ffffff99', 600, '"MaruBuri",'); vert_(x, L[0], 136, 46, 594, 66, ink, 600, '"MaruBuri",'); if (L[1]) vert_(x, L[1], 226, 90, 560, 28, ink); if (L[2]) vert_(x, L[2], 46, 90, 560, 28, ink); });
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
  add('w_sup', () => [[-6.2, 1.6, 1.1], [-3.9, .9, .95], [-1.7, 1.9, 1.15], 0, [3.2, 1.8, 1.1], [5.4, .9, .95], [7.6, 1.9, 1.1]].flatMap((q, i) => q ? [[q[0] + .02, q[1] - .16 * q[2] - .0068, .92, .094, .144, B('tr' + i, 376, 576, x => { PRT.wood(x, 376, 576, '#e0cb9c', 'tr' + i, 1); vert_(x, TR[i][0], 188, 70, 506, 112, '#4a3324', 600, '"YeonSung",'); vert_(x, TR[i][1] + '년 태어남', 306, 80, 496, 36, '#6b5240'); vert_(x, TR[i][2] + '년 떠남', 70, 80, 496, 36, '#6b5240'); })]] : []));
  const WP = [2, 2, -1, 1, -1, 0, 0, 2, -1, 0, 2, 2, 0, -1, 2, -1, 1, 1, -1, 1, 2, 2, 0, 1, -1, 2, 0, 1, -1, 2, 1, 0, 0, 0, 1, 2, 1, 1, 1, 2, 0, 0, 1, 0, 2, -1, 0, 1, 0, 2, 1, 2, 2, 0];     // 칸마다 놓인 위패의 색(places.py w_bongan 차례)
  add('w_bongan', () => { let k = 0; const L = []; for (let i = 0; i < 11; i++) for (let j = 0; j < 5; j++) { if (i == 6 && j == 2) continue; const w = WP[k], n = N54[(k * 7 + 3) % 54], y = 1934 + k * 5 % 22; k++; if (w < 0) continue; L.push([-2.35 + i * .47 + .033, 1.4725, .42 + j * .42 - .100, .069, .104, B('nbwp' + k, 138, 208, x => { F(x, ['#e6eef0', '#3a3a40', '#f1efe9'][w], 0, 0, 138, 208); const c = w == 1 ? '#f1e6c8' : '#2f2c2a'; vert_(x, '故 ' + n, 74, 12, 196, 44, c, 600); vert_(x, y + '년', 118, 30, 178, 17, c); vert_(x, 2014 + k % 11 + '년', 22, 30, 178, 17, c); })]); } return L; });
  // ---------- 학교 앞 가게 ----------
  const sign = (k, t, sub, bg, fg, kind = 0, age = .55, r = 7.8) => B('sg' + k + age, 1900, Math.round(1900 / r), (x, w, h) => PRT.shop(x, w, h, k, t, sub, bg, fg, age, kind));      // r: 가로 나누기 세로
  const PACK = [['국어', '#e8a59a'], ['산수', '#9fc0d6'], ['자연', '#a9c99a'], ['일기장', '#f2d58a'], ['종합장', '#d9b8d6'], ['받아쓰기', '#f0c39a']];
  const pane = (k, a, b) => B('pane' + k, 1040, 1240, x => {
    F(x, '#fbe9b8', 0, 0, 1040, 1240); for (const y of [410, 800, 1200]) { F(x, '#a8693c', 0, y, 1040, 26); F(x, '#8a5230', 0, y + 26, 1040, 8); }
    if (!k) {
      PACK.forEach(([t, c], i) => { RR(x, c, 30 + i * 168, 180, 148, 230); F(x, '#fffdf4', 48 + i * 168, 214, 112, 62); W(x, t, 104 + i * 168, 246, 104, 34); F(x, '#ffffff88', 48 + i * 168, 300, 112, 5); F(x, '#ffffff88', 48 + i * 168, 324, 112, 5); });
      [['크레파스', '24색', '#d9705a'], ['그림물감', '12색', '#6f9ab0'], ['색연필', '12색', '#8aa05e'], ['색종이', '스무 장', '#e6a35a']].forEach(([t, u, c], i) => { RR(x, c, 26 + i * 252, 630, 234, 170); F(x, '#fffdf4', 44 + i * 252, 652, 198, 62); W(x, t, 143 + i * 252, 684, 186, 44); W(x, u, 143 + i * 252, 756, 186, 36, '#fff'); });
      ['연필', '지우개', '자', '풀', '가위'].forEach((t, i) => { RR(x, ['#f2d58a', '#e6a3ac', '#a9c99a', '#9fc0d6', '#d9b8d6'][i], 34 + i * 200, 1040, 176, 160, 14); if (!i) for (let j = 0; j < 7; j++) F(x, ['#d9705a', '#e6b23c', '#5f8a70'][j % 3], 52 + j * 21, 960, 14, 82); RR(x, '#fffdf4', 50 + i * 200, 1084, 144, 66, 6); W(x, t, 122 + i * 200, 1118, 130, 42); });
      W(x, '학용품', 520, 84, 900, 100, '#b9402f', 'center', 400, '"Jua",');
    } else {
      x.strokeStyle = '#5a3d2b'; x.lineWidth = 9; x.lineCap = 'round'; [['#4f7fae', 130], ['#d9705a', 330]].forEach(([c, X]) => { x.beginPath(); x.moveTo(X, 446); x.lineTo(X, 726); x.arc(X + 22, 726, 22, Math.PI, 0, true); x.stroke(); x.fillStyle = c; x.beginPath(); x.moveTo(X, 460); x.lineTo(X - 54, 670); x.quadraticCurveTo(X, 702, X + 54, 670); x.closePath(); x.fill(); x.stroke(); }); RR(x, '#fffdf4', 430, 540, 250, 92, 6); W(x, '새 우산', 555, 588, 230, 70, '#b9402f', 'center', 400, '"Jua",');
      x.save(); x.beginPath(); x.arc(847, 693, 106, 0, 7); x.fillStyle = '#d9543f'; x.fill(); x.clip(); x.translate(847, 693); x.rotate(-.45); F(x, '#f6e3a0', -120, -30, 240, 60); F(x, '#4f7fae', -120, -9, 240, 18); x.fillStyle = '#ffffff99'; x.beginPath(); x.ellipse(-20, -66, 30, 15, 0, 0, 7); x.fill(); x.restore(); x.strokeStyle = '#4a3428'; x.lineWidth = 4; x.beginPath(); x.arc(847, 693, 106, 0, 7); x.stroke(); W(x, '고무공', 847, 540, 220, 44);
      [['알사탕', '#e6a3ac'], ['별사탕', '#f2d58a'], ['박하사탕', '#cfe3dc'], ['누룽지', '#d9a868']].forEach(([t, c], i) => { const X = 28 + i * 252; RR(x, '#eef4ee', X, 170, 228, 240, 30); x.save(); x.beginPath(); x.roundRect(X + 6, 220, 216, 184, 26); x.clip(); for (let a = 0; a < 44; a++) { x.fillStyle = a % 3 ? c : '#fffdf4'; x.beginPath(); x.arc(X + 14 + a % 8 * 29, 242 + (a / 8 | 0) * 30, 14, 0, 7); x.fill(); x.stroke(); } x.restore(); RR(x, '#b9543f', X + 14, 140, 200, 40, 8); RR(x, '#fffdf4', X + 24, 282, 180, 64, 6); W(x, t, X + 114, 316, 168, 44); });
      [['보름달빵', '#f0c39a'], ['쫄쫄이', '#d9705a'], ['뻥과자', '#f2d58a'], ['라면땅', '#e6a35a']].forEach(([t, c], i) => { const X = 28 + i * 252; RR(x, c, X, 960, 228, 240, 16); F(x, '#ffffff66', X + 6, 968, 216, 20); F(x, '#ffffff66', X + 6, 1172, 216, 20); W(x, t, X + 114, 1052, 200, 58, '#3a2f28', 'center', 800); W(x, '백 원', X + 114, 1126, 180, 38, '#8a4a3c'); });
    }
  });
  const show = (k, L, c, ff = '"Jua",') => B('show' + k, 960, 720, x => { PRT.paper(x, 960, 720, c, 'show' + k, .5); x.strokeStyle = L[0][3]; x.lineWidth = 9; x.strokeRect(34, 34, 892, 652); L.forEach(([t, w, s, col], i) => PRT.brush(x, t, 480, 60 + 600 / L.length * (i + .53), w * .9, s, PRT.mix(col, c, .18), ff)); for (const [a, b] of [[60, 20], [900, 20]]) { x.save(); x.translate(a, b); x.rotate(a < 500 ? -.5 : .5); F(x, '#d9cfa8bb', -56, -20, 112, 40); x.restore(); } });
  const gate_ = (k, t, age) => B(k, 255, 1425, (x, w, h) => { PRT.wood(x, w, h, PRT.mix('#efe3c4', '#c9b48e', age), k, 1); vert_(x, t, w / 2 + 3, 63, 1368, 186, '#00000033', 400, '"YeonSung",'); vert_(x, t, w / 2, 60, 1365, 186, PRT.mix('#1f1a18', '#8a7458', age * .5), 400, '"YeonSung",'); PRT.wear(x, w, h, '#d9c69e', age * .5, k, '#7a5636'); });
  add('w_gil97', () => [[-7.35, 1.6115, 1.10, .17, .95, gate_('gate97', '해솔초등학교', .12)], ...SIGN.w_gyomun(1).slice(1)]);      // 1996년부터 초등학교
  add('w_gyomun', late => [[-7.35, 1.6115, 1.10, .17, .95, gate_('gate', '해솔국민학교', .55)],
    [-.8, 1.946, 1.78, 2.50, .32, sign('mun', '햇살 문방구', '학용품 · 완구 · 과자', '#f0e6cc', '#b9402f', 0, late ? .95 : .6)], ['창', -1.35, 2.070, .85, 1.04, 1.26, pane(0)], ['창', -.25, 2.070, .85, 1.04, 1.26, pane(1)], ['유리', -1.35, 2.066, .85, 1.04, 1.26], ['유리', -.25, 2.066, .85, 1.04, 1.26],
    [2.6, 1.987, 2.06, 2.6, .29, sign('ssal', '풍년 쌀집', '쌀 · 보리 · 연탄 배달', '#e9efe0', '#3f6b46', 1, late ? 1 : .75, 8.97)], [3.2, 2.066, 1.25, .76, .56, show(0, [['햅쌀 들어왔습니다', 880, 110, '#b9402f'], ['찹쌀 · 보리쌀 · 콩', 880, 84, '#3a2f28']], '#fbf3dc')], [1.9, 2.051, 1.18, .50, .30, show(1, [['배달 됩니다', 860, 170, '#fbf6e6']], '#4f6e7a')],
    ...[0, 1].flatMap(j => [0, 1].map(i => [1.45 + i * .34, 1.735, .15 + j * .27, .22, .15, show('b' + (i + j * 2), [[['쌀', '보리', '쌀', '콩'][i + j * 2], 700, 420, '#3f6b46'], ['20kg', 700, 170, '#8a4a3c']], '#f6efdc')])),
    [6.0, 1.987, 1.90, 2.7, .29, sign('iba', '중앙 이발관', '이발 · 면도', '#e6edf2', '#2f4a6b', 2, late ? .85 : .5, 9.31)], [6.6, 2.066, 1.25, .76, .56, show(2, [['어른 · 학생', 800, 120, '#2f4a6b'], ['이발 면도 머리감기', 880, 84, '#b9402f'], ['쉬는 날 화요일', 820, 74, '#3a2f28']], '#fbf6e6')], [5.3, 2.051, 1.25, .46, .28, show(3, [['영업 중', 800, 260, '#fbf6e6']], '#8a4a3c')],
    [4.86, 1.9035, 1.285, .108, .54, B('pole', 108, 540, x => { F(x, '#fbfaf4', 0, 0, 108, 540); for (let i = -2; i < 12; i++) { x.fillStyle = i % 2 ? '#c0392b' : '#2f5f9a'; x.beginPath(); x.moveTo(0, i * 56); x.lineTo(108, i * 56 - 62); x.lineTo(108, i * 56 - 34); x.lineTo(0, i * 56 + 28); x.fill(); } }), 1],
    [9.6, 2.051, 1.30, .28, .10, show(4, [['임재문', 860, 420, '#2b2420']], '#e6d3a8')],
    ...[0, 1, 2, 3].flatMap(k => [[-1.9 + k * .30, 1.6585, .40, .19, .19, show('p' + k, [['뽑기', 860, 330, '#b9402f'], ['50원', 800, 240, '#2b2420']], '#fbf6e6')]])]);
  // ---------- 집과 공장 ----------
  add('w_front2', () => [[5.95, -2.4465, 2.24, 1.82, .30, B('sggong', 1820, 300, (x, w, h) => { PRT.wood(x, w, h, '#d6ab74', 'gong'); PRT.brush(x, '맞춤 가구', 640, 162, 1050, 230, '#3a2218', '"YeonSung",'); PRT.brush(x, '의자 · 밥상 · 장롱', 1460, 168, 560, 104, '#5a3622', '"YeonSung",'); PRT.wear(x, w, h, '#d6ab74', .5, 'gong', '#6b4428'); })]]);
  add('w_house', () => [['소금', .07, .09], ['설탕', .055, .12], ['깨', .075, .06], ['고춧가루', .05, .10]].map(([t, r, h], k) => [-.445 + k * .95 / 4.2, 1.39 - r - .010, 1.335 + h / 2, r * 1.5, Math.min(.05, h * .7), B('jar' + k, 240, 120, x => { PRT.paper(x, 240, 120, '#fbf6e6', t, .3); W(x, t, 120, 64, 200, 84, '#4a3428', 'center', 400, '"Jua",'); })]));
  const hang = B2 => (x0, y0, z0, w, h) => [x0, y0, z0, w, h, B2];
  const words = () => B('gahun', 700, 500, x => { F(x, '#f7efdc', 0, 0, 700, 500); [...'家和萬事成'].forEach((c, i) => word_(x, c, 610 - i * 130, 236, 130, 116, '#2b2420', 'center', 700)); F(x, '#b9402f', 66, 380, 44, 44); });
  const memo = L => [[.08, .95, '#f3d77c'], [.16, 1.12, '#d98a7c'], [-.02, 1.14, '#a9c4b0']].map(([dx, z, c], i) => [1.08 + dx, .9575, z, .070, .070, B('memo' + L[i], 140, 140, x => { F(x, c, 0, 0, 140, 140); const q = tr(L[i]).split(' '); q.forEach((t, k) => W(x, t, 70, 140 * (k + .55) / q.length, 128, 56, '#3a2f28', 'center', 400, '"Grandma",')); })]);
  const fr = () => [['유리들', [[-5.2, 1.4545, 1.62, .348, .248]], 3], [-5.2, 1.4565, 1.62, .348, .248, words()]];
  add('w_e86', () => [...memo(['우유 두 개', '쌀 배달', '육성회비 봉투']), ...fr()]);
  add('w_e97', () => [...memo(['가스 점검', '전기 요금', '도시락 두 개']), ...fr()]);
  const box_ = (t, x, y, s, yaw, z = 0) => [x + Math.sin(yaw) * (s * .4 + .008), y - Math.cos(yaw) * (s * .4 + .008), z + s * .36, s * .62, s * .26, B('ct' + t, 310, 130, q => { F(q, '#f3e9d2', 0, 0, 310, 130); W(q, t, 155, 70, 280, 92, '#2f3a5a', 'center', 400, '"Grandma",'); }), 0, yaw];
  add('w_e06', () => [...memo(['가스 잠그기', '병원 화요일', '해인 전화']), ...fr(), box_('겨울옷', -8.6, 1.1, .4, .2), box_('책', -8.15, 1.15, .34, -.2)]);
  add('w_e25', () => [...memo(['가스 잠그기', '병원 화요일', '해준 전화']), box_('그릇', -1.75, .85, .46, .2), box_('반찬통', -1.25, 1.05, .36, -.3), box_('사진첩', -4.9, .8, .44, .1), box_('엄마 옷', -4.35, .95, .36, -.4), box_('이불', -7.2, .95, .40, .3)]);
  add('w_jachwi', () => [box_('해인 책', -2.05, .30, .36, .1)]);
  add('w_sangdam', () => [...[['수의', -2.32], ['관', -1.06], ['유골함', .20]].map(([t, x]) => [x, 1.3175, .46, .36, .075, plate_('sd' + t, t, 360, 75, '#46536b')])]);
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
  const flat = (x, y, z, w, h, m) => { const g = new THREE.PlaneGeometry(w, h), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i), p.getY(i)); g.setAttribute('sz', new THREE.Float32BufferAttribute(Array(p.count).fill([w, h]).flat(), 2)); const o = new THREE.Mesh(g, m); o.rotation.x = Math.PI / 2; o.position.set(x, y, z); return o; };
  window.glass = (x, y, z, w, h) => panes([[x, y, z, w, h]], era == 'gyomun' || era == 'gil97' ? 1 : 0);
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
  const PUT = { 안경알: s => lens_(s), 종이: (...a) => leaf_(...a), 입힌종이: (...a) => skin_(...a), 유리: glass, 유리들: (L, k, c, m) => panes(L, k, c, m), 창: showcase, 공: (x, y, z, r) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), BALL); o.position.set(x, y, z); o.renderOrder = 2; return o; } };
  /** 같은 모양 여러 개를 한 덩어리로: at 은 [x, y, z, 도] 의 줄 */
  PUT.여럿 = (name, at) => {
    const o = new THREE.Group(), T = at.map(([x, y, z, d = 0]) => new THREE.Matrix4().makeRotationZ(rad(d)).setPosition(x, y, z));
    for (const { g, k } of geos(name)) {
      const n = g.attributes.position.count, P = new Float32Array(n * 3 * T.length), N = new Float32Array(P.length), C = new g.attributes.color.array.constructor(P.length), I = new Uint32Array(g.index.count * T.length), v = new THREE.Vector3();
      T.forEach((m, t) => { for (let i = 0; i < n; i++) { v.fromBufferAttribute(g.attributes.position, i).applyMatrix4(m).toArray(P, (t * n + i) * 3); if (g.attributes.normal) v.fromBufferAttribute(g.attributes.normal, i).transformDirection(m).toArray(N, (t * n + i) * 3); } C.set(g.attributes.color.array, t * n * 3); for (let i = 0; i < g.index.count; i++) I[t * g.index.count + i] = g.index.array[i] + t * n; });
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
  // ---------- 라디오, 건전지, 책가방, 톱날의 글씨와 그림. 상표는 없음 ----------
  /** 둥근 통에 감는 그림. x 쪽으로 누운 통, a0~a1 도만 덮음 */
  PUT.통 = (x, y, z, r, l, t, a0 = 0, a1 = 360) => { const g = new THREE.CylinderGeometry(r, r, l, 36, 1, true, rad(a0), rad(a1 - a0)), o = new THREE.Mesh(g, new THREE.MeshToonMaterial({ map: t, gradientMap: SOFT, side: THREE.DoubleSide })); o.rotation.z = -Math.PI / 2; o.position.set(x, y, z); return o; };
  const mesh_ = () => B('grille', 660, 672, x => {       // 그물: 촘촘한 구멍과 뒤로 비치는 둥근 울림판
    F(x, '#1c1c21', 0, 0, 660, 672); const g = x.createRadialGradient(330, 336, 20, 330, 336, 300); g.addColorStop(0, '#5a5a62'); g.addColorStop(.26, '#4a4a52'); g.addColorStop(.28, '#2a2a30'); g.addColorStop(.84, '#3a3a42'); g.addColorStop(.88, '#5f5f68'); g.addColorStop(.94, '#26262b'); g.addColorStop(1, '#1c1c21'); x.fillStyle = g; x.fillRect(0, 0, 660, 672);
    x.fillStyle = '#0b0b0e'; for (let j = 0; j < 56; j++) for (let i = 0; i < 55; i++) { x.beginPath(); x.arc(6 + i * 12 + (j % 2) * 6, 6 + j * 12, 3.9, 0, 7); x.fill(); } x.strokeStyle = '#77777f55'; x.lineWidth = 1; for (let j = 0; j < 56; j++) { x.beginPath(); x.moveTo(0, 12 + j * 12); x.lineTo(660, 12 + j * 12); x.stroke(); }
  });
  const dial_ = () => B('dial', 1200, 240, x => {
    F(x, '#fbf3dc', 0, 0, 1200, 240); F(x, '#2a2a30', 0, 116, 1200, 5); const row = (Y, n, L, X0, X1, c, up) => { W(x, n, 54, Y, 90, 46, c, 'center', 800); L.forEach((t, i) => W(x, '' + t, X0 + (X1 - X0) * i / (L.length - 1), Y, 110, 44, '#2a2a30', 'center', 700)); for (let i = 0; i <= 50; i++) F(x, c, X0 + (X1 - X0) * i / 50 - 1.5, up ? 92 : 124, 3, i % 10 ? 12 : 22); };
    row(50, 'FM', [88, 92, 96, 100, 104, 108], 150, 1060, '#c4362c', 1); row(196, 'AM', [530, 700, 900, 1200, 1400, 1600], 160, 1050, '#2f5f8a'); W(x, 'MHz', 1150, 50, 90, 30, '#c4362c', 'center', 700); W(x, 'kHz', 1150, 196, 90, 30, '#2f5f8a', 'center', 700);
  });
  const redradio = () => [[-.060, -.0415, .117, .120, .024, dial_()], [.070, -.0428, .074, .104, .106, mesh_()], ['유리들', [[-.060, -.0492, .058, .104, .050]], 3],
    [-.060, -.0406, .0305, .070, .007, plate_('ratape', '카세트 테이프', 700, 70, '#2c2c33', '#d5d8da')], ['종이', -.085, .0414, .060, .050, .032, B('raback', 500, 320, x => { F(x, '#efe6d3', 0, 0, 500, 320); W(x, '라디오 카세트', 250, 52, 460, 50, '#3a2f28', 'center', 800); W(x, '전원  직류 3V', 250, 124, 460, 36, '#5a4a3c'); W(x, '건전지 두 개', 250, 176, 460, 36, '#5a4a3c'); W(x, '물에 젖지 않게 하세요', 250, 262, 470, 32, '#a83a2e'); }), { f: 'wallb' }]];
  add('i_radio', redradio); add('i_radio_on', redradio);
  add('i_battery', () => [-1, 1].map(s => ['통', -.0005, s * .0085, .00525, .00530, .0415, B('aaa', 840, 1000, x => {      // 가로가 둘레, 위가 + 쪽
    const band = (c, Y, H) => { const g = x.createLinearGradient(0, 0, 840, 0); for (let i = 0; i <= 6; i++) g.addColorStop(i / 6, c[i % 2]); x.fillStyle = g; x.fillRect(0, Y, 840, H); }; band(['#b9bfc4', '#eef1f3'], 0, 1000); band(['#dd9a26', '#f6c04a'], 0, 290); F(x, '#b9402f', 0, 290, 840, 18); F(x, '#33363c', 0, 974, 840, 26);
    for (const a of [210, 630]) { W(x, '+', a, 84, 90, 120, '#3a2f28', 'center', 800); W(x, 'AAA', a, 206, 230, 100, '#3a2f28', 'center', 800); x.save(); x.translate(a, 620); x.rotate(-Math.PI / 2); W(x, '건전지', 0, -56, 540, 130, '#2f3a5a', 'center', 800); W(x, '1.5V  알카라인', 0, 62, 540, 58, '#5a5f66', 'center', 700); x.restore(); W(x, '-', a, 934, 90, 90, '#5a5f66', 'center', 800); }
  })]));
  add('i_bag', () => [[0, -.0730, .178, .150, .074, B('bagpic', 1050, 518, x => {      // 덮개의 그림: 별밤을 나는 종이비행기
    F(x, '#2f4680', 0, 0, 1050, 518); const rr = (a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); }; rr(8, 8, 1034, 502, 120); x.fillStyle = '#f6d25a'; x.fill(); rr(28, 28, 994, 462, 104); x.save(); x.clip(); const g = x.createLinearGradient(0, 0, 0, 518); g.addColorStop(0, '#2b6cb0'); g.addColorStop(.7, '#7cc0e0'); g.addColorStop(1, '#fbe3a0'); x.fillStyle = g; x.fillRect(0, 0, 1050, 518);
    const el = (c, a, b, r, q = r) => { x.fillStyle = c; x.beginPath(); x.ellipse(a, b, r, q, 0, 0, 7); x.fill(); }; el('#f3ead0', 850, 130, 62); el('#e2d3ae', 832, 112, 14); el('#e2d3ae', 870, 146, 10); for (const [a, b, r] of [[120, 90, 16], [240, 170, 10], [420, 80, 12], [620, 70, 9], [720, 200, 11], [950, 250, 10]]) { x.fillStyle = '#fff6c8'; x.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .42 : r, t = i * Math.PI / 5 - Math.PI / 2; x.lineTo(a + q * Math.cos(t), b + q * Math.sin(t)); } x.fill(); }
    for (const [a, b] of [[150, 430], [880, 420], [520, 470]]) { el('#ffffff', a, b, 90, 34); el('#ffffff', a + 60, b - 20, 60, 34); el('#ffffff', a - 50, b - 12, 48, 28); } const P = (c, ...L) => { x.fillStyle = c; x.strokeStyle = '#3a2f28'; x.lineWidth = 7; x.lineJoin = 'round'; x.beginPath(); L.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill(); x.stroke(); };
    P('#ffffff', [330, 330], [700, 140], [470, 300]); P('#e9e4d6', [470, 300], [700, 140], [560, 370]); P('#c4473a', [330, 330], [700, 140], [430, 290]); P('#cfc7b4', [470, 300], [560, 370], [485, 385]); x.setLineDash([18, 16]); x.strokeStyle = '#ffffff'; x.lineWidth = 7; x.beginPath(); x.moveTo(90, 300); x.bezierCurveTo(160, 220, 220, 400, 320, 345); x.stroke(); x.restore(); W(x, '씩씩한 어린이', 525, 440, 700, 84, '#c4362c', 'center', 800, "Gaegu");
  })], ['종이', 0, .0532, .150, .086, .046, B('bagname', 520, 280, x => { F(x, '#f6f1e2', 0, 0, 520, 280); W(x, '학년    반', 260, 70, 460, 52, '#4a5a7a', 'center', 700); F(x, '#4a5a7a', 40, 118, 440, 4); W(x, '이름', 90, 190, 120, 52, '#4a5a7a', 'center', 700); F(x, '#4a5a7a', 160, 226, 320, 4); }), { f: 'wallb' }]]);
  window.pieces = (o, L) => L.filter(q => { if (!PUT[q[0]]) return true; o.add(PUT[q[0]](...q.slice(1))); });
  /** 창밖. 그림과 빛은 view.js */
  PUT.밖 = (x, y, z, w, h, san = 0, side, big) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), outlook(san, x, w, h, big)); o.rotation.set(Math.PI / 2, 0, side ? Math.PI / 2 : 0, 'ZXY'); o.position.set(x, y, z); return o; };
  for (const n in WIN) add(n, () => winView(n));
  const G = (n, ...L) => add(n, () => [['유리들', L]]);
  add('w_gyomun', () => [0, 1, 2, 3].map(k => ['공', -1.9 + k * .30, 1.78, .685, .118]));
  G('w_binso', [3.42, 1.26, .90, .58, 1.36], [4.16, 1.26, .90, .58, 1.36]);
  G('w_hwajang', [2.36, 1.168, 1.28, .44, .72], [3.475, 1.70, 1.54, 1.0, .90], [4.525, 1.70, 1.54, 1.0, .90], [-1.65, 1.703, 1.02, .55, 1.95], [-1.05, 1.703, 1.02, .55, 1.95], [-4.667, 1.70, 1.25, .71, 1.34], [-3.9, 1.70, 1.25, .71, 1.34], [-3.133, 1.70, 1.25, .71, 1.34], ...[-4.667, -3.9, -3.133].map(x => [x, 1.70, 2.15, .71, .35]));
  G('w_ipgwan', [-1.475, 1.61, 1.485, 1.47, 1.05]);
  G('w_lobby', [-3.925, 1.724, 1.02, .79, 1.95], [-3.075, 1.724, 1.02, .79, 1.95]);
  G('w_jrye', [1.975, 1.70, 1.05, .90, 2.0], [1.025, 1.70, 1.60, .90, .92]);
  G('w_sugol', [-.735, 1.69, 1.49, .53, 1.02], [.735, 1.69, 1.49, .53, 1.02]);
  add('w_bongan', () => Array.from({ length: 55 }, (_, k) => [k / 5 | 0, k % 5]).filter(([i, j]) => i != 6 || j != 2).map(([i, j]) => [-2.35 + i * .47, 1.388, .42 + j * .42, .42, .335]).reduce((a, q) => (a[0][1].push(q), a), [['유리들', []]]));
  for (const n of ['w_e06', 'w_e86', 'w_e97']) add(n, () => [['유리들', [[-3.05, 1.066, .73, .30, .46]], 2]]);      // 화장대 거울
  for (const n of ['w_gyeot', 'w_final']) add(n, () => [['유리들', [[1.45, 1.530, 1.55, .42, .30]], 3]]);      // 액자
  for (const [n, x, y, z, r] of [['w_gyeot', .95, 1.512, 1.85, .122], ['w_final', .95, 1.512, 1.85, .122], ['w_jinryo', 2.25, 1.532, 1.85, .146], ['i_clock', 0, -.046, 0, .130]]) add(n, () => [['유리들', [[x, y, z, r * 2, r * 2]], 4]]);      // 벽시계
  add('i_portrait', () => [['유리들', [[0, -.0095, .31, .396, .536]], 3]]); add('i_ilwonaek', () => [['유리들', [[0, -.0168, 0, .28, .28]], 3]]);      // 영정과 일원상
  add('w_gyomun', () => [['유리들', [...Array.from({ length: 27 }, (_, k) => [-10.3 + (k / 3 | 0) * .95, 4.412, .75 + k % 3, .62, .52]), [3.2, 2.062, 1.25, .8, .6], [6.6, 2.062, 1.25, .8, .6]], 1]]);      // 교실과 가게의 창
  /** 어머니 칸의 유리문 */
  window.shutCell = () => { const o = glass(.47, 1.388, 1.26, .42, .335); scene.add(o); tmp.push(() => scene.remove(o)); };
  /** 물건 놓기: 같은 물건끼리 한 번에 그림 */
  window.stock = (o, name) => { const by = {}; for (const q of GOODS[name]()) (by[q[0]] ??= []).push(q); const M = new THREE.Matrix4(); for (const k in by) { const [g, m, gi] = drink(k); for (const [a, b] of [[g, m], [gi, INK]]) { const I = new THREE.InstancedMesh(a, b, by[k].length); by[k].forEach(([, x, y, z, s], i) => I.setMatrixAt(i, M.makeScale(s, s, s).setPosition(x, y, z))); I.frustumCulled = false; o.add(I); } } };
})();
