import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaEnvelope, FaGithub, FaLinkedin, FaPaperPlane, FaCheck } from 'react-icons/fa'

const contactLinks = [
  {
    icon:  FaEnvelope,
    label: 'Email',
    value: 'esraaabdallah09@gmail.com',
    href:  'mailto:esraaabdallah09@gmail.com',
  },
  {
    icon:  FaGithub,
    label: 'GitHub',
    value: 'github.com/esraa879',
    href:  'https://github.com/esraa879',
  },
  {
    icon:  FaLinkedin,
    label: 'LinkedIn',
    value: 'Connect with me',
    href:  '#',
  },
]

const fadeIn = (delay = 0) => ({
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] } },
})

const Contact = () => {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [status, setStatus] = useState('idle') // idle | sending | sent

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1600)
  }

  return (
    <section id="contact" className="py-20 md:py-24 relative overflow-hidden" ref={ref}>
      {/* Blobs */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0  left-0  w-96 h-96 bg-cyan-600/5  rounded-full blur-3xl pointer-events-none" />

      <div className="section-container">

        {/* Header */}
        <motion.div
          className="text-center"
          style={{ marginBottom: '3rem' }}
          variants={fadeIn(0)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <p className="text-indigo-400 text-xs uppercase tracking-[0.28em]" style={{ marginBottom: '0.75rem' }}>Get in touch</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-white/35 text-sm max-w-sm mx-auto" style={{ marginTop: '1rem' }}>
            Have a project in mind or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 max-w-5xl mx-auto">

          {/* ── Sidebar ───────────────────────────────────── */}
          <motion.div
            className="lg:col-span-2"
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            variants={fadeIn(0.15)}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {/* Contact links */}
            <div className="glass-card p-7 space-y-6">
              {contactLinks.map(({ icon: Icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-4 group"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-11 h-11 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:border-indigo-600 group-hover:text-white transition-all flex-shrink-0">
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-white/30 uppercase tracking-wider mb-0.5">{label}</p>
                    <p className="text-xs text-white/65 group-hover:text-white transition-colors truncate">{value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Availability */}
            <div className="glass-card p-5 flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
              </span>
              <p className="text-xs text-white/55">
                Currently <span className="text-white/80 font-medium">available</span> for freelance projects
              </p>
            </div>

            {/* Response time */}
            <div className="glass-card p-5">
              <p className="text-[10px] text-white/25 uppercase tracking-widest mb-1">Response time</p>
              <p className="text-sm font-semibold gradient-text">Usually within 24h</p>
            </div>
          </motion.div>

          {/* ── Form ──────────────────────────────────────── */}
          <motion.form
            className="lg:col-span-3 glass-card"
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            variants={fadeIn(0.25)}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-2">
                <span className="text-[10px] text-white/35 uppercase tracking-widest">Name</span>
                <input
                  type="text"
                  placeholder="Your name"
                  required
                  className="w-full bg-white/4 border border-white/8 rounded-xl px-5 py-3.5 text-sm text-white placeholder-white/20 transition-all"
                />
              </label>
              <label className="block space-y-2">
                <span className="text-[10px] text-white/35 uppercase tracking-widest">Email</span>
                <input
                  type="email"
                  placeholder="you@email.com"
                  required
                  className="w-full bg-white/4 border border-white/8 rounded-xl px-5 py-3.5 text-sm text-white placeholder-white/20 transition-all"
                />
              </label>
            </div>

            <label className="block space-y-2">
              <span className="text-[10px] text-white/35 uppercase tracking-widest">Subject</span>
              <input
                type="text"
                placeholder="What's this about?"
                required
                className="w-full bg-white/4 border border-white/8 rounded-xl px-5 py-3.5 text-sm text-white placeholder-white/20 transition-all"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-[10px] text-white/35 uppercase tracking-widest">Message</span>
              <textarea
                rows={5}
                placeholder="Tell me about your project…"
                required
                className="w-full bg-white/4 border border-white/8 rounded-xl px-5 py-3.5 text-sm text-white placeholder-white/20 transition-all resize-none"
              />
            </label>

            <motion.button
              type="submit"
              disabled={status !== 'idle'}
              className={`w-full flex items-center justify-center gap-2.5 py-4 rounded-xl text-sm font-semibold transition-all text-white ${
                status === 'sent'
                  ? 'bg-green-600'
                  : 'bg-btn-gradient'
              }`}
              whileHover={status === 'idle' ? { scale: 1.02, boxShadow: '0 0 32px rgba(99,102,241,0.45)' } : {}}
              whileTap={status === 'idle' ? { scale: 0.98 } : {}}
            >
              {status === 'sent' ? (
                <>
                  <FaCheck size={14} />
                  Message Sent!
                </>
              ) : status === 'sending' ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <FaPaperPlane size={13} />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
