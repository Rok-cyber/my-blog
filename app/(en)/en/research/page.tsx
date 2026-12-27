import Card from '@/components/Card'
import researchData from '@/data/researchData'
import { genPageMetadata } from '@/app/seo'

export const metadata = genPageMetadata({
  title: 'Daegu notes',
  description:
    'Personal notes on Daegu’s urban spaces and history. The full posts are available in Korean.',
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
        <h1 className="font-display text-5xl tracking-[-0.05em] sm:text-6xl">Daegu notes</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
          Personal notes on Daegu’s urban spaces and history. The full posts are available in
          Korean.
        </p>
      </header>
      <div className="mt-14 grid gap-6 border-t border-gray-200 pt-8 md:grid-cols-2 dark:border-gray-800">
        {researchData.map((item) => (
          <Card
            key={item.title}
            title={item.englishTitle}
            description={item.english}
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
