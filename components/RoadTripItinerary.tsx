import Link from './Link'

type ItineraryEntry = {
  dates: string
  title: string
  href: string
  stops: string
  videos: { id: string; label: string }[]
}

const articleLinkClassName =
  'text-primary-700 dark:text-primary-400 font-semibold break-words break-keep underline underline-offset-4'

function VideoLinks({ videos }: { videos: ItineraryEntry['videos'] }) {
  return (
    <ul className="flex flex-wrap gap-2 md:flex-col md:items-start md:gap-1">
      {videos.map(({ id, label }) => (
        <li key={id} className="max-w-full">
          <Link
            href={`https://www.youtube.com/watch?v=${id}`}
            className="text-primary-700 dark:text-primary-400 inline-flex min-h-11 max-w-full items-center rounded-md border border-gray-200 px-3 py-1.5 font-medium hover:bg-gray-100 md:min-h-0 md:border-0 md:px-0 md:py-1 md:underline md:underline-offset-4 md:hover:bg-transparent dark:border-gray-700 dark:hover:bg-gray-800 md:dark:hover:bg-transparent"
            aria-label={`유튜브 ${label} (새 탭)`}
          >
            <span className="break-words">
              <span className="md:sr-only">유튜브 </span>
              {label}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default function RoadTripItinerary({ entries }: { entries: ItineraryEntry[] }) {
  return (
    <div className="not-prose my-8 text-sm">
      <ol aria-label="로드트립 일정" className="grid gap-3 md:hidden">
        {entries.map(({ dates, title, href, stops, videos }) => (
          <li
            key={href}
            className="grid min-w-0 gap-2 rounded-lg border border-gray-200 px-4 py-3 dark:border-gray-800"
          >
            <p className="font-medium text-gray-600 dark:text-gray-400">{dates}</p>
            <p className="text-base leading-relaxed">
              <Link href={href} className={articleLinkClassName}>
                {title}
              </Link>
            </p>
            <p className="leading-relaxed break-words break-keep text-gray-600 dark:text-gray-400">
              {stops}
            </p>
            <VideoLinks videos={videos} />
          </li>
        ))}
      </ol>
      <table aria-label="로드트립 일정" className="hidden w-full table-fixed text-left md:table">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-800">
            <th scope="col" className="w-[12%] pr-3 pb-2">
              날짜
            </th>
            <th scope="col" className="w-[35%] pr-3 pb-2">
              여행기
            </th>
            <th scope="col" className="w-[31%] pr-3 pb-2">
              들른 곳
            </th>
            <th scope="col" className="pb-2">
              유튜브
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map(({ dates, title, href, stops, videos }) => (
            <tr key={href} className="border-b border-gray-200 dark:border-gray-800">
              <td className="py-3 pr-3 align-top font-medium text-gray-600 dark:text-gray-400">
                {dates}
              </td>
              <td className="py-3 pr-3 align-top">
                <Link href={href} className={articleLinkClassName}>
                  {title}
                </Link>
              </td>
              <td className="py-3 pr-3 align-top leading-relaxed break-words break-keep text-gray-600 dark:text-gray-400">
                {stops}
              </td>
              <td className="py-2 align-top">
                <VideoLinks videos={videos} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
