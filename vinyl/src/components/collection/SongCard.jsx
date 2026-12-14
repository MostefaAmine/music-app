import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Disc3, GripHorizontal, RotateCw } from 'lucide-react'
import MusicPlayer from '../player/MusicPlayer'

const TILT_SPRING = { stiffness: 180, damping: 24, mass: 0.7 }
const ROTATION_DEGREES_PER_SEC = 360 / 18 // 18 seconds per full 360° rotation
const MAX_OFFSET_X = 120
const MAX_OFFSET_Y = 70

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function isInteractiveTarget(target) {
  if (!(target instanceof Element)) return false
  return Boolean(target.closest('button, input, a, [data-no-card-drag="true"]'))
}

export default function SongCard({
  song,
  index = 0,
  isPlaying = false,
  currentTime = 0,
  duration = 0,
  audioNotice = '',
  isFavorite = false,
  volume = 0.85,
  isMuted = false,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onToggleFavorite,
  onVolumeChange,
  onToggleMute,
}) {
  const cardRef = useRef(null)
  const resumeTimerRef = useRef(null)
  const dragStateRef = useRef({
    mode: null, // 'rotate' | 'move' | null
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    hasMoved: false,
  })

  const shouldReduceMotion = useReducedMotion()
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isMoving, setIsMoving] = useState(false)
  const [autoPaused, setAutoPaused] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(pointer: coarse)')
    const updatePointer = () => setIsTouchDevice(media.matches)
    updatePointer()
    media.addEventListener('change', updatePointer)
    return () => media.removeEventListener('change', updatePointer)
  }, [])

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current)
      }
    }
  }, [])

  // Repositionable offset (kept when user releases)
  const posX = useMotionValue(0)
  const posY = useMotionValue(0)
  const smoothPosX = useSpring(posX, { stiffness: 260, damping: 28 })
  const smoothPosY = useSpring(posY, { stiffness: 260, damping: 28 })

  // Hover cursor-based tilt
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const sheenX = useMotionValue(50)
  const sheenY = useMotionValue(50)

  const hoverTiltX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [6, -6]),
    TILT_SPRING
  )
  const hoverTiltY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-6, 6]),
    TILT_SPRING
  )

  const sheenBackground = useMotionTemplate`radial-gradient(440px circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.08), transparent 70%)`

  // Manual + Automatic 3D rotation
  const cardRotateY = useMotionValue(0)
  const dragRotateX = useMotionValue(0)
  const smoothDragRotateX = useSpring(dragRotateX, {
    stiffness: 220,
    damping: 26,
  })

  const isInteracting = isDragging || autoPaused || isHovered

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || isInteracting) return
    const nextAngle =
      (cardRotateY.get() + (delta / 1000) * ROTATION_DEGREES_PER_SEC) % 360
    cardRotateY.set(nextAngle)
  })

  const scheduleAutoResume = () => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current)
    }
    setAutoPaused(true)
    resumeTimerRef.current = setTimeout(() => {
      setAutoPaused(false)
    }, 1600)
  }

  const handleManualFlip = (event) => {
    event.stopPropagation()
    scheduleAutoResume()
    const current = cardRotateY.get()
    const target = Math.round(current / 180) * 180 + 180
    animate(cardRotateY, target, {
      duration: shouldReduceMotion ? 0.01 : 0.75,
      ease: [0.22, 1, 0.36, 1],
    })
  }

  // Pointer handlers for Drag-to-Rotate & Grab-to-Move
  const beginDrag = (event, mode) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)

    dragStateRef.current = {
      mode,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      hasMoved: false,
    }

    setIsDragging(true)
    setIsMoving(mode === 'move')
    setAutoPaused(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleCardPointerDown = (event) => {
    if (isInteractiveTarget(event.target)) return
    const mode = event.shiftKey ? 'move' : 'rotate'
    beginDrag(event, mode)
  }

  const handleMoveHandlePointerDown = (event) => {
    event.stopPropagation()
    beginDrag(event, 'move')
  }

  const handlePointerMove = (event) => {
    const state = dragStateRef.current
    if (!state.mode) return

    const dx = event.clientX - state.lastX
    const dy = event.clientY - state.lastY
    const totalDist = Math.hypot(
      event.clientX - state.startX,
      event.clientY - state.startY
    )

    if (totalDist > 4) {
      state.hasMoved = true
    }

    state.lastX = event.clientX
    state.lastY = event.clientY

    if (state.mode === 'rotate') {
      cardRotateY.set(cardRotateY.get() + dx * 0.45)
      dragRotateX.set(clamp(dragRotateX.get() - dy * 0.22, -20, 20))
    } else if (state.mode === 'move') {
      posX.set(clamp(posX.get() + dx, -MAX_OFFSET_X, MAX_OFFSET_X))
      posY.set(clamp(posY.get() + dy, -MAX_OFFSET_Y, MAX_OFFSET_Y))
    }
  }

  const handlePointerUp = (event) => {
    const state = dragStateRef.current
    if (!state.mode) return

    const mode = state.mode
    dragStateRef.current.mode = null

    setIsDragging(false)
    setIsMoving(false)

    if (mode === 'rotate') {
      dragRotateX.set(0)
    }

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    scheduleAutoResume()
  }

  const handleMouseMove = (event) => {
    if (shouldReduceMotion || isTouchDevice || isDragging || !cardRef.current)
      return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    mouseX.set(x - 0.5)
    mouseY.set(y - 0.5)
    sheenX.set(x * 100)
    sheenY.set(y * 100)
  }

  const handleMouseEnter = () => {
    if (!isTouchDevice) {
      setIsHovered(true)
    }
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    mouseX.set(0)
    mouseY.set(0)
    sheenX.set(50)
    sheenY.set(50)
  }

  const handleResetPosition = (event) => {
    event.stopPropagation()
    posX.set(0)
    posY.set(0)
  }

  const showControls = isHovered && !isDragging

  // Shared identical face renderer for both front (0deg) and back (180deg)
  const renderFace = (faceSide) => (
    <div
      style={{
        transform:
          faceSide === 'front'
            ? 'rotateY(0deg) translateZ(2px)'
            : 'rotateY(180deg) translateZ(2px)',
      }}
      className={`backface-hidden absolute inset-0 overflow-hidden rounded-2xl border bg-[#0b0b0f] p-4 transition-shadow duration-500 sm:p-5 ${
        isPlaying
          ? 'border-[#1DB954]/45 shadow-[0_36px_80px_-15px_rgba(0,0,0,0.95),0_0_44px_rgba(29,185,84,0.18)]'
          : showControls || isDragging
            ? 'border-[#1DB954]/35 shadow-[0_36px_80px_-15px_rgba(0,0,0,0.95),0_0_40px_rgba(29,185,84,0.12)]'
            : 'border-white/[0.1] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.9)]'
      }`}
    >
      {/* Specular reflection overlay */}
      {!shouldReduceMotion && !isTouchDevice && (
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBackground }}
          className={`pointer-events-none absolute inset-0 z-30 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Framed Artwork Container (~90% of card surface) */}
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#07070a] shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
        <img
          src={song.cover}
          alt={`${song.title} by ${song.artist} artwork`}
          draggable={false}
          className="h-full w-full object-cover object-top"
        />

        {/* Subtle inner edge blur & vignette blending artwork into dark card surface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_32px_12px_#0b0b0f]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0f]/80 via-transparent to-[#0b0b0f]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 backdrop-blur-[1.5px]"
          style={{
            maskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to top, black 0%, transparent 100%)',
          }}
        />

        {/* Top Bar: VINYL mark + Move Handle + Flip Button */}
        <div className="absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-black/45 px-2.5 py-1 text-[10px] font-medium tracking-[0.2em] text-zinc-300 uppercase backdrop-blur-md">
            <Disc3
              className={`h-3 w-3 text-[#1DB954] ${
                isPlaying && !shouldReduceMotion ? 'animate-spin' : ''
              }`}
              style={{ animationDuration: '4s' }}
              aria-hidden="true"
            />
            <span>VINYL</span>
          </span>

          {/* Dedicated Grab & Move Handle */}
          <button
            type="button"
            data-no-card-drag="true"
            onPointerDown={handleMoveHandlePointerDown}
            onDoubleClick={handleResetPosition}
            title="Drag to move card (double-click to reset)"
            aria-label={`Move ${song.title} card`}
            className={`inline-flex items-center gap-1 rounded-full border border-white/[0.1] bg-black/45 px-2.5 py-1 text-[10px] tracking-wider text-zinc-300 backdrop-blur-md transition-colors hover:border-white/25 hover:text-white ${
              isMoving ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <GripHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleManualFlip}
            aria-label={`Flip ${song.title} card`}
            className="rounded-full border border-white/[0.1] bg-black/45 p-2 text-zinc-300 backdrop-blur-md transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Always-Visible Glassmorphic Player Controls */}
        <div className="absolute inset-x-3 bottom-3 z-20 rounded-xl border border-white/[0.14] bg-black/35 px-5 pb-4 pt-4 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md">
          <MusicPlayer
            song={song}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            audioNotice={audioNotice}
            isFavorite={isFavorite}
            volume={volume}
            isMuted={isMuted}
            onTogglePlay={onTogglePlay}
            onPrev={onPrev}
            onNext={onNext}
            onSeek={onSeek}
            onToggleFavorite={onToggleFavorite}
            onVolumeChange={onVolumeChange}
            onToggleMute={onToggleMute}
          />
        </div>
      </div>
    </div>
  )

  return (
    <motion.article
      aria-label={`${song.title} by ${song.artist} interactive 3D player card`}
      style={{
        x: smoothPosX,
        y: smoothPosY,
      }}
      className="relative mx-auto w-full max-w-[440px] select-none sm:max-w-[520px] lg:max-w-[580px] xl:max-w-[620px]"
    >
      {/* Ambient shadow pool beneath the floating card */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-10 left-1/2 h-14 w-4/5 -translate-x-1/2 rounded-full blur-2xl transition-all duration-500 ${
          isPlaying
            ? 'bg-[#1DB954]/25 opacity-95'
            : showControls || isDragging
              ? 'bg-[#1DB954]/15 opacity-90'
              : 'bg-black/70 opacity-75'
        }`}
      />

      {/* Layer 1: Perspective container */}
      <div style={{ perspective: 1500 }} className="w-full">
        {/* Layer 2: Floating vertical motion */}
        <motion.div
          animate={
            shouldReduceMotion || isDragging
              ? undefined
              : {
                  y: [-7, 7, -7],
                }
          }
          transition={
            shouldReduceMotion || isDragging
              ? undefined
              : {
                  duration: 6.5 + (index % 2) * 0.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.6,
                }
          }
        >
          {/* Layer 3: Hover tilt + Pointer drag handlers */}
          <motion.div
            ref={cardRef}
            onPointerDown={handleCardPointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX:
                shouldReduceMotion || isTouchDevice
                  ? smoothDragRotateX
                  : hoverTiltX,
              rotateY: shouldReduceMotion || isTouchDevice ? 0 : hoverTiltY,
              transformStyle: 'preserve-3d',
              touchAction: isDragging ? 'none' : 'pan-y',
            }}
            whileHover={
              shouldReduceMotion || isTouchDevice || isDragging
                ? undefined
                : { scale: 1.015 }
            }
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
            className={`relative h-[550px] w-full sm:h-[640px] lg:h-[700px] xl:h-[730px] ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* Layer 4: 3D Flipper (manual + auto Y-axis rotation & drag X-tilt) */}
            <motion.div
              style={{
                rotateY: cardRotateY,
                rotateX: smoothDragRotateX,
                transformStyle: 'preserve-3d',
              }}
              className="relative h-full w-full"
            >
              {/* Subtle 3D thickness mid-plane */}
              <div
                aria-hidden="true"
                style={{ transform: 'translateZ(-2px)' }}
                className="pointer-events-none absolute inset-0 rounded-2xl border border-white/[0.06] bg-[#07070a]"
              />

              {/* Identical Front & Back Faces */}
              {renderFace('front')}
              {renderFace('back')}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.article>
  )
}
