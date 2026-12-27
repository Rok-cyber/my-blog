import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import siteMetadata from '@/data/siteMetadata'
import SiteLayout from '@/app/site-layout'

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: '이성록 · Seongrok Lee | 소프트웨어 엔지니어',
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: '이성록 · Seongrok Lee | 소프트웨어 엔지니어',
    description: siteMetadata.description,
    url: '/',
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'ko_KR',
    alternateLocale: ['en_US'],
    type: 'website',
  },
  alternates: {
    canonical: '/',
    languages: {
      'ko-KR': '/',
      'en-US': '/en',
      'x-default': '/',
    },
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: '이성록 · Seongrok Lee | 소프트웨어 엔지니어',
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
}

export default function KoreanRootLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="ko">{children}</SiteLayout>
}
