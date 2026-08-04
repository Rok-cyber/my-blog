import { sortPosts, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import Main from '@/app/Main'
import Hero from '@/app/Hero'
import { isKoreanPost, isWritingPost } from '@/lib/i18n'

export default async function Page() {
  const sortedPosts = sortPosts(
    allBlogs.filter((post) => isKoreanPost(post) && isWritingPost(post) && !post.draft)
  )
  const posts = allCoreContent(sortedPosts)
  return (
    <>
      <Hero /> {/* 상단 소개 */}
      <Main posts={posts} /> {/* 블로그 글 목록 */}
    </>
  )
}
