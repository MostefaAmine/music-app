import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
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
    filter: 'grayscale(100%) contrast(1.2)',
  },
  {
    id: 'h-2',
    songId: 3,
    title: 'From The Start',
    artist: 'Laufey',
    cover: fromTheStartCover,
    filter: 'grayscale(100%) contrast(1.1) brightness(0.9)',
  },
  {
    id: 'h-3',
    songId: 2,
    title: 'Khalik M3aya',
    artist: 'Amr Diab',
    cover: khalikM3ayaCover,
    filter: 'contrast(1.08) saturate(0.85)',
  },
  {
    id: 'h-4',
    songId: 3,
    title: 'From The Start',
    artist: 'Laufey',
    cover: fromTheStartCover,
    filter: 'saturate(1.12) contrast(1.04)',
  },
  {
    id: 'h-5',
    songId: 1,
    title: 'We Malo',
    artist: 'Amr Diab',
    cover: weMaloCover,
    filter: 'saturate(1.1) brightness(0.95)',
  },
  {
    id: 'h-6',
    songId: 2,
    title: 'Khalik M3aya',
    artist: 'Amr Diab',
    cover: khalikM3ayaCover,
    filter: 'sepia(0.22) contrast(1.08)',
  },
  {
    id: 'h-7',
    songId: 3,
    title: 'From The Start',
    artist: 'Laufey',
    cover: fromTheStartCover,
    filter: 'contrast(1.1) saturate(1.2)',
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

  const [activeIndex, setActiveIndex] = useState(3)
  const [isPaused, setIsPaused] = useState(false)
  const [containerWidth, setContainerWidth] = useState(1100)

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

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return
    const timer = setInterval(goNext, 3400)
    return () => clearInterval(timer)
  }, [goNext, isPaused, shouldReduceMotion])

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

  // Scalable horizontal spacing & perspective depth based on container width
  const stepX = Math.min(185, Math.max(95, containerWidth * 0.145))
  const visibleRange = containerWidth < 640 ? 2 : 3

  return (
    <div className="relative mx-auto mt-12 w-full max-w-7xl select-none sm:mt-16">
      <div
        ref={containerRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured VINYL showcase"
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative flex h-[290px] w-full items-center justify-center overflow-hidden focus-visible:outline-none sm:h-[360px] lg:h-[400px]"
        style={{ perspective: 1350, touchAction: 'pan-y' }}
      >
        {/* Ambient #1DB954 green spotlight behind center card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1DB954]/20 blur-[100px]"
        />

        {/* Concave 3D Arc of Cards */}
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

            const translateX = d * stepX
            const translateZ = absD * absD * 22 - 40
            const rotateY = d * -14
            const scale = 0.85 + absD * 0.085
            const opacity = absD > visibleRange ? 0 : 1 - absD * 0.15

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
                animate={{
                  x: translateX,
                  z: translateZ,
                  rotateY,
                  scale,
                  opacity,
                }}
                whileHover={
                  shouldReduceMotion || absD > visibleRange
                    ? undefined
                    : {
                        y: -14,
                        scale: scale * 1.06,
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
                        stiffness: 170,
                        damping: 26,
                        mass: 0.9,
                      }
                }
                style={{
                  zIndex: 40 - absD * 5,
                  transformStyle: 'preserve-3d',
                  pointerEvents: absD > visibleRange ? 'none' : 'auto',
                }}
                className={`group absolute h-[215px] w-[148px] cursor-pointer overflow-hidden rounded-xl border bg-[#0b0b0f] shadow-[0_24px_60px_rgba(0,0,0,0.9)] sm:h-[265px] sm:w-[184px] lg:h-[300px] lg:w-[210px] ${
                  isCenter
                    ? 'border-[#1DB954]/55 shadow-[0_0_44px_rgba(29,185,84,0.24)]'
                    : 'border-white/[0.12] hover:border-white/30'
                }`}
              >
                <img
                  src={card.cover}
                  alt={`${card.title} by ${card.artist}`}
                  style={{ filter: card.filter }}
                  draggable={false}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Subtle dark gradient at bottom for legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20"
                />

                {/* Center Card Vertical Green Laser Beam + Play Trigger */}
                {isCenter && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#1DB954] to-transparent opacity-90 shadow-[0_0_18px_#1DB954]"
                    />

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
                      className={`absolute left-1/2 top-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 hover:scale-110 ${
                        isCardPlaying
                          ? 'border-[#1DB954] bg-[#1DB954] text-black opacity-100 shadow-[0_0_24px_rgba(29,185,84,0.6)]'
                          : 'border-white/30 bg-black/55 text-white opacity-90 hover:border-[#1DB954] hover:bg-[#1DB954] hover:text-black sm:opacity-0 sm:group-hover:opacity-100'
                      }`}
                    >
                      {isCardPlaying ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </button>
                  </>
                )}

                {/* Center Card Track Caption */}
                {isCenter && (
                  <div className="pointer-events-none absolute inset-x-3 bottom-3 text-left">
                    <p className="truncate text-xs font-semibold text-white">
                      {card.title}
                    </p>
                    <p className="truncate text-[10px] text-zinc-400">
                      {card.artist}
                    </p>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Left & Right edge fade into #050507 background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-50 w-12 bg-gradient-to-r from-[#050507] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-50 w-12 bg-gradient-to-l from-[#050507] to-transparent sm:w-28"
        />
      </div>

      {/* Interactive Controls: Prev / Dots / Next */}
      <div className="mt-4 flex items-center justify-center gap-4">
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
      </div>
    </div>
  )
}
