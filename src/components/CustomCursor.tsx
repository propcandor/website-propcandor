'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mouseX = useRef(0)
  const mouseY = useRef(0)
  const ringX = useRef(0)
  const ringY = useRef(0)
  const trailCount = useRef(0)
  const rafId = useRef<number>(0)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const onMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX
      mouseY.current = e.clientY

      dot.style.left = `${e.clientX}px`
      dot.style.top = `${e.clientY}px`

      // Trail particles
      trailCount.current++
      if (trailCount.current % 3 === 0) {
        const trail = document.createElement('div')
        trail.className = 'cursor-trail'
        trail.style.left = `${e.clientX}px`
        trail.style.top = `${e.clientY}px`
        trail.style.width = '6px'
        trail.style.height = '6px'
        document.body.appendChild(trail)
        setTimeout(() => trail.remove(), 500)
      }
    }

    const animateRing = () => {
      ringX.current += (mouseX.current - ringX.current) * 0.15
      ringY.current += (mouseY.current - ringY.current) * 0.15
      ring.style.left = `${ringX.current}px`
      ring.style.top = `${ringY.current}px`
      rafId.current = requestAnimationFrame(animateRing)
    }
    rafId.current = requestAnimationFrame(animateRing)

    // Magnetic + hover effect on interactive elements
    const addMagneticEffect = () => {
      const targets = document.querySelectorAll<HTMLElement>(
        '.btn, .prop-enq-btn, .hero-search-btn, .filter-btn, .testi-btn, .save-btn, button, a'
      )
      targets.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          dot.classList.add('hover')
          ring.classList.add('hover')
        })
        el.addEventListener('mouseleave', () => {
          el.style.transform = ''
          dot.classList.remove('hover')
          ring.classList.remove('hover')
        })
        el.addEventListener('mousemove', (e: Event) => {
          const ev = e as MouseEvent
          const r = el.getBoundingClientRect()
          const bx = r.left + r.width / 2
          const by = r.top + r.height / 2
          const dx = ev.clientX - bx
          const dy = ev.clientY - by
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 80) {
            el.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`
          }
        })
      })
    }

    document.addEventListener('mousemove', onMouseMove)
    // Delay to let DOM fully render
    const timer = setTimeout(addMagneticEffect, 1000)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(rafId.current)
      clearTimeout(timer)
    }
  }, [])

  return (
    <>
      <div id="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div id="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  )
}
