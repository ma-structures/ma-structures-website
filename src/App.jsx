import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Gallery from './pages/Gallery/Gallery'
import Careers from './pages/Careers/Careers'
import Contact from './pages/Contact/Contact'

const TITLES = {
  '/': "M.A Structures — Build the Home You've Always Dreamed Of",
  '/about': 'About — M.A Structures',
  '/gallery': 'Gallery — M.A Structures',
  '/careers': 'Careers — M.A Structures',
  '/contact': 'Contact — M.A Structures',
}

// Start each page at the top and set the tab title
function PageChange() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    document.title = TITLES[pathname] || TITLES['/']
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <PageChange />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}
