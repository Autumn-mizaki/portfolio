import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { riseItem, hoverLift } from './motionPresets'

// A single case-study card used on the Projects page.
// `type: 'live'` gets an accent status + a "Try it live" link to the Playground.
// `type: 'external'` gets the same accent "live" status + a "Visit site" link straight to the deployed app.
// `type: 'download'` gets a status + a "Download" link (native apps, can't embed).
// `type: 'soon'` renders dimmed with a dashed border.
function ProjectCard({ project }) {
  const isLive = project.type === 'live'
  const isExternal = project.type === 'external'
  const isDownload = project.type === 'download'
  const isSoon = project.type === 'soon'

  const statusClass = isLive || isExternal ? 'status-on' : isDownload ? 'status-download' : 'status-progress'
  const statusLabel = isLive || isExternal ? 'live' : isDownload ? 'downloadable' : 'in progress'

  return (
    <motion.article
      className={`project-card${isSoon ? ' is-soon' : ''}`}
      variants={riseItem}
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      <motion.div variants={hoverLift} className="project-card-inner">
        <div className="project-header">
          <h3>{project.title}</h3>
          <span className={`status ${statusClass}`}>● {statusLabel}</span>
        </div>

        <p className="project-meta mono">
          {project.role} · {project.scope}
        </p>

        <div className="project-section">
          <span className="project-label">Problem</span>
          <p>{project.problem}</p>
        </div>
        <div className="project-section">
          <span className="project-label">What I built</span>
          <p>{project.solution}</p>
        </div>
        <div className="project-section">
          <span className="project-label">Result</span>
          <p>{project.results}</p>
        </div>

        <div className="project-tags">
          {project.tags.map((t) => (
            <span className="skill-tag" key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="project-actions">
          {isLive && (
            <Link to="/playground" className="btn btn-accent">
              Try it live →
            </Link>
          )}
          {isExternal && project.links?.live && (
            <a className="btn btn-accent" href={project.links.live} target="_blank" rel="noreferrer">
              Visit site →
            </a>
          )}
          {isDownload && project.downloadUrl && (
            <a className="btn btn-accent" href={project.downloadUrl} target="_blank" rel="noreferrer">
              Download →
            </a>
          )}
          {project.links?.repo && (
            <a className="btn btn-ghost" href={project.links.repo} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
          {isSoon && !project.links?.repo && (
            <span className="project-soon-note mono">coming soon</span>
          )}
        </div>
      </motion.div>
    </motion.article>
  )
}

export default ProjectCard
