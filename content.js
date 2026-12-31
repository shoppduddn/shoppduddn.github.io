// 이 파일만 고치면 페이지 내용이 바뀝니다. 따옴표(" ")와 쉼표(,)는 지우지 마세요.

const PROFILE = {
  title: "두뜬의 비밀 서랍",
  intro: "제가 월 300개 영상을 만들면서 직접 쓰는 자료들을 모아두었어요",
  handle: "shoppduddn_", // 인스타 아이디 (@ 빼고)
};

// type 종류: "guide"(노션 가이드), "prompt"(복사), "link"(도구 사이트), "file"(다운로드)
// 위에 적은 것이 먼저 보이고, 맨 위 카드는 코랄색으로 강조됩니다. badge와 meta는 없어도 됩니다.
// tab을 적으면 type과 다른 분류에 보입니다. 예: 노션 가이드를 "프롬프트"에 넣기
// 광고비를 받은 자료에는 꼭 meta: "유료 광고 포함"을 남겨두세요.
const NOTION = "https://glossy-zebra-f8e.notion.site/";
const ITEMS = [
  {
    type: "link",
    tab: "chat", // 분류 버튼에는 없고 "전체"에서만 보임
    badge: "무료특강이 정기적으로 열려요",
    title: "두뜬의 인스타그램 오픈채팅방",
    desc: "들어와 계시면 다음 특강 소식을 받을 수 있어요",
    meta: "비밀번호 1004",
    button: "입장",
    url: "https://open.kakao.com/o/gsODcs4d",
  },
  // 한시 광고: 기간이 끝나면 여기부터 "한시 광고 끝"까지 지우세요.
  {
    type: "link",
    badge: "유료 광고 · CapCut",
    title: "캡컷으로 영상 편집 자동화하기",
    desc: "챗GPT에 말로 설명하면 캡컷이 편집 초안을 만들어줘요",
    url: "https://www.capcut.com/tools/capcut-x-codex?utm_medium=social&utm_source=instagram&utm_campaign=RFFVshoppduddn_",
  },
  // 한시 광고 끝
  {
    type: "guide",
    badge: "새 자료",
    title: "새해에 클로드로 만들어둘 프롬프트 4가지",
    desc: "영상 편집자, 콘텐츠 상황판, 클로드 대청소, 야간 근무",
    url: NOTION + "447c398c05568163adf1f6903519b36f",
    tab: "prompt",
  },
  {
    type: "guide",
    badge: "새 자료",
    title: "클로드 코드로 영상 만드는 도구 15개",
    desc: "설치 방법과 그대로 붙여넣을 문장까지 정리했어요",
    url: NOTION + "446c398c0556811bbad9cd95ac8b20ed",
  },
  {
    type: "guide",
    title: "SNS 운영 AI 직원 30명 설계도",
    desc: "리서치부터 대본, 편집, 승인까지 6개 팀을 만드는 프롬프트",
    url: NOTION + "444c398c055681b2b3c1cd4ccb795f64",
  },
  {
    type: "guide",
    title: "유료 앱 대신 쓰는 깃허브 무료 앱 9개",
    desc: "앱마다 어디까지 무료인지, 뭐부터 써보면 좋은지 정리했어요",
    url: NOTION + "442c398c0556818f8eb3fb06a9730b90",
  },
  {
    type: "prompt",
    title: "40초 릴스 대본 프롬프트",
    desc: "맨 위 4줄만 채우면 8칸 구조로 대본을 써줘요",
    prompt: `주제: 
볼 사람: 
꼭 넣을 내용(내 경험, 제품 정보, 실제 숫자): 
마지막에 부탁할 것(저장/댓글/팔로우 중 하나): 

위 정보로 40초 분량의 인스타 릴스 대본을 써줘.

[구조] 아래 8칸 순서를 꼭 지켜줘.
1. 후킹: 넘기던 손가락을 멈추게 하는 한 문장
2. 예고: 끝까지 보면 얻는 것 한 문장
3. 본문 1: 바로 써먹을 수 있는 첫 번째 팁
4. 떡밥: 다음이 궁금해지는 짧은 한 문장
5. 본문 2: 두 번째 팁과 예시
6. 떡밥: 가장 좋은 팁이 남았다고 알려주는 한 문장
7. 본문 3: 가장 강한 팁
8. 마무리: 부탁은 딱 하나만

[규칙]
- 친구에게 말하듯 쉬운 말로 써줘. 한 문장은 짧게.
- 내가 주지 않은 숫자, 후기, 효과는 지어내지 마.
- 정보가 부족하면 쓰기 전에 먼저 질문해줘.
- 떡밥에서 던진 궁금증은 바로 다음 본문에서 풀어줘.

[출력]
- 칸 이름 / 대사 / 화면에 넣을 자막을 표로 정리해줘.
- 후킹은 느낌이 다른 버전으로 5개 써줘.`,
  },
  {
    type: "guide",
    title: "빈칸만 채우는 릴스 대본 8칸",
    desc: "빈칸 대본, 완성 예시 3개, 후킹 문장 20개",
    url: NOTION + "43ac398c05568193b2b7c711b77a5906",
    tab: "prompt",
  },
  {
    type: "guide",
    title: "무료 AI 편집 명령어 6개",
    desc: "입체 UI, 순위표, 누끼 연출을 클로드로 만드는 방법",
    url: NOTION + "422c398c055681e6b52df923205bf746",
  },
  {
    type: "link",
    title: "인스타그램 에이전트 스킬",
    desc: "릴스 대본과 성과 분석을 돕는 클로드 스킬 13개, 한국어판",
    url: "https://github.com/ywn6002-pixel/instagram-agent-skill-ko",
    meta: "깃허브",
  },
  {
    type: "guide",
    title: "파일럿 릴스 자동화 세팅",
    desc: "릴스를 여러 개 시험하고 반응 좋은 것만 밀어주는 방법",
    url: NOTION + "423c398c055681ceaf22ea7fdc979a84",
  },
  {
    type: "guide",
    title: "AI 비서 뮤즈 제대로 쓰는 법",
    desc: "캐릭터 세팅부터 콘텐츠 기획과 발행 준비까지",
    url: NOTION + "436c398c0556814fac93f0050628de07",
    tab: "prompt",
  },
  {
    type: "prompt",
    title: "90일 인스타 전략 프롬프트",
    desc: "내 비즈니스를 넣으면 클로드가 질문부터 시작해요",
    prompt: `앞으로 90일간의 인스타그램 전략을 함께 짜주세요.
제 비즈니스는 [하는 일 + 지역]이고, 이상적인 고객은 [타깃의 특징, 나이, 상황]입니다.
제 서비스는 [주요 서비스 + 가격대]이며, 콘텐츠 톤은 [3가지 키워드]입니다.
인스타그램을 통해 이루고 싶은 목표는 [예: 한 달에 신규 문의 10건]입니다.
각 콘텐츠마다 목표(도달, 신뢰, 문의 등), 12자 이내의 훅, 그리고 명확한 CTA 1가지를 포함한 게시물 아이디어를 제안해주세요. 어려운 마케팅 용어는 쓰지 말고, 부족한 정보가 있다면 먼저 5가지 질문을 해주세요.`,
  },
  {
    type: "guide",
    title: "2027년 콘텐츠 운영 전략",
    desc: "목표부터 성과 확인까지 클로드 프롬프트 6단계",
    url: NOTION + "424c398c055681d982a2c13dadbc3e00",
  },
  {
    type: "guide",
    title: "클로드 커넥터 5가지 설치",
    desc: "리서치, 웹 수집, 브라우저 조작을 클로드에 연결해요",
    url: NOTION + "429c398c05568183997ccc78a1325e89",
  },
  {
    type: "guide",
    title: "챗GPT에서 캡컷으로 영상 만들기",
    desc: "말로 설명하면 컷 편집과 자막이 들어간 초안이 나와요",
    url: NOTION + "43dc398c0556812fbeb2c70a3c413973",
    meta: "유료 광고 포함 (CapCut)",
  },
  {
    type: "guide",
    title: "챗GPT로 SNS 운영하기",
    desc: "카드뉴스, 예약 업로드, 댓글 관리를 채팅으로 해요",
    url: NOTION + "43ec398c055681b8b080f5c4e48af595",
    meta: "유료 광고 포함 (Posteady)",
  },
];
