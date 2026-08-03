import { NextRequest, NextResponse } from 'next/server'
import { LOCALE_COOKIE_NAME, preferredLocaleFromAcceptLanguage } from '@/lib/i18n'

export function middleware(request: NextRequest) {
  const savedLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value

  if (savedLocale === 'ko') {
    return NextResponse.next()
  }

  const preferredLocale =
    savedLocale === 'en'
      ? 'en'
      : preferredLocaleFromAcceptLanguage(request.headers.get('accept-language'))

  if (preferredLocale !== 'en') {
    return NextResponse.next()
  }

  const englishUrl = request.nextUrl.clone()
  englishUrl.pathname = '/en'
  return NextResponse.redirect(englishUrl)
}

export const config = {
  matcher: ['/'],
}
