export type CaseStudyKey = 'htp' | 'deployment'
export type CaseStudyLocale = 'ko' | 'en'

type CaseStudy = {
  eyebrow: string
  title: string
  summary: string
  role: string
  period: string
  status: string
  metrics: { value: string; label: string }[]
  problemTitle: string
  problem: string[]
  architectureTitle: string
  architecture: { title: string; description: string }[]
  decisionsTitle: string
  decisions: { title: string; description: string }[]
  evidenceTitle: string
  evidence: string[]
  boundariesTitle: string
  boundaries: string[]
  stack: string[]
  image?: string
  repository?: string
}

export const projectCaseStudies: Record<CaseStudyLocale, Record<CaseStudyKey, CaseStudy>> = {
  ko: {
    htp: {
      eyebrow: 'Applied AI · 대표 사례 연구',
      title: '민감한 입력을 구조화된 AI 성찰 리포트로 바꾸기',
      summary:
        '레거시 HTP 리포트 흐름을 현대적인 풀스택 제품으로 재구성했습니다. 자유 형식 생성에 의존하지 않고, 타입이 있는 리포트 계약·검토 화면·비진단 언어 원칙을 하나의 제품 흐름으로 연결했습니다.',
      role: '제품 설계 · 풀스택 개발 · AI 통합',
      period: '2026.05 — 현재',
      status: '공개 포트폴리오 버전 · 핵심 생성 로직 비공개',
      metrics: [
        { value: '3,000+', label: '생성된 리포트' },
        { value: '80%+', label: '긍정적 사용자 피드백' },
        { value: 'Typed JSON', label: '리포트 계약' },
      ],
      problemTitle: '문제와 제약',
      problem: [
        '기존 리포트 흐름은 화면과 데이터 구조가 분리돼 있어 일관된 프리미엄 경험으로 확장하기 어려웠습니다.',
        '심리 콘텐츠는 자연스러운 문장만으로 충분하지 않습니다. 진단처럼 단정하거나 사용자의 정체성을 고정하지 않는 언어와 검토 경로가 필요했습니다.',
        '실제 생성·점수화 규칙에는 사유 지식재산이 포함돼 있어, 포트폴리오에서는 구조를 보여주면서 핵심 로직과 사용자 데이터를 공개하지 않아야 했습니다.',
      ],
      architectureTitle: '제품 흐름',
      architecture: [
        {
          title: '입력과 인증',
          description: '회원·관리자 경로를 분리하고 이미지와 텍스트 입력을 안전하게 전달합니다.',
        },
        {
          title: '구조화된 생성',
          description: '비공개 분석 파이프라인이 안전·톤 규칙을 적용한 리포트 JSON을 생성합니다.',
        },
        {
          title: '계약 검증',
          description:
            '타입이 있는 PremiumNarrativeReport 계약으로 자유 형식 출력의 변동을 제한합니다.',
        },
        {
          title: '렌더링과 QA',
          description: 'Angular 리포트 컴포넌트와 관리자 화면에서 결과·이력·표현을 검토합니다.',
        },
      ],
      decisionsTitle: '핵심 설계 결정',
      decisions: [
        {
          title: '자유 형식 텍스트 대신 구조화된 계약',
          description:
            '섹션, 차트, 성찰 질문을 JSON 계약으로 고정해 UI와 생성 파이프라인의 경계를 명확히 했습니다.',
        },
        {
          title: '기본 리포트와 AI 리포트 분리',
          description:
            '기존 경험을 깨지 않고 프리미엄 내러티브를 독립된 렌더러와 데이터 흐름으로 추가했습니다.',
        },
        {
          title: '관리자 QA를 제품의 일부로 설계',
          description:
            '생성 버튼만 만드는 대신 payload와 이력을 확인할 수 있는 운영 화면을 함께 구성했습니다.',
        },
        {
          title: '비진단 언어 원칙',
          description:
            '임상 진단이나 결정론적 성격 판단을 피하고, 가능성과 자기성찰을 중심으로 표현하도록 제한했습니다.',
        },
      ],
      evidenceTitle: '확인 가능한 증거',
      evidence: [
        '공개 저장소에서 Angular 리포트 렌더러, 인증 흐름, 관리자 API 클라이언트와 타입 모델을 검토할 수 있습니다.',
        'API 계약, 공개 아키텍처, 톤·안전 규칙과 포트폴리오 공개 범위를 문서화했습니다.',
        '운영 기록 기준 3,000건 이상의 리포트가 생성됐고, 수집된 사용자 피드백의 80% 이상이 긍정적이었습니다.',
      ],
      boundariesTitle: '안전과 공개 범위',
      boundaries: [
        '이 제품은 자기성찰과 제품 시연을 위한 도구이며 의료 진단·치료 도구가 아닙니다.',
        '공개 저장소에는 실제 사용자 데이터, 비공개 점수화·프롬프트·해석 로직과 운영 비밀값이 포함되지 않습니다.',
        '사용자 피드백 수치는 제품 기록을 요약한 것이며 임상적 효능을 의미하지 않습니다.',
      ],
      stack: [
        'Angular 20',
        'RxJS',
        'Node.js',
        'Express',
        'TypeScript',
        'MySQL',
        'OpenAI Responses API',
      ],
      image: 'https://raw.githubusercontent.com/Rok-cyber/HTP_Mind_Mirror/main/screenshot/2.png',
      repository: 'https://github.com/Rok-cyber/HTP_Mind_Mirror',
    },
    deployment: {
      eyebrow: 'Production systems · 운영 사례',
      title: '현장 장비 배포를 반복 가능하고 관찰 가능한 흐름으로 만들기',
      summary:
        '수작업 절차에 의존하던 Raspberry Pi·Linux 설치를 버전이 있는 이미지, 첫 부팅 자동화, 원격 상태 확인과 E2E 검증이 연결된 운영 흐름으로 바꿨습니다. 고객·회사 식별 정보와 비공개 구현은 제외했습니다.',
      role: '백엔드 · 배포 자동화 · 운영 품질',
      period: '2026.01 — 현재',
      status: '고용 경험 요약 · 구현 세부사항 비공개',
      metrics: [
        { value: '30+', label: '자동화가 적용된 장비' },
        { value: '100+', label: '모니터링 설치 환경' },
        { value: '200+', label: 'Playwright E2E 테스트' },
      ],
      problemTitle: '문제와 제약',
      problem: [
        '장비별 수동 설치는 단계 누락과 환경 차이를 만들고, 장애가 발생했을 때 어떤 상태인지 원격에서 파악하기 어려웠습니다.',
        '현장 장비는 일반 웹 서비스처럼 즉시 교체하거나 수시로 접속할 수 없으므로, 첫 부팅과 복구 경로가 예측 가능해야 했습니다.',
        '의료영상 운영 환경을 지원하는 업무 특성상 고객 정보와 내부 네트워크·배포 세부사항은 포트폴리오에 공개할 수 없습니다.',
      ],
      architectureTitle: '운영 흐름',
      architecture: [
        {
          title: '버전이 있는 이미지',
          description: '공통 기반 환경을 이미지화해 장비별 편차를 줄입니다.',
        },
        {
          title: '첫 부팅 자동화',
          description: 'Python과 Linux 서비스가 설치·설정 순서를 반복 가능한 절차로 실행합니다.',
        },
        {
          title: '원격 상태 확인',
          description: 'Node.js·Python·WebSocket 흐름으로 장비 상태와 연결 상태를 확인합니다.',
        },
        {
          title: '회귀 검증',
          description:
            'Playwright E2E 테스트로 운영 웹 흐름과 주요 장애 시나리오를 지속적으로 점검합니다.',
        },
      ],
      decisionsTitle: '핵심 설계 결정',
      decisions: [
        {
          title: '설치 문서를 실행 가능한 절차로 전환',
          description:
            '사람이 순서를 기억하는 대신 스크립트와 서비스 의존성이 순서를 보장하도록 만들었습니다.',
        },
        {
          title: '성공 여부보다 상태를 남기기',
          description:
            '설치·연결 실패가 발생했을 때 원격에서 원인을 좁힐 수 있도록 단계별 상태와 로그를 연결했습니다.',
        },
        {
          title: '운영 UI까지 테스트 범위에 포함',
          description:
            '배포 스크립트뿐 아니라 실제 사용자가 거치는 웹 흐름을 E2E 테스트로 검증했습니다.',
        },
        {
          title: '보안 주장을 위협 모델과 분리하지 않기',
          description:
            '장치 식별자만으로 만든 키를 강한 비밀키로 표현하지 않고, 배포 자동화와 키 관리 문제를 구분합니다.',
        },
      ],
      evidenceTitle: '확인 가능한 결과',
      evidence: [
        '운영 기록 기준 30대 이상의 장비에 자동화된 설치 흐름을 적용했습니다.',
        '100곳 이상의 설치 환경을 지원하는 원격 모니터링 흐름을 개발·검증했습니다.',
        '200건 이상의 Playwright 테스트를 구축하고 실제 애플리케이션 결함을 발견해 수정했습니다.',
      ],
      boundariesTitle: '공개 범위',
      boundaries: [
        '고객명, 네트워크 구조, 장비 식별 정보, 비밀값과 실제 운영 화면은 공개하지 않습니다.',
        '수치는 개인이 수행한 업무 기록을 요약하며 회사 전체 시스템의 규모를 의미하지 않습니다.',
        '이 페이지는 문제 해결 방식과 운영 사고를 보여주기 위한 사례 요약입니다.',
      ],
      stack: ['Python', 'Linux', 'Raspberry Pi', 'Node.js', 'WebSocket', 'MySQL', 'Playwright'],
      image: '/static/images/project-deployment.svg',
    },
  },
  en: {
    htp: {
      eyebrow: 'Applied AI · Flagship case study',
      title: 'Turning sensitive inputs into structured AI reflection reports',
      summary:
        'I rebuilt a legacy HTP reporting flow as a modern full-stack product, connecting a typed report contract, review surfaces, and non-diagnostic language rules instead of relying on unconstrained prose generation.',
      role: 'Product design · Full-stack engineering · AI integration',
      period: 'May 2026 — Present',
      status: 'Public portfolio version · Core generation logic redacted',
      metrics: [
        { value: '3,000+', label: 'Reports generated' },
        { value: '80%+', label: 'Favorable feedback' },
        { value: 'Typed JSON', label: 'Report contract' },
      ],
      problemTitle: 'Problem and constraints',
      problem: [
        'The legacy report flow separated presentation from data in ways that made a consistent premium experience difficult to extend.',
        'Sensitive psychology content needs more than fluent language. It needs non-diagnostic wording, bounded claims, and a review path.',
        'The production scoring and generation rules are proprietary, so the public portfolio must show the architecture without exposing private logic or user data.',
      ],
      architectureTitle: 'Product flow',
      architecture: [
        {
          title: 'Input and identity',
          description:
            'Member and admin routes carry image and text inputs through authenticated flows.',
        },
        {
          title: 'Structured generation',
          description:
            'A private pipeline applies analysis plus safety and tone rules to report JSON.',
        },
        {
          title: 'Contract validation',
          description:
            'A typed PremiumNarrativeReport shape bounds variation from free-form output.',
        },
        {
          title: 'Rendering and QA',
          description:
            'Angular report components and admin surfaces expose results, history, and presentation for review.',
        },
      ],
      decisionsTitle: 'Key engineering decisions',
      decisions: [
        {
          title: 'Structured contract over free-form prose',
          description:
            'Sections, charts, and prompts are modeled in JSON so the UI and generation pipeline have a stable boundary.',
        },
        {
          title: 'Separate basic and AI reports',
          description:
            'The premium narrative was added as an independent renderer and data flow without breaking the existing report experience.',
        },
        {
          title: 'Treat admin QA as product work',
          description:
            'The system includes payload and history review instead of stopping at a generate button.',
        },
        {
          title: 'Non-diagnostic language rules',
          description:
            'Wording avoids clinical diagnosis and deterministic identity claims, focusing instead on possibilities and reflection.',
        },
      ],
      evidenceTitle: 'Reviewable evidence',
      evidence: [
        'The public repository exposes the Angular report renderer, authentication flow, admin API clients, and typed models.',
        'API contracts, public architecture, tone and safety rules, and redaction boundaries are documented.',
        'Production records show 3,000+ reports generated and more than 80% favorable collected feedback.',
      ],
      boundariesTitle: 'Safety and disclosure boundaries',
      boundaries: [
        'The product is for reflection and demonstration, not medical diagnosis or treatment.',
        'The public repository excludes user data, private scoring, prompts, interpretation logic, and runtime secrets.',
        'Feedback figures summarize product records and do not represent clinical efficacy.',
      ],
      stack: [
        'Angular 20',
        'RxJS',
        'Node.js',
        'Express',
        'TypeScript',
        'MySQL',
        'OpenAI Responses API',
      ],
      image: 'https://raw.githubusercontent.com/Rok-cyber/HTP_Mind_Mirror/main/screenshot/2.png',
      repository: 'https://github.com/Rok-cyber/HTP_Mind_Mirror',
    },
    deployment: {
      eyebrow: 'Production systems · Operations case',
      title: 'Making field-device delivery repeatable and observable',
      summary:
        'I replaced manual Raspberry Pi and Linux setup with an operating flow connecting versioned images, first-boot automation, remote visibility, and end-to-end validation. Customer identity and proprietary implementation details are intentionally omitted.',
      role: 'Backend · Deployment automation · Operational quality',
      period: 'Jan. 2026 — Present',
      status: 'Employment case summary · Implementation private',
      metrics: [
        { value: '30+', label: 'Devices using automation' },
        { value: '100+', label: 'Monitored installations' },
        { value: '200+', label: 'Playwright E2E tests' },
      ],
      problemTitle: 'Problem and constraints',
      problem: [
        'Manual device setup created missed steps and environment drift while making remote diagnosis difficult.',
        'Field hardware cannot be replaced or accessed like a typical web instance, so first boot and recovery paths must be predictable.',
        'The work supports medical-imaging operations, which means customer, network, and deployment details cannot be shared publicly.',
      ],
      architectureTitle: 'Operating flow',
      architecture: [
        {
          title: 'Versioned image',
          description: 'A common base environment reduces device-by-device drift.',
        },
        {
          title: 'First-boot automation',
          description:
            'Python and Linux services execute installation and configuration in a repeatable order.',
        },
        {
          title: 'Remote visibility',
          description: 'Node.js, Python, and WebSocket flows expose device and connection status.',
        },
        {
          title: 'Regression validation',
          description:
            'Playwright E2E tests exercise operational web flows and important failure scenarios.',
        },
      ],
      decisionsTitle: 'Key engineering decisions',
      decisions: [
        {
          title: 'Turn instructions into executable procedure',
          description:
            'Scripts and service dependencies enforce the sequence instead of relying on operator memory.',
        },
        {
          title: 'Record state, not just success',
          description:
            'Step-level status and logs help narrow failures when a field installation cannot be accessed directly.',
        },
        {
          title: 'Include the operations UI in test scope',
          description:
            'E2E coverage validates user-facing workflows as well as deployment automation.',
        },
        {
          title: 'Keep security claims tied to a threat model',
          description:
            'Device identifiers alone are not described as strong secrets; automation and key management remain separate problems.',
        },
      ],
      evidenceTitle: 'Reviewable outcomes',
      evidence: [
        'Operational records show the automated setup flow applied across more than 30 devices.',
        'The remote monitoring work supports and validates more than 100 installation environments.',
        'More than 200 Playwright tests found real application defects and continue to protect key workflows.',
      ],
      boundariesTitle: 'Disclosure boundaries',
      boundaries: [
        'Customer names, network topology, device identifiers, secrets, and production screens are not disclosed.',
        'Figures summarize work I performed and do not describe the scale of the employer’s full system.',
        'This page is a case summary focused on operational reasoning and problem solving.',
      ],
      stack: ['Python', 'Linux', 'Raspberry Pi', 'Node.js', 'WebSocket', 'MySQL', 'Playwright'],
      image: '/static/images/project-deployment.svg',
    },
  },
}
