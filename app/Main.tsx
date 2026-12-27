import Link from '@/components/Link'
import Image from '@/components/Image'
import { ProjectGrid, InProgress } from '@/components/Work'
import { getPostHref, type SiteLocale } from '@/lib/i18n'
import type { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'

export default function Main({
  posts,
  locale = 'ko',
}: {
  posts: CoreContent<Blog>[]
  locale?: SiteLocale
}) {
  const en = locale === 'en'
  return (
    <>
      <section id="work" className="strip">
        <div className="strip-head">
          <h2>{en ? 'Selected projects' : '대표 프로젝트'}</h2>
          <Link href={en ? '/en/projects' : '/projects'}>
            {en ? 'All projects' : '전체 프로젝트'} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ProjectGrid locale={locale} />
      </section>
      <InProgress en={en} />
      {posts.length > 0 && (
        <section className="strip">
          <div className="strip-head">
            <h2>{en ? 'Latest writing' : '최근 글'}</h2>
            <Link href={en ? '/en/blog' : '/blog'}>
              {en ? 'All posts' : '모든 글'} <span aria-hidden="true">→</span>
            </Link>
          </div>
          {posts.slice(0, 3).map((post) => {
            const thumb = Array.isArray(post.images) ? post.images[0] : post.images
            return (
              <Link key={post.path} href={getPostHref(post)} className="post-line">
                {typeof thumb === 'string' && thumb.startsWith('/') && (
                  <Image src={thumb} width={128} height={80} alt="" />
                )}
                <div>
                  <time dateTime={post.date}>{post.date.slice(0, 10).replaceAll('-', '.')}</time>
                  <h3>{post.title}</h3>
                </div>
                <span aria-hidden="true">↗</span>
              </Link>
            )
          })}
        </section>
      )}
    </>
  )
}
