import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import CompactPlayer from '../player/CompactPlayer'
import SongCard from './SongCard'
import TimelineConnector from './TimelineConnector'

function TimelineSlot({
  song,
  index,
  isPlaying,
  currentTime,
  duration,
  audioNotice,
  isFavorite,
  volume,
  isMuted,
  isLooping,
  isShuffled,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onToggleFavorite,
  onVolumeChange,
  onToggleMute,
  onToggleLoop,
  onToggleShuffle,
  onOpenSongPage,
  registerNodeRef,
}) {
  const slotRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(slotRef, { once: true, amount: 0.2 })
  const isCardLeft = index % 2 === 0
  const trackLabel = String(index + 1).padStart(2, '0')

  const primaryGlow = song.palette?.primary ?? 'rgba(59, 130, 246, 0.28)'
  const secondaryGlow = song.palette?.secondary ?? 'rgba(99, 102, 241, 0.18)'

  return (
    <div
      ref={slotRef}
      className={`relative z-10 grid w-full grid-cols-1 items-center gap-16 py-6 lg:gap-28 xl:gap-36 ${
        isCardLeft
          ? 'lg:grid-cols-[1.05fr_0.95fr]'
          : 'lg:grid-cols-[0.95fr_1.05fr]'
      }`}
    >
      {/* Spotify-inspired Dynamic Color Grading Backdrop (blooms on scroll) */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={
          isInView || shouldReduceMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.92 }
        }
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="pointer-events-none absolute -inset-x-12 -inset-y-16 -z-10 overflow-hidden sm:-inset-x-24 sm:-inset-y-24"
        style={{
          maskImage:
            'radial-gradient(ellipse 75% 70% at 50% 50%, black 25%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 70% at 50% 50%, black 25%, transparent 80%)',
        }}
      >
        {/* Primary artwork-derived glow centered behind the card */}
        <div
          className={`absolute top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full blur-[120px] sm:h-[580px] sm:w-[580px] ${
            isCardLeft
              ? 'left-[5%] lg:left-[10%]'
              : 'right-[5%] lg:right-[10%]'
          }`}
          style={{ background: primaryGlow }}
        />

        {/* Secondary warm/ambient undertone spreading across the composition */}
        <div
          className={`absolute top-1/2 h-[340px] w-[480px] -translate-y-1/2 rounded-full blur-[130px] ${
            isCardLeft ? 'right-[8%]' : 'left-[8%]'
          }`}
          style={{ background: secondaryGlow }}
        />
      </motion.div>

      {/* LARGE 3D CARD COLUMN (Left for Song 01, Right for Song 02) */}
      <div
        className={`relative flex w-full justify-center ${
          isCardLeft ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="relative w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[580px] xl:max-w-[620px]">
          {/* Connection node anchored to the card's inner-facing edge */}
          <div
            ref={(el) => registerNodeRef(index, el)}
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 z-30 -translate-y-1/2 ${
              isCardLeft ? '-right-3.5 sm:-right-5' : '-left-3.5 sm:-left-5'
            }`}
          >
            <span
              className={`absolute -inset-2.5 rounded-full transition-all duration-700 ${
                isInView
                  ? 'scale-100 bg-[#1DB954]/30 opacity-100 blur-sm'
                  : 'scale-50 bg-transparent opacity-0'
              }`}
            />
            <span
              className={`relative block h-3 w-3 rounded-full border transition-all duration-700 ${
                isInView
                  ? 'scale-100 border-[#1ed760] bg-[#1DB954] shadow-[0_0_16px_rgba(29,185,84,0.95)]'
                  : 'scale-75 border-white/20 bg-zinc-900'
              }`}
            />
          </div>

          {/* Entrance animation wrapper isolated from SongCard 3D transforms */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            animate={
              isInView || shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 28 }
            }
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <SongCard
              song={song}
              index={index}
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
          </motion.div>
        </div>
      </div>

      {/* CENTERED EDITORIAL SONG INFORMATION + COMPACT PLAYER COLUMN */}
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, x: isCardLeft ? 20 : -20 }
        }
        animate={
          isInView || shouldReduceMotion
            ? { opacity: 1, x: 0 }
            : { opacity: 0, x: isCardLeft ? 20 : -20 }
        }
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`flex w-full flex-col items-center justify-center space-y-4 text-center ${
          isCardLeft ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <span className="text-[11px] font-medium tracking-[0.28em] text-zinc-400 uppercase">
          Track {trackLabel}
        </span>

        <button
          type="button"
          onClick={() => onOpenSongPage(song.id)}
          className="group text-center focus-visible:outline-none"
        >
          <h3 className="font-editorial text-4xl font-bold tracking-tight text-zinc-50 uppercase transition-colors group-hover:text-[#1DB954] sm:text-5xl lg:text-6xl xl:text-7xl">
            {song.title}
          </h3>
        </button>

        <p className="text-base font-normal tracking-wide text-zinc-400 sm:text-lg">
          {song.artist}
        </p>

        <CompactPlayer
          song={song}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          audioNotice={audioNotice}
          isFavorite={isFavorite}
          volume={volume}
          isMuted={isMuted}
          isLooping={isLooping}
          isShuffled={isShuffled}
          onTogglePlay={onTogglePlay}
          onPrev={onPrev}
          onNext={onNext}
          onSeek={onSeek}
          onToggleFavorite={onToggleFavorite}
          onVolumeChange={onVolumeChange}
          onToggleMute={onToggleMute}
          onToggleLoop={onToggleLoop}
          onToggleShuffle={onToggleShuffle}
          onOpenSongPage={onOpenSongPage}
        />
      </motion.div>
    </div>
  )
}

export default function ZigzagTimeline({
  songs,
  activeSongId,
  isPlaying,
  currentTime,
  duration,
  audioNotice,
  favoriteIds,
  volume,
  isMuted,
  isLooping,
  isShuffled,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onToggleFavorite,
  onVolumeChange,
  onToggleMute,
  onToggleLoop,
  onToggleShuffle,
  onOpenSongPage,
}) {
  const timelineRef = useRef(null)
  const nodeRefs = useRef([])
  const [points, setPoints] = useState([])
  const [size, setSize] = useState({ width: 0, height: 0 })

  const registerNodeRef = useCallback((index, el) => {
    nodeRefs.current[index] = el
  }, [])

  const measureNodes = useCallback(() => {
    if (!timelineRef.current) return
    const containerRect = timelineRef.current.getBoundingClientRect()

    const measuredPoints = songs
      .map((_, index) => {
        const node = nodeRefs.current[index]
        if (!node) return null
        const rect = node.getBoundingClientRect()
        return {
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top + rect.height / 2,
        }
      })
      .filter(Boolean)

    setSize({
      width: containerRect.width,
      height: containerRect.height,
    })
    setPoints(measuredPoints)
  }, [songs])

  useEffect(() => {
    measureNodes()

    const observer = new ResizeObserver(() => {
      measureNodes()
    })

    if (timelineRef.current) {
      observer.observe(timelineRef.current)
    }

    window.addEventListener('resize', measureNodes)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measureNodes)
    }
  }, [measureNodes])

  return (
    <div
      ref={timelineRef}
      className="relative mx-auto mt-20 flex w-full max-w-[1400px] flex-col space-y-32 sm:mt-28 sm:space-y-44"
    >
      <TimelineConnector
        containerRef={timelineRef}
        points={points}
        size={size}
      />

      {songs.map((song, index) => {
        const isSongActive = activeSongId === song.id
        return (
          <TimelineSlot
            key={song.id}
            song={song}
            index={index}
            isPlaying={isSongActive && isPlaying}
            currentTime={isSongActive ? currentTime : 0}
            duration={isSongActive && duration > 0 ? duration : song.duration}
            audioNotice={isSongActive ? audioNotice : ''}
            isFavorite={favoriteIds.has(song.id)}
            volume={volume}
            isMuted={isMuted}
            isLooping={isLooping}
            isShuffled={isShuffled}
            onTogglePlay={() => onTogglePlay(song.id)}
            onPrev={onPrev}
            onNext={onNext}
            onSeek={(time) => onSeek(song.id, time)}
            onToggleFavorite={onToggleFavorite}
            onVolumeChange={onVolumeChange}
            onToggleMute={onToggleMute}
            onToggleLoop={onToggleLoop}
            onToggleShuffle={onToggleShuffle}
            onOpenSongPage={onOpenSongPage}
            registerNodeRef={registerNodeRef}
          />
        )
      })}
    </div>
  )
}
