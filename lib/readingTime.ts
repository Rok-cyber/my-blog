export type ReadingTimeResult = {
  text: string
  minutes: number
  time: number
  words: number
}

function stripMdx(source: string) {
  return source
    .replace(/^import\s.+$/gm, ' ')
    .replace(/^export\s.+$/gm, ' ')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[#{}`*_>|~-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function calculateReadingTime(
  source: string,
  locale: 'ko' | 'en' = 'ko'
): ReadingTimeResult {
  const text = stripMdx(source)
  const words = text ? text.split(/\s+/).length : 0

  if (locale === 'en') {
    const minutes = Math.max(1, words / 220)
    return { text: `${Math.ceil(minutes)} min read`, minutes, time: minutes * 60_000, words }
  }

  const hangulCharacters = (text.match(/[\u3131-\u318e\uac00-\ud7a3]/g) || []).length
  const nonKoreanWords = text
    .replace(/[\u3131-\u318e\uac00-\ud7a3]/g, ' ')
    .split(/\s+/)
    .filter((word) => /[A-Za-z0-9]/.test(word)).length
  const minutes = Math.max(1, hangulCharacters / 450 + nonKoreanWords / 220)

  return { text: `${Math.ceil(minutes)}분 읽기`, minutes, time: minutes * 60_000, words }
}
