import assert from 'node:assert/strict'
import test from 'node:test'
import {
  getLocalePreferenceHref,
  getSafeLocaleReturnTo,
  getLanguageSwitchHref,
  hasLanguageEquivalent,
  localeFromPathname,
  preferredLocaleFromAcceptLanguage,
} from './i18n'

test('creates a server-backed locale preference link', () => {
  assert.equal(
    getLocalePreferenceHref('ko', '/projects/htp-ai-reflection'),
    '/api/locale?locale=ko&returnTo=%2Fprojects%2Fhtp-ai-reflection'
  )
})

test('rejects unsafe locale return destinations', () => {
  assert.equal(
    getSafeLocaleReturnTo('ko', '/research?view=all#sources'),
    '/research?view=all#sources'
  )
  assert.equal(getSafeLocaleReturnTo('ko', '//example.com'), '/')
  assert.equal(getSafeLocaleReturnTo('en', 'https://example.com'), '/en')
  assert.equal(getSafeLocaleReturnTo('en', '/api/locale?locale=ko'), '/en')
})

test('selects the supported language with the highest quality value', () => {
  assert.equal(preferredLocaleFromAcceptLanguage('en-US;q=0.7, ko-KR;q=0.9'), 'ko')
  assert.equal(preferredLocaleFromAcceptLanguage('ko;q=0.5, en;q=0.8'), 'en')
})

test('ignores unsupported and explicitly rejected languages', () => {
  assert.equal(preferredLocaleFromAcceptLanguage('fr-FR, en;q=0'), null)
  assert.equal(preferredLocaleFromAcceptLanguage('fr-FR, en;q=0.6'), 'en')
  assert.equal(preferredLocaleFromAcceptLanguage(null), null)
})

test('detects locale from the URL path', () => {
  assert.equal(localeFromPathname('/'), 'ko')
  assert.equal(localeFromPathname('/blog/example'), 'ko')
  assert.equal(localeFromPathname('/en'), 'en')
  assert.equal(localeFromPathname('/en/blog/example'), 'en')
})

test('switches equivalent top-level routes in both directions', () => {
  assert.equal(getLanguageSwitchHref('/projects'), '/en/projects')
  assert.equal(getLanguageSwitchHref('/en/resume'), '/resume')
  assert.equal(hasLanguageEquivalent('/about'), true)
})

test('uses article translations before section fallbacks', () => {
  const translations = {
    '/blog/example': '/en/blog/example',
    '/en/blog/example': '/blog/example',
  }
  assert.equal(getLanguageSwitchHref('/blog/example', translations), '/en/blog/example')
  assert.equal(hasLanguageEquivalent('/blog/example', translations), true)
  assert.equal(getLanguageSwitchHref('/blog/untranslated', translations), '/en/blog')
  assert.equal(hasLanguageEquivalent('/blog/untranslated', translations), false)
})
