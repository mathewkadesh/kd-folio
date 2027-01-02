import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import MediaSlot from './MediaSlot'
import type { Project } from '@/data/projects'

interface Props {
  project: Project
  /** Lead tile: full-width row with the screenshot beside the copy on desktop. */
  feature?: boolean
  className?: string
}

/** "🟡 In Development" → "In Development"; the coloured dot carries the status instead. */
const plainStatus = (label: string) => label.replace(/^[^\p{L}]+/u, '')

const dotColor: Record<Project['status'], string> = {
  live:             'bg-green-400',
  'in-development': 'bg-amber-400',
  delivered:        'bg-emerald-400',
  building:         'bg-amber-400',
  demo:             'bg-purple-400',
}

function Status({ project }: { project: Project }) {
  return (
    <span className="flex items-center gap-2 text-xs text-white/75">
      <span
        aria-hidden="true"
        className={cn('h-1.5 w-1.5 shrink-0 rounded-full', dotColor[project.status], project.status === 'building' && 'animate-pulse')}
      />
      {plainStatus(project.statusLabel)} · {project.year}
    </span>
  )
}

export default function ProjectTile({ project, feature = false, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 65%'] })
  // Tiles rise into place as they scroll in. Screenshots are never cropped, so their text stays whole.
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0.9, 1])
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [56, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.6], reduced ? [1, 1] : [0.2, 1])

  return (
    <motion.div
      ref={ref}
      style={{ scale, y, opacity }}
      className={className}
    >
      <Link
        to={`/projects/${project.slug}`}
        className={cn(
          'group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.07] bg-surface transition-[transform,box-shadow,border-color] duration-300 ease-out',
          'hover:z-10 hover:border-cinema/60 hover:shadow-[0_24px_60px_-12px_rgba(229,9,20,0.45)]',
          feature ? 'hover:-translate-y-1 lg:flex-row' : 'hover:scale-[1.03]',
        )}
      >
        <div className={cn('overflow-hidden', feature && 'lg:w-[64%] lg:shrink-0')}>
          <MediaSlot
            id={project.mediaId}
            className="rounded-none transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>

        <div className={cn('relative flex flex-col gap-1.5 bg-surface', feature ? 'p-4 lg:flex-1 lg:justify-end lg:gap-3 lg:p-8' : 'flex-1 p-4')}>
          <div className="flex items-start justify-between gap-3">
            <h4 className={cn('font-display font-semibold leading-tight text-text', feature ? 'text-xl lg:text-4xl' : 'text-lg')}>
              {project.title}
            </h4>
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="shrink-0 text-white/40 transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
            />
          </div>
          <p className={cn('text-sm leading-relaxed text-muted', feature ? 'lg:text-base' : 'mb-auto line-clamp-3')}>{project.tagline}</p>
          <Status project={project} />
        </div>
      </Link>
    </motion.div>
  )
}
