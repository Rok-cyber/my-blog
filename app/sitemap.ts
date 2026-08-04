import { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'
import { isEnglishPost } from '@/lib/i18n'
import tagData from '@/app/generated/tag-data-ko.json'
import englishTagData from '@/app/generated/tag-data-en.json'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteMetadata.siteUrl

  const blogRoutes = allBlogs
    .filter((post) => !post.draft)
    .map((post) => {
      const translation = post.translationKey
        ? allBlogs.find(
            (candidate) =>
              !candidate.draft &&
              candidate.translationKey === post.translationKey &&
              isEnglishPost(candidate) !== isEnglishPost(post)
          )
        : undefined
      const koreanPath = isEnglishPost(post) ? translation?.path : post.path
      const englishPath = isEnglishPost(post) ? post.path : translation?.path

      return {
        url: `${siteUrl}/${post.path}`,
        lastModified: post.lastmod || post.date,
        alternates:
          koreanPath && englishPath
            ? {
                languages: {
                  ko: `${siteUrl}/${koreanPath}`,
                  en: `${siteUrl}/${englishPath}`,
                  'x-default': `${siteUrl}/${koreanPath}`,
                },
              }
            : undefined,
      }
    })

  const routePairs = [
    ['', 'en'],
    ['blog', 'en/blog'],
    ['projects', 'en/projects'],
    ['projects/htp-ai-reflection', 'en/projects/htp-ai-reflection'],
    ['projects/production-deployment', 'en/projects/production-deployment'],
    ['research', 'en/research'],
    ['tags', 'en/tags'],
    ['about', 'en/about'],
    ['resume', 'en/resume'],
  ] as const
  const routes = routePairs.flatMap(([koreanRoute, englishRoute]) => {
    const languages = {
      ko: `${siteUrl}/${koreanRoute}`,
      en: `${siteUrl}/${englishRoute}`,
      'x-default': `${siteUrl}/${koreanRoute}`,
    }
    return [
      { url: `${siteUrl}/${koreanRoute}`, alternates: { languages } },
      { url: `${siteUrl}/${englishRoute}`, alternates: { languages } },
    ]
  })

  const tagRoutes = [
    ...Object.keys(tagData).map((tag) => ({ url: `${siteUrl}/tags/${tag}` })),
    ...Object.keys(englishTagData).map((tag) => ({ url: `${siteUrl}/en/tags/${tag}` })),
  ]

  const standaloneRoutes = [{ url: `${siteUrl}/learning` }]

  return [...routes, ...standaloneRoutes, ...tagRoutes, ...blogRoutes]
}
