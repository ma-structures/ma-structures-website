// Live 3D house for the hero. three.js is loaded lazily (its own chunk) after
// first paint; until then, or if WebGL is unavailable, the SVG house is shown.
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { House } from './HouseHeroArt'
import styles from './HouseHero.module.css'

const House3D = forwardRef(function House3D(_, ref) {
  const boxRef = useRef(null)
  const canvasRef = useRef(null)
  const sceneRef = useRef(null)
  const latest = useRef({ b0: 0, g: 0, mx: 0, my: 0 })
  const [ready, setReady] = useState(false)

  // HouseHero pushes the same progress values it writes to CSS
  useImperativeHandle(ref, () => ({
    update(next) {
      latest.current = next
      sceneRef.current?.update(next)
    },
  }), [])

  useEffect(() => {
    let cancelled = false
    let ro = null

    import('./houseScene.js')
      .then(({ createHouseScene }) => {
        if (cancelled || !canvasRef.current) return
        const scene = createHouseScene(canvasRef.current)
        sceneRef.current = scene
        ro = new ResizeObserver(([entry]) => {
          const { width, height } = entry.contentRect
          scene.resize(Math.round(width), Math.round(height))
        })
        ro.observe(boxRef.current)
        scene.update(latest.current)
        setReady(true)
      })
      .catch(() => {
        // No WebGL (or the chunk failed to load): keep the drawn house
      })

    return () => {
      cancelled = true
      ro?.disconnect()
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [])

  return (
    <div ref={boxRef} className={styles.houseGl}>
      <canvas
        ref={canvasRef}
        className={styles.houseCanvas}
        style={{ opacity: ready ? 1 : 0 }}
        aria-hidden="true"
      />
      {!ready && <div className={styles.houseFallback}><House /></div>}
    </div>
  )
})

export default House3D
