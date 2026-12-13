import TOCInline from 'pliny/ui/TOCInline'
import Pre from 'pliny/ui/Pre'
import type { MDXComponents } from 'mdx/types'
import Image from './Image'
import Figure from './Figure'
import CustomLink from './Link'
import PhotoGallery from './PhotoGallery'
import RoadTripItinerary from './RoadTripItinerary'
import TableWrapper from './TableWrapper'
import YouTubeVideo from './YouTubeVideo'

export const components: MDXComponents = {
  Image,
  Figure,
  PhotoGallery,
  RoadTripItinerary,
  YouTubeVideo,
  TOCInline,
  a: CustomLink,
  pre: Pre as NonNullable<MDXComponents['pre']>,
  table: TableWrapper,
}
