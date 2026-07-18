import { useState } from 'react'
import { motion } from 'motion/react'
import profile from '../data/profile'
import { riseItem } from './motionPresets'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const sendMail = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'someone'}`)
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  const socials = Object.entries(profile.socials).filter(([, url]) => url)

  return (
    <section className="section-page">
      <motion.p className="eyebrow" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        05. contact
      </motion.p>
      <motion.h2 className="section-title" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        Let's work together
      </motion.h2>
      <motion.p className="section-lead" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
        Have a project, a role, or just a question? Send me a message — the form opens
        your email app with everything filled in.
      </motion.p>

      <div className="contact-grid">
        <motion.form className="contact-form" onSubmit={sendMail} variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <label className="field">
            <span className="field-label mono">name</span>
            <input name="name" value={form.name} onChange={update} required placeholder="Your name" />
          </label>
          <label className="field">
            <span className="field-label mono">email</span>
            <input type="email" name="email" value={form.email} onChange={update} placeholder="you@email.com" />
          </label>
          <label className="field">
            <span className="field-label mono">message</span>
            <textarea name="message" value={form.message} onChange={update} required rows={5} placeholder="What's on your mind?" />
          </label>
          <button type="submit" className="btn btn-accent">Send message →</button>
        </motion.form>

        <motion.aside className="contact-side" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <div className="contact-direct">
            <span className="field-label mono">email me directly</span>
            <button className="contact-email mono" onClick={copyEmail} title="Copy email">
              {profile.email}
              <span className="contact-copy">{copied ? '✓ copied' : 'copy'}</span>
            </button>
          </div>

          {socials.length > 0 && (
            <div className="contact-socials">
              <span className="field-label mono">find me</span>
              <div className="social-links">
                {socials.map(([key, url]) => (
                  <a key={key} className="social-link" href={url} target="_blank" rel="noreferrer">
                    <svg width="18" height="18" aria-hidden="true"><use href={`/icons.svg#${key === 'twitter' ? 'x' : key}-icon`} /></svg>
                    <span>{key}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          <p className="contact-location mono">📍 {profile.location}</p>
        </motion.aside>
      </div>
    </section>
  )
}

export default Contact
