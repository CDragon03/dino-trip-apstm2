// 다녀왔습니다: 눈앞에 펴 보는 서류와 전화 화면. 서식의 칸은 실제 서식을 따르고, 기관의 도장과 상표는 그리지 않음
const h_ = (c, ...k) => { const e = el('div', c); e.append(...k.flat().filter(Boolean).map(x => typeof x == 'string' ? el('span', '', x) : x)); return e; };
const hw = (t, c = '') => el('i', 'hw ' + c, t), raw_ = (t, c = '') => { const e = document.createElement('span'); e.className = c; e.dataset.raw = ''; e.textContent = t; return e; };
/** 서식 이름. 다른 언어로 볼 때는 우리말 이름을 작게 함께 적음 */
const hd = (t, c = '') => h_('ttl ' + c, LANG != 'ko' && raw_(t, 'ko'), el('b', '', t));
/** 칸으로 된 표. 한 줄은 [이름, 값, 이름, 값 ..]. 값이 모자라면 끝 칸이 넓어짐 */
function tb(rows, n = 4, c = '') {
  const t = el('table', 'tb ' + c); for (const r of rows) { const w = el('tr'); r.forEach((v, i) => { const d = el(i % 2 ? 'td' : 'th'); if (Array.isArray(v)) d.append(...v); else d.append(typeof v == 'string' ? tr(v) : v); if (i == r.length - 1 && r.length < n) d.colSpan = n - r.length + 1; w.append(d); }); t.append(w); } return t;
}
const box_ = (on, t) => h_('ck' + (on ? ' on' : ''), t), pick_ = (a, i) => a.map((t, k) => box_(k == i, t));
const EX = () => el('small', 'ex', '게임을 위해 만든 견본입니다. 실제 서류가 아닙니다.');
const NAME7 = '한정임', RRN = '53****-2******', DIED = '2025년 10월 18일 ○○시 ○○분';
/** 성남시의료원과 성남시장례식장이 e하늘에 올린 값(3_문서/서류_고증.md 6절). 도우미만 전국 자료의 가운데 값. 정산서의 줄은 관리비만 빼고 모두 여기에 있어야 함 */
const PRICE = [['작은 빈소', '하루', 360000], ['큰 빈소', '하루', 780000], ['안치실', '하루', 60000], ['입관실', '한 번', 300000], ['꽃 장식', '제단', 680000], ['수의', '한 벌', 290000], ['관', '오동나무', 250000], ['차', '한 대', 400000], ['도우미', '한 사람 하루', 75000], ['국', '50인분', 200000], ['밥', '50인분', 50000], ['반찬', '3kg', 105000]];
const raw_td = t => { const e = document.createElement('td'); e.className = 'n'; e.dataset.raw = ''; e.textContent = t; return e; };
const face_ = (i, c = '') => { const m = el('img', c); m.src = PHOTO[i]; m.alt = ''; return m; };
const won = n => n.toLocaleString('en-US');
/** 값이 적힌 줄. [이름, 셈, 값] */
const rowsum = (L, c = '') => h_('sumt ' + c, L.map(([a, b, v, k]) => h_('r ' + (k || ''), el('span', '', a), el('em', '', b || ''), typeof v == 'number' ? raw_(won(v), 'n') : el('span', 'n', v || ''))));

