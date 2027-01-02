import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'

const base = import.meta.env.BASE_URL.replace(/\/$/, '')

const photos = [
  {
    src: `${base}/img/mathew-kadesh-street.jpg`,
    alt: 'Mathew Kadesh on a city street at night, a leather jacket over his shoulder',
    position: 'object-[50%_30%]',
  },
  {
    src: `${base}/img/mathew-kadesh-festive.webp`,
    alt: 'Mathew Kadesh smiling in a black suit in front of a Christmas tree',
    position: 'object-center',
  },
  {
    src: `${base}/img/mathew-kadesh-festive-side.webp`,
    alt: 'Mathew Kadesh in a black suit, laughing and looking to one side',
    position: 'object-center',
  },
]

/** Resting place of each card, front of the pile first. */
const pile = [
  { x: '0%', y: '0%', rotate: -2, scale: 1 },
  { x: '9%', y: '-3%', rotate: 5, scale: 0.95 },
  { x: '-9%', y: '-5%', rotate: -8, scale: 0.9 },
]
const LIFTED = { x: '72%', y: '-4%', rotate: 14, scale: 0.98 }

const HOLD_MS = 3200
const LIFT_MS = 380

/** A pile of portraits that deals its front photo to the back every few seconds, or on tap. */
export default function PhotoShuffle() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduced = useReducedMotion()
  const [order, setOrder] = useState(() => photos.map((_, i) => i))
  const [lifting, setLifting] = useState(false)
  const [held, setHeld] = useState(false)

  const shuffle = useCallback(() => setLifting(true), [])

  // Once the front card has cleared the pile, slip it in at the back.
  const sendToBack = () => {
    setOrder(([front, ...rest]) => [...rest, front])
    setLifting(false)
  }

  useEffect(() => {
    if (!inView || held || reduced || lifting) return
    const t = window.setTimeout(shuffle, HOLD_MS)
    return () => window.clearTimeout(t)
  }, [inView, held, reduced, lifting, order, shuffle])

  return (
    <div ref={ref} className="mx-auto w-[70%] max-w-[300px] sm:max-w-[360px] lg:w-full lg:max-w-[420px]">
      <button
        type="button"
        onClick={shuffle}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        aria-label="Show the next photo of Mathew"
        className="relative block aspect-[4/5] w-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-cinema"
      >
        {photos.map((photo, i) => {
          const depth = order.indexOf(i)
          return (
            <motion.span
              key={photo.src}
              initial={false}
              animate={depth === 0 && lifting ? LIFTED : pile[depth]}
              transition={
                depth === 0 && lifting
                  ? { duration: LIFT_MS / 1000, ease: [0.3, 0, 0.3, 1] }
                  : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
              }
              onAnimationComplete={(target) => {
                if (target === LIFTED) sendToBack()
              }}
              style={{ zIndex: photos.length - depth }}
              className="absolute inset-0 block overflow-hidden rounded-2xl bg-surface shadow-2xl shadow-black/60 ring-1 ring-white/15"
            >
              <img
                src={photo.src}
                alt={depth === 0 ? photo.alt : ''}
                loading="lazy"
                draggable={false}
                className={cn('h-full w-full object-cover', photo.position)}
              />
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-0 bg-ink transition-opacity duration-500',
                  depth === 0 ? 'opacity-0' : 'opacity-50',
                )}
              />
            </motion.span>
          )
        })}
      </button>
    </div>
  )
}
