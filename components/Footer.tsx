'use client'

import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import SocialIcon from '@/components/social-icons'
import type { SiteLocale } from '@/lib/i18n'

export default function Footer({ locale }: { locale: SiteLocale }) {
  const isEnglish = locale === 'en'

  return (
    <footer className="site-footer mt-24 bg-gray-950 text-gray-100">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.5fr_1fr] lg:px-10 lg:py-16">
        <div>
          <p className="text-primary-400 mb-4 text-xs font-semibold tracking-[0.18em] uppercase">
            Seongrok Lee
          </p>
          <p className="font-display max-w-xl text-3xl leading-tight font-semibold tracking-[-0.04em] sm:text-4xl">
            {isEnglish ? 'Get in touch' : '연락하기'}
          </p>
          <Link
            className="mt-4 inline-block text-lg text-gray-300 hover:text-white"
            href={'mailto:' + siteMetadata.email}
          >
            {siteMetadata.email} ↗
          </Link>
        </div>
        <div className="flex flex-col justify-between gap-8 md:items-end">
          <div className="flex gap-5 text-gray-300">
            <SocialIcon kind="mail" href={`mailto:${siteMetadata.email}`} size={5} />
            <SocialIcon kind="github" href={siteMetadata.github} size={5} />
            <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
            <SocialIcon kind="instagram" href={siteMetadata.instagram} size={5} />
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-400">
            <Link href={isEnglish ? '/en/blog' : '/blog'}>{isEnglish ? 'Writing' : '글'}</Link>
            <Link href={isEnglish ? '/en/projects' : '/projects'}>
              {isEnglish ? 'Projects' : '프로젝트'}
            </Link>
            <Link href={isEnglish ? '/en/research' : '/research'}>
              {isEnglish ? 'Daegu notes' : '대구 기록'}
            </Link>
            {!isEnglish && <Link href="/learning">학습 노트</Link>}
            <Link href={isEnglish ? '/en/resume' : '/resume'}>
              {isEnglish ? 'Résumé' : '이력서'}
            </Link>
            <Link href={isEnglish ? '/en/about' : '/about'}>{isEnglish ? 'About' : '소개'}</Link>
          </div>
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} {siteMetadata.author} · Daegu, Korea
          </p>
          <Link
            className="mt-4 inline-block text-lg text-gray-300 hover:text-white"
            href={'mailto:' + siteMetadata.email}
          >
            {siteMetadata.email} ↗
          </Link>
        </div>
      </div>
    </footer>
  )
}
