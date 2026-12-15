// Scroll-driven parallax hero for the Home page.
//
// A tall track holds a position:sticky stage. Scroll distance through the track is
// eased toward its target (lerp 0.14, throttled to one update per animation frame),
// mapped through smoothstep into per-beat progress values, and written to the stage
// as CSS custom properties. Every layer reads those variables in CSS; JS never sets
// per-layer styles.
//
// Beats over a 4100px track:
//   0  the world settles        0–720    (--b0)
//   1  the type leaves        780–1340   (--t)
//   2  camera push            1220–2020  (--g): the landscape scales up and blurs, the house fades
//   4  the courtyard          2180–2850  (--c), defocus 3340–3960 (--d)
import { useEffect, useRef } from 'react'
import FoldText from '../FoldText/FoldText'
import styles from './HouseHero.module.css'

export const TRACK = 4100
// Where keys 1–6 land: each beat's settled state
const STOPS = [0, 720, 1340, 2020, 3200, 3960]
const LERP = 0.14

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const smooth = (a, b, v) => {
  const x = clamp01((v - a) / (b - a))
  return x * x * (3 - 2 * x)
}

export default function HouseHero({ nav, actions, courtyardSrc, courtyardAlt }) {
  const trackRef = useRef(null)
  const stageRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const stage = stageRef.current
    if (!track || !stage) return undefined

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduced = mq.matches
    let target = 0
    let current = 0
    const ptr = { tx: 0, ty: 0, x: 0, y: 0 }
    let raf = 0

    const write = () => {
      const p = current
      const vars = {
        '--b0': smooth(0, 720, p),
        '--t': smooth(780, 1340, p),
        '--g': smooth(1220, 2020, p),
        '--c': smooth(2180, 2850, p),
        '--d': smooth(3340, 3960, p),
        '--capA': smooth(1300, 1560, p) * (1 - smooth(2000, 2260, p)),
        '--capB': smooth(3400, 3680, p),
        '--mx': ptr.x,
        '--my': ptr.y,
      }
      for (const k in vars) stage.style.setProperty(k, vars[k].toFixed(4))
      // Once the type has faded, stop its (invisible) buttons from catching clicks
      stage.toggleAttribute('data-type-gone', vars['--t'] > 0.97)
    }

    const tick = () => {
      raf = 0
      const k = reduced ? 1 : LERP
      current += (target - current) * k
      if (Math.abs(target - current) < 0.05) current = target
      ptr.x += (ptr.tx - ptr.x) * k
      ptr.y += (ptr.ty - ptr.y) * k
      if (Math.abs(ptr.tx - ptr.x) < 0.0005) ptr.x = ptr.tx
      if (Math.abs(ptr.ty - ptr.y) < 0.0005) ptr.y = ptr.ty
      write()
      if (current !== target || ptr.x !== ptr.tx || ptr.y !== ptr.ty) kick()
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }

    const readScroll = () => {
      const top = track.getBoundingClientRect().top
      target = Math.min(TRACK, Math.max(0, -top))
      kick()
    }

    const onPointer = (e) => {
      if (reduced || e.pointerType === 'touch') return
      ptr.tx = (e.clientX / window.innerWidth - 0.5) * 2
      ptr.ty = (e.clientY / window.innerHeight - 0.5) * 2
      kick()
    }

    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      const el = e.target
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return
      const n = Number(e.key)
      if (!Number.isInteger(n) || n < 1 || n > STOPS.length) return
      e.preventDefault()
      const top = track.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: top + STOPS[n - 1], behavior: reduced ? 'instant' : 'smooth' })
    }

    const onMotionPref = (e) => {
      reduced = e.matches
      if (reduced) { ptr.tx = 0; ptr.ty = 0 }
      kick()
    }

    // Start already settled at the current scroll position (no ease-in on load)
    target = Math.min(TRACK, Math.max(0, -track.getBoundingClientRect().top))
    current = target
    write()

    window.addEventListener('scroll', readScroll, { passive: true })
    window.addEventListener('resize', readScroll)
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMotionPref)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', readScroll)
      window.removeEventListener('resize', readScroll)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMotionPref)
    }
  }, [])

  return (
    <section ref={trackRef} className={styles.track} style={{ '--track': `${TRACK}px` }}>
      <div ref={stageRef} className={styles.stage}>
        <div className={`${styles.plate} ${styles.sky}`} aria-hidden="true"><img src="/images/hero/sky.webp" alt="" decoding="async" fetchPriority="high" /></div>
        <div className={`${styles.plate} ${styles.ridge}`} aria-hidden="true"><img src="/images/hero/ridge.webp" alt="" decoding="async" /></div>
        <div className={`${styles.plate} ${styles.hills}`} aria-hidden="true"><img src="/images/hero/hills.webp" alt="" decoding="async" /></div>
        <div className={`${styles.plate} ${styles.house}`}><img src="/images/hero/front.webp" alt="A modern two-storey home at sunrise with hills behind it" decoding="async" fetchPriority="high" /></div>

        <div className={styles.court}>
          <img className={styles.courtImg} src={courtyardSrc} alt={courtyardAlt} decoding="async" />
          <div className={styles.vignette} aria-hidden="true" />
        </div>


        <div className={styles.navWrap}>{nav}</div>

        <div className={styles.titleWrap}>
          <span className={styles.eyebrow}>Building Wonders <span className={styles.sep} /> Since 2019</span>
          <h1 className={styles.title}>
            <FoldText
              text="M.A Structures."
              splitBy="char"
              hinge="top"
              trigger="mount"
              delay={2.8}
              duration={0.65}
              stagger={0.05}
              hoverRefold
              refoldRadius={140}
              refoldAngle={45}
              perspective={700}
              creaseShading={0.55}
              fontSize="inherit"
              fontWeight="inherit"
              style={{ lineHeight: 'inherit', letterSpacing: 'inherit' }}
            />
          </h1>
        </div>

        <div className={styles.lede}>
          <h2 className={styles.ledeHead}>Build the Home You&rsquo;ve Always Dreamed Of.</h2>
          <p className={styles.ledeText}>
            From thoughtfully designed homes to large-scale commercial and infrastructure projects, we bring your
            vision to life with innovative engineering, superior craftsmanship, and uncompromising quality.
          </p>
          <div className={styles.actions}>{actions}</div>
        </div>

        <div className={styles.scrollCue} aria-hidden="true">Scroll to walk in<span /></div>

        <div className={`${styles.caption} ${styles.capA}`}>
          <span className={styles.capKicker}>01 &middot; Structural &amp; Architectural Design</span>
          <p className={styles.capText}>Every home starts with drawings engineered for your plot, your family and Theni&rsquo;s climate.</p>
        </div>
        <div className={`${styles.caption} ${styles.capB}`}>
          <span className={styles.capKicker}>02 &middot; Construction &amp; Interiors</span>
          <p className={styles.capText}>From foundation to the last light fitting, one team builds it and hands you the keys.</p>
        </div>
      </div>
    </section>
  )
}
