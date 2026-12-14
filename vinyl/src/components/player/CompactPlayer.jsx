import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Disc3,
  Heart,
  Maximize2,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react'
import ProgressBar from './ProgressBar'

export default function CompactPlayer({
  song,
  isPlaying,
  currentTime,
  duration,
  audioNotice,
  isFavorite = false,
  volume = 0.85,
  isMuted = false,
  isLooping = false,
  isShuffled = false,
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
  showExpandButton = true,
}) {
  const shouldReduceMotion = useReducedMotion()
  const effectiveVolume = isMuted ? 0 : volume

  return (
    <div className="mt-5 w-full max-w-[660px] rounded-2xl border border-white/[0.1] bg-white/[0.045] px-5 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:px-7 sm:py-5">
      {/* Top Row: True 3-column grid so Play button is dead-center */}
      <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
        {/* Left Pill Group */}
        <div className="flex items-center justify-center sm:justify-start">
          <div className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.06] px-2 py-1">
            <button
              type="button"
              onClick={() => onToggleFavorite?.(song.id)}
              aria-pressed={isFavorite}
              aria-label={
                isFavorite
                  ? `Remove ${song.title} from favorites`
                  : `Add ${song.title} to favorites`
              }
              className={`rounded-lg p-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70 ${
                isFavorite
                  ? 'text-[#1DB954]'
                  : 'text-zinc-300 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onOpenSongPage?.(song.id)}
              aria-label={`Open ${song.title} song page`}
              title="Open Song Page"
              className="rounded-lg p-1.5 text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70"
            >
              <Disc3
                className={`h-3.5 w-3.5 ${
                  isPlaying && !shouldReduceMotion
                    ? 'animate-spin text-[#1DB954]'
                    : ''
                }`}
                style={{ animationDuration: '4s' }}
                aria-hidden="true"
              />
            </button>

            {showExpandButton && (
              <button
                type="button"
                onClick={() => onOpenSongPage?.(song.id)}
                aria-label={`Enter ${song.title} full view`}
                title="Enter Song Experience"
                className="rounded-lg p-1.5 text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-[#1DB954] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Center Transport Controls (Dead-Center) */}
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onToggleLoop}
            aria-pressed={isLooping}
            aria-label="Toggle repeat"
            className={`rounded-full p-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70 ${
              isLooping
                ? 'text-[#1DB954]'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous track"
            className="rounded-full p-1.5 text-zinc-200 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70"
          >
            <SkipBack className="h-4 w-4 fill-current" aria-hidden="true" />
          </button>

          {/* Spotify-Green Circular Play / Pause Button */}
          <motion.button
            type="button"
            onClick={onTogglePlay}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.07 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            aria-label={
              isPlaying ? `Pause ${song.title}` : `Play ${song.title}`
            }
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1DB954] text-black transition-all duration-200 hover:bg-[#1ed760] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507] ${
              isPlaying
                ? 'shadow-[0_0_24px_rgba(29,185,84,0.6)] ring-2 ring-[#1DB954]/40'
                : 'shadow-[0_0_16px_rgba(29,185,84,0.3)] hover:shadow-[0_0_24px_rgba(29,185,84,0.55)]'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isPlaying ? (
                <motion.span
                  key="pause"
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    shouldReduceMotion ? undefined : { opacity: 0, scale: 0.7 }
                  }
                  transition={{ duration: 0.14 }}
                  className="flex items-center justify-center"
                >
                  <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="play"
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    shouldReduceMotion ? undefined : { opacity: 0, scale: 0.7 }
                  }
                  transition={{ duration: 0.14 }}
                  className="flex items-center justify-center"
                >
                  <Play
                    className="ml-0.5 h-4 w-4 fill-current"
                    aria-hidden="true"
                  />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next track"
            className="rounded-full p-1.5 text-zinc-200 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70"
          >
            <SkipForward className="h-4 w-4 fill-current" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleShuffle}
            aria-pressed={isShuffled}
            aria-label="Toggle shuffle"
            className={`rounded-full p-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70 ${
              isShuffled
                ? 'text-[#1DB954]'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Right Volume Slider */}
        <div className="hidden items-center justify-end gap-2 sm:flex">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            className="rounded p-1 text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume1 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={effectiveVolume}
            onChange={(e) => onVolumeChange?.(Number(e.target.value))}
            aria-label="Volume"
            className="h-1 w-20 cursor-pointer appearance-none rounded-full bg-white/[0.18] accent-[#1DB954]"
          />

          <Volume2
            className="h-3.5 w-3.5 text-zinc-400"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Bottom Row: Wide Inline Time + Thin Progress Line + Duration */}
      <div className="mt-4 w-full">
        <ProgressBar
          currentTime={currentTime}
          duration={duration || song.duration}
          onSeek={onSeek}
          disabled={!song.audioUrl}
          inlineTime
        />
      </div>

      {audioNotice && (
        <p
          role="status"
          className="mt-2 text-center text-[11px] tracking-wide text-zinc-400"
        >
          {audioNotice}
        </p>
      )}
    </div>
  )
}
