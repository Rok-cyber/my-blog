import Link from '@/components/Link'
import SocialIcon from '@/components/social-icons'
import Field from '@/components/Field'
import siteMetadata from '@/data/siteMetadata'
import type { SiteLocale } from '@/lib/i18n'

export default function Hero({ locale = 'ko' }: { locale?: SiteLocale }) {
  const en = locale === 'en'
  return (
    <section className="intro">
      <div className="intro-copy">
        <div className="kicker">Software Engineer</div>
        <h1>
          Seongrok Lee<span>.</span>
        </h1>
        <p>
          {en ? (
            'I’m a software engineer based in Daegu, South Korea. I’ve automated medical imaging equipment setup and built tools to verify the evidence behind AI reports.'
          ) : (
            <>
              대구에서 소프트웨어를 만드는 이성록입니다.
              <br />
              의료영상 장비 설치를 자동화하고, AI가 작성한 리포트의 근거를 확인하는 도구를
              만들었습니다.
            </>
          )}
        </p>
        <div className="intro-actions">
          <Link href="#work" className="button-primary">
            {en ? 'View projects' : '프로젝트 보기'}
            <svg
              width="17"
              height="17"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M10 2v15m-6-6 6 6 6-6" />
            </svg>
          </Link>
          <Link href={en ? '/en/resume' : '/resume'} className="button-secondary">
            {en ? 'Resume' : '이력서'}
          </Link>
          <div className="networks">
            <SocialIcon kind="github" size={5} href={siteMetadata.github} />
            <SocialIcon kind="linkedin" size={5} href={siteMetadata.linkedin} />
          </div>
        </div>
      </div>
      <Field en={en} />
    </section>
  )
}
