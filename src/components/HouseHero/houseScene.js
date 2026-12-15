// Real-time 3D model (three.js) of an M.A Structures house, modelled from the
// front elevation in the project's YouTube walkthrough: a wide white two-storey
// home at blue hour with a warm-lit framed first floor, glass balcony with an
// LED edge, round column under a lit canopy, and a compound wall with wooden
// slat gates.
//
// Loaded lazily by House3D. Renders on demand: call update() when scroll or
// pointer progress changes; nothing runs between updates.
//
// Units are metres. x = right, y = up, z = toward the street (camera side).
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const DEG = Math.PI / 180

/* ---------- procedural textures (no image downloads) ---------- */

function canvasTex(w, h, draw, { srgb = true, repeat } = {}) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(repeat[0], repeat[1])
  }
  t.anisotropy = 8
  return t
}

// seeded random so textures are identical on every load
function rng(seed) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

// Lit room seen through glass. `chandelier` adds a crystal light near the ceiling.
function interiorTex(seed, { chandelier = false, warm = true } = {}) {
  const r = rng(seed)
  return canvasTex(512, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h)
    bg.addColorStop(0, warm ? '#fff4dc' : '#f4f1ea')
    bg.addColorStop(0.12, warm ? '#ffe2b0' : '#ece6da')
    bg.addColorStop(0.6, warm ? '#f2c48a' : '#d9cfbf')
    bg.addColorStop(0.85, '#b88a5a')
    bg.addColorStop(1, '#6e4f34')
    g.fillStyle = bg
    g.fillRect(0, 0, w, h)
    // false-ceiling cove
    g.fillStyle = 'rgba(255,250,235,.9)'
    g.fillRect(0, h * 0.06, w, 10)
    for (let i = 0; i < 3; i++) {
      const x = (i + 0.5) * (w / 3) + (r() - 0.5) * 30
      const cone = g.createRadialGradient(x, h * 0.08, 4, x, h * 0.2, 200)
      cone.addColorStop(0, 'rgba(255,252,240,.9)')
      cone.addColorStop(1, 'rgba(255,230,180,0)')
      g.fillStyle = cone
      g.fillRect(x - 200, 0, 400, 320)
    }
    if (chandelier) {
      const cx = w * 0.5, cy = h * 0.3
      const glow = g.createRadialGradient(cx, cy, 6, cx, cy, 170)
      glow.addColorStop(0, 'rgba(255,255,250,1)')
      glow.addColorStop(0.25, 'rgba(255,240,200,.8)')
      glow.addColorStop(1, 'rgba(255,220,160,0)')
      g.fillStyle = glow
      g.fillRect(0, 0, w, h)
      g.strokeStyle = 'rgba(255,255,255,.75)'
      for (let i = 0; i < 26; i++) {
        const x = cx - 60 + r() * 120
        g.lineWidth = 1 + r() * 1.5
        g.beginPath()
        g.moveTo(x, cy - 50)
        g.lineTo(x, cy + 20 + r() * 70)
        g.stroke()
      }
    }
    // a framed picture on the wall
    g.fillStyle = 'rgba(70,60,52,.55)'
    g.fillRect(w * 0.1, h * 0.42, 34, 46)
  })
}

// warm, irregular dry-stacked stone (the cladding under the chandelier window)
function warmStoneTex() {
  const r = rng(31)
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#5a3a22'
    g.fillRect(0, 0, w, h)
    let y = 0
    while (y < h) {
      const rowH = 26 + r() * 30
      let x = -r() * 40
      while (x < w) {
        const sw = 40 + r() * 70
        g.fillStyle = `hsl(${24 + r() * 14}, ${45 + r() * 20}%, ${34 + r() * 18}%)`
        g.fillRect(x + 2, y + 2, sw - 4, rowH - 4)
        g.fillStyle = 'rgba(255,220,170,.10)'
        g.fillRect(x + 2, y + 2, sw - 4, 4)
        x += sw
      }
      y += rowH
    }
  }, { repeat: [1, 1] })
}

