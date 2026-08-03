type TocItem = {
  value: string
  url: string
  depth: number
}

export default function PostTableOfContents({
  toc,
  locale,
}: {
  toc?: TocItem[]
  locale: 'ko' | 'en'
}) {
  const items = (toc || []).filter((item) => item.depth >= 2 && item.depth <= 3)
  if (items.length < 3) return null

  return (
    <details className="group mb-10 rounded-xl border border-gray-200 bg-gray-100 px-5 py-4 dark:border-gray-800 dark:bg-gray-900">
      <summary className="cursor-pointer list-none font-semibold text-gray-900 marker:hidden dark:text-gray-100">
        <span className="flex items-center justify-between gap-4">
          {locale === 'en' ? 'On this page' : '이 글의 목차'}
          <span
            aria-hidden="true"
            className="text-primary-700 dark:text-primary-400 transition-transform group-open:rotate-45"
          >
            +
          </span>
        </span>
      </summary>
      <nav
        aria-label={locale === 'en' ? 'Table of contents' : '글 목차'}
        className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-800"
      >
        <ol className="space-y-2 text-sm leading-6">
          {items.map((item) => (
            <li key={item.url} className={item.depth === 3 ? 'pl-4' : ''}>
              <a
                href={item.url}
                className="hover:text-primary-700 dark:hover:text-primary-300 text-gray-600 dark:text-gray-400"
              >
                {item.value}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  )
}
