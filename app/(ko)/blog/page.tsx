import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import ListLayout from '@/layouts/ListLayoutWithTags'
import { isKoreanPost, isWritingPost } from '@/lib/i18n'

const POSTS_PER_PAGE = 5

export const metadata = genPageMetadata({
  title: 'AI·소프트웨어 글',
  description: '응용 AI, 운영 소프트웨어, 평가, 보안, 거버넌스에 관한 글입니다.',
})

export default async function BlogPage(props: { searchParams: Promise<{ page: string }> }) {
  const posts = allCoreContent(
    sortPosts(allBlogs.filter((post) => isKoreanPost(post) && isWritingPost(post) && !post.draft))
  )
  const pageNumber = 1
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE)
  const initialDisplayPosts = posts.slice(0, POSTS_PER_PAGE * pageNumber)
  const pagination = {
    currentPage: pageNumber,
    totalPages: totalPages,
  }

  return (
    <ListLayout
      posts={posts}
      initialDisplayPosts={initialDisplayPosts}
      pagination={pagination}
      title="AI·소프트웨어 글"
      description="응용 AI와 운영 소프트웨어를 평가, 보안, 거버넌스의 관점에서 검토합니다."
      restrictTopicsToPosts
    />
  )
}
