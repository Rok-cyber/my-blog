import 'css/tailwind.css'

import type { Metadata } from 'next'
import { headers } from 'next/headers'
import NotFoundPage from '@/components/NotFoundPage'

export const metadata: Metadata = {
  title: '404 | Seongrok Lee',
  description: 'The requested page could not be found.',
}

export default async function GlobalNotFound() {
  const requestHeaders = await headers()
  const locale = requestHeaders.get('x-site-locale') === 'en' ? 'en' : 'ko'

  return (
    <html lang={locale === 'en' ? 'en' : 'ko-KR'}>
      <body className="bg-gray-50 text-gray-950 antialiased">
        <main className="mx-auto max-w-5xl px-6 sm:px-8">
          <NotFoundPage locale={locale} />
        </main>
      </body>
    </html>
  )
}
