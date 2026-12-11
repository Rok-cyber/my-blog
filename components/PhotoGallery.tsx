import Image from './Image'

const basePath = process.env.BASE_PATH || ''

type Photo = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export default function PhotoGallery({ photos }: { photos: Photo[] }) {
  return (
    <div className="not-prose my-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-7">
      {photos.map(({ src, alt, caption, width, height }) => (
        <figure key={src} className="m-0 min-w-0">
          <a
            href={`${basePath}${src}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`${alt} 사진 크게 보기 (새 탭)`}
            className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="(min-width: 1024px) 380px, 50vw"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-lg bg-gray-100 object-contain dark:bg-gray-900"
            />
          </a>
          <figcaption className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {caption}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
