import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import ListLayout from '@/layouts/ListLayoutWithTags'
import { isKoreanPost, isWritingPost } from '@/lib/i18n'

const POSTS_PER_PAGE = 5

export const metadata = genPageMetadata({
  title: '블로그',
  description: '소프트웨어를 만들며 배운 것과 여행길에서 만난 풍경을 기록합니다.',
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
      title="블로그"
      description="소프트웨어를 만들며 배운 것과 여행길에서 만난 풍경을 기록합니다."
      restrictTopicsToPosts
    />
  )
}
