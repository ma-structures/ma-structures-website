import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './style.module.css'
import Footer from '../../components/Footer/Footer'
import { sendEstimate, WHATSAPP_NUMBER } from '../../utils/enquiry'
import FoldText from '../../components/FoldText/FoldText'
import { RevealText, CountUp, useScrollReveal, useSpotlight } from '../../components/Motion/Motion'
import Loader3D from '../../components/Loader3D/Loader3D'
import MobileMenu from "../../components/MobileMenu/MobileMenu"

const PROJECT_VIDEOS = [
  { id: 'M16yGBdqIh0', title: 'Full villa tour', place: 'Theni', thumb: '/images/e192f58a9a09c7219a326778aff94e51.jpg' },
  { id: 'auyfpxiP08k', title: 'Project 7', place: 'Theni', thumb: '/images/8f69abf32977413214120602f0d72b0e.jpg' },
  { id: 'fmdfPMgYikw', title: '2BHK House', place: 'Theni', thumb: '/images/79eac51cb7cac107d47f527e88ad50c6.jpg' },
]

export default function Home() {
  const [lightboxUrl, setLightboxUrl] = useState(null)
  const [videoId, setVideoId] = useState(null)
  const [activeVid, setActiveVid] = useState(0)
  const [vidStarted, setVidStarted] = useState(false)
  const pickVideo = (i) => { setActiveVid(i); setVidStarted(true) }
  const pageRef = useRef(null)
  useScrollReveal(pageRef, [`.${styles.div51} > *`, `.${styles.div60} > *`, `.${styles.ytMain}`, `.${styles.ytList}`, `.${styles.div72} > *`, `.${styles.div77} > *`])
  useSpotlight(pageRef, `.${styles.div51} > .${styles.tiltCard}`)

  // Esc closes whichever overlay is open
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setLightboxUrl(null); setVideoId(null) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const lightboxOpen = !!lightboxUrl
  const closeLightbox = () => setLightboxUrl(null)
  const stopClick = (e) => e.stopPropagation()
  const open = (url) => () => setLightboxUrl(url)
  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })

  const openImg0 = open('/images/4df47fae88a13ae7b56e9c0577d725ee.jpg')
  const openImg1 = open('/images/96244344704a372dd5fcb310d1e9ef3f.jpg')
  const openImg2 = open('/images/d9de2b51fe60327e44a9211d078f3ecf.jpg')
  const openImg3 = open('/images/8a97a7ef15d8d8c36ac84e84b3fe0a29.jpg')
  const openImg4 = open('/images/7d23cbcaf827e84bf1229b9662ef0a74.jpg')
  const openImg5 = open('/images/a48ba1ce7a6bfa3ca83093d9ebe23426.jpg')
  const openImg6 = open('/images/16086f7119ef2722cb0a2ac421135309.jpg')
  const openImg7 = open('/images/ea4807f8776e9470da73dabbbd9e8f27.jpg')
  const openImg8 = open('/images/370e775aa63172495c2d886571031970.jpg')
  const openImg9 = open('/images/e2e6258e9fc234264d17f7712b535c9d.jpg')

  return (
    <div ref={pageRef} className={styles.page}>
      <div className={styles.div1}>
        
        <div className={styles.loader} aria-hidden="true">
          <div className={`${styles.orb} ${styles.orb1}`}></div>
          <div className={`${styles.orb} ${styles.orb2}`}></div>
          <div className={`${styles.orb} ${styles.orb3}`}></div>
          <Loader3D>
          <div className={styles.loaderMark}>
            <svg className={`${styles.build} ${styles.svg1}`} width="220" height="173" viewBox="0 0 380 300" fill="none" role="img" aria-label="Steel reinforcement rises from the ground, becomes concrete pillars, then a finished villa">
              <defs>
                <linearGradient id="gSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6F7D8C" /><stop offset=".45" stopColor="#D8DFE7" /><stop offset="1" stopColor="#6F7D8C" /></linearGradient>
                <linearGradient id="gConc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9AA4B0" /><stop offset=".38" stopColor="#C6CED7" /><stop offset="1" stopColor="#78838F" /></linearGradient>
                <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F6F9" /><stop offset="1" stopColor="#CDD5DF" /></linearGradient>
                <linearGradient id="gSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#AEB8C6" /><stop offset="1" stopColor="#828E9D" /></linearGradient>
                <radialGradient id="gShadow"><stop offset="0" stopColor="#000" stopOpacity=".45" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
                <filter id="fGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6" /></filter>
                </defs>
              
              <g>
                <circle className={styles.twA} cx="52" cy="84" r="1.6" fill="#fff" />
                <circle className={styles.twB} cx="92" cy="36" r="1.3" fill="#fff" />
                <circle className={styles.twA} cx="150" cy="58" r="1.2" fill="#fff" />
                <circle className={styles.twB} cx="238" cy="30" r="1.5" fill="#fff" />
                <circle className={styles.twA} cx="305" cy="52" r="1.2" fill="#fff" />
                <circle className={styles.twB} cx="352" cy="96" r="1.4" fill="#fff" />
                <circle className={styles.twA} cx="26" cy="140" r="1.2" fill="#fff" />
                <circle className={styles.twB} cx="128" cy="20" r="1.2" fill="#fff" />
                </g>
              <g>
                <circle cx="44" cy="44" r="24" fill="var(--accent)" opacity=".12" filter="url(#fGlow)" />
                <circle cx="44" cy="44" r="13" fill="#EDEFF4" opacity=".92" />
                <circle cx="40" cy="41" r="3" fill="#D3D8E2" opacity=".8" />
                <circle cx="49" cy="48" r="2" fill="#D3D8E2" opacity=".7" />
                </g>
              <ellipse cx="190" cy="264" rx="152" ry="9" fill="url(#gShadow)" />
              <path d="M14,262 H366" stroke="rgba(255,255,255,.28)" strokeWidth="2" strokeLinecap="round" />
              <g className={styles.bScene}>
                
                <g className={styles.bFrame}>
                  <g className={styles.bRiseA}>
                    <path d="M84,262 V140 M90,262 V134 M96,262 V140" stroke="url(#gSteel)" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M82,246 H98 M82,228 H98 M82,210 H98 M82,192 H98 M82,174 H98 M82,156 H98" stroke="url(#gSteel)" strokeWidth="1.6" opacity=".8" />
                    </g>
                  <g className={styles.bRiseB}>
                    <path d="M144,262 V140 M150,262 V134 M156,262 V140" stroke="url(#gSteel)" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M142,246 H158 M142,228 H158 M142,210 H158 M142,192 H158 M142,174 H158 M142,156 H158" stroke="url(#gSteel)" strokeWidth="1.6" opacity=".8" />
                    </g>
                  <g className={styles.bRiseA}>
                    <path d="M224,262 V140 M230,262 V134 M236,262 V140" stroke="url(#gSteel)" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M222,246 H238 M222,228 H238 M222,210 H238 M222,192 H238 M222,174 H238 M222,156 H238" stroke="url(#gSteel)" strokeWidth="1.6" opacity=".8" />
                    </g>
                  <g className={styles.bRiseB}>
                    <path d="M284,262 V140 M290,262 V134 M296,262 V140" stroke="url(#gSteel)" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M282,246 H298 M282,228 H298 M282,210 H298 M282,192 H298 M282,174 H298 M282,156 H298" stroke="url(#gSteel)" strokeWidth="1.6" opacity=".8" />
                    </g>
                  <g className={styles.bPourA}><rect x="80" y="176" width="20" height="86" fill="url(#gConc)" /><rect x="94" y="176" width="6" height="86" fill="#6B7784" opacity=".5" /><rect x="77" y="254" width="26" height="8" fill="#8A95A2" /></g>
                  <g className={styles.bPourB}><rect x="140" y="176" width="20" height="86" fill="url(#gConc)" /><rect x="154" y="176" width="6" height="86" fill="#6B7784" opacity=".5" /><rect x="137" y="254" width="26" height="8" fill="#8A95A2" /></g>
                  <g className={styles.bPourA}><rect x="220" y="176" width="20" height="86" fill="url(#gConc)" /><rect x="234" y="176" width="6" height="86" fill="#6B7784" opacity=".5" /><rect x="217" y="254" width="26" height="8" fill="#8A95A2" /></g>
                  <g className={styles.bPourB}><rect x="280" y="176" width="20" height="86" fill="url(#gConc)" /><rect x="294" y="176" width="6" height="86" fill="#6B7784" opacity=".5" /><rect x="277" y="254" width="26" height="8" fill="#8A95A2" /></g>
                  <g className={styles.bSlab}><rect x="60" y="176" width="258" height="10" fill="url(#gConc)" /><path d="M60,176 H318" stroke="#DCE2E9" strokeWidth="1.5" opacity=".7" /></g>
                  </g>
                
                <g className={styles.bCrane}>
                  <rect x="330" y="30" width="9" height="232" fill="url(#gConc)" />
                  <path d="M330,250 L339,238 M339,250 L330,238 M330,226 L339,214 M339,226 L330,214 M330,202 L339,190 M339,202 L330,190 M330,178 L339,166 M339,178 L330,166 M330,154 L339,142 M339,154 L330,142 M330,130 L339,118 M339,130 L330,118 M330,106 L339,94 M339,106 L330,94 M330,82 L339,70 M339,82 L330,70 M330,58 L339,46 M339,58 L330,46" stroke="#7E8B99" strokeWidth="1.2" />
                  <rect x="326" y="36" width="17" height="8" rx="2" fill="#44546B" />
                  <rect x="321" y="26" width="13" height="11" rx="2" fill="var(--brass)" />
                  <path d="M138,30 H374" stroke="#A9B4C1" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M138,30 L146,24 L158,30 L170,24 L182,30 L194,24 L206,30 L218,24 L230,30 L242,24 L254,30 L266,24 L278,30 L290,24 L302,30 L314,24 L326,30" stroke="#8D99A7" strokeWidth="1.3" fill="none" />
                  <path d="M334,30 L334,10 L240,26 M334,10 L372,27" stroke="#A9B4C1" strokeWidth="2" fill="none" />
                  <rect x="356" y="31" width="18" height="12" rx="1.5" fill="#44546B" />
                  <circle className={styles.bBeacon} cx="334" cy="8" r="3" fill="#FF5A5A" />
                  <rect x="174" y="29" width="12" height="6" rx="1" fill="#44546B" />
                  <line className={styles.bCable} x1="180" y1="34" x2="180" y2="52" stroke="#C9D1DA" strokeWidth="1.4" />
                  <g className={styles.bHookg}>
                    <path d="M180,52 v6 m0,0 c-5,1 -5,8 0,8 c4,0 5,-5 1,-6" stroke="#D8DEE6" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                    </g>
                  </g>
                
                <g className={styles.bFloor1}>
                  <polygon points="68,180 110,162 314,162 272,180" fill="#B8C2CE" />
                  <polygon points="272,180 314,162 314,244 272,262" fill="url(#gSide)" />
                  <rect x="68" y="180" width="204" height="82" fill="url(#gWall)" />
                  <rect x="64" y="252" width="208" height="10" fill="#9AA5B2" />
                  <polygon points="272,252 314,234 314,244 272,262" fill="#7F8B99" />
                  <rect x="88" y="198" width="56" height="38" rx="2" fill="#24364B" />
                  <rect x="196" y="198" width="46" height="38" rx="2" fill="#24364B" />
                  <path d="M116,198 V236 M219,198 V236" stroke="#5C6B7E" strokeWidth="1.4" />
                  <path d="M85,238 H147 M193,238 H245" stroke="#A9B3C0" strokeWidth="3.5" strokeLinecap="round" />
                  <polygon points="284,196 304,187 304,217 284,226" fill="#24364B" />
                  <rect x="156" y="206" width="30" height="56" rx="2" fill="var(--brass)" />
                  <path d="M156,206 h30 v56" fill="none" stroke="#8E2027" strokeWidth="1.4" />
                  <circle cx="180" cy="236" r="1.8" fill="var(--accent)" />
                  <polygon points="148,262 194,262 200,270 142,270" fill="#9AA5B2" />
                  </g>
                
                <g className={styles.bFloor2}>
                  <polygon points="68,108 110,90 270,90 228,108" fill="#B8C2CE" />
                  <polygon points="228,108 270,90 270,162 228,180" fill="url(#gSide)" />
                  <rect x="68" y="108" width="160" height="72" fill="url(#gWall)" />
                  <rect x="86" y="126" width="48" height="34" rx="2" fill="#24364B" />
                  <rect x="146" y="126" width="48" height="34" rx="2" fill="#24364B" />
                  <path d="M110,126 V160 M170,126 V160" stroke="#5C6B7E" strokeWidth="1.4" />
                  <path d="M83,162 H137 M143,162 H197" stroke="#A9B3C0" strokeWidth="3.5" strokeLinecap="round" />
                  <rect x="202" y="122" width="18" height="48" rx="2" fill="#24364B" />
                  <polygon points="240,122 256,115 256,143 240,150" fill="#24364B" />
                  <path d="M68,180 H228" stroke="#A7B1BE" strokeWidth="2" />
                  <path d="M228,164 H272 M272,163 L314,145" stroke="#DFE5EC" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M232,180 V164 M244,180 V164 M256,180 V164 M268,180 V164 M283,175 V158 M294,170 V153 M305,165 V148" stroke="#C2CBD6" strokeWidth="1.8" />
                  </g>
                
                <g className={styles.bRoof}>
                  <polygon points="62,104 104,86 276,86 234,104" fill="#4C5D75" />
                  <polygon points="104,86 276,86 276,79 104,79" fill="#5C6E86" />
                  <polygon points="62,104 234,104 234,112 62,112" fill="#3A4A61" />
                  <polygon points="234,104 276,86 276,94 234,112" fill="#2E3D52" />
                  <path d="M68,114 H232" stroke="#000" strokeOpacity=".13" strokeWidth="5" />
                  <path d="M190,84 V96 M199,84 V97 M209,84 V97 M218,84 V96" stroke="#5A6C84" strokeWidth="2" />
                  <rect x="186" y="66" width="34" height="18" rx="4" fill="#2E4258" />
                  <ellipse cx="203" cy="66" rx="17" ry="5" fill="#3E5571" />
                  </g>
                
                <g className={styles.bLights}>
                  <g filter="url(#fGlow)" opacity=".5">
                    <rect x="88" y="198" width="56" height="38" fill="var(--accent)" />
                    <rect x="196" y="198" width="46" height="38" fill="var(--accent)" />
                    <rect x="86" y="126" width="48" height="34" fill="var(--accent)" />
                    <rect x="146" y="126" width="48" height="34" fill="var(--accent)" />
                    </g>
                  <rect x="88" y="198" width="56" height="38" rx="2" fill="var(--accent)" opacity=".92" />
                  <rect x="196" y="198" width="46" height="38" rx="2" fill="var(--accent)" opacity=".92" />
                  <rect x="86" y="126" width="48" height="34" rx="2" fill="var(--accent)" opacity=".92" />
                  <rect x="146" y="126" width="48" height="34" rx="2" fill="var(--accent)" opacity=".92" />
                  <rect x="202" y="122" width="18" height="48" rx="2" fill="var(--accent)" opacity=".78" />
                  <polygon points="284,196 304,187 304,217 284,226" fill="var(--accent)" opacity=".68" />
                  <polygon points="240,122 256,115 256,143 240,150" fill="var(--accent)" opacity=".68" />
                  <path d="M116,198 V236 M219,198 V236 M110,126 V160 M170,126 V160" stroke="#A8761F" strokeWidth="1.4" />
                  </g>
                
                <g className={styles.bGreen}>
                  <path d="M36,262 V232" stroke="#6B5844" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="36" cy="221" r="16" fill="#3E5B4A" />
                  <circle cx="24" cy="232" r="11" fill="#476855" />
                  <circle cx="48" cy="230" r="11" fill="#345042" />
                  <ellipse cx="338" cy="254" rx="14" ry="9" fill="#3E5B4A" />
                  <ellipse cx="352" cy="257" rx="9" ry="6" fill="#345042" />
                  </g>
                
                <g className={styles.bDust}><ellipse cx="78" cy="258" rx="14" ry="5" fill="#AEB8C4" opacity=".6" /><ellipse cx="96" cy="261" rx="9" ry="4" fill="#AEB8C4" opacity=".5" /></g>
                <g className={`${styles.bDust} ${styles.g1}`}><ellipse cx="262" cy="258" rx="14" ry="5" fill="#AEB8C4" opacity=".6" /><ellipse cx="246" cy="261" rx="9" ry="4" fill="#AEB8C4" opacity=".5" /></g>
                
                <g className={styles.bBirds} stroke="#E7EBF1" strokeWidth="1.6" fill="none" strokeLinecap="round">
                  <path d="M56,96 q4,-5 8,0 q4,-5 8,0" />
                  <path d="M40,106 q3,-4 6,0 q3,-4 6,0" />
                  </g>
                
                <g fontFamily="Poppins, sans-serif" fontSize="11.5" textAnchor="middle" letterSpacing="2">
                  <text className={styles.bCap1} x="190" y="288" fill="rgba(255,255,255,.65)">01 &#183; FOUNDATION &amp; STEEL</text>
                  <text className={styles.bCap2} x="190" y="288" fill="rgba(255,255,255,.65)">02 &#183; RCC STRUCTURE</text>
                  <text className={styles.bCap3} x="190" y="288" fill="rgba(255,255,255,.65)">03 &#183; WALLS &amp; FINISHES</text>
                  <text className={styles.bCap4} x="190" y="288" fill="var(--accent)">04 &#183; READY TO MOVE IN</text>
                  </g>
                </g>
              </svg>
            </div>
          </Loader3D>
          <span className={styles.loaderGreet}>Hi, we are</span>
          <span className={styles.loaderBrand}>M.A Structures</span>
          <div className={styles.loaderBar}></div>
          </div>
        
        <section className={`${styles.section1}`}>
          <div className={styles.heroSlide}><div className={styles.div2}></div></div>
          <div className={styles.heroSlide}><div className={styles.div3}></div></div>
          <div className={styles.heroSlide}><div className={styles.div4}></div></div>
          <div className={styles.heroSlide}><div className={styles.div5}></div></div>
          <div className={styles.heroScrim}></div>
          <div className={styles.heroDots}><span></span><span></span><span></span><span></span></div>
          <nav className={`mx-nav ${styles.nav} ${styles.nav1}`}>
            <Link className={`${styles.logo} ${styles.div6}`} to="/"><img className={styles.logoImg} src="/logo/ma-structures-logo-horizontal-light-tight.svg" alt="MA Structures — Design · Build · Interiors" width="349" height="64" /></Link>
            <div className={`mx-navlinks ${styles.div7}`}>
              <Link className={styles.a1} to="/about">About Us</Link><Link className={styles.a2} to="/gallery">Gallery</Link><Link className={styles.a3} to="/careers">Careers</Link><a className={styles.a4} href="#contact">Contact</a>{' '}<button className={`${styles.btnPrimary} ${styles.button1}`} onClick={scrollToContact}>Get a Free Quote</button>
              </div>
              <MobileMenu tone="light" />
            </nav>
          <div className={styles.div8}>
            <div className={styles.div9}>
              <span className={`${styles.eyebrow} ${styles.eyebrowBare} ${styles.span1}`}>Since 2019</span>
              <h1 className={styles.h11}>
                <FoldText
                  text="M.A Structures"
                  foldStyle="paper"
                  splitBy="char"
                  hinge="top"
                  trigger="mount"
                  delay={2.8}
                  foldAngle={92}
                  duration={0.65}
                  stagger={0.05}
                  staggerFrom="start"
                  ease="power3.out"
                  hoverRefold={true}
                  refoldRadius={140}
                  refoldAngle={45}
                  perspective={700}
                  creaseShading={0.55}
                  fontSize="inherit"
                  fontWeight="inherit"
                  style={{ lineHeight: 'inherit', letterSpacing: 'inherit' }}
                />
              </h1>
              <span className={`${styles.eyebrow} ${styles.eyebrowBare} ${styles.span1} ${styles.heroTagline}`}>Building Wonders</span>
              <h2 className={styles.h21}>Build the Home You've Always Dreamed Of.</h2>
              <div className={styles.div10}>
                <span>Structural Design</span><span className={styles.span3}>|</span><span>Architectural Design</span><span className={styles.span4}>|</span><span>Building Construction</span><span className={styles.span5}>|</span><span>Interior Design</span>
                </div>
              <div className={styles.div11}>
                <a className={`${styles.btnOutline} ${styles.button2} ${styles.waBtn}`} href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello M.A Structures, I'd like to know more about building my home.")}`} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.3-1.7A11.8 11.8 0 0 0 24 12c0-3.2-1.2-6.1-3.6-8.4z" /></svg><span className={styles.waTxt}><small>Contact Us</small><strong>+91 63833 95233</strong></span></a>
                <Link className={styles.heroCard} to="/gallery">
                  <span className={styles.hcIcon}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg></span>
                  <span className={styles.hcText}><small>Completed House</small><strong>Projects in Theni</strong></span>
                  <svg className={styles.hcArrow} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </Link>
                </div>
              <div className={styles.heroTrust}>
                <div><strong>15+</strong><span>Completed Projects</span></div>
                <div><strong>10+</strong><span>Homes Delivered</span></div>
                <div><strong>3</strong><span>Commercial Builds</span></div>
              </div>
              </div>
            <form className={styles.heroForm} onSubmit={sendEstimate}>
              <div className={styles.hfTitle}>Get a Free Estimate</div>
              <div className={styles.hfRow}>
                <div><label htmlFor="hf-name">Full name *</label><input id="hf-name" type="text" placeholder="Your name" required /></div>
                <div><label htmlFor="hf-phone">Phone *</label><input id="hf-phone" type="tel" placeholder="+91" required /></div>
              </div>
              <div><label htmlFor="hf-email">Email</label><input id="hf-email" type="email" placeholder="you@gmail.com" /></div>
              <div><label htmlFor="hf-loc">Plot location</label><input id="hf-loc" type="text" placeholder="e.g. Theni" /></div>
              <div><label htmlFor="hf-area">Plot area (sq.ft)</label><input id="hf-area" type="text" inputMode="numeric" placeholder="1200" /></div>
              <div><label htmlFor="hf-notes">Additional notes</label><textarea id="hf-notes" rows="2" placeholder="Floors, style, special requests..."></textarea></div>
              <button className={`${styles.btnPrimary} ${styles.hfBtn}`} type="submit">Request Free Estimate &rarr;</button>
            </form>
            </div>
          </section>
        
        <section className={styles.section3} id="gallery">
          <div className={styles.div24}>
            <div className={styles.div25}>
              <span className={styles.eyebrow}>OUR PROJECTS</span>
              <h2 className={styles.h22}><RevealText text="See it. Believe it." /></h2>
              <p className={styles.p2}>Walkthroughs, site progress and real client stories &mdash; no stock photos, just our work.</p>
              </div>
            <a className={`${styles.btnOutline} ${styles.a6}`} href="https://www.youtube.com/@theni60house" target="_blank" rel="noopener">&#9654; Subscribe on YouTube</a>
            </div>
          <div className={styles.ytWrap}>
            <div className={styles.ytMain}>
              <div className={styles.ytScreen}>
                {vidStarted ? (
                  <iframe
                    key={PROJECT_VIDEOS[activeVid].id}
                    src={`https://www.youtube.com/embed/${PROJECT_VIDEOS[activeVid].id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                    title={PROJECT_VIDEOS[activeVid].title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <button type="button" className={styles.ytPoster} onClick={() => setVidStarted(true)} aria-label={`Play ${PROJECT_VIDEOS[activeVid].title}`}>
                    <img src={PROJECT_VIDEOS[activeVid].thumb} alt="" />
                    <span className={styles.ytBigPlay}>&#9654;</span>
                  </button>
                )}
              </div>
              <div className={styles.ytInfo}>
                <span className={styles.ytNow}>{vidStarted ? 'Now playing' : 'Featured'}</span>
                <div className={styles.ytTitle}>{PROJECT_VIDEOS[activeVid].title}</div>
                <div className={styles.ytPlace}>{PROJECT_VIDEOS[activeVid].place}</div>
              </div>
            </div>
            <div className={styles.ytList}>
              <div className={styles.ytListHead}>More project videos</div>
              {PROJECT_VIDEOS.map((v, i) => (i === activeVid ? null : (
                <button type="button" key={v.id} className={styles.ytItem} onClick={() => pickVideo(i)} aria-label={`Play ${v.title}`}>
                  <span className={styles.ytThumb}><img src={v.thumb} alt="" loading="lazy" /><span className={styles.ytSmallPlay}>&#9654;</span></span>
                  <span className={styles.ytMeta}><span className={styles.ytItemTitle}>{v.title}</span><span className={styles.ytItemPlace}>{v.place}</span></span>
                </button>
              )))}
            </div>
          </div>
          </section>
        
        <section className={styles.statBand}>
          <div className={styles.statBox}>
            <div className={styles.statItem}><div className={styles.statNum}><CountUp value="15+" /></div><div className={styles.statLabel}>Completed Projects</div></div>
            <div className={styles.statItem}><div className={styles.statNum}><CountUp value="10+" /></div><div className={styles.statLabel}>Residential Projects</div></div>
            <div className={styles.statItem}><div className={styles.statNum}><CountUp value="3" /></div><div className={styles.statLabel}>Commercial Projects</div></div>
            <div className={styles.statItem}><div className={styles.statNum}><CountUp value="8" /></div><div className={styles.statLabel}>Ongoing Projects</div></div>
            <div className={styles.statItem}><div className={styles.statNum}><CountUp value="2" /></div><div className={styles.statLabel}>Engineers</div></div>
            <div className={styles.statItem}><div className={styles.statNum}><CountUp value="50+" /></div><div className={styles.statLabel}>Total Employees</div></div>
            </div>
          </section>
        
        <section className={`${styles.section4} mx-blueprint`}>
          <div className={styles.div50}>
            <span className={`${styles.eyebrow} ${styles.span7}`}>BUILDING MADE SIMPLE</span>
            <h2 className={styles.h23}><RevealText text="Everything you need to build your dream home." /></h2>
            </div>
          <div className={styles.div51}>
            <div className={`${styles.tiltCard} ${styles.div52}`}>
              <span className={styles.span8}>01</span>
              <h3 className={styles.h31}>Construction Starting at Affordable Rates</h3>
              <p className={styles.p3}>Quality home construction with pricing that fits your budget.</p>
              </div>
            <div className={`${styles.tiltCard} ${styles.div53}`}>
              <span className={styles.span9}>02</span>
              <h3 className={styles.h32}>Clear Cost Estimates</h3>
              <p className={styles.p4}>Know your construction costs upfront, with no unexpected surprises.</p>
              </div>
            <div className={`${styles.tiltCard} ${styles.div54}`}>
              <span className={styles.span10}>03</span>
              <h3 className={styles.h33}>Expert Team</h3>
              <p className={styles.p5}>Experienced professionals to manage your project from planning to completion.</p>
              </div>
            <div className={`${styles.tiltCard} ${styles.div55}`}>
              <span className={styles.span11}>04</span>
              <h3 className={styles.h34}>Quality Materials</h3>
              <p className={styles.p6}>Carefully selected construction materials for strength and durability.</p>
              </div>
            <div className={`${styles.tiltCard} ${styles.div56}`}>
              <span className={styles.span12}>05</span>
              <h3 className={styles.h35}>Timely Completion</h3>
              <p className={styles.p7}>Proper planning and regular monitoring to keep your project on schedule.</p>
              </div>
            <div className={`${styles.tiltCard} ${styles.div57}`}>
              <span className={styles.span13}>06</span>
              <h3 className={styles.h36}>Regular Site Visit</h3>
              <p className={styles.p8}>Scheduled visits by our engineers to inspect work quality and keep construction on track.</p>
              </div>
            </div>
          </section>
        
        <section className={styles.section5}>
          <div className={styles.div58}>
            <div className={styles.div59}>
              <span className={styles.eyebrow}>OUR WORK</span>
              <h2 className={styles.h24}><RevealText text="Photos from site." /></h2>
              <p className={styles.p9}>A look at the homes we've built, from foundation to handover.</p>
              </div>
            <Link className={`${styles.btnOutline} ${styles.a11}`} to="/gallery">View Full Gallery</Link>
            </div>
          <div className={styles.div60}>
            <div className={`${styles.tiltCard} ${styles.lbTrigger} ${styles.div61}`} onClick={openImg0}></div>
            <div className={`${styles.tiltCard} ${styles.lbTrigger} ${styles.div62}`} onClick={openImg1}></div>
            <div className={`${styles.tiltCard} ${styles.lbTrigger} ${styles.div63}`} onClick={openImg2}></div>
            <div className={`${styles.tiltCard} ${styles.lbTrigger} ${styles.div64}`} onClick={openImg3}></div>
            <div className={`${styles.tiltCard} ${styles.lbTrigger} ${styles.div65}`} onClick={openImg4}></div>
            <div className={`${styles.tiltCard} ${styles.lbTrigger} ${styles.div66}`} onClick={openImg5}></div>
            <div className={`${styles.tiltCard} ${styles.lbTrigger} ${styles.div67}`} onClick={openImg6}></div>
            <div className={`${styles.tiltCard} ${styles.lbTrigger} ${styles.div68}`} onClick={openImg7}></div>
            <div className={`${styles.tiltCard} ${styles.lbTrigger} ${styles.div69}`} onClick={openImg8}></div>
            <div className={`${styles.tiltCard} ${styles.lbTrigger} ${styles.div70}`} onClick={openImg9}></div>
            </div>
          </section>
        
        <section className={styles.section6}>
          <div className={styles.div71}>
            <span className={styles.eyebrow}>STAY CONNECTED</span>
            <h2 className={styles.h25}><RevealText text="Follow our work." /></h2>
            <p className={styles.p10}>Site progress, before &amp; after shots, and project walkthroughs &mdash; posted as we build.</p>
            </div>
          <div className={styles.div72}>
            <div className={styles.socialCard}>
              <div className={`${styles.socialIconCircle} ${styles.div73}`}>
                <svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="igGrad" cx="0.3" cy="1.07" r="1.2"><stop offset="0" stopColor="#FFDD55" /><stop offset="0.12" stopColor="#FFDD55" /><stop offset="0.5" stopColor="#FF543E" /><stop offset="1" stopColor="#C837AB" /></radialGradient></defs><rect width="64" height="64" rx="16" fill="url(#igGrad)" /><rect x="14" y="14" width="36" height="36" rx="11" fill="none" stroke="#fff" strokeWidth="4.5" /><circle cx="32" cy="32" r="8.5" fill="none" stroke="#fff" strokeWidth="4.5" /><circle cx="42.5" cy="21.5" r="2.8" fill="#fff" /></svg>
                </div>
              <span className={`${styles.socialPlatform} ${styles.span14}`}>INSTAGRAM</span>{' '}<span className={styles.socialHandle}>@buildingwonders</span>
              <div className={styles.socialCountRow}>
                <span className={styles.socialCount}>3.2K</span>{' '}<span className={styles.socialLabel}>followers</span>
                </div>
              <a className={`${styles.socialBtn} ${styles.a12}`} href="https://www.instagram.com/buildingwonders/" target="_blank" rel="noopener noreferrer"> Follow Us <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
            <div className={styles.socialCard}>
              <div className={`${styles.socialIconCircle} ${styles.div74}`}>
                <svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#0866FF" /><path d="M36.2 64V40.6h7.6l1.2-8.9h-8.8v-5.6c0-2.6.8-4.3 4.5-4.3h4.7v-8c-.8-.1-3.6-.3-6.9-.3-6.8 0-11.4 4.1-11.4 11.7v6.5h-7.7v8.9h7.7V64z" fill="#fff" /></svg>
                </div>
              <span className={`${styles.socialPlatform} ${styles.span15}`}>FACEBOOK</span>{' '}<span className={styles.socialHandle}>ma.structures</span>
              <div className={styles.socialCountRow}>
                <span className={styles.socialCount}>2.6K</span>{' '}<span className={styles.socialLabel}>followers</span>
                </div>
              <a className={`${styles.socialBtn} ${styles.a13}`} href="https://facebook.com" target="_blank" rel="noopener noreferrer"> Like Page <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
            <div className={styles.socialCard}>
              <div className={`${styles.socialIconCircle} ${styles.div75}`}>
                <svg width="64" height="45" viewBox="0 0 64 45" aria-hidden="true"><path d="M62.7 7A8 8 0 0 0 57 1.4C52 0 32 0 32 0S12 0 7 1.4A8 8 0 0 0 1.3 7C0 12 0 22.5 0 22.5S0 33 1.3 38A8 8 0 0 0 7 43.6C12 45 32 45 32 45s20 0 25-1.4a8 8 0 0 0 5.7-5.6C64 33 64 22.5 64 22.5S64 12 62.7 7z" fill="#FF0000" /><path d="M25.6 32.1 42.2 22.5 25.6 12.9z" fill="#fff" /></svg>
                </div>
              <span className={`${styles.socialPlatform} ${styles.span16}`}>YOUTUBE</span>{' '}<span className={styles.socialHandle}>@theni60house</span>
              <div className={styles.socialCountRow}>
                <span className={styles.socialCount}>15.7K</span>{' '}<span className={styles.socialLabel}>subscribers</span>
                </div>
              <a className={`${styles.socialBtn} ${styles.a14}`} href="https://www.youtube.com/@theni60house" target="_blank" rel="noopener"> Subscribe <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
            </div>
          </section></div>
      
      
      {lightboxOpen && (
        <>
        <div className={styles.lightboxOverlay} onClick={closeLightbox}>
          <button className={styles.lightboxClose} onClick={closeLightbox} aria-label="Close">&times;</button>{' '}<img src={lightboxUrl} alt="" onClick={stopClick} />
          </div>
        </>
      )}
      
      <section className={styles.section7}>
        <div className={styles.div76}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.h26}><RevealText text="Questions we get asked a lot." /></h2>
          <p className={styles.p11}>Still unsure about something? Reach out and we'll walk you through it.</p>
          </div>
        <div className={styles.div77}>
          <details className={`${styles.faqItem} ${styles.details1}`}>
            <summary>1. What is M.A Structures?<span className={styles.faqIcon}>+</span></summary>
            <p className={styles.faqAns}>M.A Structures is a Theni-based structural engineering and construction firm, founded in 2019, offering end-to-end home building &mdash; from structural design to handover.</p>
            </details>
          <details className={`${styles.faqItem} ${styles.details2}`}>
            <summary>2. Where is M.A Structures located?<span className={styles.faqIcon}>+</span></summary>
            <p className={styles.faqAns}>We're based in Theni, Tamil Nadu, and build homes across Theni and the surrounding areas.</p>
            </details>
          <details className={`${styles.faqItem} ${styles.details3}`}>
            <summary>3. What services does M.A Structures offer?<span className={styles.faqIcon}>+</span></summary>
            <p className={styles.faqAns}>Structural design, architectural design, building construction and interior design &mdash; all handled by our own team under one roof.</p>
            </details>
          <details className={`${styles.faqItem} ${styles.details4}`}>
            <summary>4. How many construction projects has M.A Structures completed?<span className={styles.faqIcon}>+</span></summary>
            <p className={styles.faqAns}>We've completed 15+ projects since 2019, with 8 more currently ongoing, backed by a team of 50+ people.</p>
            </details>
          <details className={`${styles.faqItem} ${styles.details5}`}>
            <summary>5. What makes M.A Structures different from other construction companies?<span className={styles.faqIcon}>+</span></summary>
            <p className={styles.faqAns}>Daily site visibility, milestone-based payments and a written structural warranty &mdash; so you always know what's happening and what you're paying for.</p>
            </details>
          <details className={`${styles.faqItem} ${styles.details6}`}>
            <summary>6. Does M.A Structures provide turnkey construction services?<span className={styles.faqIcon}>+</span></summary>
            <p className={styles.faqAns}>Yes &mdash; from structural design and approvals to construction and interiors, we manage the entire project so you don't have to coordinate multiple contractors.</p>
            </details>
          <details className={`${styles.faqItem} ${styles.details7}`}>
            <summary>7. Which areas in Theni do you provide construction services?<span className={styles.faqIcon}>+</span></summary>
            <p className={styles.faqAns}>We currently build across Theni and the surrounding areas in Tamil Nadu. Share your plot location and we'll confirm quickly.</p>
            </details>
          <details className={`${styles.faqItem} ${styles.details8}`}>
            <summary>8. How can I start a construction project with M.A Structures?<span className={styles.faqIcon}>+</span></summary>
            <p className={styles.faqAns}>Reach out with your plot details through the contact form or WhatsApp, and we'll get back to you with a clear estimate within 24 hours.</p>
            </details>
          </div>
        </section>
      
      <section className={styles.section8} id="contact">
        <div className={styles.div78}>
          <h2 className={styles.h27}><RevealText lines={['Planning to build?', "Let's talk."]} /></h2>
          <p className={styles.p12}>Share your plot details and get a clear estimate within 24 hours.</p>
          <a className={`${styles.btnPrimary} ${styles.a15}`} href="https://wa.me/916383395233?text=Hello%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20a%20construction%20project." target="_blank">Chat on WhatsApp</a>
          </div>
        <div className={styles.div79}>
          <h3 className={styles.h37}>Get a free estimate</h3>
          <input className={styles.div80} type="text" name="name" placeholder="Full name" aria-label="Full name" />
          <input className={styles.div81} type="tel" name="phone" placeholder="Phone number" aria-label="Phone number" />
          <button className={`${styles.btnPrimary} ${styles.button3}`} onClick={sendEstimate}>Request free estimate &rarr;</button>
          </div>
        </section>
      
      <Footer />

      {videoId && (
        <div className={styles.videoOverlay} onClick={() => setVideoId(null)} role="dialog" aria-modal="true" aria-label="Project video">
          <button className={styles.lightboxClose} onClick={() => setVideoId(null)} aria-label="Close video">&times;</button>
          <div className={styles.videoFrame} onClick={stopClick}>
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title="Project video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  )
}
