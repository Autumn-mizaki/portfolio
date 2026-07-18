import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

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
        setTimeout(() => setShowContent(true), 300)
      }
    }, 80)

    return () => clearInterval(typing)
  }, [])

  return (
    <section className="hero">
      <p className="eyebrow">
        {typedText}
        <span className="cursor">|</span>
      </p>

      <div className={`hero-content ${showContent ? 'show' : ''}`}>
        <h1>Erin Kim P. Dungo</h1>
        <h2>BSIT Student — Network Engineering</h2>
        <h2>Networking student building apps, cabling designs, and the occasional FPS game.</h2>

        <svg className="network-diagram" viewBox="0 0 700 300" overflow="visible">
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
          <g className="node" onClick={() => navigate('/skills')}>
            <circle cx="140" cy="230" r="9" />
            <text x="140" y="272">Skills</text>
          </g>
          <g className="node" onClick={() => navigate('/contact')}>
            <circle cx="560" cy="230" r="9" />
            <text x="560" y="272">Contact</text>
          </g>
        </svg>
      </div>
    </section>
  )
}

export default Hero