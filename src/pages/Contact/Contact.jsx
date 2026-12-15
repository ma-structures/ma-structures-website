import { useRef } from 'react'
import { Link } from 'react-router-dom'
import styles from './style.module.css'
import Footer from '../../components/Footer/Footer'
import { sendEstimate } from '../../utils/enquiry'
import { RevealText, useScrollReveal } from '../../components/Motion/Motion'
import MobileMenu from "../../components/MobileMenu/MobileMenu"

export default function Contact() {
  const pageRef = useRef(null)
  useScrollReveal(pageRef, [`.${styles.div4} > p`, `.${styles.form1} > *`, `.${styles.div5} > *`])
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
            <span className={`${styles.eyebrow} ${styles.span1}`}>CONTACT</span>
            <h1 className={styles.h11}><RevealText text="Let's talk about your plot." /></h1>
            <p className={styles.p1}>Share a few details and we'll get back within 24 hours with a clear estimate.</p>
            </div>
          </section>
        <section className={styles.section2}>
          <form className={styles.form1} onSubmit={sendEstimate}>
            <div><label htmlFor="name">Full name</label><input id="name" type="text" placeholder="Your name" /></div>
            <div><label htmlFor="phone">Phone number</label><input id="phone" type="tel" placeholder="+91" /></div>
            <div><label htmlFor="plot">Plot size &amp; location</label><input id="plot" type="text" placeholder="e.g. 2,400 sq ft, Villivakkam" /></div>
            <div><label htmlFor="message">Message</label><textarea id="message" rows="5" placeholder="Tell us about your project — floors, style, budget or anything else"></textarea></div>
            <button className={`${styles.btnPrimary} ${styles.button1}`} type="submit">Request free estimate &rarr;</button>
            </form>
          <div className={styles.div5}>
            <div><span className={styles.eyebrow}>VISIT</span><p className={styles.p2}>Theni, Tamil Nadu</p></div>
            <div><span className={styles.eyebrow}>CALL</span><p className={styles.p3}><a href="tel:+916383395233" style={{ color: 'inherit', textDecoration: 'none' }}>+91 63833 95233</a></p></div>
            <div><span className={styles.eyebrow}>EMAIL</span><p className={styles.p4}><a href="mailto:mastructures2019@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>mastructures2019@gmail.com</a></p></div>
            <div className={styles.div6}>
              <iframe
                title="M.A Structures location — Theni, Tamil Nadu"
                src="https://maps.google.com/maps?q=Theni,%20Tamil%20Nadu&z=13&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
            </div>
            </div>
          </section>
        <Footer />
        </div>
    </div>
  )
}
