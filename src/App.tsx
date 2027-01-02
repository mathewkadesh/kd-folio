import { lazy, Suspense, useLayoutEffect } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigationType } from 'react-router-dom'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const Home          = lazy(() => import('./pages/Home'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const About         = lazy(() => import('./pages/About'))
const Services      = lazy(() => import('./pages/Services'))
const Contact       = lazy(() => import('./pages/Contact'))
const CV            = lazy(() => import('./pages/CV'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-ink">
      <motion.div
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        className="font-display font-bold text-2xl text-cinema"
      >
        K
      </motion.div>
    </div>
  )
}

/** Open each page at the top. Back/forward and #section links keep their own position. */
function useScrollToTop() {
  const { pathname, hash } = useLocation()
  const navigation = useNavigationType()
  useLayoutEffect(() => {
    if (navigation !== 'POP' && !hash) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, navigation])
}

export default function App() {
  useScrollToTop()

  return (
    <MotionConfig reducedMotion="user">
    <div className="flex flex-col min-h-screen bg-ink">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/"                          element={<Home />} />
              <Route path="/portfolio"                 element={<Home />} />
              <Route path="/projects/:slug"            element={<ProjectDetail />} />
              <Route path="/portfolio/projects/:slug"  element={<ProjectDetail />} />
              <Route path="/about"                     element={<About />} />
              <Route path="/portfolio/about"           element={<About />} />
              <Route path="/services"                  element={<Services />} />
              <Route path="/portfolio/services"        element={<Services />} />
              <Route path="/contact"                   element={<Contact />} />
              <Route path="/portfolio/contact"         element={<Contact />} />
              <Route path="/cv"                        element={<CV />} />
              <Route path="/portfolio/cv"              element={<CV />} />
              {/* Projects now live on the homepage — redirect old list-page URLs */}
              <Route path="/projects"                  element={<Navigate to="/#projects" replace />} />
              <Route path="/portfolio/projects"        element={<Navigate to="/#projects" replace />} />
              <Route path="/case-studies"              element={<Navigate to="/#projects" replace />} />
              <Route path="/case-studies/:slug"        element={<Navigate to="/#projects" replace />} />
              <Route path="/portfolio/case-studies"    element={<Navigate to="/#projects" replace />} />
              <Route path="/portfolio/case-studies/:slug" element={<Navigate to="/#projects" replace />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
    </div>
    </MotionConfig>
  )
}
