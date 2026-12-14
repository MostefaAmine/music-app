import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'

export default function PlayerControls({
  isPlaying,
  onTogglePlay,
  onPrev,
  onNext,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="flex items-center justify-center gap-6">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous track"
        className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70"
      >
        <SkipBack className="h-4 w-4 fill-current" aria-hidden="true" />
      </button>

      <motion.button
        type="button"
        onClick={onTogglePlay}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.07 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
        aria-label={isPlaying ? 'Pause track' : 'Play track'}
        className={`relative flex h-12 w-12 items-center justify-center rounded-full bg-[#1DB954] text-black transition-all duration-200 hover:bg-[#1ed760] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
          isPlaying
            ? 'shadow-[0_0_28px_rgba(29,185,84,0.6)] ring-2 ring-[#1DB954]/40'
            : 'shadow-[0_0_20px_rgba(29,185,84,0.3)] hover:shadow-[0_0_30px_rgba(29,185,84,0.55)]'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isPlaying ? (
            <motion.span
              key="pause"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.14 }}
              className="flex items-center justify-center"
            >
              <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="play"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.14 }}
              className="flex items-center justify-center"
            >
              <Play
                className="ml-0.5 h-5 w-5 fill-current"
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
        className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70"
      >
        <SkipForward className="h-4 w-4 fill-current" aria-hidden="true" />
      </button>
    </div>
  )
}
