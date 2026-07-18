import { motion } from 'motion/react'
import projects from '../data/projects'
import DeviceFrame from './DeviceFrame'
import { riseItem } from './motionPresets'

function Playground() {
  const live = projects.filter((p) => p.type === 'live')
  const soon = projects.filter((p) => p.type !== 'live' && p.type !== 'download')
  const downloadable = projects.filter((p) => p.type === 'download')

  return (
    <section className="section-page">
      <motion.p className="eyebrow" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        03. playground
      </motion.p>
      <motion.h2 className="section-title" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        Try my apps, right here
      </motion.h2>
      <motion.p className="section-lead" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        These run live in your browser — no install, no sign-up. Interact with them
        just like the real thing. More demos land here as I finish them.
      </motion.p>

      <div className="playground-live">
        {live.map((p) => (
          <motion.div
            className="playground-item"
            key={p.id}
            variants={riseItem}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="playground-item-head">
              <h3>{p.title}</h3>
              <p className="mono playground-item-meta">{p.tags.join(' · ')}</p>
            </div>
            <DeviceFrame src={p.embedSrc} title={`${p.title} live demo`} frame={p.frame} />
          </motion.div>
        ))}
      </div>

      {downloadable.length > 0 && (
        <>
          <motion.h3 className="playground-soon-title" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
            Download &amp; try
          </motion.h3>
          <div className="playground-soon-grid">
            {downloadable.map((p) => (
              <motion.div
                className="playground-soon-card"
                key={p.id}
                variants={riseItem}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                <div className="project-header">
                  <h4>{p.title}</h4>
                  <span className="status status-download">● downloadable</span>
                </div>
                <p>{p.solution}</p>
                {p.mobileOnly && (
                  <span className="playground-badge mono">mobile app — runs on a phone</span>
                )}
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span className="skill-tag" key={t}>{t}</span>
                  ))}
                </div>
                {p.downloadUrl && (
                  <a className="btn btn-accent" href={p.downloadUrl} target="_blank" rel="noreferrer">
                    Download →
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </>
      )}

      {soon.length > 0 && (
        <>
          <motion.h3 className="playground-soon-title" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
            Coming soon
          </motion.h3>
          <div className="playground-soon-grid">
            {soon.map((p) => (
              <motion.div
                className="playground-soon-card"
                key={p.id}
                variants={riseItem}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                <div className="project-header">
                  <h4>{p.title}</h4>
                  <span className="status status-progress">● in progress</span>
                </div>
                <p>{p.solution}</p>
                {p.mobileOnly && (
                  <span className="playground-badge mono">mobile app — runs on a phone</span>
                )}
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span className="skill-tag" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default Playground
