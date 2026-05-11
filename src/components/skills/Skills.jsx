import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

import reactIcon    from '../../assets/react.svg'
import nodeIcon     from '../../assets/nodejs.svg'
import expressIcon  from '../../assets/expressjs.svg'
import mongoIcon    from '../../assets/mongodb.svg'
import jsIcon       from '../../assets/javascript.svg'
import cssIcon      from '../../assets/css3.svg'
import tailwindIcon from '../../assets/tailwindcss.svg'
import figmaIcon    from '../../assets/figma.svg'

const skills = [
  { name: 'React',       icon: reactIcon,    level: 90, color: '#61dafb', category: 'Frontend' },
  { name: 'JavaScript',  icon: jsIcon,       level: 88, color: '#f7df1e', category: 'Language'  },
  { name: 'Tailwind CSS',icon: tailwindIcon, level: 92, color: '#06b6d4', category: 'Frontend' },
  { name: 'CSS3',        icon: cssIcon,      level: 85, color: '#264de4', category: 'Frontend' },
  { name: 'Node.js',     icon: nodeIcon,     level: 82, color: '#3c873a', category: 'Backend'  },
  { name: 'Express.js',  icon: expressIcon,  level: 78, color: '#999999', category: 'Backend'  },
  { name: 'MongoDB',     icon: mongoIcon,    level: 76, color: '#47a248', category: 'Database' },
  { name: 'Figma',       icon: figmaIcon,    level: 72, color: '#f24e1e', category: 'Design'   },
]

const SkillCard = ({ name, icon, level, color, index }) => {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      className="glass-card group cursor-default flex flex-col"
      style={{ padding: '1.25rem' }}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{
        y: -8,
        borderColor: `${color}45`,
        boxShadow: `0 20px 40px ${color}18`,
      }}
    >
      {/* Icon + name row */}
      <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
          style={{ background: `${color}18` }}
        >
          <img src={icon} alt={name} className="w-6 h-6 object-contain" />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold truncate">{name}</h3>
          <p className="text-[11px] text-white/35">{level}% proficiency</p>
        </div>
      </div>

      {/* Animated progress bar */}
      <div className="h-1 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(to right, ${color}70, ${color})` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.1, delay: index * 0.07 + 0.35, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  )
}

const Skills = () => {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-20 md:py-24 mb-10 relative overflow-hidden" ref={ref}>
      {/* Blob */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/4 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container">

        {/* Header */}
        <motion.div
          className="text-center"
          style={{ marginBottom: '3rem' }}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <p className="text-cyan-400 text-xs uppercase tracking-[0.28em]" style={{ marginBottom: '0.75rem' }}>What I work with</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-white/35 text-sm max-w-md mx-auto" style={{ marginTop: '1rem' }}>
            Technologies I've mastered to turn ideas into fast, scalable products
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 items-stretch">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} {...skill} index={i} />
          ))}
        </div>

        {/* "And more…" hint */}
        <motion.p
          className="text-center text-xs text-white/20 tracking-widest"
          style={{ marginTop: '2rem' }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
        >
          + REST APIs · Git · Docker · TypeScript · Next.js
        </motion.p>
      </div>
    </section>
  )
}

export default Skills
