import { useRef, useState } from 'react'

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export default function ProgressBar({
  currentTime = 0,
  duration = 0,
  onSeek,
  disabled = false,
  inlineTime = false,
}) {
  const trackRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const safeDuration = duration > 0 ? duration : 1
  const progress = Math.min(100, Math.max(0, (currentTime / safeDuration) * 100))

  const seekFromClientX = (clientX) => {
    if (disabled || !onSeek || !trackRef.current || duration <= 0) return
    const rect = trackRef.current.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    onSeek(ratio * duration)
  }

  const handlePointerDown = (e) => {
    e.stopPropagation()
    if (disabled) return
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
    seekFromClientX(e.clientX)
  }

  const handlePointerMove = (e) => {
    if (!isDragging) return
    e.stopPropagation()
    seekFromClientX(e.clientX)
  }

  const handlePointerUp = (e) => {
    if (!isDragging) return
    e.stopPropagation()
    setIsDragging(false)
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const handleKeyDown = (e) => {
    if (disabled || !onSeek || duration <= 0) return
    const step = 5
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      onSeek(Math.min(duration, currentTime + step))
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      onSeek(Math.max(0, currentTime - step))
    }
  }

  const sliderElement = (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label="Audio playback progress"
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(currentTime)}
      aria-disabled={disabled}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`group relative flex h-5 w-full items-center focus-visible:outline-none ${
        disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
      }`}
    >
      {/* Track Background */}
      <div
        className={`relative w-full overflow-visible rounded-full bg-white/[0.14] transition-all duration-150 ${
          isDragging ? 'h-1.5' : 'h-1 group-hover:h-1.5'
        }`}
      >
        {/* Spotify-Green Filled Progress */}
        <div
          className="relative h-full rounded-full bg-[#1DB954] shadow-[0_0_12px_rgba(29,185,84,0.6)] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        >
          {/* Draggable Thumb */}
          <span
            className={`absolute right-0 top-1/2 block h-3 w-3 -translate-y-1/2 translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(29,185,84,0.85)] transition-transform duration-150 ${
              isDragging
                ? 'scale-125'
                : 'scale-90 group-hover:scale-110'
            }`}
          />
        </div>
      </div>
    </div>
  )

  if (inlineTime) {
    return (
      <div
        className="flex w-full items-center gap-3"
        data-no-card-drag="true"
      >
        <span className="w-8 shrink-0 text-right text-[11px] font-medium tabular-nums text-zinc-400">
          {formatTime(currentTime)}
        </span>
        <div className="min-w-0 flex-1">{sliderElement}</div>
        <span className="w-8 shrink-0 text-left text-[11px] font-medium tabular-nums text-zinc-400">
          {formatTime(duration)}
        </span>
      </div>
    )
  }

  return (
    <div className="w-full space-y-1.5" data-no-card-drag="true">
      {sliderElement}

      <div className="flex items-center justify-between text-[11px] font-medium tabular-nums text-zinc-400">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  )
}
