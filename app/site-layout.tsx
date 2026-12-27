import 'css/tailwind.css'
import 'css/portfolio.css'
import 'pliny/search/algolia.css'
import 'remark-github-blockquote-alert/alert.css'

import type { ReactNode } from 'react'
import { Analytics, type AnalyticsConfig } from 'pliny/analytics'
import Header from '@/components/Header'
import SectionContainer from '@/components/SectionContainer'
import Footer from '@/components/Footer'
import siteMetadata from '@/data/siteMetadata'
import type { SiteLocale } from '@/lib/i18n'
import { ThemeProviders } from './theme-providers'
import WebSiteJsonLd from '@/components/WebSiteJsonLd'

export default function SiteLayout({
  children,
  locale,
}: {
  children: ReactNode
  locale: SiteLocale
}) {
  const basePath = process.env.BASE_PATH || ''
  const isEnglish = locale === 'en'

  return (
    <html lang={isEnglish ? 'en' : 'ko-KR'} className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href={`${basePath}/static/favicons/apple-touch-icon.png`}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href={`${basePath}/static/favicons/favicon-32x32.png`}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href={`${basePath}/static/favicons/favicon-16x16.png`}
        />
        <link rel="manifest" href={`${basePath}/static/favicons/site.webmanifest`} />
        <link
          rel="mask-icon"
          href={`${basePath}/static/favicons/safari-pinned-tab.svg`}
          color="#144cf0"
        />
        <meta name="msapplication-TileColor" content="#144cf0" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0c1322" />
      </head>
      <body className="bg-gray-50 pl-[calc(100vw-100%)] text-gray-950 antialiased dark:bg-gray-950 dark:text-gray-50">
        <WebSiteJsonLd locale={locale} />
        <a
          href="#main-content"
          className="bg-primary-800 sr-only z-100 rounded-md px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {isEnglish ? 'Skip to content' : '본문으로 건너뛰기'}
        </a>
        <ThemeProviders>
          <Analytics analyticsConfig={siteMetadata.analytics as AnalyticsConfig} />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main id="main-content" tabIndex={-1} className="mb-auto outline-none">
              <SectionContainer>{children}</SectionContainer>
            </main>
            <Footer locale={locale} />
          </div>
        </ThemeProviders>
      </body>
    </html>
  )
}
