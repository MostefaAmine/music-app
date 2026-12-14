import { useEffect, useMemo, useRef, useState } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

export default function TimelineConnector({ containerRef, points, size }) {
  const pathRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [pathLength, setPathLength] = useState(0)

  const pathData = useMemo(() => {
    if (points.length < 2) return ''
    let d = `M ${points[0].x} ${points[0].y}`
    for (let i = 1; i < points.length; i += 1) {
      const prev = points[i - 1]
      const curr = points[i]
      const dy = curr.y - prev.y
      const cp1x = prev.x
      const cp1y = prev.y + dy * 0.52
      const cp2x = curr.x
      const cp2y = curr.y - dy * 0.52
      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`
    }
    return d
  }, [points])

  useEffect(() => {
    if (!pathRef.current || !pathData) {
      setPathLength(0)
      return
    }
    setPathLength(pathRef.current.getTotalLength())
  }, [pathData])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 80%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  })

  const dashOffset = useTransform(
    smoothProgress,
    [0, 1],
    [pathLength, 0]
  )

  if (!pathData || size.width === 0 || size.height === 0) {
    return null
  }

  return (
    <svg
      aria-hidden="true"
      width={size.width}
      height={size.height}
      viewBox={`0 0 ${size.width} ${size.height}`}
      className="pointer-events-none absolute inset-0 z-0 overflow-visible"
    >
      <defs>
        <linearGradient
          id="vinyl-timeline-grad"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#1DB954" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#1ed760" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#1DB954" stopOpacity="0.85" />
        </linearGradient>
        <filter id="vinyl-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Subtle base guide curve */}
      <path
        d={pathData}
        fill="none"
        stroke="rgba(255, 255, 255, 0.07)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Progressive scroll-drawn glowing curve */}
      <motion.path
        ref={pathRef}
        d={pathData}
        fill="none"
        stroke="url(#vinyl-timeline-grad)"
        strokeWidth="2"
        strokeLinecap="round"
        filter="url(#vinyl-glow)"
        style={{
          strokeDasharray: pathLength || 1,
          strokeDashoffset: shouldReduceMotion ? 0 : dashOffset,
        }}
      />
    </svg>
  )
}
