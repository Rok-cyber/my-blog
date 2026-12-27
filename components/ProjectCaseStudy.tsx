import Link from './Link'
import Image from './Image'
import { caseStudies, type CaseStudyKey } from '@/data/projectCaseStudies'
import { projects } from '@/data/projectsData'
import type { SiteLocale } from '@/lib/i18n'

export default function ProjectCaseStudy({
  project,
  locale,
}: {
  project: CaseStudyKey
  locale: SiteLocale
}) {
  const en = locale === 'en'
  const study = caseStudies(en)[project]
  const works = projects(locale)
  const item = works.find((item) => item.id === project)!
  const next = works[project === 'htp' ? 1 : 0]
  return (
    <article className="inner case">
      <Link href={en ? '/en/projects' : '/projects'} className="text-link">
        ← {en ? 'Projects' : '프로젝트'}
      </Link>
      <header>
        <div>
          <p className="eyebrow">{study.context}</p>
          <h1>{item.title}</h1>
          <h2>{study.question}</h2>
          <p>{study.overview}</p>
        </div>
        <Image src={item.image} width={640} height={400} alt="" priority />
      </header>
      <dl>
        {study.metrics.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="story">
        {study.steps.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        <div className="stack">{study.tools}</div>
        <Link className="button-primary" href={study.url}>
          {study.link} ↗
        </Link>
      </div>
      <Link className="next-case" href={next.href}>
        {next.title} →
      </Link>
    </article>
  )
}
