import { ProjectsPage } from '@/components/Work'
import { genPageMetadata } from '@/app/seo'

export const metadata = genPageMetadata({
  title: 'Projects',
  description:
    'Selected work in applied AI, medical imaging deployment automation and VR baseball.',
  locale: 'en',
  alternates: {
    canonical: '/en/projects',
    languages: { 'ko-KR': '/projects', 'en-US': '/en/projects' },
  },
})

export default function Projects() {
  return <ProjectsPage locale="en" />
}
