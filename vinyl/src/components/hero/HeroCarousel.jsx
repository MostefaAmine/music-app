import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Disc3, Pause, Play } from 'lucide-react'
import weMaloCover from '../../assets/Amr Diab.jpeg'
import khalikM3ayaCover from '../../assets/_ (10).jpeg'
import fromTheStartCover from '../../assets/Laufey from the start.jpeg'

const HERO_CARDS = [
  {
    id: 'h-1',
    songId: 1,
    title: 'We Malo',
    artist: 'Amr Diab',
    cover: weMaloCover,
  },
  {
    id: 'h-2',
    songId: 3,
    title: 'From The Start',
    artist: 'Laufey',
    cover: fromTheStartCover,
  },
  {
    id: 'h-3',
    songId: 2,
    title: 'Khalik M3aya',
    artist: 'Amr Diab',
    cover: khalikM3ayaCover,
  },
  {
    id: 'h-4',
    songId: 3,
    title: 'From The Start',
    artist: 'Laufey',
    cover: fromTheStartCover,
  },
  {
    id: 'h-5',
    songId: 1,
    title: 'We Malo',
    artist: 'Amr Diab',
    cover: weMaloCover,
  },
  {
    id: 'h-6',
    songId: 2,
    title: 'Khalik M3aya',
    artist: 'Amr Diab',
    cover: khalikM3ayaCover,
  },
]

function getWrappedOffset(index, activeIndex, total) {
  let diff = index - activeIndex
  const half = Math.floor(total / 2)
  if (diff > half) diff -= total
  if (diff < -half) diff += total
  return diff
}

