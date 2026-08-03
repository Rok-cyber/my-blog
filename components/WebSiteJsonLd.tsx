import siteMetadata from '@/data/siteMetadata'

export default function WebSiteJsonLd({ locale }: { locale: 'ko' | 'en' }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteMetadata.title,
    url: `${siteMetadata.siteUrl}${locale === 'en' ? '/en' : ''}`,
    inLanguage: locale === 'en' ? 'en-US' : 'ko-KR',
    publisher: {
      '@type': 'Person',
      name: siteMetadata.author,
      url: `${siteMetadata.siteUrl}${locale === 'en' ? '/en/about' : '/about'}`,
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
