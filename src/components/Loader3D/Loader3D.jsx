import { useEffect, useRef, useState } from 'react'
import styles from './Loader3D.module.css'


// Live three.js construction animation for the page loader.
// `children` is shown instead if WebGL or the chunk fails to load.
export default function Loader3D({ duration = 2600, children }) {
  const canvasRef = useRef(null)
  const startRef = useRef(performance.now())
  const [stage, setStage] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let api = null
    let cancelled = false
    import('./loaderScene.js')
      .then(({ createLoaderScene }) => {
        if (cancelled || !canvasRef.current) return
        api = createLoaderScene(canvasRef.current, { duration, start: startRef.current, onStage: setStage })
      })
      .catch(() => { if (!cancelled) setFailed(true) })
    const onResize = () => api?.resize()
    window.addEventListener('resize', onResize)
    return () => {
      cancelled = true
      window.removeEventListener('resize', onResize)
      api?.dispose()
    }
  }, [duration])

  if (failed) return children ?? null

  return (
    <div className={styles.wrap}>
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  )
}
