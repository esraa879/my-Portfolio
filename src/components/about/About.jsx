import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaAward, FaUsers, FaFolderOpen, FaArrowRight } from 'react-icons/fa'
import meAbout from '../../assets/me-about.jpg'

const stats = [
  { icon: FaAward,      value: '2+',  label: 'Years Experience' },
  { icon: FaUsers,      value: '30+', label: 'Happy Clients'    },
  { icon: FaFolderOpen, value: '20+', label: 'Projects Done'    },
]

const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, delay, ease: [0.4, 0, 0.2, 1] } },
})

const About = () => {
  const ref     = useRef(null)
  const inView  = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-20 my-20 md:py-24 relative overflow-hidden" ref={ref}>
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container">
        {/* Header */}
        <motion.div
          className="text-center"
          style={{ marginBottom: '3.5rem' }}
          variants={fadeUp(0)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <p className="text-indigo-400 text-xs uppercase tracking-[0.28em]" style={{ marginBottom: '0.75rem' }}>Get to know me</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-14 items-center">

          {/* Image col */}
          <motion.div
            className="relative"
            variants={fadeUp(0.15)}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {/* Main photo */}
            <div className="relative rounded-2xl overflow-hidden aspect-square max-w-sm mx-auto lg:mx-0">
              <img src={meAbout} alt="Esraa AbdAllah" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/40 to-transparent" />
            </div>

            {/* Corner decorations */}
            <div className="absolute -bottom-5 -right-5 w-36 h-36 border-2 border-indigo-500/20 rounded-2xl -z-10" />
            <div className="absolute -top-5 -left-5  w-36 h-36 border-2 border-cyan-500/20  rounded-2xl -z-10" />

            {/* Floating availability badge */}
            <motion.div
              className="glass-card absolute bottom-6 -right-4 px-4 py-3 flex items-center gap-3"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
              </span>
              <span className="text-xs text-white/60 whitespace-nowrap">Open to work</span>
            </motion.div>
          </motion.div>

          {/* Text col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            <motion.h3
              className="text-2xl font-bold leading-snug"
              style={{ marginBottom: '1.25rem' }}
              variants={fadeUp(0.2)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              Crafting digital experiences<br />
              <span className="text-white/45">with code &amp; passion</span>
            </motion.h3>

            <motion.p
              className="text-sm text-white/45 leading-relaxed"
              style={{ marginBottom: '1rem' }}
              variants={fadeUp(0.28)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              I'm a passionate Full Stack Developer based in Egypt with a love for building clean,
              efficient, and visually striking web applications. I specialise in the MERN stack and
              thrive at the intersection of engineering and design.
            </motion.p>

            <motion.p
              className="text-sm text-white/45 leading-relaxed"
              style={{ marginBottom: '2rem' }}
              variants={fadeUp(0.35)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              My approach combines technical depth with design sensibility — I believe great
              software isn't just functional, it's a pleasure to use. Whether it's a complex
              API or a polished UI, I bring the same care and attention to every project.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-4"
              style={{ marginBottom: '2rem' }}
              variants={fadeUp(0.4)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              {stats.map(({ icon: Icon, value, label }, i) => (
                <motion.div
                  key={label}
                  className="glass-card text-center"
                  style={{ padding: '1.5rem 1rem' }}
                  whileHover={{ y: -5, borderColor: 'rgba(99,102,241,0.3)', boxShadow: '0 16px 32px rgba(99,102,241,0.15)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <Icon className="text-indigo-400 mx-auto" size={22} style={{ marginBottom: '0.75rem' }} />
                  <p className="text-2xl font-extrabold gradient-text leading-none">{value}</p>
                  <p className="text-[11px] text-white/40 leading-tight" style={{ marginTop: '0.5rem' }}>{label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2.5 rounded-full bg-btn-solid text-white text-sm font-semibold transition-colors group"
              variants={fadeUp(0.48)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(99,102,241,0.45)' }}
              whileTap={{ scale: 0.96 }}
            >
              Let's Connect
              <FaArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
