import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import siteMetadata from '@/data/siteMetadata'
import SiteLayout from '@/app/site-layout'

const description =
  'Seongrok Lee is a software engineer in Daegu, South Korea. Explore his work on medical imaging deployments, AI report validation and VR baseball.'

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: 'Seongrok Lee · Software Engineer',
    template: `%s | ${siteMetadata.title}`,
  },
  description,
  openGraph: {
    title: 'Seongrok Lee · Software Engineer',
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
    title: 'Seongrok Lee · Software Engineer',
    description,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
}

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="en">{children}</SiteLayout>
}