const DOC = {
  cert(home) {      // 의료법 시행규칙 별지 제6호서식. 제목은 두 서류가 함께 씀
    return h_('pp a4 cert', hd('사망진단서(시체검안서)'), tb([['등록번호', '', '연번호', raw_('******')]], 4, 'gray'), tb([
      ['① 성명', NAME7, '② 성별', pick_(['남', '여'], 1)], ['③ 주민등록번호', raw_(RRN), '⑤ 직업', '주부'], ['⑥ 주소', raw_('○○○○ ○○○○')],
      ['⑦ 발병 일시', '알 수 없음'], ['⑧ 사망 일시', el('b', '', DIED)], ['⑨ 사망 장소', pick_(['주택', '의료기관', '사회복지시설', '병원 이송 중', '기타'], home ? 0 : 1)],
      ['⑩ 사망의 원인', h_('cause', [['(가)', '직접 사인'], ['(나)', '(가)의 원인'], ['(다)', '(나)의 원인'], ['(라)', '(다)의 원인']].map(([a, b], i) => h_('r', raw_({ ko: a, ja: '(' + 'アイウエ'[i] + ')', tw: '(' + '甲乙丙丁'[i] + ')', hk: '(' + '甲乙丙丁'[i] + ')', th: String(i + 1) }[LANG] || '(' + 'abcd'[i] + ')'), el('span', '', b), raw_(i < 2 ? '○○○○' : ''))))], ['⑪ 사망의 종류', pick_(['병사', '외인사', '기타 및 불상'], 0)]]),
      el('p', 'say', home ? '의료법에 따라 위와 같이 검안합니다.' : '의료법에 따라 위와 같이 진단합니다.'), h_('sg', el('span', '', '2025년 10월 18일'), '의료기관 명칭', raw_('○○○○')), h_('sg', '의사', hw('서명', 'sign'), el('small', '', '(서명 또는 인)')), h_('band', el('b', '', '유의 사항'), el('p', '', '사망신고는 한 달 안에 하여야 하며, 늦으면 과태료가 나옵니다.')), EX());
  },
  report() {        // 가족관계등록 양식 제19호. 고르는 칸은 숫자에 동그라미
    const nu = (L, i) => L.map((t, k) => h_('nu' + (k == i ? ' on' : ''), raw_(String(k + 1)), el('span', '', t)));
    return h_('pp a4 myeong', hd('사망신고서'), el('p', 'dt r', '2025년 11월 14일'), tb([
      [el('b', '', '① 사망자')], ['성명', hw(NAME7), '성별', nu(['남', '여'], 1)], ['주민등록번호', raw_(RRN, 'hw')], ['등록기준지', raw_('○○○○', 'hw')], ['주소', raw_('○○○○', 'hw')],
      ['사망 일시', hw(DIED)], ['사망 장소', nu(['주택', '의료기관', '사회복지시설'], J().at ? 0 : 1)],
      [el('b', '', '③ 신고인')], ['성명', hw('해인'), '서명', hw('해인', 'sign')], ['자격', nu(['동거 친족', '비동거 친족', '동거자', '기타'], 1)], ['관계', hw('아들', 'big')], ['전화', raw_('010-****-****', 'hw')]]),
      el('p', 'say s', '붙이는 서류: 진단서나 검안서 한 통'), EX());
  },
  burn() {          // 장사법 시행규칙 별지 제14호서식
    const at = ['2025년 10월 20일', '2025년 10월 20일', '2025년 10월 21일'][J().day];
    return h_('pp a4 myeong', h_('kinds', pick_(['시신', '죽은 태아', '개장유골'], 0)), hd('매장ㆍ화장ㆍ봉안ㆍ자연장 증명서', 'sm'), tb([[el('b', '', '사망자')], ['성명', NAME7, '나이', '72세'], ['사망 장소', J().at ? '주택' : '의료기관', '사망 연월일', '2025년 10월 18일'], ['화장시설', raw_('○○○○')], ['화장 일시', at], [el('b', '', '신청인')], ['성명', '해인', '사망자와의 관계', '아들']]), el('p', 'say', '위와 같이 화장을 하였음을 증명합니다.'), el('p', 'dt r', at), h_('sg', el('b', '', '화장시설 관리인'), h_('seal', '예시')), EX());
  },
  safe() {          // 안심상속은 서비스 이름이고 서식의 제목은 이것
    return h_('pp a4', hd('재산조회 통합처리 신청서'), tb([['신청인', hw('해인'), '대상자와의 관계', pick_(['배우자', '자녀', '부모'], 1)], ['재산조회 대상자', hw(NAME7), '사망일', hw('2025년 10월 18일')], ['휴대전화', h_('two2', raw_('010-****-****', 'hw'), el('small', '', '상조에 들었는지 알아보려면 적습니다'))]]),
      tb([['금융거래', box_(1, '금융기관 전체')], ['국세', box_(1, '체납액, 미납 세금, 환급금')], ['4대사회보험료', box_(1, '체납액, 미납 보험료, 환급금')], ['연금', box_(1, '연금 전체')], ['공제회', box_(1, '공제회 전체')], ['토지', box_(1, '토지 소유 현황')], ['건축물', box_(1, '건축물 소유 현황')], ['지방세', box_(1, '체납 내역, 미납 세금, 환급금')], ['자동차ㆍ어선', [box_(1, '자동차'), box_(1, '어선')]]], 2, 'left'),
      h_('sg', '신청인', hw('해인', 'sign'), el('small', '', '(서명 또는 인)')), EX());
  },
  family() {        // 돌아가신 분은 이름 옆에 네모로 '사망'
    const R = [['본인', '○해인', '1979년 03월 05일', '남', '○○'], 0, ['부', '○○○', '****', '남', '○○'], ['모', NAME7, '1953년 **월 **일', '여', '淸州', 1]];
    return h_('pp a4 fam', hd('가족관계증명서'), tb([['등록기준지', raw_('○○○○ ○○○○')]]), h_('ft h', '구분', '성명', '출생연월일', '성별', '본'), R.map(r => r ? h_('ft' + (r[5] ? ' gone' : ''), r[0], r[5] ? h_('nm', el('span', '', r[1]), el('b', 'dead', '사망')) : r[1], r[2], r[3], raw_(r[4])) : el('b', 'gs', '가족사항')), el('p', 'say', '위 가족관계증명서는 가족관계등록부의 기록사항과 틀림없음을 증명합니다.'), EX());
  },
  price() {
    return h_('pp board', hd('장례식장 가격표'), rowsum([['항목', '기준', '값', 'h'], ...PRICE]), el('small', 'ex', '성남시 장례식장 두 곳의 공개 가격을 참고했습니다. 도우미는 전국 자료의 가운데 값입니다. 장례식장마다 다릅니다.'));
  },
  deal() {
    const o = (t, c) => h_('dl', el('span', '', t), el('em', c ? 'y' : '', c ? '포함' : '별도'));
    return h_('pp a4 deal', hd('상조 계약서'), tb([['계약자', NAME7, '달마다', raw_('30,000')], ['횟수', '120회', '총금액', raw_('3,600,000')]]), h_('dls', o('장례지도사 한 사람, 사흘', 1), o('도우미 두 사람, 이틀', 1), o('수의와 관', 1), o('상복', 1), o('운구차', 1), o('빈소 빌리는 값'), o('손님 음식값'), o('화장장 사용료'), o('모시는 곳')), el('p', 'say s', '소비자피해보상: 낸 돈의 절반은 은행이나 공제조합에 맡겨 둡니다.'), el('p', 'say s', '계약서를 받은 날부터 14일 안에는 철회할 수 있습니다.'), h_('sg', '계약자', el('span', '', NAME7), h_('seal r', raw_('韓'))), EX());
  },
  bill() {          // 장사법 시행규칙 별지 제20호의2서식, 장례식장용. 날수는 24시간을 하루로 셈
    const j = J(), no = j.hall == 2, in_ = j.sang == 0, d = [2, 2, 3][j.day], room = j.hall ? 780000 : 360000;
    const T = [
      ['장례식장 임대료', !no && ['빈소', room, trf('{0}일', d), room * d], ['안치실', 60000, trf('{0}일', d), 60000 * d], ['입관실', 300000, '1', 300000]],
      ['수수료', !no && ['도우미', 75000, '4', 300000, 1]],
      ['장례용품', ['수의', 290000, '1', 290000, 1], ['관', 250000, '1', 250000, 1]],
      ['장의차량', ['차', 400000, '1', 400000, 1]],
      ['기타', !no && ['꽃 장식', 680000, '1', 680000], !no && ['국', 200000, '4', 800000], !no && ['밥', 50000, '4', 200000], !no && ['반찬', 105000, '9', 945000], ['관리비', 150000, '1', 150000, 0, 1]],
    ].map(([g, ...L]) => [g, L.filter(Boolean)]).filter(q => q[1].length), s = T.flatMap(q => q[1]).reduce((a, r) => a + (r[4] && in_ ? 0 : r[3]), 0), w = el('table', 'tb its'), row = (...k) => { const e = el('tr'); e.append(...k); w.append(e); return e; };
    row(el('th', '', '묶음'), ...['항목', '단가', '수량', '금액'].map(k => el('th', '', k)));
    for (const [g, L] of T) L.forEach((q, i) => { const h = el('th', '', g); h.rowSpan = L.length; const inc = q[4] && in_, e = row(...(i ? [] : [h]), el('td', '', q[0]), raw_td(inc ? '' : won(q[1])), raw_td(q[2]), inc ? el('td', 'n', '포함') : raw_td(won(q[3]))); if (q[5]) e.className = 'odd'; });
    return h_('pp slip bill', hd('거래명세서'), tb([['고인 성명', NAME7, '상주 성명', '해인'], ['거래연월일', ['2025년 10월 20일', '2025년 10월 20일', '2025년 10월 21일'][j.day], '공급가격', el('b', '', won(s))]]), w, el('small', 'ex', '값은 성남시 장례식장의 공개 가격을 참고한 예시입니다. 장례식장마다 다릅니다.'));
  },
  card() { return h_('pp idc', h_('top', el('b', '', '상조 회원증')), h_('bd', el('b', 'nm', NAME7), h_('two2', el('small', '', '증서번호'), raw_('****-****-0418')), el('span', '', '매달 삼만 원, 십 년'), el('small', '', '일이 생기면 가장 먼저 전화해 주십시오. 24시간')), h_('bar_')); },
  /** 연명의료결정법 시행규칙 별지 제6호서식(2019년 3월 개정). dad 면 아버지 것 */
  will(dad) {
    const nm = dad ? '윤태식' : NAME7, day = '2019년 4월 17일', sg = () => hw(nm, 'sign tiny'), chk = L => h_('kgrid one', L.map(t => box_(1, t)));
    return h_('pp a4 will', hd('사전연명의료의향서'), tb([['등록번호', raw_('****-2019-***')]], 2, 'gray'), tb([
      ['작성자', nm], ['주민등록번호', raw_(dad ? '******-1******' : RRN)], ['호스피스 이용', pick_(['이용 의향이 있음', '이용 의향이 없음'], 0)],
      ['설명 사항', chk(['연명의료의 시행 방법과 중단 등 결정', '호스피스의 선택과 이용', '의향서의 효력과 효력 상실', '작성, 등록, 보관과 통보', '변경과 철회', '기록의 이관'])],
      ['설명 확인', h_('two2', el('span', '', '위의 사항을 설명받고 이해했습니다.'), sg())], ['사망 전 열람 허용', pick_(['열람 가능', '열람 거부', '그 밖의 의견'], 0)]]),
      el('p', 'say s', '본인은 위와 같은 내용을 직접 작성했으며, 임종과정에 있다는 의학적 판단을 받은 경우 연명의료를 시행하지 않거나 중단하는 것에 동의합니다.'), h_('sg', el('span', '', day), '작성자', sg()), EX());
  },
  id() { return h_('pp idc id', h_('l', el('b', '', '주민등록증'), h_('nm', NAME7), raw_(RRN), raw_('○○○○ ○○○○'), el('small', '', '견본')), face_(1)); },
  guest() { const L = ['시장 채소 가게', '옛 공장 김씨', '옛 공장 박씨', '옆집 할머니', '해준 회사', '통장님', '박정순', '생선 가게', '부녀회']; return h_('pp book', h_('pg', el('b', 'cap', '조문록'), L.slice(0, 4).map((t, i) => hw(t, 'w' + i))), h_('pg', L.slice(4).map((t, i) => hw(t, 'w' + (i + 2) % 5)))); },
  env() { return h_('pp env2', h_('ev', raw_('賻儀', 'han'), el('small', '', '부의')), h_('ev b', hw('박정순', 'v'), hw('늘 반찬 잘 먹었습니다.', 'sm'))); },
  pills() { return h_('pp slip rx', hd('내복약'), h_('nm', trf('{0} 님', NAME7)), tb([['먹는 법', '하루 세 번, 밥 먹고 삼십 분 뒤'], ['조제일', h_('two2', raw_('2025-10-02'), el('small', '', '28일분'))], ['조제약사', raw_('○○○')], ['약국', raw_('○○ (○○○○ ○○○○)')]], 2), h_('strip', [['17일', '아침', 1], ['17일', '점심', 1], ['17일', '저녁', 1], ['18일', '아침', 0], ['18일', '점심', 0]].map(([a, b, x]) => h_('pk' + (x ? ' x' : ''), el('b', '', a), el('span', '', b), h_('pl', h_('q'), h_('q r'), h_('q s')))))); },
  num() { return h_('pp slip num', el('span', '', '번호표'), raw_('31', 'big'), el('span', '', '기다리는 사람 2명'), el('p', '', '가족관계 신고'), raw_('2025-11-14')); },
  pawn() {          // 전당포영업법 시행규칙 별지 제1호서식(1996년 4월 개정). 찾을 때 돌려주는 종이라, 남아 있으면 찾지 못한 것
    return h_('pp slip pawn', hd('전당표'), tb([['전당물대장번호', hw('제 ***호'), '성명', raw_('○○○', 'hw')], ['계약연월일', hw('1997년 12월'), '유전기간', hw('1998년 6월')], ['대부금', raw_('**,***', 'hw'), '1개월 이자', raw_('*,***', 'hw')], ['전당물 품목 및 수량 특징', hw('손목시계, 계 1점')]]),
      h_('iz', el('b', '', '이자불입'), h_('izl', [1, 2, 3, 4, 5, 6].map(k => h_('r', el('span', '', trf('{0}회', k)), el('span', '', '불입'), el('i'), el('span', '', '연기'), el('i'))))), h_('sg', '전당포주', h_('seal', '예시')), tb([['비고', '']], 2));
  },
  apply() { return h_('pp a4 crease', hd('입학원서'), h_('ap', h_('phb', '사진'), tb([['성명', hw('해인')], ['지원 학과', hw('회화과')], ['생년월일', hw('1979년 3월 5일')]], 2)), tb([['출신 학교', raw_('○○', 'hw')], ['보호자', hw('아버지')], ['주소', raw_('○○○○ ○○○○', 'hw')], ['전화', raw_('***-****', 'hw')]], 2), el('p', 'say', '위와 같이 입학하고자 원서를 냅니다.'), h_('sg', hw('1997년 12월 22일'), '지원자', hw('해인', 'sign'), el('small', '', '(서명 또는 인)')), el('p', 'to', '○○대학교 총장 귀하'), EX()); },
  bank() {
    const L = [['2006.04.03', 30000, 30000], ['2006.05.02', 30000, 60000], ['2006.06.01', 30000, 90000], ['2006.07.03', 30000, 120000], null, ['2025.08.01', 30000, 6990000], ['2025.09.01', 30000, 7020000], ['2025.10.01', 30000, 7050000]];
    return h_('pp pass', h_('ft h', '날짜', '찾은 돈', '맡긴 돈', '남은 돈', '적요'), L.map(r => r ? h_('ft', raw_(r[0]), raw_(''), raw_(won(r[1])), raw_(won(r[2])), hw('해인 몫')) : h_('ft gap', raw_('⋮'))));
  },
  note() { return h_('pp memo', h_('lbl', hw('애 아버지 약')), h_('ln2', [['아침 7시', '세 알'], ['낮 12시', '한 알'], ['저녁 7시', '두 알'], ['자기 전', '반 알']].map(([a, b]) => h_('r', hw(a), hw(b), hw('○', 'o')))), hw('거르면 손이 더 떨림.', 'sm')); },
  names(a) { return h_('pp memo names', h_('lbl', a.on === undefined ? hw(a.t) : el('b', '', a.t)), h_('ln2', a.L.map((t, i) => h_('r' + (i === a.on ? ' on' : ''), a.on === undefined ? hw(t) : el('span', '', t))), a.add && h_('r add', hw(a.add)))); },
  ledger(L) { return h_('pp ledg', h_('hd', '날짜', '적은 것', '나간 돈'), L.map(([a, t, n]) => h_('r', hw(a), hw(t), hw(n || '')))); },
  cal() {
    const g = h_('days'); for (const d of ['일', '월', '화', '수', '목', '금', '토']) g.append(el('b', '', d)); for (let i = 0; i < 3; i++) g.append(el('span')); for (let d = 1; d <= 31; d++) { const c = h_({ 11: 'c x', 18: 'c x', 25: 'c o' }[d] || ((d + 2) % 7 == 0 || d == 1 || d == 3 || d == 9 ? 'sun' : ''), raw_(String(d))); if (d == 11) c.append(hw('돈', 'del')); g.append(c); }
    return h_('pp cal', h_('top', raw_('1986', 'y'), raw_('10', 'mo')), g);
  },
  phoneb() { return h_('pp pb', [['해인', '010 **** ****'], ['해준', '010 **** ****'], ['땡감 색시', '010 **** ****']].map(([a, b]) => h_('pg', hw(a, 'big'), raw_(b, 'hw')))); },
  memo() { return h_('pp slip iou', hw('외상', 'big'), ['콩나물', '두부', '간장'].map(t => hw(t)), h_('red')); },
  resv() { return phone_('smart', scr.note('화장 예약', [['고인', NAME7], ['날짜', ['10월 20일 아침', '10월 20일 늦은 오후', '10월 21일 아침'][J().day]], ['가져갈 것', '사망진단서나 시체검안서, 신분증']], '예약되었습니다')); },
  chat(a) { return phone_('smart', scr.chat(a.who, a.L, a.no)); },
  alim(a) { return phone_('smart', scr.note(a.t, a.R, a.f, a.who)); },
  obit(a) { return phone_('smart', scr.obit(a)); },
  miss() { return phone_('flip', scr.miss()); },
};

