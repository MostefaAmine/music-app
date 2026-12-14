import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowRight, Disc3 } from 'lucide-react'
import HeroCarousel from './HeroCarousel'

export default function HeroSection({
  onStartListening,
  activeSongId,
  isPlaying,
  onTogglePlay,
}) {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Smooth scroll-linked parallax & fade as user scrolls down
  const headerY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const headerOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const carouselY = useTransform(scrollYProgress, [0, 1], [0, 40])
  const carouselScale = useTransform(scrollYProgress, [0, 1], [1, 0.95])

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="VINYL Hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-start overflow-hidden px-4 pb-16 pt-36 text-center sm:px-6 sm:pt-44 lg:pt-48"
    >
      {/* Floating Decorative Elements Around Header Text */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
        style={
          shouldReduceMotion ? undefined : { y: headerY, opacity: headerOpacity }
        }
        className="pointer-events-none absolute inset-x-0 top-24 mx-auto h-[340px] max-w-6xl"
      >
        {/* Left: Floating miniature vinyl disc */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [-8, 8, -8], rotate: [0, 12, 0] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 10, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute left-[5%] top-6 hidden h-20 w-20 items-center justify-center rounded-full border border-white/[0.08] bg-[#0b0b10]/80 shadow-[0_20px_40px_rgba(0,0,0,0.8)] md:flex"
        >
          <div className="h-11 w-11 rounded-full border border-white/[0.06]" />
          <Disc3 className="absolute h-5 w-5 text-[#1DB954]/70" />
        </motion.div>

        {/* Left-bottom: Subtle geometric diamond */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [6, -6, 6], rotate: [45, 55, 45] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 12, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute bottom-8 left-[12%] hidden h-5 w-5 rounded-sm border border-[#1DB954]/30 lg:block"
        />

        {/* Right: Floating sound wave bars */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [8, -8, 8], x: [-3, 3, -3] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 9, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute right-[6%] top-10 hidden items-end gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-3 backdrop-blur-sm md:flex"
        >
          {[12, 24, 16, 28, 18, 10].map((height, idx) => (
            <motion.span
              key={idx}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { scaleY: [0.65, 1.15, 0.65] }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 2 + idx * 0.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              style={{ height }}
              className="w-1 origin-bottom rounded-full bg-[#1DB954]/60"
            />
          ))}
        </motion.div>

        {/* Right-bottom: Subtle concentric ring */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [-6, 10, -6] }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 11, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute bottom-6 right-[12%] hidden h-14 w-14 rounded-full border border-white/[0.06] lg:block"
        >
          <div className="absolute inset-3 rounded-full border border-[#1DB954]/20" />
        </motion.div>
      </motion.div>

      {/* Centered Hero Copy & CTA with Entrance + Scroll Parallax */}
      <motion.div
        style={
          shouldReduceMotion ? undefined : { y: headerY, opacity: headerOpacity }
        }
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center"
      >
        <motion.h1
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 26, filter: 'blur(6px)' }
          }
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial text-5xl font-bold leading-[1.04] tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
        >
          Music Deserves to be Experienced
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base"
        >
          Discover your favorite sounds in a different dimension.
          <br className="hidden sm:inline" /> No playlists, just pure artifacts.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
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
      </motion.div>

      {/* 3D Coverflow Strip with Scroll Parallax */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: carouselY, scale: carouselScale }
        }
        className="w-full"
      >
        <HeroCarousel
          activeSongId={activeSongId}
          isPlaying={isPlaying}
          onTogglePlay={onTogglePlay}
        />
      </motion.div>
    </section>
  )
}
