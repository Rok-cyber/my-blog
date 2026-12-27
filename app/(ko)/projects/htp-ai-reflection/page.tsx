import ProjectCaseStudy from '@/components/ProjectCaseStudy'
import { genPageMetadata } from '@/app/seo'

export const metadata = genPageMetadata({
  title: 'HTP Mind Mirror · AI 리포트 검증',
  description:
    '그림과 답변을 바탕으로 AI가 쓴 자기 성찰 리포트의 문장별 근거를 대조하는 과정입니다.',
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
