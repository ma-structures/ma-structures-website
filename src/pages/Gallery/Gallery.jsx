import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './style.module.css'
import Footer from '../../components/Footer/Footer'
import { RevealText, useScrollReveal } from '../../components/Motion/Motion'
import MobileMenu from "../../components/MobileMenu/MobileMenu"

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'villa', label: 'Villas' },
  { key: 'duplex', label: 'Duplexes' },
  { key: 'interior', label: 'Interiors' },
  { key: 'exterior', label: 'Exteriors' },
]

// Gallery photos in display order: three rows of three
const PHOTOS = [
  {
    cls: 'div11',
    label: 'VILLA',
    tag: 'villa',
    src: '/images/3a1c503b758e07b208e12dead0d1c69a.jpg',
  },
  {
    cls: 'div12',
    label: 'INTERIOR',
    tag: 'interior',
    src: '/images/bc973779d6574de3c9da608cc3566c3d.jpg',
  },
  {
    cls: 'div13',
    label: 'ELEVATION',
    tag: 'elevation',
    src: '/images/d9be65839a3d6be0bb10db4b6e34a2c7.jpg',
  },
  {
    cls: 'div15',
    label: 'DUPLEX',
    tag: 'duplex',
    src: '/images/f892dc00f542ce24afe125448d3d8c1b.jpg',
  },
  {
    cls: 'div19',
    label: 'INTERIOR',
    tag: 'interior',
    src: '/images/a48ba1ce7a6bfa3ca83093d9ebe23426.jpg',
  },
  {
    cls: 'div20',
    label: 'EXTERIOR',
    tag: 'exterior',
    src: '/images/16086f7119ef2722cb0a2ac421135309.jpg',
  },
  {
    cls: 'div21',
    label: 'EXTERIOR',
    tag: 'exterior',
    src: '/images/4728e0084af6c78dc9e9ac2a7e53fb92.jpg',
  },
]
const ROWS = [];

for (let i = 0; i < PHOTOS.length; i += 3) {
  const rowClass =
    i === 0 ? 'div10' :
    i === 3 ? 'div14' :
    'div18';

  const indexes = Array.from(
    { length: Math.min(3, PHOTOS.length - i) },
    (_, j) => i + j
  );

  ROWS.push([rowClass, indexes]);
}
const LABEL_CLASS = [
  'span2',
  'span3',
  'span4',
  'span5',
  'span6',
  'span7',
  'span8',
  'span9',
  'span10'
]

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [openIndex, setOpenIndex] = useState(null) // index into PHOTOS, or null when closed
  const show = (tag) => filter === 'all' || filter === tag

  // Photos the current filter shows, so the arrows only step through those
  const visible = PHOTOS.map((p, i) => i).filter((i) => show(PHOTOS[i].tag))
  const step = (dir) => {
    const pos = visible.indexOf(openIndex)
    setOpenIndex(visible[(pos + dir + visible.length) % visible.length])
  }

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenIndex(null)
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  })

  const pageRef = useRef(null)
  useScrollReveal(pageRef, [`.${styles.div4} > p`, `.${styles.div5}`, `.${styles.section2} > *`])

  return (
    <div ref={pageRef} className={styles.page}>
      <div className={styles.div1}>
        <section className={styles.section1}>
          <nav className={`mx-nav ${styles.nav}`}>
            <Link className={`${styles.logo} ${styles.div2}`} to="/"><img className={styles.logoImg} src="/logo/ma-structures-logo-horizontal-tight.svg" alt="MA Structures — Design · Build · Interiors" width="349" height="64" /></Link>
            <div className={`mx-navlinks ${styles.div3}`}>
              <Link className={styles.a1} to="/about">About Us</Link><Link className={styles.a2} to="/gallery">Gallery</Link><Link className={styles.a3} to="/careers">Careers</Link><Link className={styles.a4} to="/contact">Contact</Link>
              </div>
              <MobileMenu tone="dark" />
            </nav>
          <div className={styles.div4}>
            <span className={`${styles.eyebrow} ${styles.span1}`}>GALLERY</span>
            <h1 className={styles.h11}><RevealText text="A closer look at the work." /></h1>
            <p className={styles.p1}>Completed homes, site progress, and the finish quality we build to.</p>
            </div>
          </section>
        <div className={styles.div5}>
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`${styles.chip} ${filter === f.key ? styles.chipActive : styles.chipIdle}`}
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
            >{f.label}</button>
          ))}
          </div>
        <section className={styles.section2}>
          {ROWS.map(([rowCls, idxs]) => (
            <div key={rowCls} className={styles[rowCls]}>
              {idxs.map((i) => {
                const p = PHOTOS[i]
                return (
                  <div
                    key={p.cls}
                    className={`${styles.gTile} ${styles[p.cls]} ${show(p.tag) ? '' : styles.isHidden}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Expand ${p.label.toLowerCase()} photo`}
                    onClick={() => setOpenIndex(i)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenIndex(i) } }}
                  ><span className={styles[LABEL_CLASS[i]]}>{p.label}</span></div>
                )
              })}
            </div>
          ))}
          </section>
        <Footer />
        </div>

      {openIndex !== null && (
        <div className={styles.lightboxOverlay} onClick={() => setOpenIndex(null)} role="dialog" aria-modal="true" aria-label="Expanded photo">
          <button className={styles.lightboxClose} onClick={() => setOpenIndex(null)} aria-label="Close">&times;</button>
          {visible.length > 1 && (
            <>
              <button className={`${styles.lightboxNav} ${styles.lightboxPrev}`} onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous photo">&#8249;</button>
              <button className={`${styles.lightboxNav} ${styles.lightboxNext}`} onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next photo">&#8250;</button>
            </>
          )}
          <figure className={styles.lightboxFigure} onClick={(e) => e.stopPropagation()}>
            <img src={PHOTOS[openIndex].src} alt={`${PHOTOS[openIndex].label.toLowerCase()} photo`} />
            <figcaption>{PHOTOS[openIndex].label} &middot; {visible.indexOf(openIndex) + 1} / {visible.length}</figcaption>
          </figure>
        </div>
      )}
    </div>
  )
}
