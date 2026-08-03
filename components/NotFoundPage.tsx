import Link from '@/components/Link'
import type { SiteLocale } from '@/lib/i18n'

export default function NotFoundPage({ locale }: { locale: SiteLocale }) {
  const isEnglish = locale === 'en'

  return (
    <section className="flex min-h-[60vh] flex-col items-start justify-center py-20 md:flex-row md:items-center md:gap-10">
      <p className="font-display border-gray-300 text-8xl leading-none tracking-[-0.06em] md:border-r md:pr-10 dark:border-gray-700">
        404
      </p>
      <div className="mt-8 max-w-md md:mt-0">
        <h1 className="font-display text-4xl leading-tight tracking-[-0.04em]">
          {isEnglish ? 'This page could not be found.' : '페이지를 찾을 수 없습니다.'}
        </h1>
        <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
          {isEnglish
            ? 'The address may have changed, or the page may no longer be available.'
            : '주소가 변경되었거나 더 이상 제공되지 않는 페이지일 수 있습니다.'}
        </p>
        <Link href={isEnglish ? '/en' : '/'} className="button-primary mt-8">
          {isEnglish ? 'Back to homepage' : '홈으로 돌아가기'}
        </Link>
      </div>
    </section>
  )
}
