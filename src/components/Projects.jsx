import { motion } from 'motion/react'
import projects from '../data/projects'
import ProjectCard from './ProjectCard'
import { staggerContainer, riseItem } from './motionPresets'

function Projects() {
  return (
    <section className="section-page">
      <motion.p className="eyebrow" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        02. projects
      </motion.p>
      <motion.h2 className="section-title" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        Things I've built
      </motion.h2>
      <motion.p className="section-lead" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        A focused set of projects — what the problem was, what I built, and where it
        landed. The live ones are playable on the{' '}
        <a href="/playground">Playground</a>.
      </motion.p>

      <motion.div
        className="project-grid"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </motion.div>
    </section>
  )
}

export default Projects
