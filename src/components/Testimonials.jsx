import { motion } from 'motion/react'
import { certifications } from '../data/testimonials'
import { staggerContainer, riseItem } from './motionPresets'

// Reviews/testimonials are hidden for now — data/testimonials.js still only has
// placeholder quotes. Re-enable by importing `testimonials` again and restoring
// the testimonial-grid block below once real quotes are in.

function Testimonials() {
  return (
    <section className="section-page">
      <motion.p className="eyebrow" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        04. social proof
      </motion.p>
      <motion.h2 className="section-title" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        Recognition
      </motion.h2>
      <motion.p className="section-lead" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        Badges I've earned along the way.
      </motion.p>

      <motion.div
        className="cert-grid"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {certifications.map((c) => (
          <motion.div className="cert-card" key={c.id} variants={riseItem}>
            {c.sample && <span className="sample-badge mono">sample</span>}
            <span className="cert-year mono">{c.year}</span>
            <span className="cert-title">{c.title}</span>
            <span className="cert-issuer mono">{c.issuer}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default Testimonials
