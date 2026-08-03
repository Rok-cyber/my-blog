import assert from 'node:assert/strict'
import test from 'node:test'
import { calculateReadingTime } from './readingTime'

test('Korean reading time uses visible Hangul instead of MDX token count', () => {
  const source = `import Widget from './Widget'\n\n## 제목\n\n${'한글 문장입니다. '.repeat(150)}`
  const result = calculateReadingTime(source, 'ko')
  assert.ok(result.minutes >= 2)
  assert.ok(result.minutes < 6)
})

test('English reading time uses a 220 word-per-minute baseline', () => {
  const source = Array.from({ length: 440 }, (_, index) => `word${index}`).join(' ')
  const result = calculateReadingTime(source, 'en')
  assert.equal(result.minutes, 2)
})