// dark slate tiles (black feature strip, roof feature, compound wall panels)
function darkStoneTex(seed = 41) {
  const r = rng(seed)
  return canvasTex(256, 512, (g, w, h) => {
    g.fillStyle = '#121212'
    g.fillRect(0, 0, w, h)
    const s = 64
    for (let y = 0; y < h; y += s / 2) {
      for (let x = 0; x < w; x += s) {
        const l = 9 + r() * 10
        g.fillStyle = `hsl(30, 4%, ${l}%)`
        g.fillRect(x + 1, y + 1, s - 2, s / 2 - 2)
      }
    }
  })
}

// brown textured stone of the right-hand compound wall
function brownStoneTex() {
  const r = rng(53)
  return canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#3a2a20'
    g.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 32) {
      const off = (y / 32) % 2 ? 32 : 0
      for (let x = -64; x < w; x += 64) {
        g.fillStyle = `hsl(${20 + r() * 10}, ${22 + r() * 12}%, ${18 + r() * 10}%)`
        g.fillRect(x + off + 1, y + 1, 62, 30)
      }
    }
  }, { repeat: [3, 1] })
}

function woodSlatTex() {
  const r = rng(61)
  return canvasTex(512, 512, (g, w, h) => {
    for (let y = 0; y < h; y += 32) {
      g.fillStyle = `hsl(${18 + r() * 6}, ${40 + r() * 10}%, ${17 + r() * 7}%)`
      g.fillRect(0, y, w, 30)
      for (let i = 0; i < 6; i++) {
        g.strokeStyle = `rgba(0,0,0,${0.1 + r() * 0.2})`
        g.beginPath()
        const gy = y + r() * 30
        g.moveTo(0, gy)
        g.bezierCurveTo(w * 0.3, gy + (r() - 0.5) * 6, w * 0.6, gy + (r() - 0.5) * 6, w, gy)
        g.stroke()
      }
      g.fillStyle = 'rgba(0,0,0,.65)'
      g.fillRect(0, y + 30, w, 2)
    }
  })
}

function woodTex() {
  const r = rng(7)
  return canvasTex(256, 512, (g, w, h) => {
    for (let x = 0; x < w; x += 32) {
      g.fillStyle = `hsl(${26 + r() * 6}, ${50 + r() * 10}%, ${30 + r() * 8}%)`
      g.fillRect(x, 0, 32, h)
      for (let i = 0; i < 10; i++) {
        g.strokeStyle = `rgba(30,14,6,${0.1 + r() * 0.15})`
        g.beginPath()
        const gx = x + r() * 32
        g.moveTo(gx, 0)
        g.bezierCurveTo(gx + (r() - 0.5) * 6, h * 0.4, gx + (r() - 0.5) * 6, h * 0.7, gx, h)
        g.stroke()
      }
    }
  })
}

// stainless steel ornament inserts on the gates
function ornamentTex() {
  return canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = '#2a2a2a'
    g.fillRect(0, 0, w, h)
    g.strokeStyle = '#e8e6e0'
    g.lineWidth = 7
    g.strokeRect(6, 6, w - 12, h - 12)
    g.lineWidth = 6
    g.lineCap = 'round'
    for (const s of [-1, 1]) {
      g.beginPath()
      g.moveTo(w / 2, h / 2)
      g.bezierCurveTo(w / 2 + s * 30, h * 0.15, w / 2 + s * 80, h * 0.2, w / 2 + s * 70, h / 2)
      g.bezierCurveTo(w / 2 + s * 60, h * 0.75, w / 2 + s * 100, h * 0.85, w / 2 + s * 110, h * 0.55)
      g.stroke()
      g.beginPath()
      g.arc(w / 2 + s * 48, h * 0.62, 10, 0, Math.PI * 2)
      g.stroke()
    }
  })
}

