import { Authors, allAuthors } from 'contentlayer/generated'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import AuthorLayout from '@/layouts/AuthorLayout'
import { coreContent } from 'pliny/utils/contentlayer'
import { genPageMetadata } from 'app/seo'
import PersonJsonLd from '@/components/PersonJsonLd'

export const metadata = genPageMetadata({
  title: '소개',
  description:
    '대구에 사는 소프트웨어 엔지니어 이성록이 의료영상 장비 설치와 AI 리포트 검증 도구를 만든 이야기를 소개합니다.',
  alternates: {
    canonical: '/about',
    languages: { 'ko-KR': '/about', 'en-US': '/en/about' },
  },
})

export default function Page() {
  const author = allAuthors.find((p) => p.slug === 'default') as Authors
  const mainContent = coreContent(author)

  return (
    <>
      <PersonJsonLd />
      <AuthorLayout content={mainContent}>
        <MDXLayoutRenderer code={author.body.code} />
      </AuthorLayout>
    </>
  )
}
