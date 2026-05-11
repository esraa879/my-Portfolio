import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa'

const links = [
  { href: '#home',     label: 'Home'     },
  { href: '#about',    label: 'About'    },
  { href: '#skills',   label: 'Skills'   },
  { href: '#projects', label: 'Projects' },
  { href: '#contact',  label: 'Contact'  },
]

const Footer = () => {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="relative border-t border-white/5">
      {/* Top gradient line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      <div className="section-container" style={{ paddingTop: '3.5rem', paddingBottom: '3.5rem' }}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Brand */}
          <motion.button
            onClick={() => scrollTo('#home')}
            className="text-xl font-bold gradient-text tracking-tight"
            whileHover={{ scale: 1.05 }}
          >
            esraa<span className="text-white/25">.dev</span>
          </motion.button>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map(({ href, label }) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className="text-xs text-white/35 hover:text-white transition-colors"
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-3">
            {[
              { href: 'https://github.com/esraa879', icon: FaGithub },
              { href: '#',                            icon: FaLinkedin },
            ].map(({ href, icon: Icon }, i) => (
              <motion.a
                key={i}
                href={href}
                target={href !== '#' ? '_blank' : undefined}
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-white/8 flex items-center justify-center text-white/35 hover:text-white hover:border-indigo-500/60 transition-all"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon size={14} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/5 text-center" style={{ marginTop: '2.5rem', paddingTop: '1.75rem' }}>
          <p className="text-xs text-white/20 flex items-center justify-center gap-1.5 flex-wrap">
            © {new Date().getFullYear()} Esraa AbdAllah — Crafted with
            <FaHeart className="text-red-400/70" size={11} />
            and lots of ☕
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
