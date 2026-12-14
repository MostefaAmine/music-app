import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import HeroSection from './components/hero/HeroSection'
import CollectionSection from './components/collection/CollectionSection'
import SongPage from './components/player/SongPage'
import { SONGS } from './data/songs'
import { useAudioPlayer } from './hooks/useAudioPlayer'

export default function App() {
  const [selectedSongId, setSelectedSongId] = useState(null)

  const {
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
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    toggleFavorite,
    setVolume,
    toggleMute,
    toggleLoop,
    toggleShuffle,
  } = useAudioPlayer(SONGS)

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const selectedSong = SONGS.find((s) => s.id === selectedSongId) ?? null

  return (
    <AnimatePresence mode="wait">
      {selectedSong ? (
        <SongPage
          key={`song-page-${selectedSong.id}`}
          song={selectedSong}
          allSongs={SONGS}
          isPlaying={activeSongId === selectedSong.id && isPlaying}
          currentTime={activeSongId === selectedSong.id ? currentTime : 0}
          duration={
            activeSongId === selectedSong.id && duration > 0
              ? duration
              : selectedSong.duration
          }
          audioNotice={activeSongId === selectedSong.id ? audioNotice : ''}
          isFavorite={favoriteIds.has(selectedSong.id)}
          volume={volume}
          isMuted={isMuted}
          isLooping={isLooping}
          isShuffled={isShuffled}
          onTogglePlay={togglePlay}
          onPrev={prevTrack}
          onNext={nextTrack}
          onSeek={seek}
          onToggleFavorite={toggleFavorite}
          onVolumeChange={setVolume}
          onToggleMute={toggleMute}
          onToggleLoop={toggleLoop}
          onToggleShuffle={toggleShuffle}
          onSelectSong={(id) => {
            setSelectedSongId(id)
            togglePlay(id)
          }}
          onBack={() => setSelectedSongId(null)}
        />
      ) : (
        <div
          key="main-exhibition"
          className="bg-vinyl-universe min-h-screen w-full text-zinc-100"
        >
          <Navbar onNavigate={scrollToSection} />

          <main>
            <HeroSection
              onStartListening={() => scrollToSection('collection')}
              activeSongId={activeSongId}
              isPlaying={isPlaying}
              onTogglePlay={togglePlay}
            />

            <CollectionSection
              songs={SONGS}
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
              onTogglePlay={togglePlay}
              onPrev={prevTrack}
              onNext={nextTrack}
              onSeek={seek}
              onToggleFavorite={toggleFavorite}
              onVolumeChange={setVolume}
              onToggleMute={toggleMute}
              onToggleLoop={toggleLoop}
              onToggleShuffle={toggleShuffle}
              onOpenSongPage={(id) => setSelectedSongId(id)}
            />

            {/* Minimal About Section */}
            <section
              id="about"
              aria-labelledby="about-heading"
              className="mx-auto max-w-2xl border-t border-white/[0.06] px-6 py-24 text-center"
            >
              <p className="text-[10px] font-semibold tracking-[0.24em] text-[#1DB954] uppercase">
                About VINYL
              </p>
              <h2
                id="about-heading"
                className="mt-3 text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl"
              >
                A Digital Music Exhibition
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                VINYL reimagines personal music listening as a spatial, tactile
                experience—treating every track as a collectible artifact
                suspended in dark space.
              </p>
            </section>
          </main>

          <footer className="border-t border-white/[0.06] py-8 text-center text-[11px] tracking-[0.2em] text-zinc-600 uppercase">
            VINYL — Interactive Music Experience
          </footer>
        </div>
      )}
    </AnimatePresence>
  )
}
