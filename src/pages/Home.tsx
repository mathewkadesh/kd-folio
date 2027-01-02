import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail, Play } from 'lucide-react'
import { fadeUp, stagger } from '@/lib/motion'
import HeroTrailer from '@/components/HeroTrailer'
import AboutBackdrop from '@/components/AboutBackdrop'
import PhotoShuffle from '@/components/PhotoShuffle'
import ProjectTile from '@/components/ProjectTile'
import SiteWall from '@/components/SiteWall'
import { projects } from '@/data/projects'

// --- Marquee ---
const stackItems = [
  'React', 'TypeScript', 'Node.js', 'FastAPI', 'Python',
  'Supabase', 'Claude API', 'LangChain', 'Tailwind CSS',
  'Framer Motion', 'Docker', 'Git', 'PostgreSQL', 'Vite',
  'Three.js', 'Leaflet', 'TensorFlow.js', 'REST APIs',
]

const inProgress = projects.filter((p) => p.status === 'building')
const shipped = projects.filter((p) => p.status !== 'building')

export default function Home() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash === '#projects') {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.hash])

  return (
    <div className="bg-ink min-h-screen">
      {/* ── HERO ── */}
      <section className="relative flex min-h-[640px] h-[100svh] items-end overflow-hidden">
        <HeroTrailer />

        {/* Scrims: keep the copy readable over every shot in the trailer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-black/90 via-black/50 via-40% to-transparent to-65% landscape:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink via-ink/80 via-45% to-transparent landscape:h-1/3 landscape:via-ink/40"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/80 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 md:pb-[min(7rem,11svh)]">
          <div className="max-w-2xl">
            <h1
              aria-label="Mathew Kadesh"
              className="font-display font-bold leading-[0.9] tracking-tight text-white"
              style={{ fontSize: 'clamp(3.25rem, min(9vw, 14svh), 8.5rem)' }}
            >
              {['Mathew', 'Kadesh'].map((word, w) => (
                <span key={word} aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
                  {[...word].map((letter, i) => (
                    <motion.span
                      key={i}
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.5 + w * 0.14 + i * 0.045, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                      className="hero-letter inline-block"
                      style={{ animationDelay: `${1.7 + (w * 6 + i) * 0.05}s` }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
              ))}
            </h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
            >
              <p className="mt-4 font-display text-lg font-medium text-white sm:text-2xl">
                Full-Stack Engineer · AI Developer
              </p>
              <p className="mt-3 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
                Bristol-based engineer building production AI-powered products end-to-end.
                From blank schema to shipped product — I own the whole stack.
              </p>

              <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
                <Link
                  to="/#projects"
                  className="flex items-center gap-2 rounded-md bg-white px-4 py-3 text-sm sm:px-6 sm:text-base font-bold text-black transition-colors hover:bg-white/80"
                >
                  <Play size={20} fill="currentColor" /> View My Work
                </Link>
                <Link
                  to="/contact"
                  className="flex items-center rounded-md bg-cinema px-4 py-3 text-sm sm:px-6 sm:text-base font-bold text-white transition-colors hover:bg-cinemaHover"
                >
                  Hire Me
                </Link>
                <Link
                  to="/cv"
                  className="flex items-center gap-2 rounded-md bg-white/20 px-4 py-3 text-sm sm:px-6 sm:text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/30"
                >
                  <Download size={18} /> CV
                </Link>
              </div>

              <div className="-ml-2.5 mt-4 flex gap-2">
                <a href="https://github.com/mathewkadesh" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-xl p-2.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/mathew-kadesh-141b37188/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-xl p-2.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:kadeshmathew@gmail.com" aria-label="Email" className="rounded-xl p-2.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white">
                  <Mail size={20} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── INTRO BLURB ── */}
      <section className="relative overflow-clip lg:min-h-[90vh] lg:flex lg:items-center lg:py-24">
        <AboutBackdrop />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-4 pb-20 pt-24 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:py-0">
          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="order-last max-w-xl lg:order-none"
          >
            <motion.p variants={fadeUp} className="text-xs font-mono text-muted/70 tracking-widest uppercase mb-4">
              About
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-3xl sm:text-4xl text-text mb-6 leading-tight">
              Hi, I'm Mathew —<br />I build things that ship.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted text-base sm:text-lg leading-relaxed mb-8">
              Bristol-based full-stack engineer and AI developer with an MSc in Advanced Computer Science.
              I build production AI-powered products end-to-end — from database schema through API layer
              to polished React frontend. Currently open to remote engineering roles worldwide.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <Link
                to="/cv"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-cinema hover:bg-cinemaHover text-white font-semibold text-sm transition-all shadow-lg shadow-cinema/20 hover:-translate-y-0.5"
              >
                <Download size={15} /> Download CV
              </Link>
              <Link
                to="/about"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/[0.1] text-text font-semibold text-sm transition-all hover:-translate-y-0.5"
              >
                About Me
              </Link>
            </motion.div>
          </motion.div>
          <PhotoShuffle className="w-[70%] max-w-[300px] sm:max-w-[360px] lg:w-full lg:max-w-[420px]" />
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="relative py-24 px-4 sm:px-6 scroll-mt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-glow-section opacity-40"
        />
        <div className="max-w-6xl mx-auto relative">
          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-8 sm:mb-10"
          >
            <motion.h2 variants={fadeUp} className="font-display font-bold text-3xl sm:text-5xl text-text">
              Currently building
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-3 max-w-xl text-muted sm:text-lg">
              {inProgress.length} products in active development right now.
            </motion.p>
          </motion.div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            {inProgress.map((project, i) => (
              <ProjectTile
                key={project.id}
                project={project}
                feature={i === 0}
                className={i === 0 ? 'md:col-span-3' : undefined}
              />
            ))}
          </div>

          <div className="mt-20 sm:mt-28">
            <motion.div
              variants={stagger(0.08)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mb-8 sm:mb-10"
            >
              <motion.h2 variants={fadeUp} className="font-display font-bold text-3xl sm:text-5xl text-text">
                Selected work
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-3 max-w-xl text-muted sm:text-lg">
                Live sites, client deliveries and demos. Open any of them for the full story.
              </motion.p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {shipped.map((project) => (
                <ProjectTile key={project.id} project={project} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TECH MARQUEE ── */}
      <section className="py-12 overflow-hidden border-y border-white/[0.05]" aria-label="Technology stack">
        <div className="flex items-center gap-6 animate-marquee w-max">
          {[...stackItems, ...stackItems].map((item, i) => (
            <span
              key={i}
              className="text-sm font-mono text-faint whitespace-nowrap px-4 py-2 rounded-lg bg-surface border border-white/[0.06]"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section className="relative overflow-hidden py-36 sm:py-48 px-4 sm:px-6">
        <SiteWall />
        <div className="relative max-w-3xl mx-auto text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] rounded-full bg-cinema/10 blur-[100px]"
          />
          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative"
          >
            <motion.h2 variants={fadeUp} className="font-display font-bold text-4xl sm:text-5xl text-text leading-tight mb-6">
              Let's build something <span className="text-cinema">cinematic.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted mb-2">
              Open to full-time remote engineering roles, contract work, and AI consulting.
            </motion.p>
            <motion.p variants={fadeUp} className="text-sm text-muted mb-8">
              GMT · Bristol, UK · Available full-time remote · Responding within 24 h
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-cinema hover:bg-cinemaHover text-white font-bold text-base transition-all shadow-xl shadow-cinema/30 hover:shadow-cinema/50 hover:-translate-y-1"
              >
                Get in Touch <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
