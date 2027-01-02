import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import MediaSlot from './MediaSlot'

const rows = [
  ['tussock-poster', 'pappu-dosa-poster', 'aptira-poster', 'zion-church-poster', 'minimii-poster'],
  ['flood-poster', 'halden-yard-poster', 'aos-signals-poster', 'pourwell-poster', 'faithconnect-poster'],
  ['lumino-poster', 'pitchghost-poster', 'tussock-screen2', 'note-translator-poster', 'halden-yard-interior'],
]

/** Tilted wall of real project screens; rows slide past each other as the page scrolls. */
export default function SiteWall() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const left = useTransform(scrollYProgress, [0, 1], reduced ? ['-8%', '-8%'] : ['0%', '-18%'])
  const right = useTransform(scrollYProgress, [0, 1], reduced ? ['-8%', '-8%'] : ['-18%', '0%'])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 w-[1500px] -translate-x-1/2 -translate-y-1/2 -rotate-6 space-y-4 opacity-60 lg:w-[125vw]">
        {rows.map((row, i) => (
          <motion.div key={i} style={{ x: i % 2 ? right : left }} className="flex w-[122%] gap-4">
            {row.map((id) => (
              <MediaSlot key={id} id={id} className="flex-1 rounded-lg" />
            ))}
          </motion.div>
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,rgba(10,10,11,0.94)_0%,rgba(10,10,11,0.72)_60%,rgba(10,10,11,0.5)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </div>
  )
}
