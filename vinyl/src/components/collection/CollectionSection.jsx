import { motion, useReducedMotion } from 'framer-motion'
import ZigzagTimeline from './ZigzagTimeline'

export default function CollectionSection({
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
  const shouldReduceMotion = useReducedMotion()
  const trackCountLabel = String(songs.length).padStart(2, '0')

  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="relative mx-auto w-full max-w-[1440px] px-5 pb-32 pt-24 sm:px-10 sm:pt-32"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-2xl flex-col items-center text-center"
      >
        <span className="mb-4 rounded-full border border-white/[0.08] bg-white/[0.025] px-3.5 py-1 text-[10px] font-semibold tracking-[0.22em] text-zinc-400 uppercase">
          {trackCountLabel} Tracks
        </span>

        <h2
          id="collection-heading"
          className="text-3xl font-bold tracking-[0.06em] text-zinc-50 uppercase sm:text-5xl"
        >
          Your Music Universe
        </h2>

        <p className="mt-4 text-sm text-zinc-400 sm:text-base">
          Three tracks. Infinite memories.
        </p>
      </motion.div>

      <ZigzagTimeline
        songs={songs}
        activeSongId={activeSongId}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        audioNotice={audioNotice}
        favoriteIds={favoriteIds}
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
    </section>
  )
}
