import NextImage, { ImageProps } from 'next/image'

const basePath = process.env.BASE_PATH

const Image = ({ src, unoptimized, ...rest }: ImageProps) => {
  const isRemote = typeof src === 'string' && /^https?:\/\//.test(src)
  const resolvedSrc = typeof src === 'string' && !isRemote ? `${basePath || ''}${src}` : src
  const isSvg = typeof resolvedSrc === 'string' && resolvedSrc.endsWith('.svg')

  return <NextImage src={resolvedSrc} unoptimized={unoptimized || isSvg} {...rest} />
}

export default Image