function plasterBump() {
  const r = rng(11)
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#808080'
    g.fillRect(0, 0, w, h)
    for (let i = 0; i < 9000; i++) {
      const v = 112 + r() * 36
      g.fillStyle = `rgb(${v},${v},${v})`
      g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2)
    }
  }, { srgb: false, repeat: [6, 6] })
}

// poured concrete forecourt with soft stains
function concreteTex() {
  const r = rng(71)
  return canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#9d9a94'
    g.fillRect(0, 0, w, h)
    for (let i = 0; i < 160; i++) {
      const x = r() * w, y = r() * h, rad = 20 + r() * 120
      const s = g.createRadialGradient(x, y, 0, x, y, rad)
      const d = r() < 0.5
      s.addColorStop(0, d ? 'rgba(60,55,50,.10)' : 'rgba(255,255,255,.07)')
      s.addColorStop(1, 'rgba(0,0,0,0)')
      g.fillStyle = s
      g.fillRect(x - rad, y - rad, rad * 2, rad * 2)
    }
    g.strokeStyle = 'rgba(40,38,35,.35)'
    g.lineWidth = 2
    for (let x = 0; x <= w; x += 256) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke() }
  }, { repeat: [4, 4] })
}

// radial alpha so the ground dissolves into the painted landscape behind it
function groundAlpha() {
  return canvasTex(512, 512, (g, w, h) => {
    const grd = g.createRadialGradient(w / 2, h * 0.5, w * 0.08, w / 2, h * 0.5, w * 0.5)
    grd.addColorStop(0, '#fff')
    grd.addColorStop(0.3, '#eee')
    grd.addColorStop(0.62, '#555')
    grd.addColorStop(1, '#000')
    g.fillStyle = grd
    g.fillRect(0, 0, w, h)
  }, { srgb: false })
}

// soft additive glow used to fake light bloom around fixtures
function glowTex() {
  return canvasTex(128, 128, (g, w, h) => {
    const grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    grd.addColorStop(0, 'rgba(255,255,255,1)')
    grd.addColorStop(0.2, 'rgba(255,240,210,.55)')
    grd.addColorStop(1, 'rgba(255,220,170,0)')
    g.fillStyle = grd
    g.fillRect(0, 0, w, h)
  })
}

/* ---------- scene ---------- */