// ---------- 전화 ----------
/** kind: smart 지금 전화, flip 2006년 접는 전화, desk 집 전화, dial 1986년 다이얼 전화 */
/** 집 전화 그림: 흰 몸, 푸른 화면, 검은 타원 단추. 수화기를 들어 옆에 두었고 꼬인 줄로 이어짐 */
const desk_ = () => {
  const K = '1 2 3 4 5 6 7 8 9 * 0 #'.split(' '), at = t => { const u = 1 - t, P = [[37, 236], [30, 292], [96, 296], [98, 246]]; return [0, 1].map(k => u ** 3 * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t ** 3 * P[3][k]); };
  let c = ''; const n = 26 * 12; for (let i = 0; i <= n; i++) { const t = i / n, [x, y] = at(t), [a, b] = at(Math.min(1, t + .004)), [p, q] = at(Math.max(0, t - .004)), l = Math.hypot(a - p, b - q) || 1, w = i / 12 * Math.PI * 2, r = 5.2 * Math.min(1, t * 12, (1 - t) * 12); c += (i ? 'L' : 'M') + (x + (-(b - q) / l * Math.sin(w) + (a - p) / l * Math.cos(w) * .55) * r).toFixed(1) + ' ' + (y + ((a - p) / l * Math.sin(w) + (b - q) / l * Math.cos(w) * .55) * r).toFixed(1); }
  const ov = (x, y, a, b) => `<ellipse cx="${x}" cy="${y + 1.6}" rx="${a}" ry="${b}" fill="#0004"/><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#dkK)"/><ellipse cx="${x}" cy="${y - b * .42}" rx="${a * .68}" ry="${b * .3}" fill="#fff" opacity=".10"/>`;
  return `<svg viewBox="0 0 262 304" aria-hidden="true"><defs><linearGradient id="dkW" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fdfdfb"/><stop offset=".7" stop-color="#eeede8"/><stop offset="1" stop-color="#d9d7d0"/></linearGradient><linearGradient id="dkH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2e0da"/><stop offset=".3" stop-color="#fefefc"/><stop offset=".75" stop-color="#f1f0ec"/><stop offset="1" stop-color="#cfcdc6"/></linearGradient><linearGradient id="dkK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b4c53"/><stop offset="1" stop-color="#26272b"/></linearGradient></defs>
<rect x="78" y="14" width="178" height="240" rx="17" fill="#c4c2ba"/><rect x="78" y="10" width="178" height="238" rx="17" fill="url(#dkW)" stroke="#a9a79f" stroke-width="1"/>
<rect x="87" y="26" width="36" height="58" rx="13" fill="#cfcdc6"/><rect x="87" y="28.5" width="36" height="55" rx="13" fill="#dfddd7"/><rect x="87" y="170" width="36" height="58" rx="13" fill="#cfcdc6"/><rect x="87" y="172.500" width="36" height="55" rx="13" fill="#dfddd7"/><rect x="99" y="92" width="12" height="9" rx="3" fill="#fbfbf8" stroke="#a9a79f" stroke-width=".8"/>
<rect x="134" y="22" width="112" height="54" rx="6" fill="#dddcd7"/><rect x="138" y="26" width="104" height="46" rx="3" fill="#a9d4f7" stroke="#6d8ea8" stroke-width=".8"/>
${ov(150, 92, 13, 6)}${ov(150, 107, 13, 6)}${ov(230, 92, 13, 6)}${ov(230, 107, 13, 6)}<circle cx="190" cy="100.500" r="15" fill="#0003"/><circle cx="190" cy="99" r="15" fill="url(#dkK)"/><circle cx="190" cy="99" r="6" fill="#5d5e66"/>
${K.map((k, i) => { const x = 153 + i % 3 * 37, y = 131 + (i / 3 | 0) * 24.5; return ov(x, y, 14.500, 10) + `<text x="${x}" y="${y + (k == '*' ? 10 : 5.500)}" text-anchor="middle" font-size="${k == '*' ? 21 : 15.500}" font-weight="600" fill="#fff" font-family="Helvetica,Arial,sans-serif">${k}</text>`; }).join('')}
${ov(153, 231, 11, 5)}${ov(190, 230, 9, 9)}${ov(227, 231, 11, 5)}<path d="M186 228h3l4-3v10l-4-3h-3z" fill="#fff"/>
<path d="${c}" fill="none" stroke="#26262b" stroke-width="2.300" stroke-linejoin="round"/>
<g transform="rotate(-5 36 130)"><path d="M14 34Q14 16 36 16T60 34V66Q60 78 56 88Q53 98 53 130T56 172Q60 182 60 194V226Q60 244 37 244T14 226V194Q14 182 17 172Q19 160 19 130T17 88Q14 78 14 66Z" fill="#0003" transform="translate(2 4)"/><path d="M14 34Q14 16 36 16T60 34V66Q60 78 56 88Q53 98 53 130T56 172Q60 182 60 194V226Q60 244 37 244T14 226V194Q14 182 17 172Q19 160 19 130T17 88Q14 78 14 66Z" fill="url(#dkH)" stroke="#a9a79f" stroke-width="1"/>
<path d="M27 36Q31 27 40 27" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/></g></svg>`;
};
function phone_(kind, s) {
  if (kind == 'smart') return h_('ph smart', h_('scr', h_('st', raw_(clock_()), h_('bt')), s, h_('home')), h_('cam_'));
  if (kind == 'flip') return h_('ph flip', h_('up', h_('ear'), h_('scr', s)), h_('dn', h_('knob', h_('ok')), h_('kpad', '1 2 3 4 5 6 7 8 9 * 0 #'.split(' ').map(k => raw_(k)))));
  if (kind == 'desk') { const e = h_('ph desk'); e.innerHTML = desk_(); e.append(h_('lcd', s)); return e; }
  return h_('ph dial', h_('hset'), h_('bd', h_('disc', ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, i) => { const q = raw_(String(n)); q.style.setProperty('--a', i * 29 - 60 + 'deg'); return q; }), h_('mid'))), s);
}
let CLK = '';       // 전화 위쪽에 적힐 시각. 장면마다 정함
const clock_ = () => CLK || '10:24';
const ic_ = d => { const s = el('span', 'ic'); s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`; return s; };
const IC = { hang: 'M3 14c5-5 13-5 18 0l-2.5 3-4-1.6v-2.7a10 10 0 0 0-5 0v2.7l-4 1.6z', mute: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4M4 4l16 16', spk: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11', key: 'M6 6h.1M12 6h.1M18 6h.1M6 12h.1M12 12h.1M18 12h.1M6 18h.1M12 18h.1M18 18h.1', play: 'M8 5v14l11-7z' };
const scr = {
  /** 거는 중, 통화 중, 걸려 온 전화 */
  call(who, st) { const t = raw_('', 'tm'); return h_('call', h_('av', raw_(who ? tr(who)[0] : '')), el('b', 'who', who || ''), el('span', 'sub', st), t, h_('btn3', ...[['mute', '소리 끔'], ['key', '번호판'], ['spk', '스피커']].map(([k, n]) => h_('b3', ic_(IC[k]), el('small', '', n)))), h_('hang', ic_(IC.hang))); },
  ring(who) { return h_('call ring', h_('av', raw_(tr(who)[0])), el('b', 'who', who), el('span', 'sub', '전화가 왔습니다'), h_('two', h_('hang g', ic_(IC.hang)), h_('hang', ic_(IC.hang)))); },
  /** 문자 주고받기. L: [나 1 아니면 0, 글, 시각] */
  chat(who, L, no) { const at = L.at(-1)[2]; if (/^\d\d:\d\d$/.test(at)) CLK = at; return h_('chat', h_('hdr', raw_('‹'), el('b', '', who)), h_('msgs', L.map(([me, t, a]) => h_('msg_' + (me ? ' me' : ''), el('p', '', t), a && raw_(a, 'at')))), h_('inp', el('span', '', no || '메시지 쓰기'))); },
  /** 알림 메시지 한 장 */
  note(t, R, f, who) { return h_('chat al', h_('hdr', raw_('‹'), el('b', '', who || '알림')), h_('msgs', h_('card_', h_('cap', '알림이 도착했습니다'), el('b', '', t), R.map(([a, b]) => h_('r', el('small', '', a), el('span', '', b))), f && h_('go', f)))); },
  obit(a) { return h_('obit', h_('rb'), el('small', '', '부고'), h_('fr', face_(a.pic)), el('p', 'ob', ['고 한정임 님께서 10월 18일 별세하셨기에 삼가 알려 드립니다.', '고 한정임 연화심 님께서 10월 18일 별세하셨기에 삼가 알려 드립니다.', '고 한정임 집사님께서 10월 18일 별세하셨기에 삼가 알려 드립니다.', '고 한정임 안젤라 님께서 10월 18일 별세하셨기에 삼가 알려 드립니다.', '고 한정임 님께서 10월 18일 별세하셨기에 삼가 알려 드립니다.', '고 한정임 은선 님께서 10월 18일 별세하셨기에 삼가 알려 드립니다.'][RT_()]), a.R.map(([k, v]) => h_('r', el('small', '', k), el('span', '', v))), a.map && h_('map', h_('pin'))); },
  voice(who, when) { return h_('call vm', h_('av', raw_(tr(who)[0])), el('b', 'who', who), el('span', 'sub', when), h_('wave', ...Array.from({ length: 26 }, (_, i) => { const q = el('i'); q.style.setProperty('--h', 20 + 70 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .6)) + '%'); q.style.setProperty('--d', i * .07 + 's'); return q; })), h_('hang g pl', ic_(IC.play))); },
  miss() { return h_('fl', el('b', '', '부재중 전화'), raw_('11', 'n11'), ...['21:04', '21:03', '21:02', '21:01', '20:58'].map(t => h_('r', el('span', '', '엄마'), raw_(t))), h_('soft', '확인', '취소')); },
  lcd(t, s) { return h_('lc', el('b', '', t), el('small', '', s || '')); },
};
/** 통화하는 동안 대사 옆에 떠 있는 전화. 말하는 사람 이름을 따라 화면이 바뀜 */
const TEL = (() => {
  let e, kind, who, t0, tick, fix;
  const paint = (st, on) => {
    const s = kind == 'smart' ? scr.call(who, st) : kind == 'flip' ? h_('fl c', el('b', '', who || ''), el('span', '', st), raw_('', 'tm')) : kind == 'desk' ? scr.lcd(who || '', st) : h_('nil');
    e.replaceChildren(phone_(kind, s)); clearInterval(tick); if (on) { t0 = Date.now(); const T = e.querySelector('.tm'), f = () => { if (!T?.isConnected) return clearInterval(tick); const n = Math.floor((Date.now() - t0) / 1000); T.textContent = String(n / 60 | 0).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0'); }; f(); tick = setInterval(f, 1000); }
  };
  return {
    open(k, w, st) { TEL.close(); kind = k; who = w || ''; fix = !!w; e = el('div'); e.id = 'tel'; $('#stage').append(e); paint(st || '전화 거는 중', st == '통화 중'); },
    show(node) { TEL.close(); kind = ''; e = el('div'); e.id = 'tel'; e.append(node); $('#stage').append(e); },
    /** 상대가 말하기 시작하면 이름이 뜨고 통화 시간이 감 */
    say(n) { if (!e || !kind || !n || n == '해인' || n == '아버지') return; const m = n == '어머니' ? '엄마' : n; if (m == who && t0) return; if (!fix || m == who) { who = m; } if (t0 && fix) return; paint('통화 중', 1); },
    close() { clearInterval(tick); e?.remove(); e = null; kind = ''; t0 = 0; },
    get on() { return !!e; },
  };
})();
/** 서류나 문자를 들고 봄 */
const doc_ = (n, d, text, o = {}, a) => inspect({ n, doc: d, arg: a, text }, o);
