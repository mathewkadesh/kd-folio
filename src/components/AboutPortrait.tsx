import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const base = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Full-height street portrait beside the About copy; the camera pulls back as you scroll. */
export default function AboutPortrait() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1.25, 1])

  return (
    <div ref={ref} className="relative h-[110vw] max-h-[760px] overflow-clip lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:max-h-none lg:w-[62%]">
      <motion.img
        src={`${base}/img/mathew-kadesh-street.jpg`}
        alt="Mathew Kadesh on a city street at night"
        loading="lazy"
        style={{ scale, transformOrigin: '52% 35%' }}
        className="h-full w-full object-cover object-[50%_30%]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent lg:to-ink/80" />
      <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/30 via-30% to-transparent to-60% lg:block" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink to-transparent" />
    </div>
  )
}
