import { Suspense } from 'react'
import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiArrowDown } from 'react-icons/hi'
import HeroScene from './HeroScene'
import meImg from '../../assets/me.png'
import cvPdf from '../../assets/cv.pdf'

const stagger = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
}
const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
}

const Home = () => {
  const scrollToContact = (e) => {
    e.preventDefault()
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">

      {/* ── 3D Canvas Background ───────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 70 }}
          gl={{ alpha: true, antialias: true }}
          dpr={[1, 1.5]}
        >
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </Canvas>
      </div>

      {/* ── Gradient Overlays ─────────────────────────────── */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#050510]/70 via-transparent to-[#050510]" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#050510]/80 via-transparent to-[#050510]/20" />
      {/* Extended bottom fade — bleeds seamlessly into About */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-[2] bg-gradient-to-t from-[#050510] to-transparent" />

      {/* ── Content ───────────────────────────────────────── */}
      <div className="section-container relative z-10 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-[calc(100vh-9rem)]">

          {/* Left – Text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <span className="w-10 h-px bg-gradient-to-r from-indigo-500 to-cyan-500" />
              <span className="text-xs font-medium text-indigo-400 tracking-[0.22em] uppercase">
                Full Stack Developer
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-[4.5rem] font-extrabold leading-[1.1] tracking-tight">
              Hi, I'm{' '}
              <span className="gradient-text">Esraa</span>
              <br />
              <span className="text-white/90">AbdAllah</span>
            </motion.h1>

            {/* Sub */}
            <motion.p variants={fadeUp} className="text-base text-white/45 max-w-md leading-relaxed">
              I craft immersive digital experiences — from pixel-perfect frontends
              to rock-solid backend systems. Let's build something extraordinary.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-5" style={{ marginTop: '2rem' }}>
              <motion.a
                href={cvPdf}
                download
                className="inline-flex items-center gap-3 rounded-full bg-btn-gradient text-white text-base font-bold tracking-wide"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
              >
                Download CV
              </motion.a>
              <motion.a
                href="#contact"
                onClick={scrollToContact}
                className="btn-outline-hero"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
              >
                Let's Talk
              </motion.a>
            </motion.div>

            {/* Socials */}
            <motion.div variants={fadeUp} className="flex items-center gap-4">
              <span className="text-[10px] text-white/25 uppercase tracking-[0.25em]">Find me on</span>
              <div className="flex gap-3">
                {[
                  { href: 'https://github.com/esraa879', icon: FaGithub },
                  { href: '#', icon: FaLinkedin },
                ].map(({ href, icon: Icon }, i) => (
                  <motion.a
                    key={i}
                    href={href}
                    target={href !== '#' ? '_blank' : undefined}
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-indigo-500/60 transition-all"
                    whileHover={{ scale: 1.12, y: -2, boxShadow: '0 0 16px rgba(99,102,241,0.35)' }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon size={15} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right – Profile image */}
          <motion.div
            className="hidden lg:flex items-center justify-center"
            initial={{ opacity: 0, x: 60, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.55, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="relative">
              {/* Rotating gradient ring */}
              <motion.div
                className="absolute -inset-1 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #6366f1, #06b6d4, #8b5cf6, #6366f1)',
                  padding: 2,
                  borderRadius: '50%',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
              />
              {/* Glow behind */}
              <div className="absolute -inset-4 rounded-full bg-indigo-600/10 blur-2xl" />

              {/* Photo */}
              <div className="relative w-72 h-72 lg:w-[22rem] lg:h-[22rem] rounded-full overflow-hidden border-4 border-[#050510]">
                <img src={meImg} alt="Esraa AbdAllah" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/40 to-transparent" />
              </div>

              {/* Floating stat – experience */}
              <motion.div
                className="glass-card absolute -bottom-5 -left-8 px-5 py-3 text-center"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p className="text-[10px] text-white/35 uppercase tracking-widest">Experience</p>
                <p className="text-xl font-extrabold gradient-text">2+ Yrs</p>
              </motion.div>

              {/* Floating stat – projects */}
              <motion.div
                className="glass-card absolute -top-5 -right-8 px-5 py-3 text-center"
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p className="text-[10px] text-white/35 uppercase tracking-widest">Projects</p>
                <p className="text-xl font-extrabold gradient-text">20+</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/25"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
        >
          <span className="text-[9px] uppercase tracking-[0.3em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <HiArrowDown size={14} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Home
