import { Authors, allAuthors } from 'contentlayer/generated'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import AuthorLayout from '@/layouts/AuthorLayout'
import { coreContent } from 'pliny/utils/contentlayer'
import { genPageMetadata } from 'app/seo'
import PersonJsonLd from '@/components/PersonJsonLd'

export const metadata = genPageMetadata({
  title: 'About',
  description:
    'Seongrok Lee is a software engineer based in Daegu, South Korea. His work spans medical imaging systems, test automation and applied AI.',
  locale: 'en',
  alternates: {
    canonical: '/en/about',
    languages: { 'ko-KR': '/about', 'en-US': '/en/about' },
  },
})

export default function EnglishAboutPage() {
  const author = allAuthors.find((item) => item.slug === 'default-en') as Authors
  const mainContent = coreContent(author)

  return (
    <>
      <PersonJsonLd locale="en" />
      <AuthorLayout content={mainContent} locale="en">
        <MDXLayoutRenderer code={author.body.code} />
      </AuthorLayout>
    </>
  )
}
