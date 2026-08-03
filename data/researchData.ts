export interface ResearchProject {
  title: string
  description: string
  href: string
  imgSrc: string
  status: string
}

const researchData: ResearchProject[] = [
  {
    title: 'UNDERGROUND DAEGU',
    description:
      '대구 원도심의 역사·시장·골목과 기존 지하공간을 하나의 시간도시 경험으로 연결하는 장기 도시 콘셉트 연구입니다.',
    href: '/blog/underground-daegu',
    imgSrc: '/static/images/d1_1.webp',
    status: 'Urban concept · Korean',
  },
  {
    title: '달성고분 리서치 아카이브',
    description:
      '도심에서 지상 흔적이 사라진 고분군의 기록을 추적하고, 조사·보존·도시계획이 만나는 지점을 검토합니다.',
    href: '/blog/dalseong-part1',
    imgSrc: '/static/images/d1_11.webp',
    status: 'Heritage research · Korean',
  },
]

export default researchData
