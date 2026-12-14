import { motion, useReducedMotion } from 'framer-motion'

const IDLE_BARS = [10, 18, 12, 22, 16, 20, 11, 15]
const ACTIVE_BARS = [16, 30, 22, 34, 24, 32, 18, 26]

export default function AudioWaveform({ isPlaying = false }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      aria-label={isPlaying ? 'Audio waveform active' : 'Audio waveform idle'}
      className="flex h-10 items-end justify-center gap-1"
    >
      {IDLE_BARS.map((idleHeight, idx) => {
        const targetHeight = isPlaying ? ACTIVE_BARS[idx] : idleHeight

        return (
          <motion.span
            key={idx}
            animate={
              shouldReduceMotion
                ? { height: idleHeight }
                : isPlaying
                  ? {
                      height: [
                        idleHeight * 0.6,
                        targetHeight,
                        idleHeight * 0.8,
                      ],
                    }
                  : {
                      height: [idleHeight * 0.75, idleHeight, idleHeight * 0.75],
                    }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: isPlaying ? 0.55 + (idx % 3) * 0.15 : 2.8 + (idx % 3) * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.08,
                  }
            }
            className={`w-1 rounded-full transition-colors duration-300 ${
              isPlaying ? 'bg-[#1DB954]' : 'bg-zinc-600'
            }`}
          />
        )
      })}
    </div>
  )
}
