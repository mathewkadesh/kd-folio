import { useEffect, useRef, useState } from 'react'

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
 * Silent, looping trailer behind the hero copy. It always plays while the hero is on screen.
 * Visitors who prefer reduced motion get the still frame instead.
 */
export default function HeroTrailer() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const tall = useMediaQuery(TALL_QUERY)
  const reduced = useMediaQuery(REDUCED_QUERY)
  const src = tall ? sources.tall : sources.wide
  // Key art covers the video until it is allowed to run.
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || reduced) return
    let visible = false

    const start = () => {
      if (!visible || !video.paused) return
      video.muted = true // React doesn't reliably set the attribute, and autoplay needs it
      video
        .play()
        .then(() => setBlocked(false))
        .catch((err: DOMException) => {
          if (err.name === 'NotAllowedError') setBlocked(true)
        })
    }

    // Play only while the hero is on screen, so it never burns battery further down the page.
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) start()
        else video.pause()
      },
      { threshold: 0.15 },
    )
    observer.observe(video)

    // Browsers can interrupt the first play while the file is still loading, refuse autoplay
    // (e.g. iPhone Low Power Mode) or pause it in a background tab, so keep trying: as soon
    // as it can play, every so often, on the visitor's next tap and when they come back.
    const retry = window.setInterval(start, 1500)
    video.addEventListener('canplay', start)
    window.addEventListener('pointerup', start)
    document.addEventListener('visibilitychange', start)
    return () => {
      observer.disconnect()
      window.clearInterval(retry)
      video.removeEventListener('canplay', start)
      window.removeEventListener('pointerup', start)
      document.removeEventListener('visibilitychange', start)
      video.pause()
    }
  }, [reduced, src.video])

  return (
    <div className="absolute inset-0" role="img" aria-label="Mathew Kadesh smiling in a black blazer, with a brown leather jacket over his shoulder">
      <video
        key={src.video}
        ref={videoRef}
        src={src.video}
        poster={src.first}
        autoPlay={!reduced}
        muted
        loop
        playsInline
        preload={reduced ? 'none' : 'auto'}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover object-[72%_top]"
      />
      {(reduced || blocked) && (
        <img
          src={src.still}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[72%_top]"
        />
      )}
    </div>
  )
}
