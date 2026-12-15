import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './style.module.css'
import Footer from '../../components/Footer/Footer'
import { RevealText, useScrollReveal, useSpotlight } from '../../components/Motion/Motion'
import MobileMenu from "../../components/MobileMenu/MobileMenu"

const MAX_CV_BYTES = 3 * 1024 * 1024
const CURRENT_YEAR = new Date().getFullYear()

// Reads a file as base64 (without the data: prefix) for the email attachment
const toBase64 = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader()
  reader.onload = () => resolve(String(reader.result).split(',')[1] || '')
  reader.onerror = reject
  reader.readAsDataURL(file)
})

// Application form in a dialog. Sends to /api/apply, which emails it via Resend.
function ApplyDialog({ role, onClose }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')
  const firstField = useRef(null)

  useEffect(() => {
    firstField.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [onClose])

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const file = form.elements.resume.files[0]
    setError('')
    if (!file) { setError('Please attach your resume.'); return }
    if (file.size > MAX_CV_BYTES) { setError('Your CV is larger than 3 MB. Please attach a smaller file.'); return }
    setStatus('sending')
    try {
      const resume = file ? { filename: file.name, content: await toBase64(file) } : null
      const r = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, name: data.name, phone: data.phone, email: data.email, location: data.location, qualification: data.qualification, passedOutYear: data.passedOutYear, college: data.college, experience: data.experience, message: data.message, website: data.website, resume }),
      })
      const result = await r.json().catch(() => ({}))
      if (!r.ok || !result.ok) throw new Error(result.error || 'Could not send')
      setStatus('sent')
    } catch (err) {
      setStatus('error')
      setError(err.message === 'Could not send' || !err.message ? 'Could not send your application. Please try again, or message us on WhatsApp.' : err.message)
    }
  }

  return (
    <div className={styles.applyBackdrop} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className={styles.applyBox} role="dialog" aria-modal="true" aria-labelledby="apply-title">
        <button type="button" className={styles.applyClose} onClick={onClose} aria-label="Close">&times;</button>
        {status === 'sent' ? (
          <div className={styles.applyDone}>
            <span className={styles.applyTick}>&#10003;</span>
            <h3 id="apply-title">Application sent</h3>
            <p>Thank you for applying for {role}. We'll review your details and get back to you shortly.</p>
            <button type="button" className={styles.btnPrimary} onClick={onClose}>Done</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate={false}>
            <span className={styles.eyebrow}>APPLY</span>
            <h3 id="apply-title" className={styles.applyTitle}>{role}</h3>
            <div className={styles.applyRow}>
              <div><label htmlFor="ap-name">Full name *</label><input ref={firstField} id="ap-name" name="name" type="text" required maxLength={100} placeholder="Your name" /></div>
              <div><label htmlFor="ap-phone">Phone *</label><input id="ap-phone" name="phone" type="tel" required maxLength={30} placeholder="+91" /></div>
            </div>
            <div className={styles.applyRow}>
              <div><label htmlFor="ap-email">Email *</label><input id="ap-email" name="email" type="email" required maxLength={120} placeholder="you@gmail.com" /></div>
              <div><label htmlFor="ap-loc">Current location *</label><input id="ap-loc" name="location" type="text" required maxLength={80} placeholder="e.g. Theni" /></div>
            </div>
            <div className={styles.applyRow}>
              <div><label htmlFor="ap-qual">Qualification *</label><input id="ap-qual" name="qualification" type="text" required maxLength={80} placeholder="e.g. B.E. Civil" /></div>
              <div><label htmlFor="ap-year">Passed-out year *</label><input id="ap-year" name="passedOutYear" type="number" required min={1980} max={CURRENT_YEAR + 1} step={1} placeholder={String(CURRENT_YEAR - 1)} /></div>
            </div>
            <div className={styles.applyRow}>
              <div><label htmlFor="ap-college">College / Institute</label><input id="ap-college" name="college" type="text" maxLength={120} placeholder="Your college" /></div>
              <div><label htmlFor="ap-exp">Experience</label><input id="ap-exp" name="experience" type="text" maxLength={60} placeholder="e.g. 3 years / Fresher" /></div>
            </div>
            <label htmlFor="ap-msg">About you</label>
            <textarea id="ap-msg" name="message" rows={3} maxLength={3000} placeholder="Recent sites, skills, when you can join..." />
            <label htmlFor="ap-cv">Resume / CV * (PDF or Word, up to 3 MB)</label>
            <input id="ap-cv" name="resume" type="file" required accept=".pdf,.doc,.docx" className={styles.applyFile} />
            <input name="website" type="text" tabIndex={-1} autoComplete="off" className={styles.applyHp} aria-hidden="true" />
            {error && <p className={styles.applyError} role="alert">{error}</p>}
            <button type="submit" className={`${styles.btnPrimary} ${styles.applySubmit}`} disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send application \u2192'}</button>
          </form>
        )}
      </div>
    </div>
  )
}

