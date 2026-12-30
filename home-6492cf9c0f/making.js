// 다녀왔습니다: 제작기. 실제로 만든 과정과 참고한 자료, 확인하지 못한 것. 자료의 원본은 7장_장례절차_조사.md, 서류_고증.md
const MAKING = [
  { t: '만든 과정', s: '그림 한 장에서 장면 여든여섯 개가 되기까지', a: [
    ['디자인 그림에서 시작', '힉스필드로 인물과 옛집의 디자인 그림을 먼저 만들었습니다. 색과 비율, 분위기의 기준으로만 쓰고, 게임에 나오는 모습은 블렌더에서 새로 빚었습니다.', 'mk_face', '왼쪽은 디자인 그림, 오른쪽은 블렌더에서 빚은 얼굴'],
    ['얼굴을 여러 번 다시', '처음 얼굴은 어색했고, 옆에서 보면 머리가 가발 같았습니다. 이마와 귀, 뒷머리를 고치고 또 고쳤습니다.', 'mk_side', '옆모습을 고친 차례'],
    ['연필 선과 색', '잊은 기억은 연필 선으로만 남고, 곁에 앉으면 맞닿은 자리부터 색이 돌아옵니다. 가장 먼저 정한 그림이고, 이야기도 여기서 자랐습니다.', 'mk_room', '선만 남은 방, 번지는 색, 돌아온 방'],
    ['집 한 채를 시절마다', '집과 가구, 사람을 블렌더로 만들고 three.js로 화면에 그립니다. 같은 집이 1979년부터 지금까지 벽지와 물건, 마당의 나무를 바꿔 가며 늙습니다.'],
    ['창밖과 빛', '창은 벽을 실제로 뚫어 냈습니다. 창밖에서는 구름이 흐르고 이따금 새가 지나가며, 때와 철에 따라 방에 드는 볕이 달라집니다. 볕이 깊이 드는 창에서는 빛줄기 속에 먼지가 떠다닙니다.', 'mk_win', '아침, 저녁, 눈 오는 날의 창'],
    ['함께 낡아 가는 물건', '같은 선풍기를 1987년과 2025년에 놓고, 뒤의 것에는 철망의 먼지와 녹을 더했습니다. 벽지는 이음새가 들뜨고, 아버지의 작업화는 한쪽 밑창만 닳았습니다. 오래 살았다고 적는 대신 물건에 남겼습니다.', 'mk_fan', '같은 선풍기, 1987년과 2025년'],
    ['구르고 날리고 흔들리는 것', '구슬과 감과 공이 구르고, 낙엽은 밟으면 날리고, 빨래는 바람에 흔들리고, 눈에는 발자국이 남습니다. 이 게임에 맞춰 작은 물리를 직접 짰습니다.'],
    ['벽에 닿는 머리', '사람의 머리가 벽이나 가구를 뚫고 보이는 곳이 있었습니다. 블렌더에서 만든 장소마다 벽과 가구가 차지한 자리를 5센티미터 칸으로 계산해 두고, 게임이 그 자리에 머리와 어깨가 닿으면 밀어냅니다.'],
    ['말 대신 물건', '병원부터 화장장까지는 슬프다고 적는 대신 물건을 놓았습니다. 봉투에 담긴 신발, 토요일마다 울리는 알람, 자판기에서 뽑은 세 잔. 앞에 나온 것이 뒤에서 다른 뜻으로 돌아옵니다.'],
    ['중환자실을 따로 짓기', '처음에는 일반 병실에 기계만 더했습니다. 새벽 장면에서 정작 화면과 어머니가 보이지 않아 공간을 새로 지었습니다. 병상 셋과 간호사실, 유리문 바깥의 면회 대기 공간이 있습니다. 저녁과 새벽의 병상은 서로 다릅니다. 해인은 이름을 적고 안에 들어선 뒤부터 나올 때까지만 마스크와 장갑과 가족 출입증을 하고, 가려진 표정은 눈길과 멈춘 손에 맡겼습니다. 대사는 그대로 두었습니다.', 'mk_icu', '같은 순간의 고치기 전과 고친 뒤'],
    ['나중에 보탠 장면', '두 분만의 봄나들이, 스무 살의 어머니, 퇴근길, 저녁 일곱 시의 중환자실, 외투 깃을 여며 드리는 아침, 두 손을 잡고 함께 일어서는 추석은 나중에 보태거나 고친 장면입니다. 설명하는 말을 줄이고 눈길과 손으로 보이게 했습니다.'],
    ['서류와 전화', '사망진단서, 사망신고서, 가격표, 부고, 휴대전화 화면은 실제 서식의 칸과 차례를 보고 다시 그렸습니다. 이름과 번호, 병원과 회사는 모두 지어낸 것입니다.'],
    ['소리', '배경 음악은 힉스필드와 수노에서, 생활 소리는 힉스필드에서 인공지능으로 만들었습니다. 수노의 곡은 만든이가 예전에 다른 영상에 쓰려고 만들어 둔 연주곡과, 만든이의 노래 한 곡을 이 게임에 맞게 편곡한 연주곡입니다. 인사 선율과 알림 소리는 짧은 프로그램으로 직접 만들었습니다. 무섭게 들린다는 의견에 따라 모든 효과음을 낮고 부드럽게 다시 다듬었습니다.'],
    ['인공지능과 함께', '프로그램과 글의 초안, 자료 찾기, 다섯 언어 번역에 인공지능 도구를 썼습니다. 무엇을 담고 무엇을 뺄지는 사람이 정했습니다.'],
    ['해 보고 고친 것', '손으로 밥을 먹는 것처럼 보여 숟가락과 젓가락을 놓았습니다. 너무 가까이 서던 인물을 떼어 놓았습니다. 완장과 머리핀은 입관 뒤에 다는 것으로 차례를 바로잡았습니다. 금방 끝나던 장면에는 손으로 하는 일을 보탰습니다.'],
    ['되풀이한 시험', '크게 고칠 때마다 컴퓨터가 장면 여든여섯 개를 처음부터 끝까지 눌러 보게 했습니다. 여섯 가지 의식과 여섯 언어, 병원과 집의 길을 나누어 보았습니다. 사람이 해 보며 느끼는 것까지 대신하지는 못합니다.'],
  ] },
  { t: '참고한 자료', src: 1, s: '무엇을 보고, 게임의 어디에 썼는지. 2026년 12월에 찾아본 자료입니다', a: [
    ['장례 절차와 법', '화장까지 스물네 시간, 신고와 장소의 규칙, 병원과 집에서 돌아가셨을 때의 차이. 7장 전체의 뼈대입니다.', [['장사 등에 관한 법률', 'https://www.law.go.kr/법령/장사등에관한법률'], ['같은 법 시행령', 'https://www.law.go.kr/법령/장사등에관한법률시행령'], ['의료법 제17조', 'https://www.law.go.kr/법령/의료법/제17조'], ['변사사건 처리 규칙', 'https://www.law.go.kr/행정규칙/변사사건처리규칙'], ['찾기 쉬운 생활법령, 장례', 'https://www.easylaw.go.kr/CSA/template/hwp/csm/1811/1-1-1-7/parsed/content.view.html']]],
    ['미리 써 두는 종이', '사전연명의료의향서의 칸과 상담 차례, 의사 두 사람의 판단, 끝까지 이어지는 돌봄. 여는 장의 보건소, 7장 응급실, 8장에서 유품을 나누는 날에 썼습니다. 쓰라고 권하는 장면이 아닙니다. 실제로는 등록기관에서 설명을 듣고 스스로 정합니다.', [['연명의료결정법', 'https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=279765'], ['국립연명의료관리기관', 'https://www.lst.go.kr/addt/medicalintent.do'], ['찾기 쉬운 생활법령, 서식의 칸', 'https://www.easylaw.go.kr/CSA/template/hwp/csm/1663/2-1-1-6/parsed/content.view.html']]],
    ['사흘의 차례', '안치, 빈소, 입관, 성복, 발인. 지도사의 설명과 빈소에서 하는 일에 썼습니다.', [['한국장례문화진흥원', 'https://www.kfcpi.or.kr/portal/home/contents/contents_view.do?menuId=M0001000200030000'], ['서울아산병원 장례식장', 'https://www.amc.seoul.kr/asan/depts/funeral/K/content.do?menuId=3850'], ['국립중앙의료원 장례식장', 'https://www.nmc.or.kr/fnrl/contents/use_procedure']]],
    ['병원과 장례식장의 자리', '병동은 위층, 입원과 퇴원 창구는 일 층, 장례식장은 따로 난 입구. 층의 쓰임과 다니는 길만 참고했고, 게임 속 병원은 꾸며 낸 곳입니다. 관보와 명정, 관을 옮기는 차례도 여기서 보았습니다.', [['분당차병원, 원내 위치', 'https://bundang.chamc.co.kr/guide/guidance/bundang.cha'], ['분당차병원 장례식장', 'https://bundang.chamc.co.kr/funeral/']]],
    ['중환자실의 시설', '출입을 통제하는 따로 된 단위, 병상마다의 의료가스와 심전도 화면과 수액 펌프, 손 씻는 곳을 법에 붙은 시설 기준에서 보고 지었습니다. 7장에 썼습니다.', [['의료법 시행규칙 별표 4', 'https://www.law.go.kr/flDownload.do?flSeq=116347793']]],
    ['화장장의 방과 차례', '접수, 고별실, 유족 대기실, 수골실. 네 방을 이 차례대로 지었습니다.', [['서울추모공원', 'https://www.sisul.or.kr/open_content/memorial/use/cremate02.jsp'], ['세종 은하수공원', 'https://www.sjfmc.or.kr/eunhasu/sub02_02_01.do'], ['창원 상복공원', 'https://www.cwsisul.or.kr/_sangbok/_sub02/sub02_02_01.html'], ['홍성 추모공원', 'https://www.hongseong.go.kr/choomo/sub04_04_02.do']]],
    ['위패, 표지, 비석', '봉안당 위패의 크기와 재질, 나무에 거는 표지, 비석의 수와 높이, 유골을 뿌리는 거리.', [['울산하늘공원, 봉안당', 'https://www.uic.or.kr/skypark/enshrine/enshrine01.do'], ['국립기억의숲', 'https://nfm.wbf.or.kr/info/regulation.do'], ['같은 법 시행령', 'https://www.law.go.kr/법령/장사등에관한법률시행령']]],
    ['화장과 모시는 곳', '화장 예약, 봉안당, 수목장, 잔디장, 산분장. 여섯 군데를 직접 걸어 보고 고르는 장면에 썼습니다.', [['e하늘 장사정보시스템', 'https://www.15774129.go.kr'], ['서울시설공단 승화원', 'https://sisul.or.kr/open_content/memorial/use/cremate.jsp'], ['국립하늘숲추모원', 'https://sky.fowi.or.kr/nb/useinfo/nbUseInfo30.do'], ['국립하늘숲추모원 약관', 'https://sky.fowi.or.kr/nb/useinfo/nbUseInfo50.do'], ['산림청, 수목장 절차', 'https://www.forest.go.kr/kfsweb/kfi/kfs/cms/cmsView.do?cmsId=FC_001133&mn=AR02_07_04'], ['한국수목장문화진흥재단', 'https://wbf.or.kr/woodland/contents.do?idx=2551'], ['성남시 화장시설', 'https://www.seongnam.go.kr/fu-cn030101'], ['보건복지부, 산분장', 'https://mohw.go.kr/board.es?act=view&bid=0027&list_no=1484299&mid=a10503000000']]],
    ['서류의 모양', '원무과와 구청, 장례식장과 전당포에서 받는 서류의 칸을 법에 붙은 서식과 맞췄습니다.', [['장례식장 거래명세서 서식', 'https://www.law.go.kr/LSW/flDownload.do?flSeq=163088695'], ['전당표 서식, 1996', 'https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=90851927&bylClsCd=110202'], ['공정거래위원회, 상조서비스 표준약관', 'https://www.ftc.go.kr/www/selectBbsNttView.do?key=202&bordCd=201&nttSn=11149'], ['사망진단서 서식', 'https://www.law.go.kr/LSW/flDownload.do?flSeq=172960433'], ['화장증명서 서식', 'https://www.law.go.kr/LSW/flDownload.do?flSeq=163088631'], ['전자가족관계등록시스템', 'https://efamily.scourt.go.kr/cs/CsBltnWrtList.do?bltnbordId=0000005']]],
    ['값', '가격표와 정산서는 성남시의 장례식장 두 곳이 e하늘에 올린 값을 참고했습니다. 빈소, 안치실, 입관실, 꽃, 차, 음식은 성남시의료원(2026년 9월 30일 수정), 수의와 관은 성남시장례식장(2025년 9월 30일 수정)의 값입니다. 도우미는 두 곳 모두 값이 없어 전국 자료의 가운데 값을 썼습니다. 관리비와 정산서의 수량은 예시입니다. 시민 할인은 넣지 않았습니다.', [['e하늘, 장례식장 가격 찾기', 'https://www.15774129.go.kr/portal/esky/fnlfac/fac_list.do?menuId=M0001000100000000'], ['보건복지부 장례식장 가격정보', 'https://www.data.go.kr/data/15178660/fileData.do'], ['장사법 제29조, 가격표', 'https://www.law.go.kr/법령/장사등에관한법률/제29조'], ['성남시의료원 장례식장 요금', 'https://funeral.scmc.kr/sub/sub2_2.html'], ['장례식장 가격표 서식', 'https://www.law.go.kr/LSW/flDownload.do?flSeq=163088687']]],
    ['상조', '가입했는지 확인하는 일, 계약서에 적히는 것, 포함과 별도를 가르는 장면에 썼습니다.', [['할부거래법 제23조', 'https://www.law.go.kr/법령/할부거래에관한법률/제23조'], ['찾기 쉬운 생활법령, 상조', 'https://www.easylaw.go.kr/CSA/template/hwp/csm/1811/1-2-2-2/parsed/content.view.html'], ['가전 할부 피해, 한국일보, 2017', 'https://www.hankookilbo.com/news/article/201711281497810712'], ['상조 회사와 가입자 수, 헤럴드경제, 2026', 'https://biz.heraldcorp.com/article/10781659'], ['상조의 역사 기사, MTN', 'https://news.mtn.co.kr/article/2026103009480862713']]],
    ['장례가 끝난 뒤', '사망신고, 안심상속 원스톱서비스, 통장이 멈추는 때. 구청 창구 장면에 썼습니다.', [['행정안전부, 안심상속', 'https://eiec.kdi.re.kr/policy/materialView.do?num=291276&topic=L'], ['금융위원회', 'https://www.fsc.go.kr/no010101/87657'], ['금융감독원, 상속인 금융거래 조회', 'https://eiec.kdi.re.kr/policy/materialView.do?num=249610'], ['국세청', 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2325&cntntsId=7719']]],
    ['풍습의 유래', '완장, 검은 리본, 삼베 수의, 사흘장이 언제 어떻게 바뀌었는지. 1934년 의례준칙은 원문의 상례 부분을 직접 읽고, 틀리게 적었던 검은 리본의 설명을 고쳤습니다.', [['국립중앙도서관에서 의례준칙 찾기', 'https://www.nl.go.kr/NL/contents/search.do?kwd=%EC%9D%98%EB%A1%80%EC%A4%80%EC%B9%99'], ['김해인, 2025, 식민 잔재 검토', 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003231993'], ['김윤희, 2019, 상장 연구', 'https://doi.org/10.22792/jkhf.2019..57.006'], ['이철영, 2024, 의례준칙 연구', 'https://koreascience.kr/article/JAKO202415080394362.pdf'], ['국가기록원, 가정의례준칙', 'https://theme.archives.go.kr/next/koreaOfRecord/homeRule.do'], ['경향신문, 삼베 수의', 'https://www.khan.co.kr/article/201812311131001'], ['한국민족문화대백과, 상례', 'https://encykorea.aks.ac.kr/Article/E0027059']]],
    ['종교별 의식', '유교식, 불교, 개신교, 천주교, 원불교, 그리고 의식 없이. 의식을 고르는 장면에 썼습니다.', [['서울시설공단, 종교별 제례', 'https://sisul.or.kr/open_content/memorial/tip/funeral_religion.jsp'], ['박광수, 2020, 원불교 의례', 'https://www.mdpi.com/2077-1444/11/7/324/htm'], ['교황청 훈령, 2016', 'https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2016/10/25/161025c.html']]],
    ['종교마다 미리 해 보기', '빈소와 떠나는 날에 하는 일의 차례입니다. 교구, 병원 장례식장, 백과사전의 안내에서 겹치는 것을 추려 짧게 줄였습니다. 실제 예식은 더 길고, 집안과 다니시던 곳에 따라 다릅니다. 기도문과 노래는 옮기지 않았습니다.', [['천주교 의정부교구, 장례 미사', 'http://ucatholic.or.kr/bbs/board.php?bo_table=jubo_contents&wr_id=567'], ['오치동성당, 장례 안내', 'https://www.ochi.or.kr/%EC%9E%A5%EB%A1%80-%EC%95%88%EB%82%B4/'], ['서울성모장례식장, 불교 장례', 'http://kfh.catholicfuneral.co.kr/phgrp/cnts/CntsFrntView.do?cntsId=CFV_4030300'], ['중앙보훈병원 장례식장, 기독교 장례', 'https://www.bohun.or.kr/seoulfuneral/cm/cntnts/cntntsView.do?mi=35339&cntntsId=1520'], ['한국민족문화대백과사전, 발인', 'https://encykorea.aks.ac.kr/Article/E0021615'], ['인천성모장례식장, 원불교 장례', 'http://icfh.catholicfuneral.co.kr/phgrp/cnts/CntsFrntView.do?cntsId=CFV_4030400']]],
    ['추석과 천주교 예식', '성당에서 드리는 추석 미사와 집에서 하는 예식입니다. 8장과 9장의 추석에 썼습니다. 집에서 하는 예식은 꼭 해야 하는 것은 아니며, 이름을 부르고 써 붙이는 방법은 성당마다 다릅니다. 기도문은 옮기지 않았습니다.', [['천주교 부산교구 주보, 가정 제례', 'https://www.catholicbusan.or.kr/bulletin/past/finder/2501'], ['천주교 수원교구, 가정 제례 안내', 'https://www.casuwon.or.kr/info/notice/95956'], ['가톨릭신문, 가정 제례', 'https://www.catholictimes.org/article/200309070079627'], ['한국천문연구원, 2025년 달력', 'https://astro.kasi.re.kr/life/post/calendarData?year=2025']]],
    ['종교마다 다른 추석', '불교, 개신교, 원불교, 유교식 추석에 쓴 자료입니다. 상차림과 순서는 집안과 절, 교회, 교당마다 다릅니다. 절에서 등에 이름을 붙이는 방법과 교당에서 함께 지내는 방법은 규정을 찾지 못해 [예시]로 적었습니다.', [['법보신문, 불교식 차례', 'https://www.beopbo.com/news/articleView.html?idxno=21570'], ['법보신문, 절의 합동차례', 'https://www.beopbo.com/news/articleView.html?idxno=331606'], ['서울시설공단, 종교별 추도 순서', 'https://sisul.or.kr/open_content/memorial/tip/funeral_religion.jsp'], ['원불교신문, 집에 모신 일원상', 'https://www.wonnews.co.kr/news/articleView.html?idxno=310489'], ['경향신문, 간소한 차례상', 'https://www.khan.co.kr/article/202209051611001']]],
    ['아버지의 병, 첫 신호', '냄새를 못 맡고 글씨가 작아지는 것이 먼저 온 신호일 수 있다는 말. 여는 장 진료실의 설명에 썼습니다.', [['질병관리청 파킨슨병', 'https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=5809'], ['파킨슨 재단(영어)', 'https://www.parkinson.org/understanding-parkinsons/10-early-signs'], ['작은 글씨 연구, 2014(영어)', 'https://pubmed.ncbi.nlm.nih.gov/25156696/']]],
    ['굳는 발과 흰 테이프', '재촉하면 발이 더 굳고, 바닥에 넘을 선이 있으면 풀리기도 합니다. 선은 밟아도 됩니다. 누구에게나 듣는 방법은 아닙니다. 6장과 9장에 썼습니다.', [['파킨슨 영국, 굳는 발(영어)', 'https://www.parkinsons.org.uk/information/symptoms/motor/freezing'], ['파킨슨TV 10편', 'https://www.youtube.com/watch?v=SE2ZmkXda9w'], ['시각과 청각 신호 연구, 2023(영어)', 'https://pubmed.ncbi.nlm.nih.gov/37086934/'], ['파킨슨 재단 돌봄 안내(영어)', 'https://www.parkinson.org/resources-support/carepartners/pointers']]],
    ['약과 밥', '병이 오래되면 약을 하루에 여러 번 먹고, 약기운이 떨어지기 전에 다시 먹습니다. 식사 30분쯤 전이 잘 듣는다고 하지만, 속이 메스꺼워 밥 뒤에 먹는 분도 많으니 의사와 정합니다. 6장 약 먹는 시간에 썼습니다.', [['신경과 전문의 손제용', 'https://www.youtube.com/watch?v=gMc_XKym5P0'], ['고려대 구로병원 고성범', 'https://www.youtube.com/watch?v=xW3v-qeThp0'], ['삼성서울병원 윤진영', 'https://www.youtube.com/watch?v=hNGPeG64wXY']]],
    ['꿈대로 움직이는 잠', '꿈에서 하는 대로 팔을 휘둘러 옆 사람이 다치기도 합니다. 사이에 베개를 놓고, 부딪힐 물건을 치우고, 병원에 말합니다. 6장 설탕 둘에 썼습니다.', [['서울아산병원 조성양', 'https://www.youtube.com/watch?v=oXLQiKru6DM'], ['미국수면의학회 안내(영어)', 'https://aasm.org/?p=34674']]],
    ['없는 아이가 보일 때', '다투거나 고쳐 주지 않고, 무서운지 묻고, 방을 밝게 합니다. 심해지면 숨기지 말고 의사에게 알립니다. 6장 우산 없는 아이에 썼습니다.', [['파킨슨TV 13편', 'https://www.youtube.com/watch?v=-aZRyddHSAU'], ['파킨슨 재단 안내서(영어)', 'https://www.parkinson.org/sites/default/files/documents/psychosis.pdf'], ['질병관리청 치매 가족 안내', 'https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=6858']]],
    ['차례와 이름', '파킨슨병 치매는 기억보다 차례를 세우는 힘이 먼저 약해지는 경우가 많습니다. 귀띔이 이름을 떠올리게 한다는 연구가 있고, 그렇지 않다는 연구도 있습니다. 6장 설탕 둘에 썼습니다.', [['서울아산병원 강의', 'https://www.youtube.com/watch?v=JKU3yyfDWWA'], ['신경과 전문의 인터뷰', 'https://news.hidoc.co.kr/news/articleView.html?idxno=31476'], ['귀띔 연구, 2021(영어)', 'https://pubmed.ncbi.nlm.nih.gov/32967754/'], ['다른 결과, 2019(영어)', 'https://pubmed.ncbi.nlm.nih.gov/30816784/']]],
    ['맑았다가 흐려지는 하루', '하루 안에서도 맑은 때와 흐린 때가 바뀔 수 있습니다. 9장 맑은 십 분에 썼습니다. 늘 같은 시각에 온다는 뜻은 아닙니다.', [['제주광역치매센터', 'https://jeju.nid.or.kr/m/information/m_diction_1/diction_list4.aspx?gubun=0408'], ['기복 연구, 2026(영어)', 'https://pubmed.ncbi.nlm.nih.gov/41837340/']]],
    ['일어서기와 넘어지기', '누웠다가 앉았다가, 그다음에 섭니다. 갑자기 일어서면 혈압이 떨어져 어지러울 수 있습니다. 넘어지면 바로 일으키지 않고 다친 데부터 봅니다. 9장 몇 시에 깨심에 썼습니다.', [['질병관리청, 낙상', 'https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=1743'], ['영국 국민보건서비스, 넘어짐(영어)', 'https://www.nhs.uk/conditions/falls/']]],
    ['집으로 온 돌봄', '보행기, 안전 손잡이, 밤 화장실, 삼키기, 저녁이면 집을 낯설어하는 일입니다. 보행기는 걸음을 본 물리치료사와 고릅니다. 8장 같이 사는 집과 9장의 다섯 장면에 썼습니다.', [['질병관리청 파킨슨병', 'https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=5809'], ['질병관리청 치매 가족 안내', 'https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=6858'], ['파킨슨 재단(영어)', 'https://www.parkinson.org']]],
    ['장기요양 신청', '본인이나 가족이 신청하면 공단에서 집으로 와서 살펴보고 등급을 정합니다. 등급에 따라 받을 수 있는 도움이 다릅니다. 형편이 달라지면 등급을 바꾸어 달라고 다시 신청할 수 있습니다. 9장 수첩에 적은 것에 썼습니다.', [['찾기 쉬운 생활법령', 'https://www.easylaw.go.kr'], ['국민건강보험공단', 'https://www.nhis.or.kr'], ['노인장기요양보험법', 'https://www.law.go.kr/법령/노인장기요양보험법']]],
    ['치매가 오는 비율', '자료마다 30%에서 80%까지 다릅니다. 몇 해를 지켜보았는지가 다르기 때문입니다. 그래서 게임에서는 숫자로 말하지 않습니다.', [['연구 32편을 모은 분석, 2024(영어)', 'https://pubmed.ncbi.nlm.nih.gov/39036849/'], ['20년 추적, 2008(영어)', 'https://pubmed.ncbi.nlm.nih.gov/18307261/'], ['진단 기준, 2007(영어)', 'https://pubmed.ncbi.nlm.nih.gov/17542011/']]],
    ['밥상', '밥은 왼쪽, 국은 오른쪽, 그 오른쪽에 숟가락과 젓가락. 반찬은 가운데에 함께 놓았습니다. 한식 상차림 사진을 여러 장 견주어 배치만 따르고, 음식은 블렌더에서 새로 빚었습니다.', []],
    ['옛 물건', '2006년의 부재중 전화 화면과 1997년의 전당표에 썼습니다.', [['애니콜 SPH-B3000 설명서', 'https://manualzilla.com/doc/6842483/samsung-sph-b3000-user-manual'], ['전당포영업법', 'https://ko.wikisource.org/wiki/전당포영업법'], ['대법원 판결문, 전당 대장', 'https://www.law.go.kr/LSW/precInfoP.do?precSeq=102062']]],
  ] },
  { t: '학자와 작가', s: '누구의 글을 찾아 무엇에 견주었는지. 어디까지 읽었는지도 함께 적습니다', a: [
    ['우리말 문장', '번역한 글처럼 어색한 문장을 다룬 두 교수의 글입니다. 앞뒤가 이어지지 않거나 토막 난 문장을 백이십여 곳 고치며 견주어 보았습니다.', [['김순영, 동국대, 2012', 'https://www.korean.go.kr/nkview/nklife/2012_1/22_0106.pdf'], ['김한식, 한국외대, 2012', 'https://www.korean.go.kr/nkview/nklife/2012_1/22_0105.pdf']]],
    ['애도를 연구한 학자', '슬픔을 마주하는 때와 살림으로 돌아가는 때를 오간다는 이론, 떠난 사람과의 이어짐을 재는 연구입니다. 장례 뒤의 장면들이 이와 어긋나지 않는지 견주어 보았습니다.', [['스트로베·슈트, 위트레흐트대, 2010(영어)', 'https://research-portal.uu.nl/ws/files/67873067/DPMtenyearslater.pdf'], ['김계양·박종원·김완석, 아주대, 2016, 일부', 'https://koreascience.kr/article/JAKO201618857600779.page']]],
    ['곁에 있는데 잃어 가는 마음', '치매 가족을 돌보는 사람이 겪는 모호한 상실을 다룬 글입니다. 가족의 의식을 없애지 말고 줄여서 이어 가라는 권고를 9장과 견주어 보았습니다.', [['폴린 보스의 글, 가족돌봄연합(영어)', 'https://www.caregiver.org/resource/caregiving-and-ambiguous-loss/']]],
    ['게임으로 슬픔을 다루는 일', '바꿀 수 없는 결말, 적은 선택, 멈추어 생각할 자리를 살핀 연구입니다. 공감을 억지로 끌어내려 하지 말라는 주의도 있어, 재촉하지 않고 오래 머물 수 있는지 견주어 보았습니다.', [['파버·슈리어, 2021(영어)', 'https://gamestudies.org/2104/articles/farber_schrier']]],
    ['장례가 바뀌어 온 길', '삼베 수의와 의례준칙, 병원 장례식장의 오늘을 다룬 연구입니다. 지도사의 설명을 견주어 보았습니다. 최종성과 송재용의 글은 필요한 부분만, 나머지는 끝까지 읽었습니다.', [['최연우, 단국대, 2017, 삼베 수의', 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART002240342'], ['신여진·이철영, 2024, 수의의 상징', 'https://koreascience.kr/article/JAKO202433443258682.page'], ['최종성, 서울대, 2017, 의례 매뉴얼', 'https://koreascience.kr/article/JAKO201735766080821.page?lang=ko'], ['송재용, 단국대, 2013, 상례의 변화', 'https://www.earticle.net/Article/A198704'], ['황규성 외, 을지대, 2015, 고령화와 장례', 'https://koreascience.kr/article/JAKO201512841571454.page'], ['Jinil Choi·Jina Choi, 2026, 오늘의 장례(영어)', 'https://www.mdpi.com/2077-1444/17/3/353']]],
    ['어머니를 보내고 쓴 책', '롤랑 바르트와 아니 에르노가 어머니를 보낸 뒤 쓴 책입니다. 책 소개만 읽었고 본문은 읽지 않았습니다. 문장이나 장면을 가져오지 않았습니다.', [['롤랑 바르트, 애도 일기', 'https://pedia.watcha.com/ko/contents/b977Kqd/book_description'], ['아니 에르노, 한 여자', 'https://pedia.watcha.com/ko/contents/boGbg84/book_description']]],
    ['해 보면서 알게 하는 방법', '서류의 이름을 알려 주는 대신 창구에서 맞는 종이를 꺼내 보게 했습니다. 틀리면 직원이 까닭을 말해 주고 다시 고릅니다. 정하기 전에 미리 가 볼 수 있고, 짧은 요약으로 넘길 수도 있습니다. 세 자료에 견주어 보았고, 배우는 효과를 재어 본 것은 아닙니다.', [['카네기멜런대 에벌리센터, 목표와 해 보는 일 맞추기(영어)', 'https://www.cmu.edu/teaching/assessment/basics/alignment.html'], ['미국 교육과학연구소, 2007, 본보기와 직접 하기(영어)', 'https://ies.ed.gov/ncee/WWC/PracticeGuide/1'], ['CAST, 2024, 고를 수 있게 하기(영어)', 'https://udlguidelines.cast.org/engagement/interests-identities/choice-autonomy/']]],
  ] },
  { t: '확인하지 못한 것', s: '모르는 것을 아는 것처럼 적지 않으려고 남겨 둡니다', a: [
    ['장례 장면의 재현과 자료 확인 범위', '관을 내리는 인원과 줄의 개수는 공식 자료에서 확인하지 못해 장면 연출에 맞춰 정했습니다.\n이야기의 배경은 2025년 가을입니다. 당시 요금을 확인하지 못한 항목에는 2026년에 공개된 시설별 요금을 예시로 사용했습니다.\n정부24와 보라매병원 장례식장의 일부 원문은 제작 과정에서 직접 열어 확인하지 못했습니다.\n장례 전문가의 감수와 새로 추가한 외국어 문구의 원어민 검토는 아직 받지 않았습니다.'],
    ['[예시]와 [관습]', '게임에서 [예시]는 곳마다 다르거나 꾸며 넣은 것, [관습]은 법이 아니라 널리 하는 일이라는 뜻입니다.'],
    ['실물을 보지 못한 서류', '상조 회원증서의 생김새와, 장례식장이 전산으로 뽑아 주는 정산서는 보지 못했습니다. 거래명세서와 전당표, 상조 계약서는 법에 붙은 서식과 표준약관의 칸을 따랐습니다.'],
    ['영정의 검은 띠', '가운데 매듭에서 양쪽 아래로 내려오는 모양은 장례식장의 사진에서 보았습니다. 공식 기준과, 언제부터 둘렀는지를 적은 기록은 찾지 못했습니다. 그래서 검은 띠, 흰 꽃, 꾸미지 않음 가운데 고르게 했습니다.'],
    ['익숙한 것을 짚는 손', '보행기를 두고 식탁이나 문을 짚는 까닭은 자료에서 찾지 못했습니다. 게임에서도 정말 그런지는 모른다고 적었습니다. 밤에 깬 시간을 적는 수첩도 공식으로 권하는 방법은 아닙니다.'],
    ['응급실의 물음', '의사가 의향서가 있는지 찾아볼 수 있다는 것은 법에서 확인했습니다. 언제 어떤 말로 가족에게 묻는지는 병원마다 다를 수 있어, 게임 속 대화는 지어낸 것입니다.'],
    ['게임 속 중환자실', '병상 사이의 간격은 한 화면에 담으려고 시설 기준보다 좁게 지었습니다. 기준에 있는 장비를 모두 그리지는 않았습니다. 면회 시간과 절차, 손발을 묶는 일을 언제 어떻게 정하는지는 병원마다 다를 수 있습니다. 면회할 때의 복장도 이 병원의 면회 장면에 맞춘 것입니다. 의료진의 감수는 받지 않았습니다.'],
    ['집으로 오는 방문요양', '등급마다의 한도액과 한 번에 오는 시간, 저녁 시간의 규정은 다 확인하지 못했습니다. 그래서 게임에는 금액과 시간을 적지 않았습니다.'],
    ['집에 유골을 모시는 일', '막는 조항은 찾지 못했지만, 된다고 분명히 적은 공식 안내도 찾지 못했습니다. 게임에서는 단정하지 않았습니다. 보건복지상담센터 129에 물어볼 수 있습니다.'],
    ['곳마다 다른 것', '장의차의 거리와 통행료, 바다 산분의 요금, 봉안당의 값은 곳마다 달라 하나의 기준이 없습니다. 화장 예약을 취소할 때 돈을 무는지, 119와 112 가운데 어디가 먼저인지를 한 줄로 정한 공식 안내는 찾지 못했습니다.'],
    ['상조회사의 주인', '기사로 살펴본 큰 회사 다섯 곳의 가장 큰 주주는 모두 우리나라의 회사나 개인, 공제회였습니다. 작은 회사까지는 보지 못했고, 공시 원문은 열지 않았습니다.'],
    ['풍습의 유래에서 갈리는 말', '완장과 삼베 수의, 국화 제단은 연구마다 의견이 갈려 게임에서도 하나로 말하지 않습니다. 머리핀 리본과 3단 화환이 언제 생겼는지는 찾지 못했습니다.'],
    ['지팡이를 쥐는 손', '파킨슨병이 있을 때 어느 손에 쥐어야 하는지 정해 둔 기준은 찾지 못했습니다. 물리치료사와 정하는 것이 좋습니다.'],
    ['기억이 흩어지는 모습', '물건과 사람이 톱밥처럼 흩어지는 것은 게임의 연출입니다. 실제로 그렇게 보인다는 환자의 말은 찾지 못했습니다. 공개된 영상과 글에서는 지워진 칠판이나 안개에 견주었습니다.'],
    ['아직 받지 못한 확인', '공개된 자료와 맞추어 본 것과 감수를 받은 것은 다릅니다. 장례지도사와 신경과 의사의 감수, 다섯 언어를 쓰는 사람의 교정은 아직 받지 못했습니다. 틀린 곳이 있을 수 있습니다.'],
  ] },
];
let mk_ = 0;
/** 제작기의 한 토막: 제목, 글, 그림이나 자료 주소 */
function mkSec([t, s, x, cap]) {
  const r = el('section'); r.append(el('h4', '', t), el('p', '', s));
  if (typeof x == 'string') { const f = el('figure'), i = new Image; i.src = `data/${x}.jpg`; i.alt = tr(cap); f.append(i, el('figcaption', '', cap)); r.append(f); }
  else if (x) { const u = el('ul'); for (const [n, h] of x) { const l = el('li'), a = el('a', '', n); a.href = h; a.target = '_blank'; a.rel = 'noopener noreferrer'; const w = el('small'); w.dataset.raw = ''; w.textContent = new URL(h).hostname.replace(/^www\./, ''); l.append(a, w); u.append(l); } r.append(u); }
  return r;
}
/** 그 자리에서 여는 자료. w 고르기 창의 제목, d 서류 이름 -> '참고한 자료'의 토막 제목 */
const SRC = {
  w: {
    '상조, 알아 둘 것': ['상조'], '어머니는 상조에 들어 두셨을까': ['상조'], '누구에게 다시 전화할까': ['장례 절차와 법', '상조'], '누구에게 먼저 전화할까': ['장례 절차와 법'],
    '어느 장례식장으로 모실까': ['사흘의 차례', '값'], '빈소를 어떻게 차릴까': ['값', '사흘의 차례'], '빈소가 다 찼다고 할 때': ['사흘의 차례', '값'], '발인 날의 차': ['값'],
    '화장으로 할까, 매장으로 할까': ['장례 절차와 법', '화장과 모시는 곳'], '묘지는 어디로': ['장례 절차와 법'], '어머니를 어디에 모실까': ['화장과 모시는 곳', '위패, 표지, 비석'], '언제, 어디서': ['장례 절차와 법', '화장과 모시는 곳'],
    '들은 적 없는 값이 적혀 있을 때': ['값', '서류의 모양'], '장례비를 무엇으로 낼까': ['장례가 끝난 뒤'], '의식을 어떻게 할까': ['종교별 의식', '종교마다 미리 해 보기'], '오래된 줄 알았던 장례 풍습': ['풍습의 유래'],
    '안심상속 원스톱서비스': ['장례가 끝난 뒤'], '결과를 받은 뒤에': ['장례가 끝난 뒤'],
  },
  d: { price: ['값'], bill: ['값', '서류의 모양'], deal: ['상조', '서류의 모양'], cert: ['서류의 모양', '장례 절차와 법'], report: ['서류의 모양', '장례가 끝난 뒤'], burn: ['서류의 모양', '화장과 모시는 곳'], safe: ['장례가 끝난 뒤'], will: ['미리 써 두는 종이'] },
};
/** '자료 보기' 단추. 자료가 없으면 null */
function srcBtn(L) { if (!L) return null; const b = el('button', 'btn srcb', '자료 보기'); b.onclick = e => { e.stopPropagation(); srcOpen(L, b); }; return b; }
/** 보던 창 위에 자료를 겹쳐 엶. 닫으면 보던 자리로 돌아감 */
function srcOpen(L, from) {
  if ($('#src')) return; const A = MAKING.find(q => q.src).a, o = el('div', 'over'), d = el('div', 'sheet wide making'), body = el('div', 'tocb'), row = el('div', 'row'), b = el('button', 'btn main', '닫기'), under = ['#view', '#panel'].map($); o.id = 'src'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', tr('자료 보기'));
  body.tabIndex = 0; body.append(...L.map(t => mkSec(A.find(q => q[0] == t)))); row.append(b); d.append(el('h3', '', '자료 보기'), el('p', 'tocs', '누르면 새 창에서 원본이 열립니다. 법과 요금은 바뀔 수 있습니다.'), body, row); o.append(d);
  const kd = e => {
    if (e.key == 'Tab') return; const at = document.activeElement; if (e.key == 'Escape') end(); else if (/^Arrow(Up|Down)$/.test(e.key)) body.scrollTop += (e.key == 'ArrowDown' ? 1 : -1) * body.clientHeight * .3; else if (/^Arrow/.test(e.key)) { const F = [...o.querySelectorAll('a,button')], i = F.indexOf(at); F[(i + (e.key == 'ArrowRight' ? 1 : -1) + F.length) % F.length].focus(); } else if (e.code == 'KeyE' && !e.repeat) (o.contains(at) && at.matches('a,button') ? at : b).click(); else if (e.key == ' ' || e.key == 'Enter') { e.stopImmediatePropagation(); return; }
    e.preventDefault(); e.stopImmediatePropagation();
  };
  const end = () => { SRCKEY = null; o.remove(); under.forEach(u => u.inert = false); sfx('soft', .5); from?.focus({ preventScroll: true }); };
  SRCKEY = kd; b.onclick = end; o.onclick = e => { if (e.target == o) end(); }; under.forEach(u => u.inert = true); $('#stage').append(o); sfx('page', .5); b.focus({ preventScroll: true });
}
function making(t, end) {
  sheet(typeof t == 'string' ? t : '제작기', d => {
    d.classList.add('wide', 'making'); const nav = el('div', 'tabs'), sub = el('p', 'tocs'), body = el('div', 'tocb'); d.append(nav, sub, body); body.tabIndex = 0;
    const show = k => {
      mk_ = k; const q = MAKING[k]; [...nav.children].forEach((b, i) => { b.classList.toggle('sel', i == k); b.setAttribute('aria-pressed', i == k) }); sub.textContent = tr(q.s);
      body.replaceChildren(...q.a.map(mkSec)); body.scrollTop = 0;
    };
    MAKING.forEach((q, k) => { const b = el('button', '', q.t); b.onclick = () => { sfx('page', .5); show(k) }; nav.append(b) }); show(mk_);
  }, [['닫기', end ? c => { c(); end(); } : null, 1]]);
}
