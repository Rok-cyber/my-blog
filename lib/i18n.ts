export type SiteLocale = 'ko' | 'en'

export const LOCALE_COOKIE_NAME = 'site-locale'

const LOCALE_ROUTE_PAIRS = [
  ['/', '/en'],
  ['/blog', '/en/blog'],
  ['/tags', '/en/tags'],
  ['/projects', '/en/projects'],
  ['/projects/htp-ai-reflection', '/en/projects/htp-ai-reflection'],
  ['/projects/production-deployment', '/en/projects/production-deployment'],
  ['/research', '/en/research'],
  ['/resume', '/en/resume'],
  ['/about', '/en/about'],
] as const

const localeRouteMap = Object.fromEntries(
  LOCALE_ROUTE_PAIRS.flatMap(([koreanPath, englishPath]) => [
    [koreanPath, englishPath],
    [englishPath, koreanPath],
  ])
) as Record<string, string>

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

export function getLocalePreferenceHref(locale: SiteLocale, returnTo: string): string {
  const searchParams = new URLSearchParams({ locale, returnTo })
  return `/api/locale?${searchParams.toString()}`
}

export function getSafeLocaleReturnTo(locale: SiteLocale, returnTo: string | null): string {
  const fallback = locale === 'en' ? '/en' : '/'
  if (!returnTo) return fallback

  try {
    const baseUrl = new URL('https://locale.invalid')
    const destinationUrl = new URL(returnTo, baseUrl)

    if (
      destinationUrl.origin !== baseUrl.origin ||
      destinationUrl.pathname.startsWith('/api/locale')
    ) {
      return fallback
    }

    return `${destinationUrl.pathname}${destinationUrl.search}${destinationUrl.hash}`
  } catch {
    return fallback
  }
}

export function getLanguageSwitchHref(
  pathname: string,
  translationMap: Record<string, string> = {}
): string {
  if (translationMap[pathname]) return translationMap[pathname]

  if (localeRouteMap[pathname]) return localeRouteMap[pathname]

  if (localeFromPathname(pathname) === 'en') {
    if (pathname.startsWith('/en/blog/')) return '/blog'
    if (pathname.startsWith('/en/tags/')) return '/tags'
    return '/'
  }

  if (pathname.startsWith('/blog/')) return '/en/blog'
  if (pathname.startsWith('/tags/')) return '/en/tags'
  return '/en'
}

export function hasLanguageEquivalent(
  pathname: string,
  translationMap: Record<string, string> = {}
): boolean {
  return Boolean(translationMap[pathname] || localeRouteMap[pathname])
}

export function isEnglishPost(post: { language?: string }): boolean {
  return post.language === 'en'
}

export function isKoreanPost(post: { language?: string }): boolean {
  return !isEnglishPost(post)
}

export function isWritingPost(post: { section?: string }): boolean {
  return (post.section || 'writing') === 'writing'
}

export function getPostHref(post: { path: string }): string {
  return `/${post.path}`
}
