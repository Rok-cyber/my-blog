export default function YouTubeVideo({ videoId, title }: { videoId: string; title: string }) {
  return (
    <figure className="my-8">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title={title}
        width={560}
        height={315}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
        className="block aspect-video h-auto min-h-[200px] w-full rounded-lg border-0 bg-black"
      />
      <figcaption>
        <a href={`https://www.youtube.com/watch?v=${videoId}`}>YouTube에서 보기</a>
      </figcaption>
    </figure>
  )
}
