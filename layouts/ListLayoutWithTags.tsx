'use client'

import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import Image from '@/components/Image'
import { formatDate } from '@/lib/formatDate'
import tagData from '@/app/generated/tag-data-ko.json'
import englishTagData from '@/app/generated/tag-data-en.json'
import type { SiteLocale } from '@/lib/i18n'

interface PaginationProps {
  totalPages: number
  currentPage: number
  locale?: SiteLocale
}

interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  description?: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
  locale?: SiteLocale
  restrictTopicsToPosts?: boolean
}

function Pagination({ totalPages, currentPage, locale = 'ko' }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname
    .replace(/^\//, '')
    .replace(/\/page\/\d+\/?$/, '')
    .replace(/\/$/, '')
  const hasPrev = currentPage > 1
  const hasNext = currentPage < totalPages

  return (
    <nav className="mt-10 flex items-center justify-between border-t border-gray-200 pt-7 text-sm dark:border-gray-800">
      {hasPrev ? (
        <Link
          href={currentPage === 2 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
          rel="prev"
          className="text-link inline-flex"
        >
          ← {locale === 'en' ? 'Previous' : '이전'}
        </Link>
      ) : (
        <span className="text-gray-400">← {locale === 'en' ? 'Previous' : '이전'}</span>
      )}
      <span className="text-gray-500">
        {currentPage} / {totalPages}
      </span>
      {hasNext ? (
        <Link
          href={`/${basePath}/page/${currentPage + 1}`}
          rel="next"
          className="text-link inline-flex"
        >
          {locale === 'en' ? 'Next' : '다음'} →
        </Link>
      ) : (
        <span className="text-gray-400">{locale === 'en' ? 'Next' : '다음'} →</span>
      )}
    </nav>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  description,
  initialDisplayPosts = [],
  pagination,
  locale = 'ko',
  restrictTopicsToPosts = false,
}: ListLayoutProps) {
  const pathname = usePathname()
  const isEnglish = locale === 'en'
  const localeTagCounts = (isEnglish ? englishTagData : tagData) as Record<string, number>
  const scopedTagCounts = posts.reduce<Record<string, number>>((counts, post) => {
    post.tags?.forEach((tag) => {
      counts[tag] = (counts[tag] || 0) + 1
    })
    return counts
  }, {})
  const tagCounts = restrictTopicsToPosts ? scopedTagCounts : localeTagCounts
  const sortedTags = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a])
  const activeTag = decodeURIComponent(pathname.split('/tags/')[1]?.split('/')[0] || '')
  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  return (
    <div lang={isEnglish ? 'en' : 'ko'} className="py-14 sm:py-20">
      <header className="max-w-4xl">
        <p className="eyebrow">{isEnglish ? 'Selected field notes' : '글 아카이브'}</p>
        <h1 className="font-display mt-4 text-5xl leading-tight tracking-[-0.055em] sm:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-400">
          {description ||
            (isEnglish
              ? 'Notes on applied AI, testing and the software I build.'
              : '소프트웨어를 만들며 배운 것과 여행길에서 만난 풍경을 기록합니다.')}
        </p>
      </header>

      <div className="mt-12 grid gap-10 border-t border-gray-200 pt-8 lg:grid-cols-[220px_1fr] lg:gap-16 dark:border-gray-800">
        <aside className="min-w-0">
          <nav
            aria-label={isEnglish ? 'Writing topics' : '글 주제'}
            className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-28 lg:flex-col lg:items-start lg:overflow-visible"
          >
            <Link
              href={isEnglish ? '/en/blog' : '/blog'}
              className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition-colors lg:rounded-md ${
                pathname.startsWith(isEnglish ? '/en/blog' : '/blog')
                  ? 'bg-primary-700 text-white'
                  : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-900'
              }`}
            >
              {isEnglish ? 'All writing' : '전체 글'}{' '}
              <span className="ml-1 opacity-60">{posts.length}</span>
            </Link>
            {sortedTags.map((tag) => {
              const isActive = activeTag === slug(tag)
              return (
                <Link
                  key={tag}
                  href={`${isEnglish ? '/en' : ''}/tags/${slug(tag)}`}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-sm transition-colors lg:rounded-md ${
                    isActive
                      ? 'bg-primary-700 font-medium text-white'
                      : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-900'
                  }`}
                >
                  {tag} <span className="ml-1 opacity-60">{tagCounts[tag]}</span>
                </Link>
              )
            })}
          </nav>
        </aside>

        <div className="max-w-4xl min-w-0">
          {!displayPosts.length && (
            <p className="rounded-xl bg-gray-100 p-8 text-gray-600 dark:bg-gray-900 dark:text-gray-400">
              {isEnglish
                ? 'No English writing is available in this topic yet.'
                : '이 주제의 글이 아직 없습니다.'}
            </p>
          )}
          <div className="divide-y divide-gray-200 border-b border-gray-200 dark:divide-gray-800 dark:border-gray-800">
            {displayPosts.map((post) => {
              const { path, date, title: postTitle, summary, tags, readingTime } = post
              const thumb = Array.isArray(post.images) ? post.images[0] : post.images
              return (
                <article key={path} className="flow-root py-9 first:pt-7 sm:py-11">
                  {typeof thumb === 'string' && thumb.startsWith('/') && (
                    <Link
                      href={'/' + path}
                      aria-label={postTitle}
                      tabIndex={-1}
                      className="float-right ml-5 hidden sm:block"
                    >
                      <Image
                        src={thumb}
                        alt=""
                        width={206}
                        height={154}
                        className="aspect-[4/3] rounded-xl object-cover"
                      />
                    </Link>
                  )}
                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                    <time dateTime={date}>{formatDate(date, isEnglish ? 'en-US' : 'ko-KR')}</time>
                    <span aria-hidden="true">·</span>
                    <span>
                      {isEnglish
                        ? `${Math.max(1, Math.round(readingTime?.minutes || 1))} min read`
                        : `${Math.max(1, Math.round(readingTime?.minutes || 1))}분 읽기`}
                    </span>
                  </div>
                  <h2 className="font-display mt-4 text-2xl leading-[1.32] tracking-[-0.04em] sm:text-3xl">
                    <Link
                      href={`/${path}`}
                      className="hover:text-primary-700 dark:hover:text-primary-400 transition-colors"
                    >
                      {postTitle}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-3xl leading-7 text-gray-600 dark:text-gray-400">
                    {summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {tags?.slice(0, 5).map((tag) => (
                      <Tag key={tag} text={tag} locale={locale} />
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
          {pagination && pagination.totalPages > 1 && (
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              locale={locale}
            />
          )}
        </div>
      </div>
    </div>
  )
}
