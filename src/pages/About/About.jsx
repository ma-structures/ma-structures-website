import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './style.module.css'
import Footer from '../../components/Footer/Footer'
import { RevealText, useScrollReveal, useSpotlight } from '../../components/Motion/Motion'
import MobileMenu from "../../components/MobileMenu/MobileMenu"

const STAT_TARGETS = [2019, 15, 50, 8]

const FLOW_STEPS = [
  { title: 'Site Visit', text: 'An engineer inspects your plot and soil before anything is drawn.' },
  { title: 'Design', text: 'Floor plans and structural drawings, engineered together.' },
  { title: 'Approvals', text: 'We prepare and track your government plan approvals.' },
  { title: 'Construction', text: 'RCC, brickwork and plastering, checked stage by stage.' },
  { title: 'Finishing', text: 'Electrical, plumbing and interiors, coordinated together.' },
  { title: 'Handover', text: 'A full walkthrough before the keys are yours.' },
]

export default function About() {
  const navigate = useNavigate()
  const rootRef = useRef(null)
  const flowRef = useRef(null)
  const [flowP, setFlowP] = useState(0)
  const [stats, setStats] = useState([0, 0, 0, 0])
  useScrollReveal(rootRef, [`.${styles.div12} > *`, `.${styles.div13} > *`, `.${styles.section4} > *`, `.${styles.div33} > *`, `.${styles.div41} > *`, `.${styles.div20}`, `.${styles.div48}`])
  useSpotlight(rootRef, `.${styles.section4} > .${styles.vmCard}`)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    // "Our story" numbers count up once
    let raf
    const statObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        statObs.unobserve(entry.target)
        const start = performance.now()
        const tick = (now) => {
          const t = Math.min((now - start) / 1400, 1)
          const eased = 1 - Math.pow(1 - t, 3)
          setStats(STAT_TARGETS.map((n) => Math.round(n * eased)))
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      })
    }, { threshold: 0.4 })
    const group = root.querySelector('[data-stat-group]')
    if (group) statObs.observe(group)

    return () => { statObs.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  // "How we work": the line fills and steps light up as the section scrolls into view
  useEffect(() => {
    const el = flowRef.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setFlowP(1); return undefined }
    let ticking = false
    const update = () => {
      ticking = false
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / Math.max(r.height, vh * 0.5)))
      setFlowP(p)
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])
  const flowOn = flowP <= 0 ? 0 : Math.floor(flowP * (FLOW_STEPS.length - 1) + 1e-6) + 1

  const statText0 = String(stats[0])
  const statText1 = stats[1] + '+'
  const statText2 = stats[2] + '+'
  const statText3 = String(stats[3])

  return (
    <div className={styles.page} ref={rootRef}>
      <div className={styles.div1}>
        <section className={styles.section1}>
          <nav className={`mx-nav ${styles.nav} ${styles.ahNav}`}>
            <Link className={`${styles.logo} ${styles.div2}`} to="/"><img className={styles.logoImg} src="/logo/ma-structures-logo-horizontal-tight.svg" alt="MA Structures — Design · Build · Interiors" width="349" height="64" /></Link>
            <div className={`mx-navlinks ${styles.div3}`}>
              <Link className={styles.a1} to="/about">About Us</Link><Link to="/gallery">Gallery</Link><Link to="/careers">Careers</Link><Link to="/contact">Contact</Link>{' '}<button className={`${styles.btnOutline} ${styles.button1}`} onClick={() => navigate('/contact')}>Get a Free Quote</button>
              </div>
              <MobileMenu tone="dark" />
            </nav>
          <div className={styles.div4}>
            <div className={styles.div5}>
              <div className={styles.ahDash}></div>
              <h1 className={styles.h11}>Hi, we're<br />M.A Structures.</h1>
              <h2 className={styles.h21}>Precision engineering. Uncompromising quality<span className={styles.ahCursor}>|</span></h2>
              <p className={styles.p1}>Structural engineers and builders based in Theni, designing and constructing homes and commercial spaces since 2019.</p>
              </div>
            <div className={styles.div6}>
              <div className={`${styles.heroPhotoFade} ${styles.div7}`}></div>
              <div className={styles.div8}>
                <div className={`${styles.statCard} ${styles.div9}`}>
                  <div className={styles.statNum}>2019</div>
                  <div className={styles.statLabel}>Founded in Theni</div>
                  <div className={styles.statSub}>Structural engineers, not just contractors</div>
                  </div>
                <div className={`${styles.statCard} ${styles.div10}`}>
                  <div className={styles.statNum}>15+</div>
                  <div className={styles.statLabel}>Completed Projects</div>
                  <div className={styles.statSub}>Residential &amp; commercial, on schedule</div>
                  </div>
                <div className={`${styles.statCard} ${styles.div11}`}>
                  <div className={styles.statNum}>50+</div>
                  <div className={styles.statLabel}>Team Members</div>
                  <div className={styles.statSub}>Engineers, supervisors &amp; skilled crew</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        <section className={styles.section2}>
          <div className={styles.div12}>
            <span className={styles.eyebrow}>OUR STORY</span>
            <h2 className={styles.h22}><RevealText text="Every great building begins with strong engineering." /></h2>
            <p className={styles.p2}>At M.A Structures, every great building begins with strong engineering. Founded on precision, quality, and transparency, we turn ideas into structurally sound spaces. Rather than rushing for speed, we prioritize engineering accuracy, premium materials, and systematic execution. From structural design to final handover, every stage receives expert supervision. Whether residential, commercial, or infrastructure, we build with integrity&mdash;creating structures that stand the test of time.</p>
            </div>
          <div className={styles.div13} data-stat-group="1">
            <div className={styles.div14}><span className={`${styles.statCount} ${styles.span1}`}>{statText0}</span><span className={styles.span2}>Founded in Theni</span></div>
            <div className={styles.div15}><span className={`${styles.statCount} ${styles.span3}`}>{statText1}</span><span className={styles.span4}>Completed projects</span></div>
            <div className={styles.div16}><span className={`${styles.statCount} ${styles.span5}`}>{statText2}</span><span className={styles.span6}>Team members</span></div>
            <div className={styles.div17}><span className={`${styles.statCount} ${styles.span7}`}>{statText3}</span><span className={styles.span8}>Ongoing projects</span></div>
            </div>
          </section>
        <section className={styles.section3}>
          <div className={styles.div18}>
            <div className={`${styles.ahHeroText} ${styles.div19}`}>
              <div className={styles.ahDash}></div>
              <h1 className={styles.h12}>Hi, I'm<br />Abinesh.</h1>
              <h2 className={styles.h23}>Structural Engineer, 7 years of experience<span className={styles.ahCursor}>|</span></h2>
              <p className={styles.p3}>Founder &amp; Principal Engineer, M.A Structures. Seven years designing and overseeing structures on-site.</p>
              </div>
            <div className={styles.div20}>
              <div className={`${styles.ahPhoto} ${styles.div21}`}></div>
              <svg className={styles.ahGrid} viewBox="0 0 800 700" preserveAspectRatio="none">
                <g stroke="rgba(166,61,0,.2)" strokeWidth="1" fill="none">
                  <line x1="60" y1="0" x2="60" y2="700" />
                  <line x1="0" y1="90" x2="800" y2="90" />
                  <line x1="660" y1="30" x2="760" y2="130" />
                  <line x1="140" y1="640" x2="320" y2="460" />
                  <circle cx="710" cy="560" r="46" />
                  <circle cx="710" cy="560" r="6" />
                  <circle cx="120" cy="150" r="30" />
                  <polygon points="600,100 636,164 564,164" />
                  <polygon points="80,500 106,544 54,544" />
                  <rect x="660" y="470" width="16" height="16" transform="rotate(18 668 478)" />
                  </g>
                <g stroke="rgba(217,100,31,.6)" strokeWidth="1.4" fill="none">
                  <line x1="60" y1="90" x2="104" y2="90" />
                  <line x1="104" y1="90" x2="104" y2="136" />
                  <line x1="420" y1="660" x2="640" y2="660" />
                  </g>
                <g fill="rgba(166,61,0,.55)" fontFamily="Poppins, sans-serif" fontSize="11">
                  <text x="66" y="85">N</text>
                  <text x="420" y="655">3200 mm</text>
                  </g>
                </svg>
              </div>
            </div>
          </section>
        <section className={styles.section4}>
          <div className={`${styles.vmCard} ${styles.div22}`}>
            <div className={styles.vmIcon}><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#111" strokeWidth="1.8" /><circle cx="12" cy="12" r="4.5" stroke="#111" strokeWidth="1.8" /><circle cx="12" cy="12" r="1.4" fill="#111" /></svg></div>
            <span className={styles.eyebrow}>OUR VISION</span>
            <h2 className={styles.h24}><RevealText text="To make the dream of owning a quality-built home a reality for everyone." /></h2>
            <p className={styles.p4}>We want every homeowner who builds with us to know exactly what's happening on their plot, at every stage &mdash; not just at handover.</p>
            </div>
          <div className={`${styles.vmCard} ${styles.div23}`}>
            <div className={styles.vmIcon}><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M5 3v18" stroke="#111" strokeWidth="1.8" strokeLinecap="round" /><path d="M5 4h12l-3 4 3 4H5" stroke="#111" strokeWidth="1.8" strokeLinejoin="round" fill="none" /></svg></div>
            <span className={styles.eyebrow}>OUR MISSION</span>
            <h2 className={styles.h25}><RevealText text="How we make that vision real, on every project." /></h2>
            <ul className={styles.ul1}>
              <li className={styles.li1}><span className={styles.span9}>01</span>Design and build structurally sound, safe homes.</li>
              <li className={styles.li2}><span className={styles.span10}>02</span>Run strict stage-wise site inspections, not just milestone sign-offs.</li>
              <li className={styles.li3}><span className={styles.span11}>03</span>Keep costing transparent with milestone-based billing.</li>
              <li className={styles.li4}><span className={styles.span12}>04</span>Deliver on time, from plot to handover.</li>
              <li className={styles.li5}><span className={styles.span13}>05</span>Stay reachable after handover, not just before signing.</li>
              </ul>
            </div>
          </section>
        <section className={styles.section5}>
          <div className={styles.div24}>
            <span className={styles.eyebrow}>HOW WE WORK</span>
            <h2 className={styles.h26}><RevealText text="From soil test to handover, start to finish." /></h2>
            </div>
          <div className={styles.flow} ref={flowRef} style={{ '--p': flowP }}>
            <div className={styles.flowTrack} aria-hidden="true"><div className={styles.flowFill}></div></div>
            <ol className={styles.flowList}>
              {FLOW_STEPS.map((st, i) => (
                <li key={st.title} className={`${styles.flowStep} ${i < flowOn ? styles.flowOn : ''}`}>
                  <span className={styles.flowNode}>{String(i + 1).padStart(2, '0')}</span>
                  <div className={styles.flowCard}>
                    <h3 className={styles.flowTitle}>{st.title}</h3>
                    <p className={styles.flowText}>{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          </section>
        <section className={styles.section6}>
          <div className={styles.div32}>
            <span className={styles.eyebrow}>WHAT WE VALUE</span>
            <h2 className={styles.h27}><RevealText text="Three things we do not compromise on." /></h2>
            </div>
          <div className={styles.div33}>
            <div className={styles.div34}><div className={styles.div35}></div><h3 className={styles.h37}>Craft</h3><p className={styles.p11}>Thoughtful structural design, quality materials, and strict site checks before handover.</p></div>
            <div className={styles.div36}><div className={styles.div37}></div><h3 className={styles.h38}>Transparency</h3><p className={styles.p12}>Clear schedules, open communication, and weekly progress updates&mdash;so you always know where things stand.</p></div>
            <div className={styles.div38}><div className={styles.div39}></div><h3 className={styles.h39}>Accountability</h3><p className={styles.p13}>One accountable engineer guiding your project from blueprint to handover&mdash;with clear ownership at every step.</p></div>
            </div>
          </section>
        <section className={styles.section7}>
          <div className={styles.div40}>
            <span className={styles.eyebrow}>FAQ</span>
            <h2 className={styles.h28}><RevealText text="Common questions, answered." /></h2>
            </div>
          <div className={styles.div41}>
            <div className={styles.div42}><h3 className={styles.h310}>What does M.A Structures do?</h3><p className={styles.p14}>We're a Theni-based structural engineering and build-construction firm. We design and build residential, commercial and industrial structures, from the first site visit through to handover.</p></div>
            <div className={styles.div43}><h3 className={styles.h311}>Where are you located?</h3><p className={styles.p15}>We're based in Theni, Tamil Nadu, and work on projects across the city and surrounding areas.</p></div>
            <div className={styles.div44}><h3 className={styles.h312}>What types of projects do you take on?</h3><p className={styles.p16}>Structural design, architectural design, building construction and interior design &mdash; for homes, commercial spaces and industrial sites.</p></div>
            <div className={styles.div45}><h3 className={styles.h313}>Do you help with government plan approvals?</h3><p className={styles.p17}>Yes &mdash; we assist with preparing and tracking the approvals your project needs before construction begins.</p></div>
            <div className={styles.div46}><h3 className={styles.h314}>How does your process work?</h3><p className={styles.p18}>Site visit and soil assessment, structural and architectural design, plan approval support, construction, electrical/plumbing/finishes, then a final inspection and handover.</p></div>
            <div className={styles.div47}><h3 className={styles.h315}>How do I get started?</h3><p className={styles.p19}>Reach out for a free site visit and quote &mdash; no obligation. We'll send an engineer out to assess your plot.</p></div>
            </div>
          </section>
        <section className={styles.section8}>
          <h2 className={styles.h29}><RevealText text="Ready to build with M.A Structures?" /></h2>
          <p className={styles.p20}>Tell us about your plot and we'll send a structural engineer to visit &mdash; no obligation.</p>
          <div className={styles.div48}>
            <a className={styles.btnPrimary} href="#">Get a Free Quote</a>{' '}<button className={`${styles.btnOutline} ${styles.button2}`} onClick={() => navigate('/contact')}>Talk to an Engineer</button>
            </div>
          </section>
        <Footer />
        </div>
    </div>
  )
}
