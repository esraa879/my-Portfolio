import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Preloader from './components/ui/Preloader'
import Nav from './components/nav/Nav'
import Home from './components/home/Home'
import About from './components/about/About'
import Skills from './components/skills/Skills'
import Projects from './components/projects/Projects'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'

gsap.registerPlugin(ScrollTrigger)

const SideLines = () => (
  <>
    {/* Left line */}
    <div style={{
      position: 'fixed', top: 0, left: '18px',
      width: '1px', height: '100vh',
      background: 'rgba(255,255,255,0.04)',
      zIndex: 999, pointerEvents: 'none',
      overflow: 'hidden',
    }}>
      <motion.div
        style={{
          width: '100%',
          height: '40%',
          background: 'linear-gradient(to bottom, transparent, #6366f1, #06b6d4, transparent)',
          borderRadius: '99px',
        }}
        animate={{ y: ['-100%', '250%'] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' }}
      />
    </div>

    {/* Left dot */}
    <motion.div
      style={{
        position: 'fixed', left: '14px', top: '50%',
        width: '9px', height: '9px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, #6366f1, #06b6d4)',
        boxShadow: '0 0 12px rgba(99,102,241,0.8)',
        zIndex: 999, pointerEvents: 'none',
      }}
      animate={{ y: ['-40vh', '40vh'], opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' }}
    />

    {/* Right line */}
    <div style={{
      position: 'fixed', top: 0, right: '18px',
      width: '1px', height: '100vh',
      background: 'rgba(255,255,255,0.04)',
      zIndex: 999, pointerEvents: 'none',
      overflow: 'hidden',
    }}>
      <motion.div
        style={{
          width: '100%',
          height: '40%',
          background: 'linear-gradient(to bottom, transparent, #8b5cf6, #06b6d4, transparent)',
          borderRadius: '99px',
        }}
        animate={{ y: ['250%', '-100%'] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' }}
      />
    </div>

    {/* Right dot */}
    <motion.div
      style={{
        position: 'fixed', right: '14px', top: '50%',
        width: '9px', height: '9px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, #8b5cf6, #06b6d4)',
        boxShadow: '0 0 12px rgba(139,92,246,0.8)',
        zIndex: 999, pointerEvents: 'none',
      }}
      animate={{ y: ['40vh', '-40vh'], opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' }}
    />
  </>
)

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" />}
      </AnimatePresence>

      {!loading && (
        <>
          <SideLines />
          <Nav />
          <main>
            <Home />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  )
}

export default App
