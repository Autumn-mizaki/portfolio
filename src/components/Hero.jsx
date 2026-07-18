import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import profile from '../data/profile'

const roleWords = ['web apps', 'mobile apps', 'games', 'tools', 'calculators']
const stack = ['JavaScript', 'React', 'React Native', 'HTML/CSS', 'Vite', 'Java', 'Networking']

const svg = (paths) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {paths}
  </svg>
)
const IconPlay = () => svg(<polygon points="6 4 20 12 6 20 6 4" />)
const IconGrid = () => svg(<><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>)
const IconUser = () => svg(<><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></>)
const IconMail = () => svg(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>)

// Rotating word used in the "currently building" tile.
function RotatingWord() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roleWords.length), 1900)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="rotating-word">
      <AnimatePresence mode="wait">
        <motion.span
          key={roleWords[i]}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{ display: 'inline-block' }}
        >
          {roleWords[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
}
const tileIn = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 22 },
  },
}
const lift = { y: -6, scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 18 } }
const liftSoft = { y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }

function Hero() {
  return (
    <section className="hero">
      <motion.div className="bento" variants={container} initial="hidden" animate="show">
        {/* Intro */}
        <motion.div className="tile tile-intro" variants={tileIn} whileHover={liftSoft}>
          <p className="intro-hi mono">hi, i'm</p>
          <h1 className="intro-name">{profile.name}</h1>
          <p className="intro-role">{profile.niche}</p>
          <p className="intro-tagline">{profile.tagline}</p>
          <Link to="/playground" className="btn btn-accent intro-cta">Try my apps live →</Link>
        </motion.div>

        {/* Playground CTA */}
        <motion.div className="tile tile-play" variants={tileIn} whileHover={lift} whileTap={{ scale: 0.98 }}>
          <Link to="/playground" className="tile-link">
            <span className="tile-emoji"><IconPlay /></span>
            <div>
              <h3>Playground</h3>
              <p>Run my apps live, right in your browser</p>
            </div>
            <span className="tile-arrow">→</span>
          </Link>
        </motion.div>

        {/* Rotating "currently building" */}
        <motion.div className="tile tile-role" variants={tileIn} whileHover={liftSoft}>
          <span className="tile-label mono">I build</span>
          <RotatingWord />
        </motion.div>

        {/* Projects */}
        <motion.div className="tile tile-projects" variants={tileIn} whileHover={lift} whileTap={{ scale: 0.98 }}>
          <Link to="/projects" className="tile-link">
            <span className="tile-emoji"><IconGrid /></span>
            <h3>Projects</h3>
            <span className="tile-arrow">→</span>
          </Link>
        </motion.div>

        {/* About */}
        <motion.div className="tile tile-about" variants={tileIn} whileHover={lift} whileTap={{ scale: 0.98 }}>
          <Link to="/about" className="tile-link">
            <span className="tile-emoji"><IconUser /></span>
            <h3>About</h3>
            <span className="tile-arrow">→</span>
          </Link>
        </motion.div>

        {/* Draggable sticker */}
        <motion.div className="tile tile-sticker" variants={tileIn}>
          <span className="tile-label mono">drag me</span>
          <motion.span
            className="sticker"
            drag
            dragSnapToOrigin
            dragElastic={0.6}
            whileTap={{ scale: 1.25 }}
            whileDrag={{ rotate: 12 }}
            aria-hidden="true"
          />
        </motion.div>

        {/* Contact */}
        <motion.div className="tile tile-contact" variants={tileIn} whileHover={liftSoft} whileTap={{ scale: 0.99 }}>
          <Link to="/contact" className="tile-link tile-link-col">
            <span className="tile-emoji"><IconMail /></span>
            <h3>Let's work together</h3>
            <p>Have a project or role in mind? Say hi.</p>
            <span className="tile-cta-fake btn btn-ghost">Get in touch →</span>
          </Link>
        </motion.div>

        {/* Skills marquee */}
        <motion.div className="tile tile-skills" variants={tileIn} whileHover={liftSoft}>
          <span className="tile-label mono">stack</span>
          <div className="marquee">
            <div className="marquee-track">
              {[...stack, ...stack].map((s, idx) => (
                <span className="chip" key={idx}>{s}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
