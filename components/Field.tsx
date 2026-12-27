'use client'

import { useEffect, useRef, useState } from 'react'

const forms = ['Magnetic flux', 'Trefoil', 'Orbit']
const { cos, sin, PI, hypot, atan2 } = Math
type Point = [number, number, number]

function curve(t: number, mode: number): Point {
  if (mode === 1) return [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -sin(3 * t)]
  if (mode === 2) return [2.35 * sin(t), 1.16 * sin(2 * t), 1.1 * cos(t)]
  return [1.85 * cos(t), 1.5 * sin(t), 1.12 * sin(2 * t + 0.55)]
}

function draw(
  ctx: CanvasRenderingContext2D,
  mode: number,
  pitch: number,
  yaw: number,
  dark: boolean
) {
  const { width, height } = ctx.canvas
  const ca = cos(pitch),
    sa = sin(pitch),
    cb = cos(yaw),
    sb = sin(yaw)
  const count = [232, 270, 218][mode]
  const points = Array.from({ length: count }, (_, i) => {
    const t = (2 * PI * i) / count
    const [x, y, z] = curve(t, mode)
    const u = x * cb + z * sb,
      v = z * cb - x * sb
    const radius =
      mode === 0 ? 0.86 + 0.24 * cos(2 * t - 0.8) : mode === 1 ? 0.72 : 0.68 + 0.32 * sin(t * 3)
    return { x: u, y: y * ca - v * sa, z: v * ca + y * sa, radius }
  })
  // Each section is a circle perpendicular to the local tangent, viewed orthographically.
  const rings = points
    .map(({ x, y, z, radius }, i) => {
      const a = points[(i + count - 1) % count],
        b = points[(i + 1) % count]
      const dx = b.x - a.x,
        dy = b.y - a.y,
        dz = b.z - a.z
      const r = (radius * Math.abs(dz)) / hypot(dx, dy, dz)
      const angle = atan2(dy, dx) + PI / 2
      const w = hypot(radius * cos(angle), r * sin(angle)),
        h = hypot(radius * sin(angle), r * cos(angle))
      return { x, y, z, radius, r, angle, w, h }
    })
    .sort((a, b) => a.z - b.z)
  const x0 = Math.min(...rings.map((p) => p.x - p.w)),
    x1 = Math.max(...rings.map((p) => p.x + p.w))
  const y0 = Math.min(...rings.map((p) => p.y - p.h)),
    y1 = Math.max(...rings.map((p) => p.y + p.h))
  const scale = Math.min((width * 0.94) / (x1 - x0), (height * 0.97) / (y1 - y0))
  ctx.clearRect(0, 0, width, height)
  ctx.save()
  ctx.translate((width - (x1 + x0) * scale) / 2, (height - (y1 + y0) * scale) / 2)
  ctx.scale(scale, scale)
  ctx.lineWidth = Math.max(0.85, width / 610) / scale
  for (const ring of rings) {
    const depth = (ring.z - rings[0].z) / (rings[count - 1].z - rings[0].z)
    ctx.beginPath()
    ctx.ellipse(ring.x, ring.y, ring.radius, ring.r, ring.angle, 0, 2 * PI)
    ctx.fillStyle = dark ? 'rgba(12,19,34,0.045)' : 'rgba(250,253,255,0.045)'
    ctx.fill()
    ctx.strokeStyle =
      'hsla(' +
      (199 + depth * 37) +
      ',100%,' +
      (dark ? 68 : 54) +
      '%,' +
      (0.53 + 0.39 * depth) +
      ')'
    ctx.stroke()
  }
  ctx.restore()
}

export default function Field({ en }: { en: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [mode, setMode] = useState(0)
  const [paused, setPaused] = useState(true)
  const rotation = useRef({ pitch: 0.87, yaw: -0.42 })
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setPaused(motion.matches)
    change()
    motion.addEventListener('change', change)
    return () => motion.removeEventListener('change', change)
  }, [])
  useEffect(() => {
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (!surface || !ctx) return
    let frame = 0,
      last = 0,
      visible = false
    let drag: Point | null = null
    const paint = () => {
      draw(
        ctx,
        mode,
        rotation.current.pitch,
        rotation.current.yaw,
        document.documentElement.classList.contains('dark')
      )
    }
    const animate = (time: number) => {
      if (time - last >= 40) {
        if (!drag) rotation.current.yaw += Math.min(time - last, 60) * 0.000105
        last = time
        paint()
      }
      if (visible && !paused) frame = requestAnimationFrame(animate)
    }
    const resize = new ResizeObserver(() => {
      const dpr = Math.min(2.5, window.devicePixelRatio)
      surface.width = surface.clientWidth * dpr
      surface.height = surface.clientHeight * dpr
      paint()
      surface.dataset.ready = 'true'
    })
    const observe = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible && !paused) frame = requestAnimationFrame(animate)
    })
    const theme = new MutationObserver(paint)
    const down = (e: PointerEvent) => {
      if (!e.isPrimary) return
      surface.setPointerCapture(e.pointerId)
      drag = [e.clientX, e.clientY, e.pointerId]
    }
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag[2]) return
      rotation.current.yaw += (e.clientX - drag[0]) * 0.012
      rotation.current.pitch -= (e.clientY - drag[1]) * 0.012
      drag = [e.clientX, e.clientY, e.pointerId]
      paint()
    }
    const end = () => {
      drag = null
    }
    surface.addEventListener('pointerdown', down)
    surface.addEventListener('pointermove', move)
    surface.addEventListener('lostpointercapture', end)
    resize.observe(surface)
    observe.observe(surface)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      theme.disconnect()
      observe.disconnect()
      surface.removeEventListener('pointerdown', down)
      surface.removeEventListener('pointermove', move)
      surface.removeEventListener('lostpointercapture', end)
    }
  }, [mode, paused])
  const change = (dir: number) => {
    const next = (mode + dir + forms.length) % forms.length
    rotation.current = { pitch: [0.87, 0.35, 0.25][next], yaw: [-0.42, 0.1, 0.22][next] }
    setMode(next)
  }
  return (
    <figure className="field">
      <div className="field-graph">
        <canvas
          ref={canvas}
          role="img"
          title={en ? 'Drag to rotate' : '드래그해서 회전하기'}
          aria-label={
            en
              ? 'A wire sculpture. Drag to rotate.'
              : '선으로 그린 입체 조형물. 드래그해서 회전할 수 있습니다.'
          }
        />
      </div>
      <figcaption>
        <span aria-live="polite">
          FIG. 0{mode + 1} <span>/</span> {forms[mode]}
        </span>
        <div>
          <button aria-label={en ? 'Previous shape' : '이전 모양'} onClick={() => change(-1)}>
            <svg viewBox="0 0 20 20">
              <path d="m12 4-6 6 6 6" />
            </svg>
          </button>
          <button
            aria-label={paused ? (en ? 'Play' : '재생') : en ? 'Pause' : '일시 정지'}
            onClick={() => setPaused(!paused)}
          >
            <svg viewBox="0 0 20 20">
              {paused ? (
                <path d="M6 4v12l10-6z" fill="currentColor" />
              ) : (
                <path d="M7 4v12m6-12v12" strokeWidth="2.8" />
              )}
            </svg>
          </button>
          <button aria-label={en ? 'Next shape' : '다음 모양'} onClick={() => change(1)}>
            <svg viewBox="0 0 20 20">
              <path d="m8 4 6 6-6 6" />
            </svg>
          </button>
        </div>
      </figcaption>
    </figure>
  )
}
