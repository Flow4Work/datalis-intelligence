export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Preview the Datalis app",
    "ko": "데이터리스 앱 미리 체험",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Sign up, open the vault and share demo data.",
      "Go through consent, rewards and privacy screens as a first-time user."
    ],
    "stepsKo": [
      "데모 계정으로 가입하고 데이터 금고를 열어본다.",
      "동의, 보상, 개인정보 화면을 신규 사용자 시선으로 점검한다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "growth-baseline",
    "phase": 0,
    "start": 1,
    "end": 6,
    "kind": "research",
    "en": "Map the growth baseline",
    "ko": "성장 기준선 지표 정리",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Audit current signups, waitlist and spend.",
      "Pull every number by channel and agree one definition per metric with the founders."
    ],
    "stepsKo": [
      "현재 가입자, 대기자, 지출 규모를 점검한다.",
      "채널별 수치를 모으고 지표별 정의를 창업자와 하나로 맞춘다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "funnel-instrumentation",
    "phase": 0,
    "start": 3,
    "end": 12,
    "kind": "building",
    "en": "Instrument the signup funnel",
    "ko": "가입 퍼널 계측 세팅",
    "channels": [
      "analytics",
      "product",
      "github"
    ],
    "steps": [
      "Track landing, waitlist, signup and first share.",
      "Define the event schema in PostHog and have engineers wire server events plus ad spend imports."
    ],
    "stepsKo": [
      "랜딩, 대기자, 가입, 첫 공유까지 이벤트를 심는다.",
      "PostHog에 이벤트 스키마를 정의하고 서버 이벤트와 광고 지출 연동을 엔지니어가 붙인다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "growth-baseline"
    ]
  },
  {
    "id": "creator-seeding",
    "phase": 1,
    "start": 10,
    "end": 24,
    "kind": "seeding",
    "en": "Seed the first creator cohort",
    "ko": "첫 크리에이터 집단 섭외",
    "channels": [
      "gmail",
      "instagram",
      "x"
    ],
    "steps": [
      "Invite privacy and side income creators.",
      "Hand-pick 30 Australian creators and offer boosted reward slots with a tracked code."
    ],
    "stepsKo": [
      "프라이버시와 부업 크리에이터에게 제안한다.",
      "호주 크리에이터 30명을 직접 골라 부스트 보상 슬롯과 추적 코드를 제안한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "growth-baseline"
    ]
  },
  {
    "id": "campus-partnerships",
    "phase": 1,
    "start": 20,
    "end": 36,
    "kind": "partner",
    "en": "Open campus and community partners",
    "ko": "대학 및 커뮤니티 제휴",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Pilot group signups with student clubs.",
      "Shortlist Australian universities and privacy or consumer groups and offer shared reward boosts."
    ],
    "stepsKo": [
      "학생 동아리와 단체 가입 파일럿을 시작한다.",
      "호주 대학과 프라이버시, 소비자 단체를 추려 공용 보상 부스트를 제안한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "growth-baseline"
    ]
  },
  {
    "id": "creator-video",
    "phase": 1,
    "start": 15,
    "end": 29,
    "kind": "video",
    "en": "Publish creator proof videos",
    "ko": "크리에이터 후기 영상 제작",
    "channels": [
      "youtube",
      "instagram"
    ],
    "steps": [
      "Film three short user stories about rewards.",
      "Show the reward balance, the vault and what is never shared, then cut vertical clips."
    ],
    "stepsKo": [
      "보상에 대한 짧은 사용자 사례 세 편을 찍는다.",
      "보상 잔액, 데이터 금고, 절대 공유하지 않는 항목을 보여주고 세로형 클립으로 편집한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-seeding"
    ]
  },
  {
    "id": "referral-program",
    "phase": 1,
    "start": 24,
    "end": 40,
    "kind": "growth",
    "en": "Launch the referral programme",
    "ko": "추천 제도 출시",
    "channels": [
      "product",
      "analytics",
      "github"
    ],
    "steps": [
      "Give every user a code for boosted rewards.",
      "Add server side attribution and fraud checks, then ship it with engineering."
    ],
    "stepsKo": [
      "모든 사용자에게 보상 부스트 추천 코드를 준다.",
      "서버 추적과 부정 가입 점검을 붙여 엔지니어링과 함께 출시한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-instrumentation",
      "kpi-dashboard"
    ]
  },
  {
    "id": "community-seeding",
    "phase": 1,
    "start": 10,
    "end": 24,
    "kind": "seeding",
    "en": "Seed privacy and finance communities",
    "ko": "커뮤니티 시딩 시작",
    "channels": [
      "reddit",
      "x",
      "discord"
    ],
    "steps": [
      "Share honest posts in Australian money forums.",
      "Answer data rights questions as the founder and track signups by referral code."
    ],
    "stepsKo": [
      "호주 재테크 포럼에 솔직한 글을 올린다.",
      "창업자 명의로 데이터 권리 질문에 답하고 추천 코드별 가입을 기록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "growth-baseline"
    ]
  },
  {
    "id": "paid-social-campaigns",
    "phase": 1,
    "start": 26,
    "end": 46,
    "kind": "campaign",
    "en": "Run the first paid tests",
    "ko": "첫 유료 광고 테스트",
    "channels": [
      "meta",
      "reddit",
      "analytics"
    ],
    "steps": [
      "Test two audiences with a small daily budget.",
      "Run three creatives on the reward offer with a hard cost per signup cap."
    ],
    "stepsKo": [
      "작은 일일 예산으로 두 타깃을 테스트한다.",
      "보상 제안 소재 세 종을 돌리고 가입당 비용 상한을 넘으면 바로 멈춘다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "kpi-dashboard",
      "funnel-instrumentation"
    ]
  },
  {
    "id": "onboarding-flow-test",
    "phase": 2,
    "start": 18,
    "end": 28,
    "kind": "testing",
    "en": "Test the first session flow",
    "ko": "첫 사용 흐름 점검",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Watch five new users sign up and share data.",
      "Note where they stall on consent, location permission and reward setup."
    ],
    "stepsKo": [
      "신규 사용자 5명이 가입하고 공유하는 과정을 지켜본다.",
      "동의, 위치 권한, 보상 설정에서 망설이는 지점을 기록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-instrumentation"
    ]
  },
  {
    "id": "onboarding-ab-test",
    "phase": 2,
    "start": 30,
    "end": 55,
    "kind": "experiment",
    "en": "A/B test onboarding steps",
    "ko": "온보딩 단계 A/B 테스트",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Compare a short consent flow against the full one.",
      "Split new signups 50/50 until each arm has 400 users and judge on first data share."
    ],
    "stepsKo": [
      "짧은 동의 흐름과 전체 흐름을 비교한다.",
      "신규 가입자를 절반씩 나눠 각 400명이 될 때까지 첫 데이터 공유율로 판정한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "onboarding-flow-test",
      "kpi-dashboard"
    ]
  },
  {
    "id": "activation-emails",
    "phase": 2,
    "start": 30,
    "end": 45,
    "kind": "conversion",
    "en": "Turn on activation emails",
    "ko": "활성화 이메일 도입",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Send a short sequence until first data share.",
      "Cover payout timing, privacy limits and exactly what gets shared in five plain emails."
    ],
    "stepsKo": [
      "첫 데이터 공유까지 짧은 이메일 시퀀스를 보낸다.",
      "지급 시점, 개인정보 한계, 공유 항목을 쉬운 말 다섯 통으로 설명한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-instrumentation"
    ]
  },
  {
    "id": "retention-cohorts",
    "phase": 2,
    "start": 38,
    "end": 58,
    "kind": "analytics",
    "en": "Map retention by cohort",
    "ko": "코호트별 재방문 분석",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Split weekly retention by signup source.",
      "Find which channels bring users still sharing data in week four."
    ],
    "stepsKo": [
      "가입 경로별 주간 유지율을 나눠 본다.",
      "4주차에도 데이터를 공유하는 사용자가 어느 채널에서 오는지 찾는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "kpi-dashboard",
      "activation-emails"
    ],
    "repeatEvery": 7
  },
  {
    "id": "reward-experiment",
    "phase": 2,
    "start": 50,
    "end": 78,
    "kind": "experiment",
    "en": "Test a flat monthly reward",
    "ko": "월 정액 보상 실험",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Compare a flat monthly reward against points.",
      "Hold 2,000 users per arm for three weeks and watch activation, retention and complaints."
    ],
    "stepsKo": [
      "월 정액 보상과 포인트 제도를 비교한다.",
      "군당 2,000명을 3주간 유지하며 활성화, 유지율, 민원을 함께 본다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "onboarding-ab-test",
      "retention-cohorts"
    ],
    "repeatEvery": 30
  },
  {
    "id": "referral-link-test",
    "phase": 2,
    "start": 42,
    "end": 50,
    "kind": "testing",
    "en": "Test referral reward amounts",
    "ko": "추천 보상 금액 테스트",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Compare two referral bonuses on invite conversion.",
      "Run it for two weeks on invite click to verified signup before fixing the rate."
    ],
    "stepsKo": [
      "추천 보너스 두 금액을 초대 전환율로 비교한다.",
      "초대 클릭에서 인증 가입까지 2주간 시험한 뒤 정식 요율을 정한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "referral-program"
    ]
  },
  {
    "id": "weekly-growth-review",
    "phase": 3,
    "start": 6,
    "end": 90,
    "kind": "monitoring",
    "en": "Run the weekly growth review",
    "ko": "주간 성장 리뷰 진행",
    "channels": [
      "slack",
      "analytics",
      "docs"
    ],
    "steps": [
      "Read the dashboard and pick next week's bets.",
      "Thirty minutes with the founders on funnel, spend and cohort deltas, each bet with an owner."
    ],
    "stepsKo": [
      "대시보드를 읽고 다음 주 과제를 고른다.",
      "창업자와 30분간 퍼널, 지출, 코호트 변화를 보고 과제마다 담당자를 정한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "growth-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "kpi-dashboard",
    "phase": 3,
    "start": 9,
    "end": 20,
    "kind": "analytics",
    "en": "Build the growth dashboard",
    "ko": "성장 대시보드 구축",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Report acquisition, activation and retention weekly.",
      "One view for waitlist, signup, consent, first share, week four retention, cost per active user and spend."
    ],
    "stepsKo": [
      "유입, 활성화, 재방문을 매주 보고한다.",
      "대기자, 가입, 동의, 첫 공유, 4주차 유지율, 활성 사용자당 비용, 지출을 한 화면에 담는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-instrumentation"
    ]
  },
  {
    "id": "spend-roi-review",
    "phase": 3,
    "start": 46,
    "end": 88,
    "kind": "monitoring",
    "en": "Review channel ROI",
    "ko": "채널별 투자 수익 점검",
    "channels": [
      "analytics",
      "docs",
      "slack"
    ],
    "steps": [
      "Cut channels above the payback threshold.",
      "Every two weeks compare cost per activated user by channel and move budget below the threshold."
    ],
    "stepsKo": [
      "회수 기준을 넘는 채널은 줄인다.",
      "2주마다 채널별 활성 사용자당 비용을 보상 예산과 비교하고 예산을 옮긴다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "paid-social-campaigns",
      "kpi-dashboard"
    ],
    "repeatEvery": 14
  },
  {
    "id": "growth-tooling",
    "phase": 3,
    "start": 56,
    "end": 72,
    "kind": "building",
    "en": "Ship growth tooling with engineering",
    "ko": "엔지니어링과 성장 도구 구축",
    "channels": [
      "github",
      "slack",
      "product"
    ],
    "steps": [
      "Spec the next growth tools engineers build.",
      "Prioritise referral tracking, boosted waitlist slots and a clean signup handoff."
    ],
    "stepsKo": [
      "엔지니어가 만들 다음 성장 도구를 기획한다.",
      "추천 추적, 대기자 부스트 슬롯, 매끄러운 가입 인계를 우선순위에 올린다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "kpi-dashboard",
      "referral-program"
    ]
  },
  {
    "id": "growth-playbook",
    "phase": 3,
    "start": 70,
    "end": 86,
    "kind": "documentation",
    "en": "Write the growth playbook",
    "ko": "성장 플레이북 정리",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Document what worked and what to stop.",
      "Capture channel costs, experiment results and the roadmap to 100k users."
    ],
    "stepsKo": [
      "효과 있었던 것과 중단할 것을 기록한다.",
      "채널 비용, 실험 결과, 10만 사용자까지의 로드맵을 정리한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "spend-roi-review",
      "reward-experiment"
    ]
  }
];

