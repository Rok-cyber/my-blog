import Card from '@/components/Card'
import researchData from '@/data/researchData'
import { genPageMetadata } from '@/app/seo'

export const metadata = genPageMetadata({
  title: 'Research',
  description: 'Independent research on urban futures and cultural heritage in Daegu, South Korea.',
  locale: 'en',
  alternates: {
    canonical: '/en/research',
    languages: { 'ko-KR': '/research', 'en-US': '/en/research' },
  },
})

export default function EnglishResearchPage() {
  return (
    <div lang="en" className="py-14 sm:py-20">
      <header className="max-w-4xl">
        <p className="eyebrow">Urban and public futures</p>
        <h1 className="font-display mt-4 text-5xl leading-tight tracking-[-0.055em] sm:text-7xl">
          Reading the world beyond software as a system
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-300">
          Independent concept research connecting Daegu’s urban spaces and cultural heritage with
          public experience. These are research notes and testable proposals, not finalized policy
          plans. Full articles are currently available in Korean.
        </p>
      </header>
      <div className="mt-14 grid gap-6 border-t border-gray-200 pt-8 md:grid-cols-2 dark:border-gray-800">
        {researchData.map((item) => (
          <Card
            key={item.title}
            title={item.title}
            description={item.description}
            imgSrc={item.imgSrc}
            href={item.href}
            eyebrow={item.status}
            linkLabel="Read in Korean"
            locale="en"
          />
        ))}
      </div>
    </div>
  )
}
