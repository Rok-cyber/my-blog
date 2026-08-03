import ProjectCaseStudy from '@/components/ProjectCaseStudy'
import { genPageMetadata } from '@/app/seo'

export const metadata = genPageMetadata({
  title: 'Production Deployment Automation 사례 연구',
  description:
    'Raspberry Pi와 Linux 장비 배포를 반복 가능하고 관찰 가능한 운영 흐름으로 바꾼 사례입니다.',
  image: '/static/images/project-deployment.svg',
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