export function createHouseScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTex
  scene.environmentIntensity = 0.3

  const camera = new THREE.PerspectiveCamera(28, 1.6, 0.5, 400)

  /* materials */
  const bump = plasterBump()
  const plaster = new THREE.MeshStandardMaterial({ color: 0xf1eee9, roughness: 0.88, bumpMap: bump, bumpScale: 0.5 })
  // recessed walls catch the warm interior light
  const warmWall = new THREE.MeshStandardMaterial({
    color: 0xf6e2be, roughness: 0.9, bumpMap: bump, bumpScale: 0.5, emissive: 0xffbe6a, emissiveIntensity: 0.3,
  })
  const ceiling = new THREE.MeshStandardMaterial({ color: 0xf6ecdc, roughness: 0.85, emissive: 0xffd08a, emissiveIntensity: 0.4 })
  const frame = new THREE.MeshStandardMaterial({ color: 0x141517, roughness: 0.35, metalness: 0.6 })
  const steel = new THREE.MeshStandardMaterial({ color: 0xc9cdd1, roughness: 0.2, metalness: 1 })
  const warmStone = new THREE.MeshStandardMaterial({ map: warmStoneTex(), roughness: 0.85, emissive: 0xff9a4a, emissiveIntensity: 0.08 })
  const darkStone = new THREE.MeshStandardMaterial({ map: darkStoneTex(), roughness: 0.55, metalness: 0.1 })
  const brownStone = new THREE.MeshStandardMaterial({ map: brownStoneTex(), roughness: 0.9 })
  const wood = new THREE.MeshStandardMaterial({ map: woodTex(), roughness: 0.55 })
  const slats = new THREE.MeshStandardMaterial({ map: woodSlatTex(), roughness: 0.5 })
  const ornament = new THREE.MeshStandardMaterial({ map: ornamentTex(), roughness: 0.3, metalness: 0.7 })
  const grass = new THREE.MeshStandardMaterial({ color: 0x2c3a22, roughness: 1 })
  const kerb = new THREE.MeshStandardMaterial({ color: 0x6e6c68, roughness: 0.9 })
  const railGlass = new THREE.MeshPhysicalMaterial({
    color: 0xd7ecf2, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.2, envMapIntensity: 1.6,
  })
  const ledMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xf4f8ff, emissiveIntensity: 4 })
  const lampMat = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xffe3b0, emissiveIntensity: 3 })

  const roomGlass = []
  const glassMat = (seed, opts) => {
    const tex = interiorTex(seed, opts)
    const m = new THREE.MeshPhysicalMaterial({
      color: 0x1b1712, map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.9,
      roughness: 0.06, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.2,
    })
    roomGlass.push(m)
    return m
  }

  const house = new THREE.Group()
  scene.add(house)

  // axis-aligned box from min/max corners
  const box = (x0, x1, y0, y1, z0, z1, mat, { round = 0.03, cast = true, receive = true } = {}) => {
    const w = x1 - x0, h = y1 - y0, d = z1 - z0
    const r = Math.min(round, w / 2.1, h / 2.1, d / 2.1)
    const geo = r > 0.005 ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d)
    const m = new THREE.Mesh(geo, mat)
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
    m.castShadow = cast
    m.receiveShadow = receive
    house.add(m)
    return m
  }
  const column = (x, z, r, y1) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1, 32), plaster)
    m.position.set(x, y1 / 2, z)
    m.castShadow = m.receiveShadow = true
    house.add(m)
  }

  // window/door: glass with a slim frame
  const glazing = (x0, x1, y0, y1, z, mat, mullions = []) => {
    box(x0, x1, y0, y1, z - 0.03, z, mat, { round: 0, cast: false })
    const t = 0.07
    box(x0 - t, x1 + t, y1, y1 + t, z - 0.04, z + 0.04, frame, { round: 0.005 })
    box(x0 - t, x1 + t, y0 - t, y0, z - 0.04, z + 0.04, frame, { round: 0.005 })
    box(x0 - t, x0, y0, y1, z - 0.04, z + 0.04, frame, { round: 0.005 })
    box(x1, x1 + t, y0, y1, z - 0.04, z + 0.04, frame, { round: 0.005 })
    for (const mx of mullions) box(mx - 0.03, mx + 0.03, y0, y1, z - 0.04, z + 0.03, frame, { round: 0.005 })
  }

  /* ===== main house ===== */

  // stair tower (left), rising above the roof
  box(-9.8, -7.7, 0, 10.0, -7, 1.0, plaster)
  box(-9.6, -9.45, 4.2, 9.4, 1.0, 1.04, frame, { round: 0 }) // slim dark reveal

  // ground floor: recessed, warm-lit facade
  box(-7.7, 7.6, 0, 3.75, -7, -1.0, warmWall)
  glazing(-3.0, -1.1, 0.15, 3.0, -0.97, glassMat(5), [-2.05]) // main door with glass
  box(-3.25, -0.85, 0.15, 3.25, -1.02, -0.95, wood, { round: 0.01 }) // door surround
  glazing(-0.2, 0.9, 1.1, 2.7, -0.97, glassMat(6, { warm: true }), [0.35])
  glazing(2.4, 3.5, 1.1, 2.7, -0.97, glassMat(7), [2.95])
  glazing(4.3, 4.85, 1.1, 2.7, -0.97, glassMat(8))
  box(-7.7, 7.6, 3.6, 3.75, -1.0, -0.6, ceiling, { round: 0 })

  // first floor body (back wall of the framed recess)
  box(-7.7, 6.2, 3.75, 7.2, -7, -0.6, warmWall)
  // chandelier window over warm stone cladding
  glazing(-6.8, -4.0, 5.25, 7.0, -0.56, glassMat(9, { chandelier: true }), [-5.4])
  box(-7.0, -4.1, 3.78, 5.15, -0.6, -0.5, warmStone, { round: 0.01 })
  // small wooden window and black stone feature strip with a wall light
  glazing(-3.4, -2.55, 5.05, 6.25, -0.56, glassMat(10, { warm: true }), [-2.97])
  box(-3.5, -2.45, 4.95, 6.35, -0.62, -0.5, wood, { round: 0.01 })
  box(-2.4, -1.07, 4.4, 7.2, -0.6, -0.3, darkStone, { round: 0.01 })
  box(-1.85, -1.62, 5.6, 5.82, -0.3, -0.2, lampMat, { round: 0.02, cast: false })
  // terrace back wall on the right (open, lit)
  glazing(0.6, 2.4, 4.8, 6.9, -0.56, glassMat(11), [1.5])

  // white portal frame around the first floor + projecting top canopy
  box(-7.7, -7.0, 3.5, 7.8, -0.6, 1.8, plaster) // left post
  box(-7.7, 7.3, 7.2, 7.8, -0.6, 2.6, plaster) // top band / canopy
  box(-7.7, 7.3, 7.17, 7.2, -0.6, 2.6, ceiling, { round: 0 }) // lit soffit
  box(-7.7, -4.2, 3.5, 3.75, -0.6, 1.8, plaster) // left sill
  box(-7.7, 2.7, 7.8, 8.6, -1.8, 1.8, plaster) // parapet block
  box(2.7, 6.2, 7.8, 8.3, -3.5, -1.0, plaster) // set-back parapet
  box(-2.4, -1.07, 7.8, 9.1, -1.2, 0.1, darkStone, { round: 0.01 }) // black roof feature

  // balcony: thick slab with an LED edge and a frameless glass railing
  box(-4.2, 7.95, 3.75, 4.65, -0.6, 3.0, plaster)
  box(-4.12, 7.87, 3.98, 4.06, 3.0, 3.04, ledMat, { round: 0, cast: false })
  box(-4.15, 7.9, 4.65, 5.55, 2.84, 2.9, railGlass, { cast: false })
  box(7.86, 7.92, 4.65, 5.55, -0.6, 2.9, railGlass, { cast: false })
  box(-4.17, 7.94, 5.55, 5.6, 2.82, 2.92, steel, { round: 0.02 })
  for (let x = -4.1; x <= 7.9; x += 1.5) box(x - 0.03, x + 0.03, 4.6, 5.55, 2.9, 2.94, steel, { round: 0.01 })

  // round columns
  column(4.95, 2.25, 0.27, 7.2)
  column(7.3, 2.4, 0.24, 3.75)

  /* ===== compound wall and gates (front, z ≈ 7) ===== */
  const W0 = 6.75, W1 = 7.0
  box(-10.7, 12.0, 0, 0.25, W0 - 0.05, W1 + 0.05, kerb, { round: 0.01 })
  box(-10.7, -2.6, 0.25, 2.3, W0, W1, plaster) // left white wall
  box(-7.9, -5.4, 0.35, 2.2, W1, W1 + 0.05, darkStone, { round: 0.005 })
  box(-5.3, -4.3, 1.3, 1.6, W1 - 0.05, W1 + 0.01, frame, { round: 0 }) // slot
  box(-9.4, -9.2, 0.25, 2.3, W1, W1 + 0.02, frame, { round: 0 })
  box(-10.7, -2.6, 0, 0.35, W1, W1 + 0.6, grass, { round: 0.02 }) // planter strip

  const gate = (x0, x1, panels) => {
    box(x0, x1, 0.15, 2.1, W0 + 0.05, W0 + 0.15, slats, { round: 0.005 })
    box(x0, x1, 2.05, 2.12, W0 + 0.03, W0 + 0.17, steel, { round: 0.01 })
    box(x0, x1, 0.12, 0.18, W0 + 0.03, W0 + 0.17, steel, { round: 0.01 })
    box(x0, x0 + 0.06, 0.12, 2.12, W0 + 0.03, W0 + 0.17, steel, { round: 0.01 })
    box(x1 - 0.06, x1, 0.12, 2.12, W0 + 0.03, W0 + 0.17, steel, { round: 0.01 })
    for (const cx of panels) box(cx - 0.35, cx + 0.35, 0.95, 1.3, W0 + 0.15, W0 + 0.18, ornament, { round: 0 })
  }
  gate(-2.6, -1.2, [-1.9]) // wicket gate
  box(-1.2, -0.5, 0, 2.4, W0 - 0.1, W1 + 0.1, plaster) // pier
  gate(-0.5, 1.8, [0.65])
  gate(1.85, 4.15, [3.0])
  box(4.15, 4.55, 0, 2.4, W0 - 0.1, W1 + 0.1, plaster)
  box(5.4, 5.7, 0, 2.4, W0 - 0.1, W1 + 0.1, plaster)
  // right wall: brown stone in a white frame, with a wooden side door
  box(5.7, 12.0, 0.25, 2.3, W0, W1, brownStone)
  box(5.7, 12.0, 2.2, 2.35, W0 - 0.02, W1 + 0.04, plaster, { round: 0.01 })
  box(5.85, 6.95, 0.25, 2.15, W1, W1 + 0.04, slats, { round: 0.005 })
  box(9.5, 10.6, 1.25, 1.75, W1, W1 + 0.12, plaster, { round: 0.02 }) // meter box
  // pier lamps
  for (const x of [-0.85, 4.35, 5.55]) box(x - 0.08, x + 0.08, 2.4, 2.55, W1 - 0.05, W1 + 0.05, lampMat, { round: 0.02, cast: false })

  /* ===== ground ===== */
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 60),
    new THREE.MeshStandardMaterial({ map: concreteTex(), color: 0x8f8b86, alphaMap: groundAlpha(), transparent: true, roughness: 0.95 })
  )
  ground.rotation.x = -Math.PI / 2
  ground.position.set(1, 0, 6)
  ground.receiveShadow = true
  house.add(ground)

  /* ===== downlights + glow ===== */
  const discMat = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xfff3dc, emissiveIntensity: 4 })
  const disc = new THREE.CircleGeometry(0.08, 20)
  const glowMat = new THREE.SpriteMaterial({
    map: glowTex(), color: 0xffe2b0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.55,
  })
  const glows = []
  const glowAt = (x, y, z, s, opacity = 0.55) => {
    const sp = new THREE.Sprite(glowMat.clone())
    sp.material.opacity = opacity
    sp.userData.base = opacity
    sp.position.set(x, y, z)
    sp.scale.set(s, s, 1)
    house.add(sp)
    glows.push(sp)
  }
  const downlight = (x, y, z) => {
    const m = new THREE.Mesh(disc, discMat)
    m.rotation.x = Math.PI / 2
    m.position.set(x, y - 0.01, z)
    house.add(m)
    glowAt(x, y - 0.12, z, 0.75, 0.45)
  }
  for (let x = -6.8; x <= 7.0; x += 1.15) downlight(x, 7.17, 2.1) // canopy edge row
  for (let x = -3.6; x <= 7.4; x += 1.4) { downlight(x, 3.75, 2.3); downlight(x, 3.75, 0.6) } // under balcony
  glowAt(-1.73, 5.71, -0.1, 1.4, 0.7) // wall light on the black stone
  glowAt(-5.4, 6.4, -0.4, 2.4, 0.5) // chandelier bloom
  for (const x of [-0.85, 4.35, 5.55]) glowAt(x, 2.48, W1 + 0.1, 0.9, 0.6)
  // LED edge bloom
  const ledGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(12.6, 0.7),
    new THREE.MeshBasicMaterial({ map: glowTex(), color: 0xeef4ff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.5 })
  )
  ledGlow.position.set(1.87, 4.02, 3.06)
  ledGlow.scale.y = 0.6
  house.add(ledGlow)

  /* ===== lighting: blue hour + warm practicals ===== */
  scene.add(new THREE.HemisphereLight(0x93a6d6, 0x3b3530, 1.05))

  const sky = new THREE.DirectionalLight(0xaebde4, 0.9)
  sky.position.set(14, 22, 24)
  sky.castShadow = true
  sky.shadow.mapSize.set(2048, 2048)
  const sc = sky.shadow.camera
  sc.left = -18; sc.right = 18; sc.top = 16; sc.bottom = -10; sc.near = 1; sc.far = 90
  sky.shadow.bias = -0.0004
  sky.shadow.normalBias = 0.03
  sky.shadow.radius = 6
  scene.add(sky)

  const practicals = []
  const point = (x, y, z, intensity, distance) => {
    const l = new THREE.PointLight(0xffc98a, intensity, distance, 2)
    l.position.set(x, y, z)
    l.userData.base = intensity
    house.add(l)
    practicals.push(l)
  }
  point(-1.5, 3.2, 1.0, 14, 9) // under the balcony
  point(3.5, 3.2, 1.2, 14, 9)
  point(-5.4, 6.0, 0.8, 10, 6) // chandelier spill
  point(1.8, 3.4, 4.2, 6, 8) // LED edge wash on the forecourt
  point(1.5, 2.6, 8.0, 5, 7) // gate lamps

  const wash = (x, z, tx) => {
    const s = new THREE.SpotLight(0xffd29a, 55, 8, 0.5, 0.75, 2)
    s.position.set(x, 7.12, z)
    s.target.position.set(tx, 3.9, -0.6)
    s.userData.base = 55
    house.add(s, s.target)
    practicals.push(s)
  }
  wash(-5.5, 0.6, -5.5)
  wash(-1.7, 0.6, -1.73)
  wash(1.5, 0.8, 1.5)
  wash(4.0, 0.9, 4.0)

  /* ===== camera rig ===== */
  const target = new THREE.Vector3(0.6, 3.3, 1)
  const state = { b0: 0, g: 0, mx: 0, my: 0 }
  let width = 0, dirty = true, disposed = false

  const place = () => {
    const yaw = (-17 + state.b0 * 10 + state.mx * 4) * DEG
    const pitch = (3.5 + state.my * -1.5) * DEG
    const dist = 40 * (1 - state.g * 0.18)
    camera.position.set(
      target.x + Math.sin(yaw) * Math.cos(pitch) * dist,
      2.2 + Math.sin(pitch) * dist,
      target.z + Math.cos(yaw) * Math.cos(pitch) * dist
    )
    camera.lookAt(target)
    // lights come up as the scene settles into blue hour
    const k = 0.65 + state.b0 * 0.55
    for (const m of roomGlass) m.emissiveIntensity = 0.75 + state.b0 * 0.6
    for (const l of practicals) l.intensity = l.userData.base * k
    for (const sp of glows) sp.material.opacity = sp.userData.base * k
  }

  const render = () => {
    if (disposed || !width) return
    place()
    renderer.render(scene, camera)
    dirty = false
  }

  return {
    resize(w, h) {
      if (!w || !h) return
      width = w
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      // keep the whole frontage in frame on narrow layouts
      camera.fov = w / h < 1.2 ? 46 : 30
      camera.updateProjectionMatrix()
      render()
    },
    update(next) {
      let changed = false
      for (const k in next) {
        if (Math.abs((state[k] ?? 0) - next[k]) > 0.0005) { state[k] = next[k]; changed = true }
      }
      // once the house has faded out behind the gate, stop rendering
      if ((changed || dirty) && state.g < 0.995) render()
    },
    dispose() {
      disposed = true
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []
        for (const m of mats) {
          for (const k of ['map', 'emissiveMap', 'bumpMap', 'alphaMap']) m[k]?.dispose()
          m.dispose()
        }
      })
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
    },
  }
}
