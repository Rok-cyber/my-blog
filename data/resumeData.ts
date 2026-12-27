import { projects } from './projectsData'
import type { SiteLocale } from '@/lib/i18n'

export interface Entry {
  title: string
  subtitle?: string
  date?: string
  points?: string[]
  href?: string
}

export function resumeData(locale: SiteLocale): { name: string; entries: Entry[] }[] {
  const en = locale === 'en'
  const [htp, , vr] = projects(locale)
  return [
    {
      name: en ? 'Experience' : '경력 및 병역',
      entries: [
        {
          title: 'Digit Systems LLC',
          subtitle: 'Junior Software Development Engineer · R&D · Atlanta, GA',
          date: '2026.01.05 – 2026.10.30',
          points: en
            ? [
                'Handled 100+ on-site and remote installations for medical imaging equipment monitoring and verified each connection on the online dashboard.',
                'Automated Linux setup on 30+ Raspberry Pis using Python and shell scripts, reducing setup time from about 60 to 15 minutes per unit.',
                'Wrote 200+ Playwright end-to-end tests and identified five defects. Compared MRI controller and power module logs to narrow down stoppage investigations.',
                'Documented customer requests for the team, updated ERP and dashboard interfaces and maintained SQL files for database changes.',
              ]
            : [
                '의료영상 장비 모니터링 시스템을 현장과 원격으로 100건 이상 직접 설치하고 온라인 관제 화면에서 연결 상태를 확인했습니다.',
                'Python과 셸 스크립트로 Raspberry Pi 30대 이상의 Linux 설정을 자동화해 대당 설치 시간을 약 60분에서 15분으로 단축했습니다.',
                'Playwright E2E 테스트를 200건 이상 작성해 결함 5건을 찾았습니다. MRI가 멈췄을 때는 제어부와 전원 모듈의 로그를 대조해 조사 범위를 좁혔습니다.',
                '고객 요청을 문서화해 팀과 공유하고 ERP와 대시보드 화면을 수정했습니다. 데이터베이스 변경을 위한 SQL 파일도 관리했습니다.',
              ],
        },
        {
          title: en ? 'Republic of Korea Air Force' : '대한민국 공군 제11전투비행단',
          subtitle: en
            ? 'Operations Control Specialist · Sergeant · 11th Fighter Wing'
            : '운영통제병 · 병장',
          date: '2020.01 – 2021.10',
          points: en
            ? [
                'Maintained SQL records, monitored uninterruptible power supplies and automated shift schedules with Excel formulas.',
                'Placed first as a team in the March 2021 information security competition. Served as vice president of the coding club.',
              ]
            : [
                'SQL로 기록을 관리하고 무정전 전원장치(UPS) 상태를 점검했습니다. 엑셀 함수로 근무표 작성을 자동화했습니다.',
                '2021년 3월 정보보안 경진대회에서 팀으로 1위를 차지했습니다. 코딩 동아리 부회장으로 활동했습니다.',
              ],
        },
      ],
    },
    {
      name: en ? 'Selected projects' : '주요 프로젝트',
      entries: [
        {
          title: htp.title,
          subtitle: en ? 'Mind Elevation · Freelance' : 'Mind Elevation · 프리랜서 프로젝트',
          href: htp.href,
          date: '2026',
          points: en
            ? [
                'Built an Angular and Node.js review workflow for AI reports. Validated the JSON structure and checked evidence references against drawing observations and written inputs.',
                'The service has issued 3,000 reports in total. Of the customer reviews received, 90% were positive.',
              ]
            : [
                'Angular와 Node.js로 AI 리포트 검토 화면과 서버를 개발했습니다. JSON 형식을 검증하고 문장의 근거를 그림에서 관찰한 특징 및 사용자 답변과 대조했습니다.',
                '서비스 전체 누적 보고서 3,000건을 기록했고, 고객 리뷰 중 90%가 긍정적이었습니다.',
              ],
        },
        {
          title: vr.title,
          subtitle: 'UW–Madison · Unity · C# · Quest 3',
          href: vr.href,
          date: en ? 'Summer 2025' : '2025년 여름',
          points: [vr.description],
        },
      ],
    },
    {
      name: en ? 'Education' : '학력',
      entries: [
        {
          title: 'Columbia Engineering',
          subtitle: en
            ? 'M.S. in Artificial Intelligence · Admitted, registered for spring 2027'
            : '인공지능 석사 합격 · 2027년 봄학기 수강 신청 완료',
          date: en ? 'Starts spring 2027' : '2027년 봄 시작 예정',
          points: en
            ? [
                'Part-time, online · AI in Finance and Operations. Currently taking separate noncredit Columbia+ courses on AI APIs and video generation.',
              ]
            : [
                '온라인 파트타임 과정 · AI in Finance and Operations. 현재 Columbia+ 비학점 과정에서 AI API 활용과 AI 영상 생성을 공부하고 있습니다.',
              ],
        },
        {
          title: 'University of Wisconsin–Madison',
          subtitle: 'B.S. in Computer Sciences · GPA 3.509/4.000',
          date: '2024.09 – 2025.12',
          points: [
            en
              ? 'Scholarships included Jay C. Halls, Summer Study and Candid Coaching.'
              : 'Jay C. Halls, Summer Study, Candid Coaching 장학금 수혜',
          ],
        },
        {
          title: 'Pennsylvania State University',
          subtitle: en
            ? 'Enterprise Technology Integration · 59 credits before transfer'
            : 'Enterprise Technology Integration · 59학점 이수 후 편입',
          date: '2023.01 – 2024.08',
          points: [
            en
              ? 'World Campus and University Park (summer 2024) · Dean’s List · Smart Track mentor and mentee'
              : 'World Campus 및 University Park 대면 수업(2024년 여름) · Dean’s List · Smart Track 멘토·멘티',
          ],
        },
        {
          title: en ? 'Yeungnam University' : '영남대학교',
          subtitle: en
            ? 'Electrical Engineering · Evening program · Withdrew after 37 credits'
            : '전기공학과 야간 · 37학점 이수 후 자퇴',
          date: '2019',
          points: [
            en
              ? 'Ranked first in the department and received a full merit scholarship.'
              : '학과 수석 · 성적 전액 장학금 수혜',
          ],
        },
      ],
    },
    {
      name: en ? 'Tools & languages' : '기술 및 언어',
      entries: [
        {
          title: en ? 'Development' : '개발',
          subtitle:
            'Python · TypeScript · Java · SQL · Node.js · Angular · Spring Boot · OpenAI API · PyTorch',
        },
        {
          title: en ? 'Systems & testing' : '시스템 및 테스트',
          subtitle: 'Linux · Bash · Raspberry Pi · Docker · AWS · Playwright · Excel',
        },
        {
          title: en ? 'Languages' : '언어',
          subtitle: en
            ? 'Korean · English for work and interpreting · Duolingo English Test 125'
            : '한국어 · 업무 영어 및 한영 통역 · Duolingo English Test 125',
        },
      ],
    },
    {
      name: en ? 'Credentials' : '교육 수료',
      entries: [
        {
          title: 'AI Foundations: How Artificial Intelligence Works',
          subtitle: 'IBM · Coursera',
          date: '2026.05.14',
          href: 'https://www.coursera.org/account/accomplishments/verify/IT6J5UUO2M1X',
        },
        {
          title: 'Introduction to Generative AI Learning Path',
          subtitle: 'Google Cloud · Coursera',
          date: '2026.04.10',
          href: 'https://www.coursera.org/account/accomplishments/specialization/IZ9POZT0QKFQ',
        },
      ],
    },
  ]
}
