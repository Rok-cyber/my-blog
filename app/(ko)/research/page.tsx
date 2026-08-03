import Card from '@/components/Card'
import researchData from '@/data/researchData'
import { genPageMetadata } from '@/app/seo'

export const metadata = genPageMetadata({
  title: '리서치',
  description: '도시의 미래와 문화유산을 기술·정책·공공 경험의 관점에서 탐구하는 개인 연구입니다.',
  alternates: {
    canonical: '/research',
    languages: { 'ko-KR': '/research', 'en-US': '/en/research' },
  },
})

export default function ResearchPage() {
  return (
    <div className="py-14 sm:py-20">
      <header className="max-w-4xl">
        <p className="eyebrow">도시와 공공의 미래</p>
        <h1 className="font-display mt-4 text-5xl leading-tight tracking-[-0.055em] sm:text-7xl">
          기술 밖의 세계도 시스템으로 읽습니다
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-300">
          대구의 도시 공간과 문화유산을 장기적인 공공 경험으로 연결하는 개인 연구입니다. 확정된
          정책안이 아니라, 공개 자료와 현장 관찰에서 출발한 가설·제안·검증 질문을 기록합니다.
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
            linkLabel="리서치 읽기"
          />
        ))}
      </div>
    </div>
  )
}
