import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, Clock, Disc3, Heart, Pause, Play } from 'lucide-react'
import AudioWaveform from './AudioWaveform'
import CompactPlayer from './CompactPlayer'

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export default function SongPage({
  song,
  allSongs,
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
  onSelectSong,
  onBack,
}) {
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' })
  }, [song.id, shouldReduceMotion])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onBack()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onBack])

  const primaryColor = song.palette?.primary ?? 'rgba(29, 185, 84, 0.35)'
  const secondaryColor = song.palette?.secondary ?? 'rgba(20, 20, 28, 0.3)'
  const displayDuration = duration > 0 ? duration : song.duration

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative min-h-screen w-full bg-[#050507] pb-44 text-zinc-100"
    >
      {/* Spotify-inspired Dynamic Album Color Header Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden"
        style={{
          background: `linear-gradient(180deg, ${primaryColor} 0%, ${secondaryColor} 45%, #050507 100%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-8 sm:px-10">
        {/* Top Bar: Back to Collection + VINYL mark */}
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-black/40 px-4 py-2 text-xs font-medium tracking-wider text-zinc-200 uppercase backdrop-blur-md transition-colors hover:border-white/25 hover:bg-black/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Collection</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-zinc-200 uppercase">
            <Disc3
              className={`h-4 w-4 text-[#1DB954] ${
                isPlaying && !shouldReduceMotion ? 'animate-spin' : ''
              }`}
              style={{ animationDuration: '4s' }}
              aria-hidden="true"
            />
            <span>VINYL</span>
          </div>
        </header>

        {/* Spotify-style Hero Banner */}
        <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:gap-10">
          <div className="h-56 w-56 shrink-0 overflow-hidden rounded-xl border border-white/[0.12] bg-zinc-950 shadow-[0_28px_70px_rgba(0,0,0,0.85)] sm:h-64 sm:w-64">
            <img
              src={song.cover}
              alt={`${song.title} by ${song.artist} cover`}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="min-w-0 space-y-4">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-zinc-300 uppercase">
              Single · {song.year}
            </p>

            <h1 className="font-editorial text-4xl font-bold tracking-tight text-white uppercase sm:text-6xl lg:text-7xl">
              {song.title}
            </h1>

            <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-300">
              <span className="font-semibold text-white">{song.artist}</span>
              <span aria-hidden="true" className="text-zinc-500">
                ·
              </span>
              <span>{song.album}</span>
              <span aria-hidden="true" className="text-zinc-500">
                ·
              </span>
              <span className="tabular-nums text-zinc-400">
                {formatDuration(displayDuration)}
              </span>
            </div>
          </div>
        </div>

        {/* Action Row: Large #1DB954 Play + Favorite */}
        <div className="mt-10 flex items-center gap-5">
          <motion.button
            type="button"
            onClick={() => onTogglePlay(song.id)}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            aria-label={isPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1DB954] text-black shadow-[0_0_28px_rgba(29,185,84,0.45)] transition-colors hover:bg-[#1ed760] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
          >
            {isPlaying ? (
              <Pause className="h-6 w-6 fill-current" aria-hidden="true" />
            ) : (
              <Play
                className="ml-0.5 h-6 w-6 fill-current"
                aria-hidden="true"
              />
            )}
          </motion.button>

          <button
            type="button"
            onClick={() => onToggleFavorite(song.id)}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Remove ${song.title} from favorites`
                : `Add ${song.title} to favorites`
            }
            className={`inline-flex h-11 items-center gap-2 rounded-full border px-5 text-xs font-semibold tracking-wider uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70 ${
              isFavorite
                ? 'border-[#1DB954]/50 bg-[#1DB954]/15 text-[#1DB954]'
                : 'border-white/[0.15] bg-white/[0.04] text-zinc-200 hover:border-white/30 hover:text-white'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
            <span>{isFavorite ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        {/* Spotify-style Tracklist Table */}
        <div className="mt-10">
          <div className="grid grid-cols-[32px_1fr_auto] items-center gap-4 border-b border-white/[0.08] px-4 pb-2.5 text-[11px] font-medium tracking-[0.18em] text-zinc-500 uppercase sm:grid-cols-[40px_1.5fr_1fr_72px]">
            <span>#</span>
            <span>Title</span>
            <span className="hidden sm:block">Album</span>
            <span className="flex justify-end">
              <Clock className="h-3.5 w-3.5" aria-label="Duration" />
            </span>
          </div>

          <div className="mt-2 space-y-1">
            {allSongs.map((item, idx) => {
              const isCurrent = item.id === song.id
              const isItemPlaying = isCurrent && isPlaying

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (isCurrent) {
                      onTogglePlay(item.id)
                    } else {
                      onSelectSong(item.id)
                    }
                  }}
                  className={`group grid w-full grid-cols-[32px_1fr_auto] items-center gap-4 rounded-xl px-4 py-3 text-left transition-colors sm:grid-cols-[40px_1.5fr_1fr_72px] ${
                    isCurrent
                      ? 'bg-white/[0.07]'
                      : 'hover:bg-white/[0.04]'
                  }`}
                >
                  <span
                    className={`text-sm tabular-nums ${
                      isCurrent ? 'font-semibold text-[#1DB954]' : 'text-zinc-500'
                    }`}
                  >
                    {isItemPlaying ? (
                      <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-[#1DB954]" />
                    ) : (
                      idx + 1
                    )}
                  </span>

                  <div className="flex min-w-0 items-center gap-3.5">
                    <img
                      src={item.cover}
                      alt=""
                      className="h-10 w-10 shrink-0 rounded-md object-cover object-top"
                    />
                    <div className="min-w-0">
                      <p
                        className={`truncate text-sm font-semibold ${
                          isCurrent ? 'text-[#1DB954]' : 'text-zinc-100'
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-zinc-400">
                        {item.artist}
                      </p>
                    </div>
                  </div>

                  <span className="hidden truncate text-xs text-zinc-400 sm:block">
                    {item.album}
                  </span>

                  <span className="text-right text-xs tabular-nums text-zinc-400">
                    {formatDuration(
                      isCurrent && duration > 0 ? duration : item.duration
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Liner Notes & Credits */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-2">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">
              About this track
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300">
              {song.description}
            </p>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] p-5">
            <dl className="space-y-2 text-xs">
              <div className="flex gap-3">
                <dt className="text-zinc-500">Genre:</dt>
                <dd className="font-medium text-zinc-200">{song.genre}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="text-zinc-500">Catalog:</dt>
                <dd className="font-medium text-zinc-200">{song.catalogNo}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="text-zinc-500">Release:</dt>
                <dd className="font-medium text-zinc-200">{song.year}</dd>
              </div>
            </dl>
            <AudioWaveform isPlaying={isPlaying} />
          </div>
        </div>
      </div>

      {/* Bottom Sticky Glassmorphic Spotify-Style Player Bar */}
      <div className="fixed inset-x-0 bottom-4 z-40 mx-auto flex max-w-2xl justify-center px-4">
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
          onTogglePlay={() => onTogglePlay(song.id)}
          onPrev={onPrev}
          onNext={onNext}
          onSeek={(time) => onSeek(song.id, time)}
          onToggleFavorite={onToggleFavorite}
          onVolumeChange={onVolumeChange}
          onToggleMute={onToggleMute}
          onToggleLoop={onToggleLoop}
          onToggleShuffle={onToggleShuffle}
          showExpandButton={false}
        />
      </div>
    </motion.div>
  )
}
