import siteMetadata from '@/data/siteMetadata'

export default function PersonJsonLd({ locale = 'ko' }: { locale?: 'ko' | 'en' }) {
  const url = `${siteMetadata.siteUrl}${locale === 'en' ? '/en/about' : '/about'}`
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: locale === 'en' ? 'en-US' : 'ko-KR',
    mainEntity: {
      '@type': 'Person',
      name: siteMetadata.author,
      alternateName: '이성록',
      url,
      image: new URL(siteMetadata.profileImage, siteMetadata.siteUrl).toString(),
      jobTitle: 'Software Engineer',
      sameAs: [siteMetadata.github, siteMetadata.linkedin],
      knowsAbout: [
        'Applied AI',
        'Production software',
        'AI evaluation',
        'Test automation',
        'Deployment automation',
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
