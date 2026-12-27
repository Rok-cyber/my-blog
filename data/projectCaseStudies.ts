export type CaseStudyKey = 'htp' | 'deployment'

export function caseStudies(en: boolean) {
  return {
    htp: {
      context: en ? 'Mind Elevation · Freelance · 2026' : 'Mind Elevation · 프리랜서 의뢰 · 2026',
      question: en ? 'Where did that sentence come from?' : '이 문장은 그림의 어디에서 나왔을까?',
      overview: en
        ? 'A reviewer reading a reflection report needs to see why the model made an observation. I built a way to follow a statement back to the person’s original drawing and written answers.'
        : '집, 나무, 사람을 그린 그림과 글을 바탕으로 자기 성찰 리포트를 만드는 서비스입니다. 검토자가 AI의 문장을 읽으면서 그 근거가 된 입력을 함께 확인할 수 있도록 만들었습니다.',
      metrics: en
        ? [
            ['3,000', 'reports across the service'],
            ['90%', 'of customer reviews were positive'],
          ]
        : [
            ['3,000건', '서비스 전체 누적 보고서'],
            ['90%', '고객 리뷰 중 긍정 비율'],
          ],
      steps: en
        ? [
            [
              'Starting with spreadsheets',
              'In 2024 and 2025 I used Python and pandas to automate recurring Excel report work. When I built the web version, I kept the existing report flow available and gave the AI narrative its own review process.',
            ],
            [
              'Checking the references',
              'The server checks the model’s JSON against the expected sections and types. It then checks the evidence references against the observations and responses supplied for this report. A missing reference sends the output back for correction before review.',
            ],
            [
              'Reviewing the language',
              'I built the Angular report view and an admin interface to inspect results and their history. Reviewers can look for overly definitive language and keep the questions open to the reader’s own interpretation.',
            ],
            [
              'Reading the numbers',
              'The report count covers the full service. The percentage describes customer reviews. The public repository documents the architecture and interfaces without exposing customer inputs or private scoring logic.',
            ],
          ]
        : [
            [
              '엑셀에서 시작한 작업',
              '2024~2025년에는 Python과 pandas로 반복되는 엑셀 보고서 작업을 자동화했습니다. 웹 서비스로 확장하면서 기존 보고서 양식은 유지하고, AI가 작성하는 해석에는 별도의 검토 단계를 뒀습니다.',
            ],
            [
              '근거를 입력과 대조하기',
              '서버에서 AI가 돌려준 JSON에 필요한 항목이 모두 있는지, 각 값의 형식이 맞는지 확인합니다. 이어서 문장에 연결된 근거가 실제 그림에서 관찰한 특징이나 사용자의 답변에 있는지 대조합니다. 빠진 근거가 있으면 검토자가 보기 전에 다시 생성을 요청합니다.',
            ],
            [
              '사람이 검토하는 화면',
              'Angular로 리포트 화면과 관리자 검토 화면을 만들었습니다. 검토자가 생성 결과와 이력을 살펴보고, 진단처럼 단정적으로 들리는 표현이 있는지 확인할 수 있습니다. 마지막에는 사용자가 스스로 해석해 볼 질문을 담았습니다.',
            ],
            [
              '숫자를 읽는 기준',
              '보고서 수는 서비스 전체 누적 건수입니다. 긍정 비율의 기준은 고객이 남긴 리뷰입니다. GitHub에는 서비스 구조와 인터페이스를 공개했고, 실제 고객 입력과 내부 분석 규칙은 비공개로 유지했습니다.',
            ],
          ],
      tools: 'TypeScript · Angular · Node.js · Express · MariaDB · OpenAI API',
      url: 'https://github.com/Rok-cyber/HTP_Mind_Mirror',
      link: en ? 'Architecture on GitHub' : 'GitHub에서 구조 보기',
    },
    deployment: {
      context: 'Digit Systems LLC · R&D · 2026',
      question: en ? 'When is an installation complete?' : '설치는 언제 끝났다고 할 수 있을까?',
      overview: en
        ? 'At Digit Systems, I handled on-site and remote installations for medical imaging monitoring. My final check was to open the online platform and confirm that the equipment was reporting its status.'
        : 'Digit Systems에서 의료영상 장비 모니터링 시스템을 현장과 원격으로 설치했습니다. 마지막 단계는 온라인 관제 화면에서 해당 장비의 상태가 정상적으로 들어오는지 직접 확인하는 일이었습니다.',
      metrics: en
        ? [
            ['100+', 'installations I handled'],
            ['30+', 'Raspberry Pis configured'],
            ['~60 → 15 min', 'setup time per unit'],
          ]
        : [
            ['100건 이상', '직접 진행한 현장·원격 설치'],
            ['30대 이상', '자동 설정한 Raspberry Pi'],
            ['약 60분 → 15분', '대당 설치 시간'],
          ],
      steps: en
        ? [
            [
              'The repeated steps',
              'I used Python and shell scripts to automate recurring Linux setup tasks on Raspberry Pi devices. This shortened the hands-on setup for each unit and left more time to confirm that it communicated with the platform.',
            ],
            [
              'From field requests to tests',
              'I documented customer requests for the R&D team, updated the ERP and monitoring interfaces, and maintained the SQL files for database changes. I wrote over 200 Playwright end-to-end tests and identified five defects.',
            ],
            [
              'When an MRI stopped',
              'I compared timestamps in the control computer, control board and power module logs to narrow the investigation. I documented the checks for the team to use on subsequent cases.',
            ],
            [
              'Public demo',
              'I built a separate Linux storage demo to show a repeatable setup and verification process. It contains no company deployment scripts or customer data.',
            ],
          ]
        : [
            [
              '반복 설정을 스크립트로 옮기기',
              'Raspberry Pi마다 반복하던 Linux 설정을 Python과 셸 스크립트로 자동화했습니다. 한 대를 준비하는 시간이 약 1시간에서 15분으로 줄어들면서, 장비가 관제 플랫폼과 제대로 통신하는지 확인하는 데 시간을 더 쓸 수 있었습니다.',
            ],
            [
              '현장의 요청을 테스트로 연결하기',
              '고객이 요청한 내용을 문서로 정리해 R&D 팀과 공유했습니다. ERP와 모니터링 화면을 수정하고 데이터베이스 변경에 필요한 SQL 파일을 관리했습니다. Playwright로 E2E 테스트를 200건 이상 작성해 결함 5건을 찾았습니다.',
            ],
            [
              'MRI가 멈췄을 때',
              '제어 컴퓨터와 제어 보드, 전원 모듈에 남은 로그를 같은 시간대끼리 대조해 원인 조사 범위를 좁혔습니다. 다음 점검에서 팀이 같은 순서로 확인할 수 있도록 절차를 기록했습니다.',
            ],
            [
              '공개 데모',
              '반복 설치와 확인 과정을 보여 주기 위해 별도의 Linux 저장소 데모를 만들었습니다. 회사의 배포 스크립트와 고객 정보는 공개하지 않았습니다.',
            ],
          ],
      tools: 'Python · Bash · Linux · Raspberry Pi · Node.js · Angular · SQL · Playwright',
      url: 'https://github.com/Rok-cyber/Portable-LUKS-Vault-Demo',
      link: en ? 'Linux demo on GitHub' : 'GitHub에서 Linux 데모 보기',
    },
  }
}
