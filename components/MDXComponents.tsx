import TOCInline from 'pliny/ui/TOCInline'
import Pre from 'pliny/ui/Pre'
import type { MDXComponents } from 'mdx/types'
import Image from './Image'
import Figure from './Figure'
import CustomLink from './Link'
import TableWrapper from './TableWrapper'

export const components: MDXComponents = {
  Image,
  Figure,
  TOCInline,
  a: CustomLink,
  pre: Pre as NonNullable<MDXComponents['pre']>,
  table: TableWrapper,
}
