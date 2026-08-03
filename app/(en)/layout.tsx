import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import siteMetadata from '@/data/siteMetadata'
import SiteLayout from '@/app/site-layout'

const description =
  'A biweekly outlook on AI markets, emerging technology, agent systems, governance, and future scenarios.'

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: 'AI Outlook | Seongrok Lee',
    template: `%s | ${siteMetadata.title}`,
  },
  description,
  openGraph: {
    title: 'AI Outlook | Seongrok Lee',
    description,
    url: '/en',
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'en_US',
    alternateLocale: ['ko_KR'],
    type: 'website',
  },
  alternates: {
    canonical: '/en',
    languages: {
      'ko-KR': '/',
      'en-US': '/en',
      'x-default': '/',
    },
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/en/feed.xml`,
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
    title: 'AI Outlook | Seongrok Lee',
    description,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
}

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="en">{children}</SiteLayout>
}
