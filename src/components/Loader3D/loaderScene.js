import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// A small modern 2-storey villa that builds itself:
// rebar -> concrete frame -> slabs -> walls, glass and finishes.
// `start` is a performance.now() timestamp so the build stays in sync with
// the CSS loader even if this chunk arrives late.

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const ease = (v) => { v = clamp01(v); return v * v * (3 - 2 * v) }
const span = (t, a, b) => ease((t - a) / (b - a))
const back = (v) => { v = clamp01(v); const c = 1.6; return 1 + (c + 1) * Math.pow(v - 1, 3) + c * Math.pow(v - 1, 2) }

export function createLoaderScene(canvas, { duration = 2400, start = performance.now(), onStage } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.92
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTex
  scene.environmentIntensity = 0.55

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)

  scene.add(new THREE.HemisphereLight(0xffffff, 0xcdbda6, 0.45))
  const sun = new THREE.DirectionalLight(0xfff1de, 2.8)
  sun.position.set(6, 10, 7)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 })
  sun.shadow.bias = -0.0008
  scene.add(sun)

  // materials
  const M = {
    steel: new THREE.MeshStandardMaterial({ color: 0x7d8894, metalness: 0.85, roughness: 0.35 }),
    concrete: new THREE.MeshStandardMaterial({ color: 0xaeb4ba, roughness: 0.85 }),
    slab: new THREE.MeshStandardMaterial({ color: 0xe9e9e6, roughness: 0.7 }),
    wall: new THREE.MeshStandardMaterial({ color: 0xf7f5f1, roughness: 0.6 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x2b2b2d, roughness: 0.5, metalness: 0.3 }),
    wood: new THREE.MeshStandardMaterial({ color: 0xa8683a, roughness: 0.55 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x9fb4c4, metalness: 0.1, roughness: 0.05, transparent: true, opacity: 0.55, envMapIntensity: 1.4 }),
    glow: new THREE.MeshBasicMaterial({ color: 0xffc27a, transparent: true, opacity: 0 }),
    ground: new THREE.MeshStandardMaterial({ color: 0xe6e0d6, roughness: 1 }),
    grass: new THREE.MeshStandardMaterial({ color: 0x6f9a4e, roughness: 0.9 }),
    accent: new THREE.MeshStandardMaterial({ color: 0xe0a569, roughness: 0.4, metalness: 0.3 }),
  }
  // fade-in materials need their own instance per group so opacity can animate
  const fadeable = (m) => { const c = m.clone(); c.transparent = true; c.opacity = 0; return c }

  const box = (w, h, d, mat, r = 0.02) => {
    const g = r > 0 ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d)
    const m = new THREE.Mesh(g, mat)
    m.castShadow = true
    m.receiveShadow = true
    return m
  }

  const root = new THREE.Group()
  scene.add(root)

  // ground pad
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.4, 0.08, 64), M.ground)
  pad.position.y = -0.04
  pad.receiveShadow = true
  root.add(pad)
  const lawn = new THREE.Mesh(new THREE.CylinderGeometry(4.1, 4.1, 0.02, 64), M.grass)
  lawn.position.y = 0.01
  lawn.receiveShadow = true
  root.add(lawn)

  // plinth
  const plinth = box(4.4, 0.24, 3.2, M.concrete, 0.03)
  plinth.position.y = 0.12
  root.add(plinth)

  // grid for columns
  const xs = [-2, 0, 2]
  const zs = [-1.4, 1.4]
  const FLOOR = 1.5
  const BASE = 0.24

  // stage 1: rebar cages
  const rebar = []
  const rebarGroup = new THREE.Group()
  root.add(rebarGroup)
  const rodGeo = new THREE.CylinderGeometry(0.025, 0.025, 1, 6)
  rodGeo.translate(0, 0.5, 0)
  xs.forEach((x) => zs.forEach((z) => {
    for (const [dx, dz] of [[-0.07, -0.07], [0.07, -0.07], [-0.07, 0.07], [0.07, 0.07]]) {
      const rod = new THREE.Mesh(rodGeo, M.steel)
      rod.position.set(x + dx, BASE, z + dz)
      rod.scale.y = 0.001
      rod.userData.full = FLOOR * 2 + 0.35
      rebarGroup.add(rod)
      rebar.push(rod)
    }
  }))

  // stage 2: concrete columns
  const cols = []
  const colGeo = new THREE.BoxGeometry(0.24, 1, 0.24)
  colGeo.translate(0, 0.5, 0)
  xs.forEach((x) => zs.forEach((z) => {
    const c = new THREE.Mesh(colGeo, M.concrete)
    c.castShadow = c.receiveShadow = true
    c.position.set(x, BASE, z)
    c.scale.y = 0.001
    c.userData.full = FLOOR * 2
    root.add(c)
    cols.push(c)
  }))

  // stage 3: slabs (drop in from above)
  const slab1 = box(4.5, 0.16, 3.3, M.slab, 0.03)
  const slab2 = box(4.9, 0.18, 3.7, M.slab, 0.03)
  slab1.userData.y = BASE + FLOOR
  slab2.userData.y = BASE + FLOOR * 2
  for (const s of [slab1, slab2]) { s.position.y = s.userData.y + 3; s.visible = false; root.add(s) }

  // stage 4: walls, glass, finishes
  const finish = new THREE.Group()
  root.add(finish)
  const fWall = fadeable(M.wall)
  const fDark = fadeable(M.dark)
  const fWood = fadeable(M.wood)
  const fGlass = fadeable(M.glass)
  const fAccent = fadeable(M.accent)
  const finishMats = [[fWall, 1], [fDark, 1], [fWood, 1], [fGlass, 0.55], [fAccent, 1]]

  const add = (mesh, x, y, z) => { mesh.position.set(x, y, z); finish.add(mesh); return mesh }
  const g0 = BASE + 0.08
  const g1 = BASE + FLOOR + 0.08
  const h = FLOOR - 0.16

  // ground floor: white box on left, glass living room on right
  add(box(2.0, h, 0.12, fWall, 0), -1.0, g0 + h / 2, -1.36)               // back wall
  add(box(0.12, h, 2.8, fWall, 0), -2.0, g0 + h / 2, 0)                   // left wall
  add(box(1.9, h, 0.1, fWall, 0), -1.05, g0 + h / 2, 1.36)                // front wall left
  add(box(0.8, h * 0.62, 0.04, fWood, 0), -1.05, g0 + h * 0.31, 1.42)    // front door
  add(box(1.96, h, 0.06, fGlass, 0), 1.0, g0 + h / 2, 1.38)               // glass front
  add(box(0.06, h, 2.76, fGlass, 0), 2.0, g0 + h / 2, 0)                  // glass side
  add(box(2.0, h, 0.12, fWall, 0), 1.0, g0 + h / 2, -1.36)
  for (const mx of [0.33, 0.99, 1.66]) add(box(0.04, h, 0.08, fDark, 0), mx, g0 + h / 2, 1.4) // mullions

  // upper floor: cantilevered wood-clad box
  add(box(0.12, h, 2.8, fWall, 0), 2.0, g1 + h / 2, 0)
  add(box(4.0, h, 0.12, fWall, 0), 0, g1 + h / 2, -1.36)
  add(box(0.12, h, 2.8, fWood, 0), -2.0, g1 + h / 2, 0)
  add(box(2.2, h, 0.1, fWood, 0), -0.9, g1 + h / 2, 1.36)                 // wood cladding front
  for (let i = 0; i < 9; i++) add(box(0.03, h, 0.03, fDark, 0), -1.9 + i * 0.25, g1 + h / 2, 1.43) // battens
  add(box(1.75, h, 0.06, fGlass, 0), 1.1, g1 + h / 2, 1.38)               // upper glazing
  add(box(1.9, 0.5, 0.03, fGlass, 0), 1.0, g1 + 0.25, 1.75)               // balcony glass
  add(box(1.9, 0.08, 0.5, fDark, 0), 1.0, g1 - 0.04, 1.6)                 // balcony slab edge
  add(box(4.9, 0.08, 0.04, fAccent, 0), 0, BASE + FLOOR * 2 + 0.13, 1.86) // roof fascia line

  // warm interior glow behind glass
  const glowGeo = new THREE.PlaneGeometry(1.8, h * 0.9)
  const glow1 = new THREE.Mesh(glowGeo, M.glow); glow1.position.set(1.0, g0 + h / 2, 1.2); finish.add(glow1)
  const glow2 = new THREE.Mesh(glowGeo, M.glow); glow2.position.set(1.1, g1 + h / 2, 1.2); glow2.scale.x = 0.95; finish.add(glow2)

  // a couple of simple trees for scale
  const trees = []
  const treeMat = fadeable(M.grass)
  const trunkMat = fadeable(M.wood)
  for (const [tx, tz, s] of [[-3.3, 1.6, 1], [3.3, -1.2, 0.8], [3.0, 2.2, 0.6]]) {
    const t = new THREE.Group()
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.7, 8), trunkMat)
    trunk.position.y = 0.35
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 1), treeMat)
    crown.position.y = 0.95
    crown.castShadow = trunk.castShadow = true
    t.add(trunk, crown)
    t.position.set(tx, 0, tz)
    t.scale.setScalar(0.001)
    t.userData.s = s
    root.add(t)
    trees.push(t)
  }

  // layout
  const resize = () => {
    const w = canvas.clientWidth || 300
    const hgt = canvas.clientHeight || 240
    renderer.setSize(w, hgt, false)
    camera.aspect = w / hgt
    camera.updateProjectionMatrix()
  }
  resize()

  let raf = 0
  let lastStage = -1
  let disposed = false
  const target = new THREE.Vector3(0, 1.0, 0)

  const frame = () => {
    if (disposed) return
    const t = clamp01((performance.now() - start) / duration)

    // stage 1 rebar 0 – .3
    rebar.forEach((r, i) => {
      const k = span(t, 0.0 + (i % 6) * 0.012, 0.28 + (i % 6) * 0.012)
      r.scale.y = Math.max(0.001, k * r.userData.full)
    })
    // stage 2 columns .22 – .5
    cols.forEach((c, i) => {
      const k = span(t, 0.22 + i * 0.02, 0.48 + i * 0.02)
      c.scale.y = Math.max(0.001, k * c.userData.full)
    })
    rebarGroup.visible = t < 0.62
    // stage 3 slabs .42 – .66
    ;[[slab1, 0.42, 0.56], [slab2, 0.52, 0.66]].forEach(([s, a, b]) => {
      const k = clamp01((t - a) / (b - a))
      s.visible = t > a
      s.position.y = s.userData.y + (1 - back(k)) * 2.2
    })
    // stage 4 finishes .62 – .9
    const f = span(t, 0.62, 0.86)
    finishMats.forEach(([m, max]) => { m.opacity = f * max; m.depthWrite = f > 0.95 })
    finish.visible = f > 0
    M.glow.opacity = span(t, 0.82, 1) * 0.85
    trees.forEach((tr, i) => tr.scale.setScalar(Math.max(0.001, back(clamp01((t - 0.7 - i * 0.05) / 0.2)) * tr.userData.s)))

    // camera orbit
    const ang = THREE.MathUtils.lerp(-0.95, 0.42, ease(t))
    const r = THREE.MathUtils.lerp(15, 13, ease(t))
    camera.position.set(Math.sin(ang) * r, THREE.MathUtils.lerp(6.2, 4.4, ease(t)), Math.cos(ang) * r)
    camera.lookAt(target)

    const stage = t < 0.22 ? 0 : t < 0.42 ? 1 : t < 0.62 ? 2 : 3
    if (stage !== lastStage) { lastStage = stage; onStage?.(stage) }

    renderer.render(scene, camera)
    if (t < 1) raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)

  const dispose = () => {
    disposed = true
    cancelAnimationFrame(raf)
    scene.traverse((o) => { if (o.geometry) o.geometry.dispose() })
    Object.values(M).forEach((m) => m.dispose())
    finishMats.forEach(([m]) => m.dispose())
    treeMat.dispose(); trunkMat.dispose()
    envTex.dispose(); pmrem.dispose()
    renderer.dispose()
  }

  return { resize, dispose }
}
