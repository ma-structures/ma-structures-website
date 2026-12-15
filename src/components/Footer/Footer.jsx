import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

// Contact details used across the footer — edit here to update every page
const PHONE_DISPLAY = '+91 63833 95233'
const PHONE_TEL = '+916383395233'
const EMAIL = 'mastructures2019@gmail.com'
const WHATSAPP = 'https://wa.me/916383395233'
const INSTAGRAM = 'https://www.instagram.com/buildingwonders/'
const YOUTUBE = 'https://www.youtube.com/@theni60house'

const SERVICES = [
  'Building Contractors in Theni',
  'Building Construction',
  'Structural Design',
  'Architectural Design',
  'Interior Design',
  'Residential Construction',
  'Commercial Construction',
]

const COMPANY = [
  { label: 'Home', to: '/' },
  { label: 'About us', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact us', to: '/contact' },
]

const AREAS = [
  'Theni', 'Periyakulam',
  'Bodinayakanur', 'Andipatti',
  'Chinnamanur', 'Cumbum',
  'Uthamapalayam', 'Gudalur',
  'Allinagaram', 'Veerapandi',
  'Madurai', 'Dindigul',
]

const Icon = {
  pin: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.7 3.1-5.7 3.1z" /></svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.3-1.7A11.8 11.8 0 0 0 24 12c0-3.2-1.2-6.1-3.6-8.4z" /></svg>
  ),
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.inner}>
          <div className={styles.top}>
            <div className={styles.brand}>
              <Link to="/" className={styles.logo}>
                <img className={styles.logoImg} src="/logo/ma-structures-logo-horizontal-light-tight.svg" alt="MA Structures — Design · Build · Interiors" width="349" height="64" />
              </Link>
            <div className={styles.contact}>
              <h3 className={styles.heading}>Get in touch</h3>
              <ul className={styles.contactList}>
                <li>{Icon.pin}<span>Theni, Tamil Nadu, India</span></li>
                <li>{Icon.phone}<a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></li>
                <li>{Icon.mail}<a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              </ul>
              <div className={styles.socials}>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram">{Icon.instagram}</a>
                <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="YouTube">{Icon.youtube}</a>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">{Icon.whatsapp}</a>
              </div>
            </div>
            </div>

            <nav className={styles.col} aria-label="Services">
              <h3 className={styles.heading}>Services</h3>
              <ul className={styles.list}>
                {SERVICES.map((s) => (
                  <li key={s}><Link to="/contact">{s}</Link></li>
                ))}
              </ul>
            </nav>

            <nav className={styles.col} aria-label="Company">
              <h3 className={styles.heading}>Company</h3>
              <ul className={styles.list}>
                {COMPANY.map((c) => (
                  <li key={c.to}><Link to={c.to}>{c.label}</Link></li>
                ))}
              </ul>
            </nav>

            <div className={styles.col}>
              <h3 className={styles.heading}>Areas We Serve</h3>
              <ul className={`${styles.list} ${styles.areas}`}>
                {AREAS.map((a) => <li key={a}>{a}</li>)}
              </ul>
              <Link to="/contact" className={styles.more}>Building elsewhere? Ask us &rarr;</Link>
            </div>
          </div>


        </div>

        <div className={styles.bottom}>
          <div className={styles.bottomInner}>
            <span>Theni, Tamil Nadu</span>
            <span>&copy; {year} M.A Structures. All rights reserved.</span>
          </div>
        </div>
      </footer>

      <a className={styles.waFloat} href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
        <span className={styles.waLabel}>WhatsApp us</span>
        <span className={styles.waIcon}>{Icon.whatsapp}</span>
      </a>
    </>
  )
}
