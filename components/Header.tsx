'use client'

import siteMetadata from '@/data/siteMetadata'
import headerNavLinks, { englishHeaderNavLinks } from '@/data/headerNavLinks'
import Link from './Link'
import SectionContainer from './SectionContainer'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'
import { usePathname } from 'next/navigation'
import {
  getLocalePreferenceHref,
  getLanguageSwitchHref,
  hasLanguageEquivalent,
  localeFromPathname,
} from '@/lib/i18n'
import translationData from '@/app/generated/translation-data.json'

const Header = () => {
  const pathname = usePathname()
  const locale = localeFromPathname(pathname)
  const isEnglish = locale === 'en'
  const navLinks = isEnglish ? englishHeaderNavLinks : headerNavLinks
  const languageHref = getLanguageSwitchHref(pathname, translationData as Record<string, string>)
  const localePreferenceHref = getLocalePreferenceHref(isEnglish ? 'ko' : 'en', languageHref)
  const hasEquivalent = hasLanguageEquivalent(pathname, translationData as Record<string, string>)

  let headerClass =
    'w-full border-b border-gray-200/80 bg-gray-50/95 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/92'
  if (siteMetadata.stickyNav) {
    headerClass += ' sticky top-0 z-50'
  }

  return (
    <header className={`${headerClass} site-header`}>
      <SectionContainer>
        <div className="flex h-16 items-center justify-between sm:h-[72px]">
          <Link
            href={isEnglish ? '/en' : '/'}
            aria-label={siteMetadata.headerTitle}
            className="group flex items-center gap-2"
          >
            <svg className="mark" viewBox="0 0 36 36" aria-hidden="true">
              <path
                fill="currentColor"
                d="M13 2h22l-6 8H15l-3 4h10a8 8 0 0 1 6.4 12.8L23 34H1l6-8h14l3-4H14A8 8 0 0 1 7.6 9.2Z"
              />
            </svg>
            <span className="logotype">Seongrok Lee</span>
          </Link>
          <div className="flex items-center gap-2 leading-5 sm:gap-2">
            <nav
              className="no-scrollbar hidden items-center gap-6 overflow-x-auto md:flex"
              aria-label={isEnglish ? 'Primary navigation' : '주요 메뉴'}
            >
              {navLinks
                .filter((link) => link.href !== (isEnglish ? '/en' : '/'))
                .map((link) => (
                  <Link
                    key={link.title}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    href={link.href}
                    className="hover:text-primary-600 dark:hover:text-primary-400 text-sm font-medium text-gray-700 transition-colors dark:text-gray-300"
                  >
                    {link.title}
                  </Link>
                ))}
            </nav>
            <span className="mx-1 hidden h-5 w-px bg-gray-200 md:block dark:bg-gray-800" />
            <a
              href={localePreferenceHref}
              hrefLang={isEnglish ? 'ko' : 'en'}
              className="hover:border-primary-400 hover:text-primary-700 dark:hover:text-primary-300 inline-flex min-h-8 items-center rounded-md border border-gray-200 px-2.5 text-xs font-semibold transition-colors dark:border-gray-700"
              aria-label={
                hasEquivalent
                  ? isEnglish
                    ? '한국어로 보기'
                    : 'View in English'
                  : isEnglish
                    ? '한국어 사이트로 이동'
                    : 'Go to English site'
              }
            >
              {isEnglish ? '한국어' : 'EN'}
            </a>
            <SearchButton locale={locale} />
            <ThemeSwitch locale={locale} />
            <MobileNav
              links={navLinks}
              languageHref={localePreferenceHref}
              isEnglish={isEnglish}
              hasLanguageEquivalent={hasEquivalent}
            />
          </div>
        </div>
      </SectionContainer>
    </header>
  )
}

export default Header
