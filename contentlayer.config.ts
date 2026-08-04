import { defineDocumentType, ComputedFields, makeSource } from 'contentlayer2/source-files'
import { writeFileSync } from 'fs'
import { calculateReadingTime } from './lib/readingTime'
import { slug } from 'github-slugger'
import path from 'path'
import { fromHtmlIsomorphic } from 'hast-util-from-html-isomorphic'
// Remark packages
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import { remarkAlert } from 'remark-github-blockquote-alert'
import {
  remarkExtractFrontmatter,
  remarkCodeTitles,
  remarkImgToJsx,
  extractTocHeadings,
} from 'pliny/mdx-plugins/index.js'
// Rehype packages
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeKatex from 'rehype-katex'
import rehypeKatexNoTranslate from 'rehype-katex-notranslate'
import rehypeCitation from 'rehype-citation'
import rehypePrismPlus from 'rehype-prism-plus/common'
import rehypePresetMinify from 'rehype-preset-minify'
import siteMetadata from './data/siteMetadata'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer.js'
import prettier from 'prettier'
import type { Blog as BlogDocument } from 'contentlayer/generated'

const root = process.cwd()
const isProduction = process.env.NODE_ENV === 'production'

// heroicon mini link
const icon = fromHtmlIsomorphic(
  `
  <span class="content-header-link">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 linkicon">
  <path d="M12.232 4.232a2.5 2.5 0 0 1 3.536 3.536l-1.225 1.224a.75.75 0 0 0 1.061 1.06l1.224-1.224a4 4 0 0 0-5.656-5.656l-3 3a4 4 0 0 0 .225 5.865.75.75 0 0 0 .977-1.138 2.5 2.5 0 0 1-.142-3.667l3-3Z" />
  <path d="M11.603 7.963a.75.75 0 0 0-.977 1.138 2.5 2.5 0 0 1 .142 3.667l-3 3a2.5 2.5 0 0 1-3.536-3.536l1.225-1.224a.75.75 0 0 0-1.061-1.06l-1.224 1.224a4 4 0 1 0 5.656 5.656l3-3a4 4 0 0 0-.225-5.865Z" />
  </svg>
  </span>
`,
  { fragment: true }
)

const computedFields: ComputedFields = {
  readingTime: {
    type: 'json',
    resolve: (doc) =>
      calculateReadingTime(
        doc.body.raw,
        ('language' in doc && doc.language === 'en') || doc._raw.flattenedPath.endsWith('-en')
          ? 'en'
          : 'ko'
      ),
  },
  slug: {
    type: 'string',
    resolve: (doc) => {
      if (doc._raw.flattenedPath.startsWith('blog/')) {
        return doc._raw.flattenedPath.replace(/^blog\/(?:en\/)?/, '')
      }
      return doc._raw.flattenedPath.replace(/^.+?(\/)/, '')
    },
  },
  path: {
    type: 'string',
    resolve: (doc) => {
      if (doc._raw.flattenedPath.startsWith('blog/en/')) {
        return `en/blog/${doc._raw.flattenedPath.replace(/^blog\/en\//, '')}`
      }
      return doc._raw.flattenedPath
    },
  },
  filePath: {
    type: 'string',
    resolve: (doc) => doc._raw.sourceFilePath,
  },
  toc: { type: 'json', resolve: (doc) => extractTocHeadings(doc.body.raw) },
}

/**
 * Count the occurrences of all tags across blog posts and write to json file
 */
async function createTagCount(allBlogs: BlogDocument[]) {
  const countTags = (language: 'ko' | 'en') => {
    const tagCount: Record<string, number> = {}
    allBlogs.forEach((file) => {
      if (
        (file.language || 'ko') === language &&
        file.tags &&
        (!isProduction || file.draft !== true)
      ) {
        file.tags.forEach((tag) => {
          const formattedTag = slug(tag)
          if (formattedTag in tagCount) {
            tagCount[formattedTag] += 1
          } else {
            tagCount[formattedTag] = 1
          }
        })
      }
    })
    return tagCount
  }

  const tagCount = countTags('ko')
  const englishTagCount = countTags('en')
  const formatted = await prettier.format(JSON.stringify(tagCount, null, 2), { parser: 'json' })
  const englishFormatted = await prettier.format(JSON.stringify(englishTagCount, null, 2), {
    parser: 'json',
  })
  writeFileSync('./app/generated/tag-data-ko.json', formatted)
  writeFileSync('./app/generated/tag-data-en.json', englishFormatted)
}

