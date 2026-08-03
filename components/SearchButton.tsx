'use client'

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from '@/components/Link'
import { formatDate } from '@/lib/formatDate'
import type { SiteLocale } from '@/lib/i18n'

interface SearchDocument {
  title: string
  date: string
  summary?: string
  tags?: string[]
  path: string
  language?: string
}

export default function SearchButton({ locale }: { locale: SiteLocale }) {
  const pathname = usePathname()
  const isEnglish = locale === 'en'
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [documents, setDocuments] = useState<SearchDocument[]>([])
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!open) return

    const controller = new AbortController()
    setLoading(true)
    setLoadError(false)

    fetch(`/search-${locale}.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Search index returned ${response.status}`)
        return response.json() as Promise<SearchDocument[]>
      })
      .then(setDocuments)
      .catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === 'AbortError')) setLoadError(true)
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [locale, open])

  useEffect(() => {
    if (!open) return
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus())
    return () => window.cancelAnimationFrame(frame)
  }, [open])

  useEffect(() => {
    setOpen(false)
    setQuery('')
  }, [pathname])

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(isEnglish ? 'en-US' : 'ko-KR')
    if (!normalizedQuery) return documents.slice(0, 8)

    return documents
      .filter((document) => {
        const searchableText = [document.title, document.summary || '', ...(document.tags || [])]
          .join(' ')
          .toLocaleLowerCase(isEnglish ? 'en-US' : 'ko-KR')
        return searchableText.includes(normalizedQuery)
      })
      .slice(0, 8)
  }, [documents, isEnglish, query])

  return (
    <>
      <button
        type="button"
        aria-label={isEnglish ? 'Search' : '검색'}
        title={isEnglish ? 'Search (⌘K)' : '검색 (⌘K)'}
        onClick={() => setOpen(true)}
        className="hover:text-primary-600 dark:hover:text-primary-400 flex h-10 w-10 items-center justify-center rounded-lg text-gray-900 transition-colors dark:text-gray-100"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
      </button>

      <Dialog open={open} onClose={setOpen} className="relative z-100">
        <DialogBackdrop className="fixed inset-0 bg-gray-950/60 backdrop-blur-sm" />
        <div className="fixed inset-0 overflow-y-auto p-4 sm:p-8">
          <div className="flex min-h-full items-start justify-center pt-[10vh]">
            <DialogPanel className="w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-2xl dark:border-gray-800 dark:bg-gray-950">
              <DialogTitle className="sr-only">
                {isEnglish ? 'Search writing' : '글 검색'}
              </DialogTitle>
              <div className="flex items-center gap-3 border-b border-gray-200 px-5 dark:border-gray-800">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-5 w-5 shrink-0 text-gray-500"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  aria-label={isEnglish ? 'Search writing' : '글 검색'}
                  placeholder={
                    isEnglish
                      ? 'Search titles, summaries, or topics…'
                      : '글 제목, 요약 또는 주제 검색…'
                  }
                  className="h-14 min-w-0 flex-1 border-0 bg-transparent text-base text-gray-950 outline-none placeholder:text-gray-500 focus:ring-0 dark:text-gray-50"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-md border border-gray-300 px-2 py-1 text-xs font-semibold text-gray-600 dark:border-gray-700 dark:text-gray-300"
                >
                  ESC
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-3" aria-live="polite">
                {loading ? (
                  <p className="px-3 py-8 text-center text-sm text-gray-500">
                    {isEnglish ? 'Loading search…' : '검색 목록을 불러오는 중…'}
                  </p>
                ) : loadError ? (
                  <p className="px-3 py-8 text-center text-sm text-red-700 dark:text-red-300">
                    {isEnglish
                      ? 'Search is temporarily unavailable.'
                      : '검색을 잠시 사용할 수 없습니다.'}
                  </p>
                ) : results.length === 0 ? (
                  <p className="px-3 py-8 text-center text-sm text-gray-500">
                    {isEnglish ? 'No matching writing found.' : '일치하는 글이 없습니다.'}
                  </p>
                ) : (
                  <ul className="space-y-1">
                    {results.map((document) => (
                      <li key={document.path}>
                        <Link
                          href={`/${document.path}`}
                          onClick={() => setOpen(false)}
                          className="hover:bg-primary-50 dark:hover:bg-primary-950/30 block rounded-xl px-4 py-3 transition-colors"
                        >
                          <span className="block text-xs text-gray-500 dark:text-gray-400">
                            {formatDate(document.date, isEnglish ? 'en-US' : 'ko-KR')}
                          </span>
                          <span className="mt-1 block font-medium text-gray-950 dark:text-gray-50">
                            {document.title}
                          </span>
                          {document.summary && (
                            <span className="mt-1 line-clamp-2 block text-sm leading-6 text-gray-600 dark:text-gray-400">
                              {document.summary}
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  )
}
