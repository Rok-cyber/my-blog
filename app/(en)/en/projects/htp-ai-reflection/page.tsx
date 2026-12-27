import ProjectCaseStudy from '@/components/ProjectCaseStudy'
import { genPageMetadata } from '@/app/seo'

export const metadata = genPageMetadata({
  title: 'HTP Mind Mirror · AI report validation',
  description:
    'An Applied AI product case connecting structured reports, admin QA, and non-diagnostic language rules.',
  locale: 'en',
  alternates: {
    canonical: '/en/projects/htp-ai-reflection',
    languages: {
      'ko-KR': '/projects/htp-ai-reflection',
      'en-US': '/en/projects/htp-ai-reflection',
    },
  },
})

export default function EnglishHtpCaseStudyPage() {
  return <ProjectCaseStudy project="htp" locale="en" />
}
