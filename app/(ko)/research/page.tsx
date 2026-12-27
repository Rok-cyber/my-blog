import Card from '@/components/Card'
import researchData from '@/data/researchData'
import { genPageMetadata } from '@/app/seo'

export const metadata = genPageMetadata({
  title: '대구 기록',
  description: '대구의 지하공간과 달성고분군에 대해 공개 자료를 읽고 정리한 개인 블로그 글입니다.',
  alternates: {
    canonical: '/research',
    languages: { 'ko-KR': '/research', 'en-US': '/en/research' },
  },
})

export default function ResearchPage() {
  return (
    <div className="py-14 sm:py-20">
      <header className="max-w-4xl">
        <h1 className="font-display text-5xl tracking-[-0.05em] sm:text-6xl">대구 기록</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
          대구의 지하공간과 달성고분군에 대해 공개 자료를 읽고 정리한 개인 블로그 글입니다.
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
            linkLabel="글 읽기"
          />
        ))}
      </div>
    </div>
  )
}
