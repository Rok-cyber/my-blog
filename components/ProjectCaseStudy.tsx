import Image from '@/components/Image'
import Link from '@/components/Link'
import {
  projectCaseStudies,
  type CaseStudyKey,
  type CaseStudyLocale,
} from '@/data/projectCaseStudies'

export default function ProjectCaseStudy({
  project,
  locale,
}: {
  project: CaseStudyKey
  locale: CaseStudyLocale
}) {
  const content = projectCaseStudies[locale][project]
  const isEnglish = locale === 'en'

  return (
    <article lang={isEnglish ? 'en' : 'ko'} className="py-14 sm:py-20">
      <Link href={isEnglish ? '/en/projects' : '/projects'} className="text-link inline-flex">
        ← {isEnglish ? 'All projects' : '모든 프로젝트'}
      </Link>
      <header className="mt-10 max-w-5xl">
        <p className="eyebrow">{content.eyebrow}</p>
        <h1 className="font-display mt-5 max-w-5xl text-[clamp(2.8rem,6vw,6rem)] leading-[1] tracking-[-0.055em] text-balance">
          {content.title}
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-600 sm:text-xl dark:text-gray-300">
          {content.summary}
        </p>
        <dl className="mt-9 grid gap-3 text-sm sm:grid-cols-3">
          {[
            [isEnglish ? 'Role' : '역할', content.role],
            [isEnglish ? 'Period' : '기간', content.period],
            [isEnglish ? 'Disclosure' : '공개 범위', content.status],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-gray-200 bg-gray-100 p-4 dark:border-gray-800 dark:bg-gray-900"
            >
              <dt className="text-xs font-semibold tracking-[0.12em] text-gray-500 uppercase">
                {label}
              </dt>
              <dd className="mt-2 leading-6 text-gray-800 dark:text-gray-200">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {content.image && (
        <div className="mt-12 overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-900">
          <Image
            src={content.image}
            alt=""
            width={1200}
            height={750}
            className="h-auto w-full object-cover"
            priority
          />
        </div>
      )}

      <section
        className="mt-12 grid gap-4 sm:grid-cols-3"
        aria-label={isEnglish ? 'Project outcomes' : '프로젝트 성과'}
      >
        {content.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl bg-gray-950 p-6 text-gray-50 dark:border dark:border-gray-800"
          >
            <p className="font-display text-4xl tracking-[-0.04em]">{metric.value}</p>
            <p className="mt-2 text-sm text-gray-400">{metric.label}</p>
          </div>
        ))}
      </section>

      <div className="mx-auto mt-20 max-w-4xl space-y-20">
        <CaseSection number="01" title={content.problemTitle}>
          <ul className="space-y-4 text-lg leading-8 text-gray-700 dark:text-gray-300">
            {content.problem.map((item) => (
              <li key={item} className="border-primary-300 border-l-2 pl-5">
                {item}
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection number="02" title={content.architectureTitle}>
          <ol className="grid gap-4 sm:grid-cols-2">
            {content.architecture.map((step, index) => (
              <li key={step.title} className="card-surface p-6">
                <span className="text-primary-700 dark:text-primary-400 text-xs font-semibold">
                  0{index + 1}
                </span>
                <h3 className="font-display mt-4 text-2xl tracking-[-0.035em]">{step.title}</h3>
                <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection number="03" title={content.decisionsTitle}>
          <div className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
            {content.decisions.map((decision) => (
              <div
                key={decision.title}
                className="grid gap-3 py-7 sm:grid-cols-[240px_1fr] sm:gap-8"
              >
                <h3 className="font-display text-2xl tracking-[-0.035em]">{decision.title}</h3>
                <p className="leading-7 text-gray-600 dark:text-gray-300">{decision.description}</p>
              </div>
            ))}
          </div>
        </CaseSection>

        <CaseSection number="04" title={content.evidenceTitle}>
          <ul className="grid gap-4 sm:grid-cols-3">
            {content.evidence.map((item) => (
              <li
                key={item}
                className="rounded-xl bg-gray-100 p-5 leading-7 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection number="05" title={content.boundariesTitle}>
          <div className="border-primary-200 bg-primary-50 dark:border-primary-900 dark:bg-primary-950/40 rounded-2xl border p-7">
            <ul className="space-y-3 leading-7 text-gray-700 dark:text-gray-300">
              {content.boundaries.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>
        </CaseSection>

        <section className="border-t border-gray-200 pt-8 dark:border-gray-800">
          <p className="eyebrow">{isEnglish ? 'Stack' : '기술 스택'}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {content.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-700"
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            {content.repository && (
              <Link href={content.repository} className="button-primary">
                {isEnglish ? 'Review the public repository' : '공개 저장소 보기'} →
              </Link>
            )}
            <Link
              href={`mailto:rokbnoc@gmail.com?subject=${encodeURIComponent(content.title)}`}
              className="button-secondary"
            >
              {isEnglish ? 'Ask about this work' : '프로젝트 문의'}
            </Link>
          </div>
        </section>
      </div>
    </article>
  )
}

function CaseSection({
  number,
  title,
  children,
}: {
  number: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section>
      <div className="mb-8 flex items-center gap-4 border-b border-gray-200 pb-4 dark:border-gray-800">
        <span className="text-primary-700 dark:text-primary-400 text-xs font-semibold">
          {number}
        </span>
        <h2 className="font-display text-4xl tracking-[-0.045em]">{title}</h2>
      </div>
      {children}
    </section>
  )
}
