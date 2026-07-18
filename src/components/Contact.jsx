import { useState } from 'react'
import { motion } from 'motion/react'
import profile from '../data/profile'
import BrandIcon from './icons/BrandIcon'
import { riseItem } from './motionPresets'

// Maps a profile.socials key to a brand slug in icons/brandPaths.js.
// LinkedIn has no available mark (simple-icons doesn't ship one) — its link
// falls back to a plain external-link icon rather than a fake logo.
const socialSlug = { github: 'github', twitter: 'x', facebook: 'facebook', instagram: 'instagram' }

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const openMailClient = () => {
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'someone'}`)
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const sendMessage = async (e) => {
    e.preventDefault()

    // No Formspree ID configured yet — fall back to opening the visitor's
    // mail client, same as before.
    if (!profile.formspreeId) {
      openMailClient()
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.target),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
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
        {profile.formspreeId
          ? "Have a project, a role, or just a question? Send me a message below."
          : 'Have a project, a role, or just a question? Send me a message — the form opens your email app with everything filled in.'}
      </motion.p>

      <div className="contact-grid">
        <motion.form className="contact-form" onSubmit={sendMessage} variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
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
          <button type="submit" className="btn btn-accent" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message →'}
          </button>
          {status === 'sent' && (
            <p className="form-status form-status-ok mono">Message sent — thanks! I'll get back to you soon.</p>
          )}
          {status === 'error' && (
            <p className="form-status form-status-error mono">
              Something went wrong. Try again, or email me directly at{' '}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          )}
        </motion.form>

        <motion.aside className="contact-side" variants={riseItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <div className="contact-direct">
            <span className="field-label mono">email me directly</span>
            <button className="contact-email mono" onClick={copyEmail} title="Copy email">
              {profile.email}
              <span className="contact-copy">{copied ? 'copied!' : 'copy'}</span>
            </button>
          </div>

          {socials.length > 0 && (
            <div className="contact-socials">
              <span className="field-label mono">find me</span>
              <div className="social-links">
                {socials.map(([key, url]) => (
                  <a key={key} className="social-link" href={url} target="_blank" rel="noreferrer">
                    {socialSlug[key] ? (
                      <BrandIcon slug={socialSlug[key]} size={18} />
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    )}
                    <span>{key}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          <p className="contact-location mono">{profile.location}</p>
        </motion.aside>
      </div>
    </section>
  )
}

export default Contact
