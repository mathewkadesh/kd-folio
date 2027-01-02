import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const base = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Soft city lights behind the About section; the camera pulls back as you scroll. */
export default function AboutBackdrop() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1.1, 1.1] : [1.35, 1.1])

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 overflow-clip lg:left-[30%]">
      <motion.img
        src={`${base}/img/mathew-kadesh-street.jpg`}
        alt=""
        loading="lazy"
        style={{ scale }}
        className="h-full w-full object-cover opacity-60 blur-2xl"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-ink to-transparent to-50% lg:block" />
    </div>
  )
}
