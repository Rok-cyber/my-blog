import ProjectCaseStudy from '@/components/ProjectCaseStudy'
import { genPageMetadata } from '@/app/seo'

export const metadata = genPageMetadata({
  title: 'HTP AI Reflection Platform 사례 연구',
  description:
    '구조화된 AI 리포트, 관리자 QA, 비진단 언어 원칙을 연결한 Applied AI 제품 사례 연구입니다.',
  image: 'https://raw.githubusercontent.com/Rok-cyber/HTP_Mind_Mirror/main/screenshot/2.png',
  alternates: {
    canonical: '/projects/htp-ai-reflection',
    languages: {
      'ko-KR': '/projects/htp-ai-reflection',
      'en-US': '/en/projects/htp-ai-reflection',
    },
  },
})

export default function HtpCaseStudyPage() {
  return <ProjectCaseStudy project="htp" locale="ko" />
}
