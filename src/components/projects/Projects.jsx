import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

import p1 from '../../assets/portfolio1.jpg'
import p2 from '../../assets/portfolio2.jpg'
import p3 from '../../assets/portfolio3.jpg'
import p4 from '../../assets/portfolio4.jpg'
import p5 from '../../assets/portfolio5.png'
import p6 from '../../assets/portfolio6.jpg'

const projects = [
  {
    id: 1,
    title:       'E-Commerce Platform',
    description: 'Full-stack shopping solution with real-time inventory, Stripe payments, and an intuitive admin dashboard.',
    tech:    ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github:  'https://github.com/esraa879',
    image:   p1,
    accent:  '#6366f1',
    glow:    'rgba(99,102,241,0.2)',
  },
  {
    id: 2,
    title:       'Task Management App',
    description: 'Collaborative project tool with drag-and-drop boards, real-time updates via WebSocket, and team analytics.',
    tech:    ['React', 'Express.js', 'Socket.io', 'PostgreSQL'],
    github:  'https://github.com/esraa879',
    image:   p2,
    accent:  '#06b6d4',
    glow:    'rgba(6,182,212,0.2)',
  },
  {
    id: 3,
    title:       'Social Media Dashboard',
    description: 'Analytics hub aggregating multi-platform data with beautiful, interactive Chart.js visualisations.',
    tech:    ['React', 'Chart.js', 'Node.js', 'REST APIs'],
    github:  'https://github.com/esraa879',
    image:   p3,
    accent:  '#8b5cf6',
    glow:    'rgba(139,92,246,0.2)',
  },
  {
    id: 4,
    title:       'Food Delivery App',
    description: 'Mobile-first ordering platform with live GPS tracking, push notifications, and restaurant management.',
    tech:    ['React', 'Node.js', 'MongoDB', 'Firebase'],
    github:  'https://github.com/esraa879',
    image:   p4,
    accent:  '#f97316',
    glow:    'rgba(249,115,22,0.2)',
  },
  {
    id: 5,
    title:       'Blog CMS Platform',
    description: 'Feature-rich publishing system with a rich text editor, comment threads, SEO and Cloudinary media.',
    tech:    ['Next.js', 'MongoDB', 'Tailwind CSS', 'Cloudinary'],
    github:  'https://github.com/esraa879',
    image:   p5,
    accent:  '#10b981',
    glow:    'rgba(16,185,129,0.2)',
  },
  {
    id: 6,
    title:       'Portfolio Website',
    description: 'This very portfolio — crafted with React Three Fiber, GSAP, and Framer Motion for a world-class feel.',
    tech:    ['React', 'Three.js', 'GSAP', 'Framer Motion'],
    github:  'https://github.com/esraa879',
    image:   p6,
    accent:  '#0ea5e9',
    glow:    'rgba(14,165,233,0.2)',
  },
]

/* ── Tilt card ────────────────────────────────────────────── */
const ProjectCard = ({ project, index }) => {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientY - rect.top)  / rect.height - 0.5) * 12
    const y = ((e.clientX - rect.left) / rect.width  - 0.5) * -12
    setTilt({ x, y })
  }
  const onMouseLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <motion.div
      ref={ref}
      className="glass-card overflow-hidden group"
      style={{ perspective: 800 }}
      initial={{ opacity: 0, y: 40 }}
      animate={inView
        ? { opacity: 1, y: 0, rotateX: tilt.x, rotateY: tilt.y }
        : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileHover={{ borderColor: `${project.accent}40`, boxShadow: `0 24px 60px ${project.glow}` }}
    >
      {/* ── Image ── */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0 opacity-50 group-hover:opacity-70 transition-opacity duration-300"
          style={{ background: `linear-gradient(to bottom, transparent, ${project.accent}60)` }}
        />

        {/* Action buttons – appear on hover */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            aria-label="GitHub"
          >
            <FaGithub size={15} />
          </motion.a>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Live demo"
          >
            <FaExternalLinkAlt size={13} />
          </motion.a>
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ padding: '1.5rem' }}>
        <h3
          className="text-base font-bold transition-colors duration-300 group-hover:text-[--accent]"
          style={{ '--accent': project.accent, marginBottom: '0.6rem' }}
        >
          {project.title}
        </h3>
        <p className="text-xs text-white/40 leading-relaxed" style={{ marginBottom: '1rem' }}>{project.description}</p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 text-[10px] rounded-full font-medium"
              style={{
                background: `${project.accent}12`,
                border:     `1px solid ${project.accent}30`,
                color:       project.accent,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

/* ── Section ──────────────────────────────────────────────── */
const Projects = () => {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-20 md:py-24 mt-[60px] relative overflow-hidden" ref={ref}>
      <div className="absolute top-1/2 -translate-y-1/2 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-600/4 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container">

        {/* Header */}
        <motion.div
          className="text-center"
          style={{ marginBottom: '3rem' }}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-purple-400 text-xs uppercase tracking-[0.28em]" style={{ marginBottom: '0.75rem' }}>What I've built</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-white/35 text-sm max-w-md mx-auto" style={{ marginTop: '1rem' }}>
            A curated selection showcasing technical range and design thinking
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          className="text-center"
          style={{ marginTop: '2.5rem' }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
        >
          <motion.a
            href="https://github.com/esraa879"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-10 py-5 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-indigo-500 text-sm font-medium transition-colors"
            whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(99,102,241,0.2)' }}
            whileTap={{ scale: 0.96 }}
          >
            <FaGithub size={17} />
            View All on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
