// Small, dependency-free motion helpers for the site, modelled on
// Aceternity UI / Magic UI patterns (text generate, number ticker,
// card spotlight, staggered scroll reveal). All respect prefers-reduced-motion.
import { useEffect, useRef, useState } from 'react'
import './motion.css'

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Fire once when the element scrolls into view
function useInView(ref, threshold = 0.3) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (reduced()) { setSeen(true); return undefined }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, threshold])
  return seen
}

// Text Generate Effect: words resolve from a soft blur, one after another.
// `lines` lets a heading keep its own line breaks.
export function RevealText({ text, lines, stagger = 70 }) {
  const ref = useRef(null)
  const seen = useInView(ref, 0.4)
  const rows = lines || [text]
  let n = 0
  return (
    <span ref={ref} className={`mx-words${seen ? ' is-in' : ''}`}>
      <span className="mx-sr">{rows.join(' ')}</span>
      <span aria-hidden="true">
        {rows.map((row, r) => (
          <span key={r} className="mx-row">
            {row.split(' ').map((w, i) => (
              <span key={i} className="mx-word" style={{ '--d': `${(n++) * stagger}ms` }}>{w}{' '}</span>
            ))}
          </span>
        ))}
      </span>
    </span>
  )
}

// Number Ticker: counts up to the value ("15+", "50+", "3") once in view.
export function CountUp({ value, duration = 1600 }) {
  const ref = useRef(null)
  const seen = useInView(ref, 0.5)
  const m = String(value).match(/^(\d+)(.*)$/)
  const target = m ? Number(m[1]) : 0
  const suffix = m ? m[2] : ''
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen || !m) return undefined
    if (reduced()) { setN(target); return undefined }
    let raf = 0
    const t0 = performance.now()
    const step = (t) => {
      const k = Math.min(1, (t - t0) / duration)
      setN(Math.round(target * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [seen]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return value
  return (
    <span ref={ref} className="mx-count" aria-label={value}>
      <span aria-hidden="true">{n}{suffix}</span>
    </span>
  )
}

// Staggered scroll reveal for groups of elements inside `rootRef`.
// Each selector's matches fade up in order; siblings are staggered.
export function useScrollReveal(rootRef, selectors) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || reduced()) return undefined
    const els = []
    selectors.forEach((sel) => {
      root.querySelectorAll(sel).forEach((el) => {
        const i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0
        el.classList.add('mx-reveal')
        el.style.setProperty('--mx-i', String(Math.min(i, 8)))
        els.push(el)
      })
    })
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } })
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [rootRef]) // eslint-disable-line react-hooks/exhaustive-deps
}

// Card Spotlight + tilt: a soft light follows the pointer across each matching card.
export function useSpotlight(rootRef, selector) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || reduced()) return undefined
    const cards = [...root.querySelectorAll(selector)]
    const onMove = (e) => {
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      el.style.setProperty('--mx-x', `${x * 100}%`)
      el.style.setProperty('--mx-y', `${y * 100}%`)
      el.style.setProperty('--mx-rx', `${(0.5 - y) * 7}deg`)
      el.style.setProperty('--mx-ry', `${(x - 0.5) * 9}deg`)
    }
    const onLeave = (e) => {
      const el = e.currentTarget
      el.style.setProperty('--mx-rx', '0deg')
      el.style.setProperty('--mx-ry', '0deg')
    }
    cards.forEach((c) => {
      c.classList.add('mx-spot')
      c.addEventListener('pointermove', onMove)
      c.addEventListener('pointerleave', onLeave)
    })
    return () => cards.forEach((c) => {
      c.removeEventListener('pointermove', onMove)
      c.removeEventListener('pointerleave', onLeave)
    })
  }, [rootRef, selector])
}
