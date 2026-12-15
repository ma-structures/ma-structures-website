import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import './MobileMenu.css'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
]

// Hamburger button + full-screen menu. Only visible at phone/tablet widths (see MobileMenu.css).
// tone="light" draws a white button for dark backgrounds (the Home hero).
export default function MobileMenu({ tone = 'dark' }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const btnRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    panelRef.current?.querySelector('a')?.focus()
    const btn = btnRef.current
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      btn?.focus()
    }
  }, [open])

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={`mm-burger mm-${tone}`}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mm-panel"
        onClick={() => setOpen(true)}
      >
        <span></span><span></span><span></span>
      </button>
      {createPortal(
        <div
          id="mm-panel"
          ref={panelRef}
          className={`mm-overlay${open ? ' mm-open' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          aria-hidden={!open}
          inert={!open}
        >
          <div className="mm-top">
            <Link to="/" className="mm-logo" onClick={() => setOpen(false)}>
              <img src="/logo/ma-structures-logo-horizontal-tight.svg" alt="MA Structures" width="175" height="32" />
            </Link>
            <button type="button" className="mm-close" aria-label="Close menu" onClick={() => setOpen(false)}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>
          <nav className="mm-links">
            {LINKS.map((l, i) => (
              <Link
                key={l.to}
                to={l.to}
                className={pathname === l.to ? 'mm-active' : undefined}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mm-foot">
            <Link to="/contact" className="mm-cta" onClick={() => setOpen(false)}>Get a Free Quote</Link>
            <a href="tel:+916383395233" className="mm-call">Call +91 63833 95233</a>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
