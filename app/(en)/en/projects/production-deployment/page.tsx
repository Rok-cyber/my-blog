import ProjectCaseStudy from '@/components/ProjectCaseStudy'
import { genPageMetadata } from '@/app/seo'

export const metadata = genPageMetadata({
  title: 'Medical imaging deployment automation',
  description:
    'A case study in making Raspberry Pi and Linux field-device delivery repeatable and observable.',
  locale: 'en',
  alternates: {
    canonical: '/en/projects/production-deployment',
    languages: {
      'ko-KR': '/projects/production-deployment',
      'en-US': '/en/projects/production-deployment',
    },
  },
})

export default function EnglishDeploymentCaseStudyPage() {
  return <ProjectCaseStudy project="deployment" locale="en" />
}