const roadmapVersion = "20261227-datalis-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'datalis-growth-strategy-v1';
    const revisionKey = 'datalis-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Use the waitlist build end to end as a first-time user and note every friction point in signup, consent and reward setup.",
    "briefKo": "대기자 빌드를 신규 사용자 입장에서 끝까지 써보고 가입, 동의, 보상 설정의 걸림돌을 기록한다.",
    "kpi": "Orientation notes shared with the founders on day one.",
    "kpiKo": "첫날 창업자에게 공유한 온보딩 점검 노트 1건.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "growth-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pull current waitlist, signup, activation and spend numbers, including the 2,847 signups shown on the site, and agree one definition per metric with the founders.",
    "briefKo": "사이트에 표시된 가입자 2,847명을 포함해 현재 대기자, 가입, 활성화, 지출 수치를 모으고 지표별 정의를 창업자와 하나로 맞춘다.",
    "kpi": "A signed-off baseline sheet covering acquisition, activation, retention and monthly spend.",
    "kpiKo": "유입, 활성화, 재방문, 월 지출을 담은 기준선 시트 승인.",
    "gate": "Growth targets and paid spend cannot be set before this sheet is agreed.",
    "gateKo": "이 시트에 합의하기 전에는 성장 목표와 유료 지출을 정하지 않는다.",
    "url": "/"
  },
  "funnel-instrumentation": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define the event schema from landing view to first data share in PostHog, with engineers wiring server events and spend imported from ad accounts.",
    "briefKo": "랜딩 조회부터 첫 데이터 공유까지 이벤트 스키마를 PostHog에 정의하고, 엔지니어가 서버 이벤트를 연결하며 광고 계정 지출을 불러온다.",
    "kpi": "Signup, consent, first share and referral events visible in one funnel.",
    "kpiKo": "가입, 동의, 첫 공유, 추천 이벤트가 한 퍼널에서 보이게 됨.",
    "gate": "No experiment starts until funnel events are verified against real signups.",
    "gateKo": "실제 가입과 퍼널 이벤트가 일치하는지 확인하기 전에는 실험을 시작하지 않는다.",
    "url": "/"
  },
  "creator-seeding": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Hand-pick 30 creators in Australian money, privacy and student niches and invite them with boosted reward slots and a tracked code.",
    "briefKo": "호주 재테크, 프라이버시, 대학생 니치 크리에이터 30명을 직접 골라 부스트 보상 슬롯과 추적 코드를 제안한다.",
    "kpi": "30 invitations sent and 10 creators posting or referring at least one signup.",
    "kpiKo": "초대 30건 발송, 크리에이터 10명이 게시 또는 가입 1명 이상 유도.",
    "gate": "Only creators who disclose the paid partnership can post.",
    "gateKo": "유료 제휴 사실을 밝히는 크리에이터만 게시할 수 있다.",
    "url": "/creator-scout"
  },
  "campus-partnerships": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build a short list of Australian universities, student clubs and privacy or consumer groups and offer group signup spots with a shared reward boost.",
    "briefKo": "호주 대학, 학생 동아리, 프라이버시와 소비자 단체 명단을 만들고 단체 가입 슬롯과 공용 보상 부스트를 제안한다.",
    "kpi": "5 partner conversations and 2 signed group signup pilots.",
    "kpiKo": "제휴 논의 5건, 단체 가입 파일럿 2건 체결.",
    "gate": "Any partner deal that costs money needs the founders' sign-off.",
    "gateKo": "비용이 드는 제휴는 창업자 승인을 받는다.",
    "url": "/market-research/opportunities"
  },
  "creator-video": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn three early user stories into short vertical proof videos showing the reward balance, the data vault and what is never shared.",
    "briefKo": "초기 사용자 3명의 이야기를 보상 잔액, 데이터 금고, 절대 공유하지 않는 정보를 담은 짧은 세로형 영상으로 만든다.",
    "kpi": "3 videos live and watch-through rate above 25 percent.",
    "kpiKo": "영상 3건 게시, 시청 완료율 25% 이상.",
    "gate": "No earnings claim beyond the FAQ range of $10 to $50 per month.",
    "gateKo": "FAQ 범위인 월 10~50달러를 넘는 수익 주장은 하지 않는다.",
    "url": "/creator-scout"
  },
  "referral-program": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Design and ship a referral scheme where both sides get a boosted reward tier, with fraud checks and a server side attribution event.",
    "briefKo": "추천한 사람과 받은 사람 모두 보상 등급이 오르는 추천 제도를 설계하고, 부정 가입 점검과 서버 추천 이벤트를 붙여 출시한다.",
    "kpi": "Share of signups from referrals and cost per referred activated user.",
    "kpiKo": "추천 유입 가입 비중, 추천으로 활성화된 사용자 1인당 비용.",
    "gate": "Referral rewards stay inside the reward budget agreed with the founders.",
    "gateKo": "추천 보상은 창업자와 합의한 보상 예산 안에서만 지급한다.",
    "url": "/"
  },
  "community-seeding": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Join Australian personal finance, privacy and side income communities with founder-led answers instead of drive-by links.",
    "briefKo": "호주 재테크, 프라이버시, 부업 커뮤니티에 링크만 뿌리지 않고 창업자 명의로 직접 답하며 소개한다.",
    "kpi": "Referral coded signups per community and posts removed for spam.",
    "kpiKo": "커뮤니티별 추천 코드 유입 가입 수, 스팸 삭제 게시물 수.",
    "gate": "Follow each community's self-promotion rules or leave it.",
    "gateKo": "각 커뮤니티의 홍보 규정을 지키지 못하면 해당 커뮤니티는 제외한다.",
    "url": "/market-research/channels"
  },
  "paid-social-campaigns": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run the first paid tests on Meta and Reddit with three creatives, a small daily cap and cost per signup as the stop rule.",
    "briefKo": "메타와 레딧에서 소재 세 종으로 첫 유료 테스트를 돌리고, 일일 예산 상한과 가입당 비용 중단 기준을 둔다.",
    "kpi": "Cost per waitlist signup and cost per activated user by audience.",
    "kpiKo": "타깃별 대기자 가입당 비용, 활성 사용자당 비용.",
    "gate": "Pause any ad set above the agreed cost per signup after 100 clicks.",
    "gateKo": "가입당 비용이 합의 기준을 넘으면 클릭 100회 시점에 광고 세트를 중지한다.",
    "url": "/market-research/channels"
  },
  "onboarding-flow-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run five moderated first sessions and watch where new users hesitate on consent, location permission and reward setup.",
    "briefKo": "신규 사용자 5명의 첫 세션을 지켜보며 동의, 위치 권한, 보상 설정에서 망설이는 지점을 찾는다.",
    "kpi": "Top three drop-off points with a fix owner for each.",
    "kpiKo": "이탈 지점 상위 3개와 각 수정 담당자 지정.",
    "gate": "Recruit participants who have never heard of Datalis.",
    "gateKo": "데이터리스를 들어본 적 없는 참가자만 모집한다.",
    "url": "/"
  },
  "onboarding-ab-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Split new signups between the current consent flow and a shorter two-step version, then judge on first data share rate within 48 hours.",
    "briefKo": "신규 가입자를 현재 동의 흐름과 두 단계로 줄인 흐름에 나눠 배정하고 48시간 내 첫 데이터 공유율로 판정한다.",
    "kpi": "First data share rate within 48 hours of signup.",
    "kpiKo": "가입 후 48시간 내 첫 데이터 공유율.",
    "gate": "Stop the test if consent completion falls without a lift in activation.",
    "gateKo": "동의 완료율이 떨어지는데 활성화가 늘지 않으면 실험을 중지한다.",
    "url": "/"
  },
  "activation-emails": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write a five email sequence that explains payout timing, privacy limits and exactly what gets shared, then pushes first data share.",
    "briefKo": "지급 시점, 개인정보 한계, 공유되는 항목을 설명하고 첫 데이터 공유로 이끄는 다섯 통 이메일 시퀀스를 쓴다.",
    "kpi": "Signup to first data share rate and email unsubscribe rate.",
    "kpiKo": "가입 대비 첫 데이터 공유 전환율, 이메일 수신 거부율.",
    "gate": "Every claim must match the privacy policy and FAQ wording.",
    "gateKo": "모든 문구는 개인정보 처리방침과 FAQ 표현과 일치해야 한다.",
    "url": "/"
  },
  "retention-cohorts": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build weekly cohorts by signup source and see which channels bring users who still share data in week four.",
    "briefKo": "가입 경로별 주간 코호트를 만들고 4주차에도 데이터를 공유하는 사용자가 어느 채널에서 오는지 본다.",
    "kpi": "Week four sharing rate by acquisition source.",
    "kpiKo": "유입 경로별 4주차 공유 유지율.",
    "gate": "A channel is only called working when week four retention is above the baseline.",
    "gateKo": "4주차 유지율이 기준선을 넘어야 해당 채널이 효과 있다고 판단한다.",
    "url": "/"
  },
  "reward-experiment": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test a flat monthly reward against the current points system on new signups, watching activation, week four retention and support complaints.",
    "briefKo": "신규 가입자를 대상으로 월 정액 보상을 현재 포인트 제도와 비교하며 활성화, 4주차 유지율, 문의 민원을 함께 본다.",
    "kpi": "Activated users per 1,000 signups and reward cost per active user.",
    "kpiKo": "가입 1,000명당 활성 사용자 수, 활성 사용자당 보상 비용.",
    "gate": "Do not ship a reward change that lifts cost per active user without a matching retention gain.",
    "gateKo": "유지율 상승 없이 활성 사용자당 비용만 오르는 보상 변경은 출시하지 않는다.",
    "url": "/"
  },
  "referral-link-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test two referral bonus amounts for two weeks and compare invite click to verified signup before fixing the permanent rate.",
    "briefKo": "추천 보너스 두 가지 금액을 2주간 비교해 초대 클릭 대비 인증 가입 전환을 확인한 뒤 정식 요율을 정한다.",
    "kpi": "Invite to verified signup conversion and referred user week two retention.",
    "kpiKo": "초대 대비 인증 가입 전환율, 추천 유입 사용자의 2주차 유지율.",
    "gate": "Ignore signups flagged by fraud checks when reading the result.",
    "gateKo": "결과 판정 시 부정 가입 표시가 붙은 계정은 제외한다.",
    "url": "/"
  },
  "weekly-growth-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A fixed weekly slot to read the dashboard with the founders and choose the next week's two or three growth bets.",
    "briefKo": "매주 같은 시간에 창업자와 대시보드를 읽고 다음 주 성장 과제 두세 개를 고른다.",
    "kpi": "Review held every week with owners and dates set for the chosen bets.",
    "kpiKo": "매주 리뷰 진행, 선택한 과제의 담당자와 일정 지정.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "kpi-dashboard": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "One dashboard showing waitlist, signup, consent, first data share, week four retention, cost per active user and spend against reward budget.",
    "briefKo": "대기자, 가입, 동의, 첫 데이터 공유, 4주차 유지율, 활성 사용자당 비용, 보상 예산 대비 지출을 한 화면에 보여주는 대시보드를 만든다.",
    "kpi": "Dashboard refreshed daily and used as the single source in the weekly review.",
    "kpiKo": "대시보드 매일 갱신, 주간 리뷰의 단일 기준으로 사용.",
    "gate": "Dashboard numbers must match event data within one day.",
    "gateKo": "대시보드 수치는 하루 안에 이벤트 데이터와 일치해야 한다.",
    "url": "/"
  },
  "spend-roi-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every two weeks compare cost per activated user by channel against the reward budget and move money to channels below the payback threshold.",
    "briefKo": "2주마다 채널별 활성 사용자당 비용을 보상 예산과 비교하고 회수 기준 이하인 채널로 예산을 옮긴다.",
    "kpi": "Blended cost per activated user and share of spend in channels under the threshold.",
    "kpiKo": "활성 사용자당 평균 비용, 기준 이하 채널에 집행된 지출 비중.",
    "gate": "Spend above the monthly budget needs sign-off before it runs.",
    "gateKo": "월 예산을 넘는 지출은 집행 전에 승인을 받는다.",
    "url": "/market-research/channels"
  },
  "growth-tooling": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write short specs for the growth tools engineers build next: referral tracking, boosted waitlist slots and a clean signup handoff.",
    "briefKo": "엔지니어가 다음에 만들 성장 도구인 추천 추적, 대기자 부스트 슬롯, 매끄러운 가입 인계의 짧은 기획서를 쓴다.",
    "kpi": "Two specs accepted into the engineering sprint with success metrics.",
    "kpiKo": "성공 지표와 함께 엔지니어링 스프린트에 채택된 기획서 2건.",
    "gate": "No custom build when an existing tool covers it at lower cost.",
    "gateKo": "기존 도구로 더 싸게 해결되면 직접 개발하지 않는다.",
    "url": "/"
  },
  "growth-playbook": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Close the quarter with a written playbook covering channel costs, experiment results, what to stop and the roadmap from early traction to 100k users.",
    "briefKo": "분기 말까지 채널 비용, 실험 결과, 중단할 것, 초기 유입에서 10만 사용자까지의 로드맵을 플레이북으로 정리한다.",
    "kpi": "Playbook reviewed with the founders and next quarter targets attached.",
    "kpiKo": "창업자 검토를 마치고 다음 분기 목표를 붙인 플레이북 완성.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  }
};
