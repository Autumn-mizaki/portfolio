import { motion } from 'motion/react'
import { testimonials, certifications } from '../data/testimonials'
import { staggerContainer, riseItem } from './motionPresets'

function Testimonials() {
  return (
    <section className="section-page">
      <motion.p className="eyebrow" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        04. social proof
      </motion.p>
      <motion.h2 className="section-title" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        Reviews & recognition
      </motion.h2>
      <motion.p className="section-lead" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        What people say, and the badges I've earned along the way.
      </motion.p>

      <motion.div
        className="testimonial-grid"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {testimonials.map((t) => (
          <motion.figure className="testimonial-card" key={t.id} variants={riseItem}>
            {t.sample && <span className="sample-badge mono">sample</span>}
            <svg className="quote-mark" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M9.5 6C6.5 6 4 8.5 4 11.5V18h6v-6H7c0-1.7 1.3-3 3-3V6zm10 0c-3 0-5.5 2.5-5.5 5.5V18h6v-6h-3c0-1.7 1.3-3 3-3V6z" />
            </svg>
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <span className="testimonial-name">{t.name}</span>
              <span className="testimonial-role mono">{t.role}</span>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>

      <motion.h3 className="about-subtitle" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        Certifications & awards
      </motion.h3>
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
