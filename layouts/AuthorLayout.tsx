import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import SocialIcon from '@/components/social-icons'
import Image from '@/components/Image'
import Link from '@/components/Link'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
  locale?: 'ko' | 'en'
}

export default function AuthorLayout({ children, content, locale = 'ko' }: Props) {
  const { name, avatar, occupation, email, linkedin, github } = content
  const en = locale === 'en'
  return (
    <article className="about inner">
      <div className="profile">
        {avatar && <Image src={avatar} alt="" width={150} height={150} priority />}
        <div>
          <h1>{name}</h1>
          <p>{occupation}</p>
          <div className="networks">
            <SocialIcon kind="mail" href={'mailto:' + email} size={5} />
            <SocialIcon kind="github" href={github} size={5} />
            <SocialIcon kind="linkedin" href={linkedin} size={5} />
          </div>
        </div>
      </div>
      <div>
        <div className="prose dark:prose-invert max-w-none">{children}</div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={en ? '/en/resume' : '/resume'} className="button-primary">
            {en ? 'View resume' : '이력서 보기'} →
          </Link>
          <Link href={en ? '/en/research' : '/research'} className="button-secondary">
            {en ? 'Daegu notes' : '대구 기록'}
          </Link>
        </div>
      </div>
    </article>
  )
}
