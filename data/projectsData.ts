export interface Project {
  title: string
  description: string
  eyebrow: string
  impact: string
  stack: string[]
  href: string
  linkLabel: string
  imgSrc: string
  secondaryHref?: string
  secondaryLabel?: string
}

const projectsData: Project[] = [
  {
    title: 'HTP AI Reflection Platform',
    eyebrow: 'Flagship case study · Applied AI',
    description:
      '민감한 심리 콘텐츠를 진단처럼 단정하지 않으면서, 구조화된 AI 리포트와 검토 가능한 운영 화면으로 전달한 풀스택 제품입니다.',
    impact: '3,000+ reports · 80%+ favorable feedback',
    stack: ['Angular', 'Node.js', 'TypeScript', 'MariaDB', 'OpenAI API'],
    href: '/projects/htp-ai-reflection',
    linkLabel: '사례 연구 읽기',
    secondaryHref: 'https://github.com/Rok-cyber/HTP_Mind_Mirror',
    secondaryLabel: 'GitHub',
    imgSrc: 'https://raw.githubusercontent.com/Rok-cyber/HTP_Mind_Mirror/main/screenshot/1.png',
  },
  {
    title: 'Production Deployment Automation',
    eyebrow: 'Production systems · Field operations',
    description:
      '수작업 중심의 Raspberry Pi·Linux 설치 과정을 반복 가능한 배포 흐름으로 바꾸고, 원격 상태 확인과 E2E 검증을 운영 과정에 연결했습니다.',
    impact: 'Repeatable deployment · Observable operations',
    stack: ['Python', 'Linux', 'Raspberry Pi', 'Node.js', 'WebSocket', 'Playwright'],
    href: '/projects/production-deployment',
    linkLabel: '운영 사례 읽기',
    imgSrc: '/static/images/project-deployment.svg',
  },
  {
    title: 'TakeOutNote & Commerce',
    eyebrow: 'Full-stack systems · Portfolio project',
    description:
      '노트 작성·검색·파일 업로드와 커머스 흐름을 하나의 인증·데이터 모델 위에 구현하고 AWS에서 운영한 풀스택 프로젝트입니다.',
    impact: 'Auth · CRUD · relational data · cloud deployment',
    stack: ['PHP', 'MySQL', 'JavaScript', 'JWT', 'AWS EC2', 'AWS RDS'],
    href: 'https://github.com/Rok-cyber/TakeOutNote',
    linkLabel: 'GitHub에서 보기',
    imgSrc: '/static/images/project-takeoutnote.svg',
  },
]

export const englishProjectsData: Project[] = [
  {
    title: 'HTP AI Reflection Platform',
    eyebrow: 'Flagship case study · Applied AI',
    description:
      'A full-stack product that turns sensitive inputs into structured reflection reports while keeping non-diagnostic language and human review visible.',
    impact: '3,000+ reports · 80%+ favorable feedback',
    stack: ['Angular', 'Node.js', 'TypeScript', 'MariaDB', 'OpenAI API'],
    href: '/en/projects/htp-ai-reflection',
    linkLabel: 'Read the case study',
    secondaryHref: 'https://github.com/Rok-cyber/HTP_Mind_Mirror',
    secondaryLabel: 'GitHub',
    imgSrc: 'https://raw.githubusercontent.com/Rok-cyber/HTP_Mind_Mirror/main/screenshot/1.png',
  },
  {
    title: 'Production Deployment Automation',
    eyebrow: 'Production systems · Field operations',
    description:
      'A field deployment workflow that replaced manual Raspberry Pi and Linux setup with repeatable delivery, remote visibility, and end-to-end validation.',
    impact: 'Repeatable deployment · Observable operations',
    stack: ['Python', 'Linux', 'Raspberry Pi', 'Node.js', 'WebSocket', 'Playwright'],
    href: '/en/projects/production-deployment',
    linkLabel: 'Read the operations case',
    imgSrc: '/static/images/project-deployment.svg',
  },
  {
    title: 'TakeOutNote & Commerce',
    eyebrow: 'Full-stack systems · Portfolio project',
    description:
      'A cloud-deployed application combining note workflows, uploads, search, authentication, and commerce on one relational data model.',
    impact: 'Auth · CRUD · relational data · cloud deployment',
    stack: ['PHP', 'MySQL', 'JavaScript', 'JWT', 'AWS EC2', 'AWS RDS'],
    href: 'https://github.com/Rok-cyber/TakeOutNote',
    linkLabel: 'View on GitHub',
    imgSrc: '/static/images/project-takeoutnote.svg',
  },
]

export default projectsData
