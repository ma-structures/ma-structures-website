// Full-screen 3D intro shown once per browser session, right after the Home
// page loader. three.js loads behind the loader; when it fades, the camera
// sweeps around the house while its lights come up, then the intro fades away
// to reveal the hero. Skippable (button, Esc); skipped for reduced motion.
import { useEffect, useRef, useState } from 'react'
import House3D from './House3D'
import { Ridge, Hills } from './HouseHeroArt'
import styles from './HouseIntro.module.css'

const SEEN_KEY = 'ma-intro-seen'
const LOADER_MS = 2400 // the Home loader covers the screen until about here
const SWEEP_MS = 5200
const HOLD_MS = 700
const FADE_MS = 900

export function shouldPlayIntro() {
  if (typeof window === 'undefined') return false
  // ?intro in the URL always plays it (handy for previewing)
  if (new URLSearchParams(window.location.search).has('intro')) return true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try { return !sessionStorage.getItem(SEEN_KEY) } catch { return true }
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export default function HouseIntro({ onDone }) {
  const houseRef = useRef(null)
  const [leaving, setLeaving] = useState(false)
  const doneRef = useRef(false)

  const finish = () => {
    if (doneRef.current) return
    doneRef.current = true
    try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* private mode */ }
    setLeaving(true)
    setTimeout(onDone, FADE_MS)
  }

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const start = performance.now()
    let raf = 0
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - start - LOADER_MS) / SWEEP_MS))
      const e = ease(p)
      // b0 brings the lights up and turns the camera; mx sweeps it further across
      houseRef.current?.update({ b0: e, g: 0, mx: -1.6 + e * 2.6, my: 0.3 - e * 0.5 })
      if (now - start >= LOADER_MS + SWEEP_MS + HOLD_MS) finish()
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const onKey = (e) => { if (e.key === 'Escape') finish() }
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className={`${styles.intro} ${leaving ? styles.leaving : ''}`} style={{ '--fade': `${FADE_MS}ms` }}>
      <div className={styles.sky} aria-hidden="true" />
      <div className={styles.ridge}><Ridge /></div>
      <div className={styles.hills}><Hills /></div>
      <div className={styles.house}><House3D ref={houseRef} /></div>

      <div className={styles.copy}>
        <span className={styles.kicker}>Building Wonders &middot; Since 2019</span>
        <p className={styles.line}>Designed &amp; built by M.A Structures, Theni</p>
      </div>

      <button type="button" className={styles.skip} onClick={finish}>Skip intro</button>
    </div>
  )
}