export default function Careers() {
  const pageRef = useRef(null)
  const [applyRole, setApplyRole] = useState(null)
  const closeApply = useCallback(() => setApplyRole(null), [])
  const applyFor = (e) => setApplyRole(e.currentTarget.parentElement.querySelector('h3')?.textContent || 'Open role')
  useScrollReveal(pageRef, [`.${styles.div4} > p`, `.${styles.div14} > *`])
  useSpotlight(pageRef, `.${styles.div14} > *`)
  return (
    <div ref={pageRef} className={styles.page}>
      <div className={styles.div1}>
        <section className={styles.section1}>
          <nav className={`mx-nav ${styles.nav}`}>
            <Link className={`${styles.logo} ${styles.div2}`} to="/"><img className={styles.logoImg} src="/logo/ma-structures-logo-horizontal-tight.svg" alt="MA Structures — Design · Build · Interiors" width="349" height="64" /></Link>
            <div className={`mx-navlinks ${styles.div3}`}><Link className={styles.a1} to="/about">About Us</Link><Link className={styles.a2} to="/gallery">Gallery</Link><Link className={styles.a3} to="/careers">Careers</Link><Link className={styles.a4} to="/contact">Contact</Link></div>
              <MobileMenu tone="dark" />
            </nav>
          <div className={styles.div4}>
            <span className={`${styles.eyebrow} ${styles.span1}`}>CAREERS</span>
            <h1 className={styles.h11}><RevealText text="Build your career on real sites." /></h1>
            <p className={styles.p1}>We hire engineers and supervisors who would rather be on a plot than behind a desk.</p>
            </div>
          </section>
        <section className={styles.section3}>
          <div className={styles.div13}>
            <span className={styles.eyebrow}>OPEN ROLES</span>
            <h2 className={styles.h22}><RevealText text="Currently hiring." /></h2>
            </div>
          <div className={styles.div14}>
            <div className={styles.role}><div><h3 className={styles.h34}>Site Engineer</h3><span className={styles.span2}>Full-time &middot; Theni &middot; 2&ndash;5 yrs experience</span></div><button className={styles.btnOutline} onClick={applyFor}>Apply &rarr;</button></div>
            <div className={styles.role}><div><h3 className={styles.h35}>Junior Architect</h3><span className={styles.span3}>Full-time &middot; Theni &middot; 0&ndash;2 yrs experience</span></div><button className={styles.btnOutline} onClick={applyFor}>Apply &rarr;</button></div>
            <div className={styles.role}><div><h3 className={styles.h36}>Site Supervisor</h3><span className={styles.span4}>Full-time &middot; Theni &middot; 3+ yrs experience</span></div><button className={styles.btnOutline} onClick={applyFor}>Apply &rarr;</button></div>
            </div>
          </section>
        <Footer />
        </div>
      {applyRole && <ApplyDialog role={applyRole} onClose={closeApply} />}
    </div>
  )
}
