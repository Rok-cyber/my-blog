import type { ReactNode } from 'react'
import Image from './Image'

const figureDimensions: Record<string, [number, number]> = {
  d1_1: [1000, 576],
  d1_2: [686, 386],
  d1_3: [1400, 1050],
  d1_4: [830, 550],
  d1_5: [1308, 1854],
  d1_6: [2016, 1544],
  d1_7: [1000, 674],
  d1_8: [1308, 918],
  d1_9: [1346, 1898],
  d1_10: [759, 578],
  d1_11: [1046, 866],
  d1_13: [1496, 1496],
}

export default function Figure({
  name,
  alt,
  caption,
  basePath = '/static/images',
  ext = 'webp',
}: {
  name: string
  alt: string
  caption?: ReactNode
  basePath?: string
  ext?: string
}) {
  const [width, height] = figureDimensions[name] || [1600, 900]

  return (
    <figure className="my-8">
      <Image
        src={`${basePath}/${name}.${ext}`}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 760px, 100vw"
        loading="lazy"
        className="h-auto w-full rounded-lg"
      />
      {caption ? (
        <figcaption className="mt-2 text-sm text-gray-500 dark:text-gray-400">{caption}</figcaption>
      ) : null}
    </figure>
  )
}
