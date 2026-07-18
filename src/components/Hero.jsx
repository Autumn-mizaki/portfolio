import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'motion/react'
import profile from '../data/profile'

function Hero() {
  const navigate = useNavigate()
  const [typedText, setTypedText] = useState('')
  const [showContent, setShowContent] = useState(false)
  const fullText = '$whoami'

  useEffect(() => {
    let i = 0
    const typing = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1))
      i++
      if (i === fullText.length) {
        clearInterval(typing)
        setTimeout(() => setShowContent(true), 250)
      }
    }, 80)
    return () => clearInterval(typing)
  }, [])

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  }
  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section className="hero">
      <p className="eyebrow">
        {typedText}
        <span className="cursor">|</span>
      </p>

      <motion.div
        className="hero-content"
        variants={container}
        initial="hidden"
        animate={showContent ? 'show' : 'hidden'}
      >
        <motion.p variants={item} className="hero-kicker mono">
          {profile.niche} · <span className="hero-pronouns">{profile.pronouns}</span>
        </motion.p>
        <motion.h1 variants={item}>{profile.name}</motion.h1>
        <motion.p variants={item} className="hero-tagline">
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="hero-cta">
          <Link to="/playground" className="btn btn-accent">
            Try my apps live →
          </Link>
          <Link to="/projects" className="btn btn-ghost">
            View projects
          </Link>
        </motion.div>

        <motion.svg
          variants={item}
          className="network-diagram"
          viewBox="0 0 700 300"
          overflow="visible"
        >
          <line x1="350" y1="150" x2="140" y2="70" className="link" />
          <line x1="350" y1="150" x2="560" y2="70" className="link" />
          <line x1="350" y1="150" x2="140" y2="230" className="link" />
          <line x1="350" y1="150" x2="560" y2="230" className="link" />

          <circle r="4" className="pulse">
            <animateMotion dur="3s" repeatCount="indefinite" path="M350,150 L140,70" />
          </circle>
          <circle r="4" className="pulse">
            <animateMotion dur="2.5s" repeatCount="indefinite" path="M350,150 L560,70" />
          </circle>
          <circle r="4" className="pulse">
            <animateMotion dur="3.5s" repeatCount="indefinite" path="M350,150 L140,230" />
          </circle>
          <circle r="4" className="pulse">
            <animateMotion dur="2.8s" repeatCount="indefinite" path="M350,150 L560,230" />
          </circle>

          <circle cx="350" cy="150" r="10" className="node-center" />

          <g className="node" onClick={() => navigate('/about')}>
            <circle cx="140" cy="70" r="9" />
            <text x="140" y="40">About</text>
          </g>
          <g className="node" onClick={() => navigate('/projects')}>
            <circle cx="560" cy="70" r="9" />
            <text x="560" y="40">Projects</text>
          </g>
          <g className="node" onClick={() => navigate('/playground')}>
            <circle cx="140" cy="230" r="9" />
            <text x="140" y="272">Playground</text>
          </g>
          <g className="node" onClick={() => navigate('/contact')}>
            <circle cx="560" cy="230" r="9" />
            <text x="560" y="272">Contact</text>
          </g>
        </motion.svg>
      </motion.div>
    </section>
  )
}

export default Hero
