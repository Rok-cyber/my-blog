import Link from 'next/link'

export default function Hero({ locale = 'ko' }: { locale?: 'ko' | 'en' }) {
  const isEnglish = locale === 'en'

  return (
    <section
      lang={isEnglish ? 'en' : 'ko'}
      className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.35fr_0.85fr] lg:items-center lg:gap-16 lg:py-20"
    >
      <div>
        <p className="text-primary-700 dark:text-primary-400 mb-6 text-xs font-semibold tracking-[0.18em] uppercase">
          {isEnglish
            ? 'Software Engineering · Applied AI · Production Systems'
            : '소프트웨어 엔지니어링 · 응용 AI · 운영 시스템'}
        </p>
        <h1
          className={`font-display max-w-4xl text-[clamp(2.8rem,6.5vw,6rem)] leading-[1] tracking-[-0.055em] text-balance text-gray-950 dark:text-gray-50 ${
            isEnglish ? '' : 'break-keep'
          }`}
        >
          {isEnglish ? 'Building AI systems,' : 'AI를 실제 시스템으로 만들고,'}
          <span className="text-primary-600 dark:text-primary-400 block">
            {isEnglish ? 'then proving them in production.' : '책임 있게 운영합니다.'}
          </span>
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-600 sm:text-xl dark:text-gray-400">
          {isEnglish
            ? 'I build applied AI and production software, then write about evaluation, governance, reliability, and public futures through evidence from real systems.'
            : '응용 AI와 운영 소프트웨어를 만들고, 실제 시스템에서 얻은 근거를 바탕으로 평가·거버넌스·신뢰성과 공공의 미래를 씁니다.'}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href={isEnglish ? '/en/projects' : '/projects'} className="button-primary">
            {isEnglish ? 'View projects' : '프로젝트 보기'} <span aria-hidden="true">→</span>
          </Link>
          <Link href={isEnglish ? '/en/blog' : '/blog'} className="button-secondary">
            {isEnglish ? 'Read the writing' : '글 읽기'}
          </Link>
        </div>
      </div>
      <aside className="relative overflow-hidden rounded-2xl bg-gray-950 p-7 text-gray-50 sm:p-9 dark:border dark:border-gray-800">
        <div className="bg-primary-500 absolute top-0 right-0 h-32 w-32 rounded-bl-full opacity-90" />
        <div className="bg-accent-500 absolute right-10 bottom-0 h-20 w-20 rounded-t-full opacity-80" />
        <div className="relative">
          <p className="text-primary-400 text-xs font-semibold tracking-[0.18em] uppercase">
            {isEnglish ? 'Working model' : '작업의 기준'}
          </p>
          <h2 className="font-display mt-12 max-w-xs text-4xl leading-[1.08] tracking-[-0.04em]">
            {isEnglish
              ? 'Signals first. Systems second. Futures with accountability.'
              : '기능을 넘어서, 검증과 운영까지 설계합니다.'}
          </h2>
          <div className="mt-12 divide-y divide-gray-800 border-y border-gray-800">
            {(isEnglish
              ? [
                  ['01', 'Build', 'Products · backend · automation'],
                  ['02', 'Verify', 'Evaluation · testing · observability'],
                  ['03', 'Govern', 'Authority · safety · accountability'],
                ]
              : [
                  ['01', '구축', '제품 · 백엔드 · 자동화'],
                  ['02', '검증', '평가 · 테스트 · 관찰 가능성'],
                  ['03', '운영', '권한 · 안전 · 책임'],
                ]
            ).map(([number, title, description]) => (
              <div key={number} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4">
                <span className="text-primary-400 text-xs">{number}</span>
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="mt-1 text-sm text-gray-500">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </section>
  )
}