function createSearchIndex(allBlogs: BlogDocument[]) {
  const publishedPosts = allBlogs.filter((post) => post.draft !== true)
  const writeLocaleIndex = (language: 'ko' | 'en') => {
    const posts = publishedPosts.filter((post) =>
      language === 'en' ? post.language === 'en' : post.language !== 'en'
    )
    writeFileSync(
      `public/search-${language}.json`,
      JSON.stringify(allCoreContent(sortPosts(posts)))
    )
  }

  writeLocaleIndex('ko')
  writeLocaleIndex('en')
  console.log('Localized search indexes generated...')
}

async function createTranslationMap(allBlogs: BlogDocument[]) {
  const translationMap: Record<string, string> = {}
  const translationKeys = new Set(
    allBlogs
      .filter((post) => post.translationKey && post.draft !== true)
      .map((post) => post.translationKey)
  )

  translationKeys.forEach((translationKey) => {
    const matches = allBlogs.filter(
      (post) => post.translationKey === translationKey && post.draft !== true
    )
    const koreanPost = matches.find((post) => (post.language || 'ko') === 'ko')
    const englishPost = matches.find((post) => post.language === 'en')
    if (koreanPost && englishPost) {
      translationMap[`/${koreanPost.path}`] = `/${englishPost.path}`
      translationMap[`/${englishPost.path}`] = `/${koreanPost.path}`
    }
  })

  const formatted = await prettier.format(JSON.stringify(translationMap, null, 2), {
    parser: 'json',
  })
  writeFileSync('./app/generated/translation-data.json', formatted)
}

export const Blog = defineDocumentType(() => ({
  name: 'Blog',
  filePathPattern: 'blog/**/*.mdx',
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    date: { type: 'date', required: true },
    language: { type: 'string', default: 'ko' },
    section: { type: 'string', default: 'writing' },
    translationKey: { type: 'string' },
    tags: { type: 'list', of: { type: 'string' }, default: [] },
    lastmod: { type: 'date' },
    draft: { type: 'boolean' },
    summary: { type: 'string' },
    images: { type: 'json' },
    authors: { type: 'list', of: { type: 'string' } },
    layout: { type: 'string' },
    bibliography: { type: 'string' },
    canonicalUrl: { type: 'string' },
  },
  computedFields: {
    ...computedFields,
    structuredData: {
      type: 'json',
      resolve: (doc) => ({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: doc.title,
        datePublished: doc.date,
        dateModified: doc.lastmod || doc.date,
        description: doc.summary,
        image: new URL(
          doc.images ? doc.images[0] : siteMetadata.socialBanner,
          siteMetadata.siteUrl
        ).toString(),
        inLanguage: doc.language === 'en' ? 'en-US' : 'ko-KR',
        url:
          doc.language === 'en'
            ? `${siteMetadata.siteUrl}/en/blog/${doc._raw.flattenedPath.replace(/^blog\/en\//, '')}`
            : `${siteMetadata.siteUrl}/${doc._raw.flattenedPath}`,
        author: {
          '@type': 'Person',
          name: siteMetadata.author,
          url: `${siteMetadata.siteUrl}/about`,
        },
      }),
    },
  },
}))

export const Authors = defineDocumentType(() => ({
  name: 'Authors',
  filePathPattern: 'authors/**/*.mdx',
  contentType: 'mdx',
  fields: {
    name: { type: 'string', required: true },
    avatar: { type: 'string' },
    occupation: { type: 'string' },
    company: { type: 'string' },
    email: { type: 'string' },
    twitter: { type: 'string' },
    bluesky: { type: 'string' },
    linkedin: { type: 'string' },
    github: { type: 'string' },
    layout: { type: 'string' },
  },
  computedFields,
}))

export default makeSource({
  contentDirPath: 'data',
  documentTypes: [Blog, Authors],
  mdx: {
    cwd: process.cwd(),
    remarkPlugins: [
      remarkExtractFrontmatter,
      remarkGfm,
      remarkCodeTitles,
      remarkMath,
      remarkImgToJsx,
      remarkAlert,
    ],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'prepend',
          headingProperties: {
            className: ['content-header'],
          },
          content: icon,
        },
      ],
      rehypeKatex,
      rehypeKatexNoTranslate,
      [rehypeCitation, { path: path.join(root, 'data') }],
      [rehypePrismPlus, { defaultLanguage: 'js', ignoreMissing: true }],
      rehypePresetMinify,
    ],
  },
  onSuccess: async (importData) => {
    const { allBlogs } = await importData()
    await createTagCount(allBlogs)
    await createTranslationMap(allBlogs)
    createSearchIndex(allBlogs)
  },
})
