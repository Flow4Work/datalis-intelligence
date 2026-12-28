type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "acquisition-loop",
    "name": [
      "Acquisition loop",
      "유입 루프"
    ],
    "steps": [
      "Pull cost per signup and cost per activated user by channel, pause the losers and move budget to the winners.",
      "채널별 가입당 비용과 활성 사용자당 비용을 뽑아 성과 없는 채널은 멈추고 예산을 옮긴다."
    ],
    "measurement": [
      "Cost per waitlist signup and cost per activated user by channel, weekly.",
      "채널별 대기자 가입당 비용과 활성 사용자당 비용을 매주 측정."
    ],
    "channels": [
      "analytics",
      "meta",
      "reddit"
    ]
  },
  {
    "id": "activation-experiments",
    "name": [
      "Activation experiments",
      "활성화 실험"
    ],
    "steps": [
      "Read funnel drop-offs from PostHog, write a one-page hypothesis and run one A/B test at a time until first data share rate moves.",
      "PostHog 퍼널 이탈 지점을 읽고 한 장짜리 가설을 써서 첫 데이터 공유율이 움직일 때까지 한 번에 하나씩 A/B 테스트를 돌린다."
    ],
    "measurement": [
      "First data share rate within 48 hours of signup, per experiment arm.",
      "실험군별 가입 후 48시간 내 첫 데이터 공유율."
    ],
    "channels": [
      "analytics",
      "product",
      "experiment"
    ]
  },
  {
    "id": "retention-referrals",
    "name": [
      "Retention and referrals",
      "재방문과 추천"
    ],
    "steps": [
      "Track week four sharing rate by cohort, then test referral rewards on the invite to verified signup path.",
      "코호트별 4주차 공유율을 추적하고 초대에서 인증 가입까지 경로에서 추천 보상을 실험한다."
    ],
    "measurement": [
      "Week four sharing rate and share of signups from referrals.",
      "4주차 공유 유지율, 추천 유입 가입 비중."
    ],
    "channels": [
      "analytics",
      "product",
      "gmail"
    ]
  },
  {
    "id": "weekly-review",
    "name": [
      "Weekly growth review",
      "주간 성장 리뷰"
    ],
    "steps": [
      "Meet the founders weekly, read funnel and spend deltas, and pick two or three bets with owners.",
      "매주 창업자와 만나 퍼널과 지출 변화를 읽고 담당자가 정해진 과제 두세 개를 고른다."
    ],
    "measurement": [
      "Review held on schedule and share of chosen bets shipped within two weeks.",
      "예정대로 진행된 리뷰 비중, 선택 과제의 2주 내 실행 비율."
    ],
    "channels": [
      "slack",
      "analytics",
      "docs"
    ]
  },
  {
    "id": "creator-engine",
    "name": [
      "Creator seeding engine",
      "크리에이터 섭외 엔진"
    ],
    "steps": [
      "Scout privacy, money and student creators, invite them with tracked codes, then turn the best stories into proof videos.",
      "프라이버시, 재테크, 대학생 크리에이터를 찾아 추적 코드와 함께 제안하고 가장 좋은 사례를 후기 영상으로 만든다."
    ],
    "measurement": [
      "Referral coded signups and activated users per creator.",
      "크리에이터별 추천 코드 가입 수와 활성 사용자 수."
    ],
    "channels": [
      "instagram",
      "youtube",
      "gmail"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "weekly-review",
  "growth-baseline": "weekly-review",
  "funnel-instrumentation": "activation-experiments",
  "creator-seeding": "creator-engine",
  "campus-partnerships": "acquisition-loop",
  "creator-video": "creator-engine",
  "referral-program": "retention-referrals",
  "community-seeding": "creator-engine",
  "paid-social-campaigns": "acquisition-loop",
  "onboarding-flow-test": "activation-experiments",
  "onboarding-ab-test": "activation-experiments",
  "activation-emails": "activation-experiments",
  "retention-cohorts": "retention-referrals",
  "reward-experiment": "retention-referrals",
  "referral-link-test": "retention-referrals",
  "weekly-growth-review": "weekly-review",
  "kpi-dashboard": "weekly-review",
  "spend-roi-review": "acquisition-loop",
  "growth-tooling": "activation-experiments",
  "growth-playbook": "weekly-review"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
