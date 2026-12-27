import PrintResumeButton from './PrintResumeButton'
import Link from './Link'
import site from '@/data/siteMetadata'
import { resumeData } from '@/data/resumeData'
import type { SiteLocale } from '@/lib/i18n'

export default function ResumePage({ locale }: { locale: SiteLocale }) {
  const en = locale === 'en'
  return (
    <article className="resume-page inner">
      <header>
        <div>
          <p className="kicker">Software Engineer</p>
          <h1>
            {en ? (
              site.author
            ) : (
              <>
                이성록 <span>{site.author}</span>
              </>
            )}
          </h1>
          <div className="contacts">
            <span>{en ? 'Daegu, South Korea' : '대한민국 대구'}</span>
            <Link href={'mailto:' + site.email}>{site.email}</Link>
            <Link href={site.github}>GitHub ↗</Link>
            <Link href={site.linkedin}>LinkedIn ↗</Link>
          </div>
        </div>
        <div className="resume-actions">
          <PrintResumeButton label={en ? 'Print / Save PDF' : '인쇄 · PDF 저장'} />
        </div>
      </header>
      {resumeData(locale).map((section) => (
        <section key={section.name}>
          <h2>{section.name}</h2>
          <div>
            {section.entries.map((entry) => (
              <div key={entry.title} className="entry">
                <div>
                  <h3>
                    {entry.href ? <Link href={entry.href}>{entry.title} ↗</Link> : entry.title}
                  </h3>
                  {entry.date && <span>{entry.date}</span>}
                </div>
                {entry.subtitle && <p>{entry.subtitle}</p>}
                {entry.points && (
                  <ul>
                    {entry.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
