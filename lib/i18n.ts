export type SiteLocale = 'ko' | 'en'

export const LOCALE_COOKIE_NAME = 'site-locale'

export function preferredLocaleFromAcceptLanguage(
  acceptLanguage: string | null
): SiteLocale | null {
  if (!acceptLanguage) return null

  const supportedPreferences = acceptLanguage
    .split(',')
    .map((entry, index) => {
      const [rawTag, ...parameters] = entry.trim().toLowerCase().split(';')
      const qualityParameter = parameters.find((parameter) => parameter.trim().startsWith('q='))
      const parsedQuality = qualityParameter
        ? Number.parseFloat(qualityParameter.trim().slice(2))
        : 1

      return {
        index,
        locale:
          rawTag === 'ko' || rawTag.startsWith('ko-')
            ? 'ko'
            : rawTag === 'en' || rawTag.startsWith('en-')
              ? 'en'
              : null,
        quality: Number.isFinite(parsedQuality) ? parsedQuality : 0,
      }
    })
    .filter(
      (preference): preference is { index: number; locale: SiteLocale; quality: number } =>
        preference.locale !== null && preference.quality > 0
    )
    .sort((a, b) => b.quality - a.quality || a.index - b.index)

  return supportedPreferences[0]?.locale || null
}

export function localeFromPathname(pathname: string): SiteLocale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ko'
}

export function getLanguageSwitchHref(
  pathname: string,
  translationMap: Record<string, string> = {}
): string {
  if (translationMap[pathname]) return translationMap[pathname]

  if (localeFromPathname(pathname) === 'en') {
    if (pathname === '/en') return '/'
    if (pathname === '/en/blog') return '/blog'
    if (pathname.startsWith('/en/blog/')) return '/blog'
    if (pathname === '/en/tags') return '/tags'
    if (pathname.startsWith('/en/tags/')) return '/tags'
    if (pathname === '/en/projects') return '/projects'
    if (pathname === '/en/resume') return '/resume'
    if (pathname === '/en/about') return '/about'
    return '/'
  }

  if (pathname === '/') return '/en'
  if (pathname === '/blog') return '/en/blog'
  if (pathname.startsWith('/blog/')) return '/en/blog'
  if (pathname === '/tags') return '/en/tags'
  if (pathname.startsWith('/tags/')) return '/en/tags'
  if (pathname === '/projects') return '/en/projects'
  if (pathname === '/resume') return '/en/resume'
  if (pathname === '/about') return '/en/about'
  return '/en'
}

export function isEnglishPost(post: { language?: string }): boolean {
  return post.language === 'en'
}

export function isKoreanPost(post: { language?: string }): boolean {
  return !isEnglishPost(post)
}

export function getPostHref(post: { path: string }): string {
  return `/${post.path}`
}
