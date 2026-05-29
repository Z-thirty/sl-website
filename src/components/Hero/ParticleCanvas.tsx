import { useEffect, useRef } from 'react'
import { useTheme } from '../../context/ThemeContext'

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    // Set canvas size to parent element size
    const resize = () => {
      const parent = canvas.parentElement
      if (parent) {
        canvas.width = parent.clientWidth
        canvas.height = parent.clientHeight
      }
    }
    resize()

    // Particle configuration
    const isMobile = window.innerWidth < 768
    const particleCount = isMobile ? 30 : 80
    const connectionDistance = isMobile ? 80 : 120
    const mouseDistance = 150

    // Colors based on theme
    const particleColor = theme === 'dark' ? 'rgba(34, 211, 238, 1)' : 'rgba(51, 65, 85, 1)'
    const lineColor = theme === 'dark' ? 'rgba(34, 211, 238, 0.5)' : 'rgba(51, 65, 85, 0.5)'

    // Canvas dimensions
    let canvasWidth = canvas.width
    let canvasHeight = canvas.height

    // Particle class
    class Particle {
      x: number
      y: number
      vx: number
      vy: number

      constructor() {
        this.x = Math.random() * canvasWidth
        this.y = Math.random() * canvasHeight
        const speed = isMobile ? 0.3 : 0.5
        this.vx = (Math.random() - 0.5) * speed
        this.vy = (Math.random() - 0.5) * speed
      }

      update() {
        this.x += this.vx
        this.y += this.vy

        // Bounce off edges
        if (this.x < 0 || this.x > canvasWidth) this.vx *= -1
        if (this.y < 0 || this.y > canvasHeight) this.vy *= -1
      }

      draw(context: CanvasRenderingContext2D) {
        context.fillStyle = particleColor
        context.beginPath()
        context.arc(this.x, this.y, 2, 0, Math.PI * 2)
        context.fill()
      }
    }

    // Create particles
    const particles: Particle[] = []
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    // Mouse tracking
    let mouseX = 0
    let mouseY = 0
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove)
    }

    // Animation loop
    let animationId: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      particles.forEach(particle => {
        particle.update()
        particle.draw(ctx)

        // Mouse interaction (attract)
        if (!isMobile) {
          const dx = mouseX - particle.x
          const dy = mouseY - particle.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < mouseDistance) {
            particle.x += dx * 0.01
            particle.y += dy * 0.01
          }
        }
      })

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < connectionDistance) {
            ctx.strokeStyle = lineColor
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    // Debounced resize handler
    let resizeTimeout: number
    const handleResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = window.setTimeout(() => {
        resize()
        canvasWidth = canvas.width
        canvasHeight = canvas.height
      }, 100)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
      if (!isMobile) {
        window.removeEventListener('mousemove', handleMouseMove)
      }
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  )
}
