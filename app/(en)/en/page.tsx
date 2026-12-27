import { sortPosts, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import Main from '@/app/Main'
import Hero from '@/app/Hero'
import { genPageMetadata } from '@/app/seo'
import { isEnglishPost, isWritingPost } from '@/lib/i18n'

export const metadata = genPageMetadata({
  title: 'Software Engineer · Applied AI & Automation',
  description:
    'Seongrok Lee is a software engineer in Daegu, South Korea. Explore his work on medical imaging deployments, AI report validation and VR baseball.',
  locale: 'en',
  alternates: {
    canonical: '/en',
    languages: { 'ko-KR': '/', 'en-US': '/en' },
  },
})

export default async function EnglishHomePage() {
  const posts = allCoreContent(
    sortPosts(allBlogs.filter((post) => isEnglishPost(post) && isWritingPost(post) && !post.draft))
  )

  return (
    <>
      <Hero locale="en" />
      <Main posts={posts} locale="en" />
    </>
  )
}
