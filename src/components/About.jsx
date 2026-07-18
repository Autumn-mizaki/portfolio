import { motion } from 'motion/react'
import profile from '../data/profile'
import stack from '../data/stack'
import BrandIcon from './icons/BrandIcon'
import { riseItem } from './motionPresets'

const softSkills = ['Problem solving', 'Self-teaching', 'Attention to detail', 'Communication']

function About() {
  return (
    <section className="section-page">
      <motion.p className="eyebrow" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        01. about
      </motion.p>
      <motion.h2 className="section-title" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        A bit about me
      </motion.h2>

      <div className="about-grid">
        <motion.div className="about-photo" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <img
            src={profile.photo}
            alt={`Photo of ${profile.name}`}
            onError={(e) => {
              // Graceful placeholder until a real photo is dropped in /public.
              e.currentTarget.style.display = 'none'
              e.currentTarget.parentElement.classList.add('about-photo--empty')
            }}
          />
          <span className="about-photo-fallback mono" aria-hidden="true">
            drop your photo at<br />/public/photo.jpg
          </span>
        </motion.div>

        <motion.div className="about-bio" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <p>
            I'm a third-year BSIT student at Central Luzon State University who fell
            in love with building things that people can actually use. I work across
            the stack — from front-end web apps to React Native mobile apps — and I
            like shipping small, complete projects rather than half-finished ones.
          </p>
          <p>
            My background is in networking and network engineering, which taught me
            to think about how systems connect. These days I spend most of my time on
            app and web development, learning by building the projects you'll find on
            this site.
          </p>

          <a className="btn btn-accent about-resume" href={profile.resume} download>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download résumé (PDF)
          </a>
        </motion.div>
      </div>

      <motion.div className="about-block" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <h3 className="about-subtitle">Skills</h3>
        <p className="about-skill-label mono">hard skills</p>
        <div className="skill-tags">
          {stack.map((s) => (
            <span className="skill-tag" key={s.label}>
              {s.slug && <BrandIcon slug={s.slug} size={14} />}
              {s.label}
            </span>
          ))}
        </div>
        <p className="about-skill-label mono">soft skills</p>
        <div className="skill-tags">
          {softSkills.map((s) => (
            <span className="skill-tag" key={s}>{s}</span>
          ))}
        </div>
      </motion.div>

      <motion.div className="about-block" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <h3 className="about-subtitle">Outside of code</h3>
        <div className="skill-tags">
          {profile.hobbies.map((h) => (
            <span className="skill-tag hobby-tag" key={h}>{h}</span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default About
