import { NextRequest, NextResponse } from 'next/server'
import { LOCALE_COOKIE_NAME, preferredLocaleFromAcceptLanguage } from '@/lib/i18n'

function localeAwareResponse(response: NextResponse) {
  response.headers.set('Vary', 'Accept-Language, Cookie')
  response.headers.set('Cache-Control', 'private, no-store')
  return response
}

function nextResponseWithLocale(request: NextRequest, locale: 'ko' | 'en') {
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-site-locale', locale)
  return NextResponse.next({ request: { headers: requestHeaders } })
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const pathLocale = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ko'

  if (pathname !== '/') {
    return nextResponseWithLocale(request, pathLocale)
  }

  const savedLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value

  if (savedLocale === 'ko') {
    return localeAwareResponse(nextResponseWithLocale(request, 'ko'))
  }

  const preferredLocale =
    savedLocale === 'en'
      ? 'en'
      : preferredLocaleFromAcceptLanguage(request.headers.get('accept-language'))

  if (preferredLocale !== 'en') {
    return localeAwareResponse(nextResponseWithLocale(request, 'ko'))
  }

  const englishUrl = request.nextUrl.clone()
  englishUrl.pathname = '/en'
  return localeAwareResponse(NextResponse.redirect(englishUrl))
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)'],
}
