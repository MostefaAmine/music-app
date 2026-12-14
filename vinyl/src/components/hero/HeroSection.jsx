import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import HeroCarousel from './HeroCarousel'

const HERO_HIGHLIGHTS = [
  {
    title: 'Spatial 3D Cards',
    description:
      'Interactive physical pressings with cursor tilt, drag rotation, and floating depth.',
  },
  {
    title: 'Lossless Local Playback',
    description:
      'Real HTML5 audio playback with live progress seeking and synchronized controls.',
  },
  {
    title: 'Dynamic Atmosphere',
    description:
      'Artwork-driven color grading connected through a scroll-drawn zigzag timeline.',
  },
]

export default function HeroSection({
  onStartListening,
  activeSongId,
  isPlaying,
  onTogglePlay,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="hero"
      aria-label="VINYL Hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-start overflow-hidden px-4 pb-20 pt-36 text-center sm:px-6 sm:pt-44 lg:pt-48"
    >
      {/* Centered Hero Copy & CTA */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="font-editorial text-5xl font-bold leading-[1.04] tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
        >
          Music Deserves to be Experienced
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
          className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base"
        >
          Discover your favorite sounds in a different dimension.
          <br className="hidden sm:inline" /> No playlists, just pure artifacts.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: 'easeOut' }}
          className="mt-7"
        >
          <button
            type="button"
            onClick={onStartListening}
            className="group relative inline-flex h-11 items-center gap-2.5 rounded-full border border-white/[0.18] bg-white/[0.04] px-6 text-xs font-medium tracking-wider text-zinc-100 shadow-[0_-2px_18px_rgba(29,185,84,0.28)] backdrop-blur-md transition-all duration-300 hover:border-[#1DB954]/60 hover:bg-[#1DB954]/15 hover:text-white hover:shadow-[0_0_30px_rgba(29,185,84,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]/70"
          >
            <span>Start Listening</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#1DB954]"
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </div>

      {/* 3D Concave Coverflow Strip */}
      <HeroCarousel
        activeSongId={activeSongId}
        isPlaying={isPlaying}
        onTogglePlay={onTogglePlay}
      />

      {/* 3-Column Feature Strip Below Carousel */}
      <div className="relative z-10 mx-auto mt-10 grid w-full max-w-4xl grid-cols-1 gap-8 px-4 text-center sm:grid-cols-3 sm:gap-10">
        {HERO_HIGHLIGHTS.map((item) => (
          <div key={item.title} className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-zinc-100">
              {item.title}
            </h2>
            <p className="text-xs leading-relaxed text-zinc-500">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
