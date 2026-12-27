import { ProjectsPage } from '@/components/Work'
import { genPageMetadata } from '@/app/seo'

export const metadata = genPageMetadata({
  title: '프로젝트',
  description: '이성록의 AI 리포트 검증, 의료영상 장비 설치 자동화, VR 야구 프로젝트.',
  locale: 'ko',
  alternates: {
    canonical: '/projects',
    languages: { 'ko-KR': '/projects', 'en-US': '/en/projects' },
  },
})

export default function Projects() {
  return <ProjectsPage locale="ko" />
}
