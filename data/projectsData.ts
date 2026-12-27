import type { SiteLocale } from '@/lib/i18n'

export function projects(locale: SiteLocale) {
  const en = locale === 'en'
  const path = en ? '/en/projects/' : '/projects/'
  return [
    {
      id: 'htp',
      title: 'HTP Mind Mirror',
      tag: 'Applied AI',
      image: '/static/images/htp.svg',
      href: path + 'htp-ai-reflection',
      description: en
        ? 'I built a review tool that traces each AI observation to a drawing or written response.'
        : 'AI 리포트에 담긴 해석의 근거를 사용자의 그림과 답변에서 확인할 수 있게 만들었습니다.',
      stack: ['Angular', 'Node.js', 'OpenAI API'],
    },
    {
      id: 'deployment',
      title: en ? 'Medical Imaging Deployment' : '의료영상 장비 설치 자동화',
      tag: 'Automation',
      image: '/static/images/imaging.svg',
      href: path + 'production-deployment',
      description: en
        ? 'I automated Linux setup for 30+ Raspberry Pis, cutting setup time from about an hour to 15 minutes per unit.'
        : 'Raspberry Pi 30대 이상의 Linux 설정을 자동화해 대당 설치 시간을 약 60분에서 15분으로 줄였습니다.',
      stack: ['Python', 'Linux', 'Playwright'],
    },
    {
      id: 'vr',
      title: 'Hit by Pitch VR',
      tag: 'Virtual Reality',
      image: '/static/images/pitch.svg',
      href: 'https://github.com/Rok-cyber/hit-by-pitch-vr',
      description: en
        ? 'I synchronized the pitcher’s release with the flight of a virtual baseball so players can practice in the batter’s box on Quest 3.'
        : '타석에서 투구를 경험하는 Quest 3용 VR 프로토타입입니다. 투수의 손에서 공이 떠나는 동작과 공의 궤적을 맞췄습니다.',
      stack: ['Unity', 'C#', 'Quest 3'],
    },
  ]
}

export function inProgress(en: boolean) {
  return [
    [
      'Me:rror',
      en
        ? 'A reflection app where people can respond to an AI interpretation and add their own reading.'
        : 'AI가 제시한 해석에 피드백을 남기고 내 해석을 덧붙이는 자기 성찰 앱',
    ],
    [
      'College Empire',
      en
        ? 'A university management game where faculty decisions shape student graduation outcomes.'
        : '교수진을 어떻게 구성하느냐에 따라 학생들의 졸업 결과가 달라지는 대학 경영 게임',
    ],
  ]
}