export default function HeroCarousel({
  activeSongId,
  isPlaying,
  onTogglePlay,
}) {
  const containerRef = useRef(null)
  const dragStartXRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const [activeIndex, setActiveIndex] = useState(1)
  const [containerWidth, setContainerWidth] = useState(1280)
  const [hasEntered, setHasEntered] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setHasEntered(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_CARDS.length)
  }, [])

  const goPrev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_CARDS.length) % HERO_CARDS.length
    )
  }, [])

  useEffect(() => {
    if (!containerRef.current) return
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.getBoundingClientRect().width)
      }
    }
    updateWidth()
    const observer = new ResizeObserver(updateWidth)
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  const handlePointerDown = (e) => {
    if (e.target instanceof Element && e.target.closest('button')) return
    dragStartXRef.current = e.clientX
  }

  const handlePointerUp = (e) => {
    if (dragStartXRef.current === null) return
    const dx = e.clientX - dragStartXRef.current
    dragStartXRef.current = null
    if (dx > 40) {
      goPrev()
    } else if (dx < -40) {
      goNext()
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goNext()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goPrev()
    }
  }

  // Scalable non-overlapping spacing based on viewport width
  const stepX = Math.min(255, Math.max(135, containerWidth * 0.19))
  const visibleRange = containerWidth < 640 ? 1 : 2

  return (
    <div className="relative mt-12 w-full select-none sm:mt-16">
      <div
        ref={containerRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured VINYL showcase"
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative flex h-[380px] w-full items-center justify-center overflow-x-clip overflow-y-visible focus-visible:outline-none sm:h-[430px] lg:h-[470px]"
        style={{ perspective: 1400, touchAction: 'pan-y' }}
      >
        {/* Ambient #1DB954 green spotlight behind center card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1DB954]/20 blur-[110px]"
        />

        {/* 3D Coverflow Stage */}
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {HERO_CARDS.map((card, index) => {
            const d = getWrappedOffset(index, activeIndex, HERO_CARDS.length)
            const absD = Math.abs(d)
            const isCenter = d === 0
            const isCardPlaying =
              isCenter && activeSongId === card.songId && isPlaying

            // Center card is largest & sharpest; flanking cards step down cleanly
            const translateX = d * stepX
            const translateZ = -absD * 70
            const rotateY = d * -15
            const scale = isCenter ? 1.04 : Math.max(0.68, 1 - absD * 0.16)
            const opacity = absD > visibleRange ? 0 : 1 - absD * 0.24
            const brightness = isCenter ? 1 : Math.max(0.45, 1 - absD * 0.26)

            return (
              <motion.div
                key={card.id}
                onClick={() => {
                  if (isCenter) {
                    onTogglePlay?.(card.songId)
                  } else {
                    setActiveIndex(index)
                  }
                }}
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        x: 0,
                        y: 44,
                        z: -160,
                        rotateY: 0,
                        scale: 0.78,
                        opacity: 0,
                      }
                }
                animate={{
                  x: translateX,
                  y: 0,
                  z: translateZ,
                  rotateY,
                  scale,
                  opacity,
                }}
                whileHover={
                  shouldReduceMotion || absD > visibleRange
                    ? undefined
                    : {
                        y: -12,
                        scale: scale * 1.04,
                        transition: {
                          type: 'spring',
                          stiffness: 320,
                          damping: 22,
                        },
                      }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.01 }
                    : {
                        type: 'spring',
                        stiffness: 165,
                        damping: 25,
                        mass: 0.9,
                        delay: hasEntered ? 0 : 0.28 + absD * 0.08,
                      }
                }
                style={{
                  zIndex: 50 - absD * 10,
                  transformStyle: 'preserve-3d',
                  pointerEvents: absD > visibleRange ? 'none' : 'auto',
                  filter: `brightness(${brightness})`,
                }}
                className={`group absolute h-[290px] w-[205px] cursor-pointer overflow-hidden rounded-2xl bg-[#0b0b0f] ring-1 ring-inset transition-shadow duration-300 sm:h-[335px] sm:w-[235px] lg:h-[370px] lg:w-[260px] ${
                  isCenter
                    ? 'ring-[#1DB954]/50 shadow-[0_30px_80px_rgba(0,0,0,0.95),0_0_50px_rgba(29,185,84,0.22)]'
                    : 'ring-white/[0.14] shadow-[0_24px_60px_rgba(0,0,0,0.9)] hover:ring-white/30'
                }`}
              >
                <img
                  src={card.cover}
                  alt={`${card.title} by ${card.artist}`}
                  draggable={false}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Smooth dark vignette for editorial depth & text legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/35"
                />

                {/* Top-left subtle VINYL pill */}
                <div className="pointer-events-none absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/45 px-2.5 py-1 text-[9px] font-semibold tracking-[0.2em] text-zinc-200 uppercase backdrop-blur-md">
                  <Disc3
                    className={`h-2.5 w-2.5 ${
                      isCardPlaying
                        ? 'animate-spin text-[#1DB954]'
                        : 'text-[#1DB954]'
                    }`}
                    style={{ animationDuration: '4s' }}
                    aria-hidden="true"
                  />
                  <span>VINYL</span>
                </div>

                {/* Center Play/Pause button on focal card */}
                {isCenter && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onTogglePlay?.(card.songId)
                    }}
                    aria-label={
                      isCardPlaying
                        ? `Pause ${card.title}`
                        : `Play ${card.title}`
                    }
                    className={`absolute left-1/2 top-1/2 z-10 flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 hover:scale-110 ${
                      isCardPlaying
                        ? 'border-[#1DB954] bg-[#1DB954] text-black shadow-[0_0_28px_rgba(29,185,84,0.65)]'
                        : 'border-white/30 bg-black/50 text-white hover:border-[#1DB954] hover:bg-[#1DB954] hover:text-black'
                    }`}
                  >
                    {isCardPlaying ? (
                      <Pause className="h-5 w-5 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    )}
                  </button>
                )}

                {/* Bottom Track Metadata */}
                <div className="pointer-events-none absolute inset-x-4 bottom-4 text-left">
                  <p className="truncate text-sm font-semibold tracking-tight text-white">
                    {card.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-zinc-400">
                    {card.artist}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Left & Right edge fade into #050507 background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-50 w-16 bg-gradient-to-r from-[#050507] to-transparent sm:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-50 w-16 bg-gradient-to-l from-[#050507] to-transparent sm:w-36"
        />
      </div>

      {/* Interactive Controls: Prev / Dots / Next */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
        className="mt-2 flex items-center justify-center gap-4"
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous showcase card"
          className="rounded-full border border-white/[0.1] bg-white/[0.03] p-1.5 text-zinc-400 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-1.5" role="tablist">
          {HERO_CARDS.map((card, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Select ${card.title}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-5 bg-[#1DB954] shadow-[0_0_8px_rgba(29,185,84,0.8)]'
                    : 'w-1.5 bg-white/20 hover:bg-white/40'
                }`}
              />
            )
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next showcase card"
          className="rounded-full border border-white/[0.1] bg-white/[0.03] p-1.5 text-zinc-400 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </motion.div>
    </div>
  )
}
