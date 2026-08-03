import Image from './Image'
import Link from './Link'

interface CardProps {
  title: string
  description: string
  imgSrc?: string
  href?: string
  locale?: 'ko' | 'en'
  eyebrow?: string
  impact?: string
  stack?: string[]
  linkLabel?: string
  secondaryHref?: string
  secondaryLabel?: string
}

const Card = ({
  title,
  description,
  imgSrc,
  href,
  locale = 'ko',
  eyebrow,
  impact,
  stack,
  linkLabel,
  secondaryHref,
  secondaryLabel,
}: CardProps) => (
  <article className="card-surface group overflow-hidden">
    <div className="flex h-full flex-col">
      {imgSrc &&
        (href ? (
          <Link
            href={href}
            aria-label={locale === 'en' ? `View ${title}` : `${title} 보기`}
            className="overflow-hidden bg-gray-200 dark:bg-gray-800"
          >
            <Image
              alt={title}
              src={imgSrc}
              className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.025]"
              width={544}
              height={340}
            />
          </Link>
        ) : (
          <Image
            alt={title}
            src={imgSrc}
            className="aspect-[16/10] w-full object-cover object-center"
            width={544}
            height={340}
          />
        ))}
      <div className="flex flex-1 flex-col p-7">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 className="font-display mb-4 text-3xl leading-tight tracking-[-0.04em]">
          {href ? (
            <Link href={href} aria-label={locale === 'en' ? `View ${title}` : `${title} 보기`}>
              {title}
            </Link>
          ) : (
            title
          )}
        </h2>
        <p className="leading-7 text-gray-600 dark:text-gray-400">{description}</p>
        {impact && (
          <p className="border-primary-400 mt-5 border-l-2 pl-3 text-sm font-semibold text-gray-800 dark:text-gray-200">
            {impact}
          </p>
        )}
        {stack && stack.length > 0 && (
          <ul
            className="mt-6 flex flex-wrap gap-2"
            aria-label={locale === 'en' ? 'Technology stack' : '기술 스택'}
          >
            {stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-gray-300 px-2.5 py-1 text-xs text-gray-600 dark:border-gray-700 dark:text-gray-300"
              >
                {item}
              </li>
            ))}
          </ul>
        )}
        {(href || secondaryHref) && (
          <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-gray-200 pt-5 dark:border-gray-800">
            {href && (
              <Link href={href} className="text-link inline-flex">
                {linkLabel || (locale === 'en' ? 'Learn more' : '자세히 보기')}{' '}
                <span aria-hidden="true">→</span>
              </Link>
            )}
            {secondaryHref && (
              <Link
                href={secondaryHref}
                className="text-sm font-semibold text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-gray-100"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  </article>
)

export default Card
