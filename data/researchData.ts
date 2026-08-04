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
      '대구 원도심과 기존 지하공간을 연결할 수 있는지 검증하기 위해 필요한 조사·시범사업·중단 기준을 정리한 개인 도시전략 초안입니다.',
    href: '/blog/underground-daegu',
    imgSrc: '/static/images/d1_1.webp',
    status: 'Urban concept · Korean',
  },
  {
    title: '대구 달성고분군은 무엇이었나',
    description:
      '공개 조사자료를 바탕으로 달성고분군의 범위와 성격, 현재 자료만으로 말할 수 있는 한계를 정리한 연구 노트입니다.',
    href: '/blog/dalseong-part1',
    imgSrc: '/static/images/d1_11.webp',
    status: 'Heritage research · Korean',
  },
]

export default researchData
