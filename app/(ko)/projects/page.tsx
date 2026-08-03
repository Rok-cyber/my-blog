import projectsData from '@/data/projectsData'
import Card from '@/components/Card'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '프로젝트',
  description: 'AI 제품, 운영 자동화와 풀스택 시스템을 문제·설계·검증 결과 중심으로 소개합니다.',
})

export default function Projects() {
  return (
    <>
      <div className="py-14 sm:py-20">
        <div className="max-w-3xl">
          <p className="eyebrow">선별한 개발 프로젝트</p>
          <h1 className="font-display mt-4 text-5xl leading-tight tracking-[-0.055em] sm:text-7xl">
            실제로 작동하고 검증되는 시스템
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-400">
            무엇을 만들었는지만이 아니라, 어떤 문제를 풀었고 어떤 제약 아래 설계했으며 무엇으로
            결과를 확인했는지를 기록합니다.
          </p>
        </div>
        <div className="mt-14 border-t border-gray-200 pt-8 dark:border-gray-800">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projectsData.map((d) => (
              <Card
                key={d.title}
                title={d.title}
                description={d.description}
                imgSrc={d.imgSrc}
                href={d.href}
                eyebrow={d.eyebrow}
                impact={d.impact}
                stack={d.stack}
                linkLabel={d.linkLabel}
                secondaryHref={d.secondaryHref}
                secondaryLabel={d.secondaryLabel}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
