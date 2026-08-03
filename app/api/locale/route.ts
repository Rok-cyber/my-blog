import { NextRequest, NextResponse } from 'next/server'
import { getSafeLocaleReturnTo, LOCALE_COOKIE_NAME, type SiteLocale } from '@/lib/i18n'

export const dynamic = 'force-dynamic'

export function GET(request: NextRequest) {
  const requestedLocale = request.nextUrl.searchParams.get('locale')

  if (requestedLocale !== 'ko' && requestedLocale !== 'en') {
    return NextResponse.json({ error: 'Unsupported locale' }, { status: 400 })
  }

  const locale: SiteLocale = requestedLocale
  const returnTo = getSafeLocaleReturnTo(locale, request.nextUrl.searchParams.get('returnTo'))
  const destinationUrl = new URL(returnTo, request.url)
  const response = NextResponse.redirect(destinationUrl)

  response.cookies.set(LOCALE_COOKIE_NAME, locale, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 365,
    path: '/',
    sameSite: 'lax',
    secure: request.nextUrl.protocol === 'https:',
  })
  response.headers.set('Cache-Control', 'private, no-store')
  response.headers.set('Vary', 'Cookie')

  return response
}
