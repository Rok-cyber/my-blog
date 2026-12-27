import ProjectCaseStudy from '@/components/ProjectCaseStudy'
import { genPageMetadata } from '@/app/seo'

export const metadata = genPageMetadata({
  title: '의료영상 장비 설치 자동화',
  description:
    'Raspberry Pi 설정을 자동화해 설치 시간을 줄이고 온라인에서 연결을 확인한 과정입니다.',
  alternates: {
    canonical: '/projects/production-deployment',
    languages: {
      'ko-KR': '/projects/production-deployment',
      'en-US': '/en/projects/production-deployment',
    },
  },
})

export default function DeploymentCaseStudyPage() {
  return <ProjectCaseStudy project="deployment" locale="ko" />
}
