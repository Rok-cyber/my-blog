import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from '@/app/seo'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import { formatDate } from '@/lib/formatDate'
import { isKoreanPost } from '@/lib/i18n'

export const metadata = genPageMetadata({
  title: '학습 노트',
  description: '구현 과정에서 부딪힌 문제와 설계 판단을 다시 검토한 기록입니다.',
  alternates: { canonical: '/learning' },
})

export default function LearningPage() {
  const posts = allCoreContent(
    sortPosts(
      allBlogs.filter((post) => isKoreanPost(post) && post.section === 'learning' && !post.draft)
    )
  )

  return (
    <div className="py-14 sm:py-20">
      <header className="max-w-4xl">
        <p className="eyebrow">Learning notes</p>
        <h1 className="font-display mt-4 text-5xl leading-tight tracking-[-0.055em] sm:text-7xl">
          학습 노트
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-400">
          구현 과정에서 부딪힌 문제, 당시의 판단, 다시 검토하며 발견한 한계를 기록합니다.
        </p>
      </header>

      <div className="mt-12 max-w-4xl divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
        {posts.map((post) => (
          <article key={post.path} className="py-9 first:pt-7 sm:py-11">
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{Math.max(1, Math.round(post.readingTime?.minutes || 1))}분 읽기</span>
            </div>
            <h2 className="font-display mt-4 text-3xl leading-[1.16] tracking-[-0.04em] sm:text-4xl">
              <Link
                href={`/${post.path}`}
                className="hover:text-primary-700 dark:hover:text-primary-400 transition-colors"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">{post.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags?.map((tag) => (
                <Tag key={tag} text={tag} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
