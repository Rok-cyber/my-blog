import { projects, inProgress } from '@/data/projectsData'
import Link from './Link'
import Image from './Image'
import type { SiteLocale } from '@/lib/i18n'

export function ProjectGrid({ locale }: { locale: SiteLocale }) {
  return (
    <div className="works">
      {projects(locale).map((project) => (
        <Link key={project.id} className="work" href={project.href}>
          <div className="cover">
            <Image src={project.image} alt="" width={640} height={400} />
            <span>{project.tag}</span>
          </div>
          <h3>
            {project.title} <span aria-hidden="true">↗</span>
          </h3>
          <p>{project.description}</p>
          <div className="stack">{project.stack.join('   /   ')}</div>
        </Link>
      ))}
    </div>
  )
}

export function InProgress({ en }: { en: boolean }) {
  return (
    <section className="strip">
      <div className="strip-head">
        <h2>{en ? 'In development' : '개발 중'}</h2>
        <span>{en ? 'Beta target · January 2027' : '2027년 1월 베타 출시 목표'}</span>
      </div>
      <div className="current">
        {inProgress(en).map(([name, description]) => (
          <div key={name}>
            <h3>{name}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function ProjectsPage({ locale }: { locale: SiteLocale }) {
  const en = locale === 'en'
  const more = en
    ? [
        [
          'Farm logistics',
          'On a team at UW–Madison, I modeled how to allocate shipments across routes to reduce transport costs.',
        ],
        [
          'Virtual networking',
          'I built and tested a virtual network as part of my Enterprise Technology Integration coursework at Penn State.',
        ],
        [
          'KorSEN',
          'I worked on a Korean community website, built a Flask chatbot and provided Korean–English interpreting.',
        ],
      ]
    : [
        [
          '농산물 운송비 최적화',
          'UW–Madison 팀 프로젝트에서 경로별 물동량을 어떻게 배분하면 운송비가 줄어드는지 모델링했습니다.',
        ],
        [
          '가상 네트워크 구축',
          'Penn State의 Enterprise Technology Integration 전공 수업에서 가상 네트워크를 구성하고 연결을 검증했습니다.',
        ],
        [
          'KorSEN',
          '한인 커뮤니티 웹사이트를 개발하고 Flask 챗봇 제작, 앱 기획과 한영 통역을 맡았습니다.',
        ],
      ]
  return (
    <>
      <section className="inner">
        <h1>{en ? 'Projects' : '프로젝트'}</h1>
        <ProjectGrid locale={locale} />
      </section>
      <InProgress en={en} />
      <section className="strip">
        <div className="strip-head">
          <h2>{en ? 'Campus & community' : '학교와 커뮤니티'}</h2>
        </div>
        {more.map(([name, text]) => (
          <div className="pair" key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
          </div>
        ))}
      </section>
    </>
  )
}
