import { Heart, Volume2, VolumeX } from 'lucide-react'
import PlayerControls from './PlayerControls'
import ProgressBar from './ProgressBar'

export default function MusicPlayer({
  song,
  isPlaying,
  currentTime,
  duration,
  audioNotice,
  isFavorite,
  volume,
  isMuted,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onToggleFavorite,
  onVolumeChange,
  onToggleMute,
}) {
  const effectiveVolume = isMuted ? 0 : volume

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex w-full flex-col items-center text-center"
    >
      {/* Compact Track Header */}
      <div className="mb-3 w-full">
        <p className="truncate text-sm font-semibold tracking-tight text-zinc-100">
          {song.title}
        </p>
        <p className="truncate text-[11px] text-zinc-400">{song.artist}</p>
      </div>

      {/* Seekable Progress Bar */}
      <div className="mb-3 w-full">
        <ProgressBar
          currentTime={currentTime}
          duration={duration || song.duration}
          onSeek={onSeek}
          disabled={!song.audioUrl}
        />
      </div>

      {/* Apple Music-inspired Playback Controls */}
      <PlayerControls
        isPlaying={isPlaying}
        onTogglePlay={onTogglePlay}
        onPrev={onPrev}
        onNext={onNext}
      />

      {/* Secondary Row: Volume & Favorite */}
      <div className="mt-4 flex w-full items-center justify-between gap-4 border-t border-white/[0.1] pt-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            className="rounded p-1 text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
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
            className="h-1 w-24 cursor-pointer appearance-none rounded-full bg-white/[0.15] accent-[#1DB954]"
          />
        </div>

        <button
          type="button"
          onClick={() => onToggleFavorite?.(song.id)}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${song.title} from favorites`
              : `Add ${song.title} to favorites`
          }
          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/60 ${
            isFavorite
              ? 'text-[#1DB954]'
              : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          <Heart
            className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Honest Audio Availability Notice */}
      {audioNotice && (
        <p
          role="status"
          className="mt-2 text-[10px] tracking-wide text-blue-300/90"
        >
          {audioNotice}
        </p>
      )}
    </div>
  )
}
