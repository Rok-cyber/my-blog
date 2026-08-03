import { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'

interface PageSEOProps extends Omit<Metadata, 'title' | 'description' | 'openGraph' | 'twitter'> {
  title: string
  description?: string
  image?: string
  locale?: 'ko' | 'en'
}

export function genPageMetadata({
  title,
  description,
  image,
  locale = 'ko',
  alternates,
  ...rest
}: PageSEOProps): Metadata {
  const isEnglish = locale === 'en'
  const rssUrl = `${siteMetadata.siteUrl}/${isEnglish ? 'en/' : ''}feed.xml`
  const canonicalUrl =
    typeof alternates?.canonical === 'string' || alternates?.canonical instanceof URL
      ? alternates.canonical
      : './'

  return {
    ...rest,
    title,
    description: description || siteMetadata.description,
    alternates: {
      ...alternates,
      languages: {
        'x-default': '/',
        ...alternates?.languages,
      },
      types: {
        'application/rss+xml': rssUrl,
        ...alternates?.types,
      },
    },
    openGraph: {
      title: `${title} | ${siteMetadata.title}`,
      description: description || siteMetadata.description,
      url: canonicalUrl,
      siteName: siteMetadata.title,
      images: image ? [image] : [siteMetadata.socialBanner],
      locale: isEnglish ? 'en_US' : 'ko_KR',
      alternateLocale: [isEnglish ? 'ko_KR' : 'en_US'],
      type: 'website',
    },
    twitter: {
      title: `${title} | ${siteMetadata.title}`,
      card: 'summary_large_image',
      images: image ? [image] : [siteMetadata.socialBanner],
    },
  }
}
