import { useCallback, useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const base = import.meta.env.BASE_URL.replace(/\/$/, '')

const sources = {
  wide: {
    video: `${base}/video/hero-trailer-wide.mp4`,
    first: `${base}/video/hero-first-wide.jpg`,
    still: `${base}/video/hero-still-wide.jpg`,
  },
  tall: {
    video: `${base}/video/hero-trailer-tall.mp4`,
    first: `${base}/video/hero-first-tall.jpg`,
    still: `${base}/video/hero-still-tall.jpg`,
  },
}

const TALL_QUERY = '(max-aspect-ratio: 1/1)'
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [query])
  return matches
}

/**
 * Silent, looping trailer behind the hero copy. Falls back to a still frame when the
 * visitor prefers reduced motion or the browser refuses to autoplay; the button in the
 * corner always lets them start or stop it.
 */
export default function HeroTrailer() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const tall = useMediaQuery(TALL_QUERY)
  const reduced = useMediaQuery(REDUCED_QUERY)
  const src = tall ? sources.tall : sources.wide

  const [wantsPlay, setWantsPlay] = useState(!reduced)
  const [playing, setPlaying] = useState(false)
  // Show the finished key art until the trailer is allowed to run.
  const [showStill, setShowStill] = useState(reduced)

  useEffect(() => {
    if (reduced) {
      setWantsPlay(false)
      setShowStill(true)
    }
  }, [reduced])

  const start = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true // React doesn't reliably set the attribute, and autoplay needs it
    video
      .play()
      .then(() => setShowStill(false))
      .catch((err: DOMException) => {
        if (err.name === 'NotAllowedError') {
          setWantsPlay(false)
          setShowStill(true)
        }
      })
  }, [])

  // Play only while the hero is on screen, so it never burns battery further down the page.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (!wantsPlay) {
      video.pause()
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : video.pause()),
      { threshold: 0.15 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [wantsPlay, start, src.video])

  return (
    <>
      <div className="absolute inset-0" role="img" aria-label="Mathew Kadesh smiling in a black blazer, with a brown leather jacket over his shoulder">
        <video
          key={src.video}
          ref={videoRef}
          src={src.video}
          poster={src.first}
          muted
          loop
          playsInline
          preload={reduced ? 'none' : 'auto'}
          aria-hidden="true"
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover object-[72%_top]"
        />
        {showStill && (
          <img
            src={src.still}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[72%_top]"
          />
        )}
      </div>

      <button
        type="button"
        onClick={() => setWantsPlay((v) => !v)}
        aria-label={playing ? 'Pause background video' : 'Play background video'}
        className="absolute right-4 top-20 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-black/40 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/60 sm:right-6 md:bottom-28 md:top-auto"
      >
        {playing ? <Pause size={18} /> : <Play size={18} className="translate-x-px" />}
      </button>
    </>
  )
}
