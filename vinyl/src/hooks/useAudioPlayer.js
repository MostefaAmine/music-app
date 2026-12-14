import { useCallback, useEffect, useRef, useState } from 'react'

export function useAudioPlayer(songs) {
  const audioRef = useRef(null)
  const loadedSongIdRef = useRef(null)
  const nextTrackRef = useRef(null)

  const [activeSongId, setActiveSongId] = useState(songs[0]?.id ?? null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [audioNotice, setAudioNotice] = useState('')
  const [favoriteIds, setFavoriteIds] = useState(() => new Set([1]))
  const [volume, setVolumeState] = useState(0.85)
  const [isMuted, setIsMuted] = useState(false)
  const [isLooping, setIsLooping] = useState(false)
  const [isShuffled, setIsShuffled] = useState(false)

  const loadSongIntoAudio = useCallback(
    (song) => {
      const audio = audioRef.current
      if (!audio || !song?.audioUrl) return false

      if (loadedSongIdRef.current !== song.id) {
        audio.src = song.audioUrl
        audio.load()
        loadedSongIdRef.current = song.id
        setCurrentTime(0)
        setDuration(song.duration || 0)
      }
      return true
    },
    []
  )

  const playSong = useCallback(
    (songId) => {
      const song = songs.find((s) => s.id === songId)
      if (!song) return

      setActiveSongId(song.id)

      if (!song.audioUrl) {
        if (audioRef.current) {
          audioRef.current.pause()
        }
        setIsPlaying(false)
        setCurrentTime(0)
        setDuration(song.duration)
        setAudioNotice('No local audio file loaded')
        return
      }

      setAudioNotice('')
      const audio = audioRef.current
      if (!audio) return

      loadSongIntoAudio(song)
      audio.volume = volume
      audio.muted = isMuted

      audio
        .play()
        .then(() => {
          setIsPlaying(true)
        })
        .catch(() => {
          setIsPlaying(false)
          setAudioNotice('Unable to play audio file')
        })
    },
    [isMuted, loadSongIntoAudio, songs, volume]
  )

  const pausePlayback = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setIsPlaying(false)
  }, [])

  const togglePlay = useCallback(
    (songId) => {
      if (activeSongId === songId && isPlaying) {
        pausePlayback()
      } else {
        playSong(songId)
      }
    },
    [activeSongId, isPlaying, pausePlayback, playSong]
  )

  const nextTrack = useCallback(() => {
    if (songs.length === 0) return
    const currentIndex = songs.findIndex((s) => s.id === activeSongId)
    const nextIndex = (currentIndex + 1) % songs.length
    const nextSong = songs[nextIndex]

    if (isPlaying) {
      playSong(nextSong.id)
    } else {
      setActiveSongId(nextSong.id)
      loadSongIntoAudio(nextSong)
      setCurrentTime(0)
      setDuration(nextSong.duration)
      setAudioNotice(nextSong.audioUrl ? '' : 'No local audio file loaded')
    }
  }, [activeSongId, isPlaying, loadSongIntoAudio, playSong, songs])

  const prevTrack = useCallback(() => {
    if (songs.length === 0) return
    const currentIndex = songs.findIndex((s) => s.id === activeSongId)
    const prevIndex = (currentIndex - 1 + songs.length) % songs.length
    const prevSong = songs[prevIndex]

    if (isPlaying) {
      playSong(prevSong.id)
    } else {
      setActiveSongId(prevSong.id)
      loadSongIntoAudio(prevSong)
      setCurrentTime(0)
      setDuration(prevSong.duration)
      setAudioNotice(prevSong.audioUrl ? '' : 'No local audio file loaded')
    }
  }, [activeSongId, isPlaying, loadSongIntoAudio, playSong, songs])

  const seek = useCallback(
    (songId, time) => {
      const song = songs.find((s) => s.id === songId)
      if (!song || !song.audioUrl || !audioRef.current) return

      if (loadedSongIdRef.current !== song.id) {
        setActiveSongId(song.id)
        loadSongIntoAudio(song)
      }

      audioRef.current.currentTime = time
      setCurrentTime(time)
    },
    [loadSongIntoAudio, songs]
  )

  const toggleFavorite = useCallback((songId) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev)
      if (next.has(songId)) {
        next.delete(songId)
      } else {
        next.add(songId)
      }
      return next
    })
  }, [])

  const setVolume = useCallback((nextVolume) => {
    const clamped = Math.min(1, Math.max(0, nextVolume))
    setVolumeState(clamped)
    if (clamped > 0) {
      setIsMuted(false)
    }
    if (audioRef.current) {
      audioRef.current.volume = clamped
      audioRef.current.muted = clamped === 0
    }
  }, [])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev
      if (audioRef.current) {
        audioRef.current.muted = next
      }
      return next
    })
  }, [])

  const toggleLoop = useCallback(() => {
    setIsLooping((prev) => {
      const next = !prev
      if (audioRef.current) {
        audioRef.current.loop = next
      }
      return next
    })
  }, [])

  const toggleShuffle = useCallback(() => {
    setIsShuffled((prev) => !prev)
  }, [])

  useEffect(() => {
    nextTrackRef.current = nextTrack
  }, [nextTrack])

  useEffect(() => {
    if (typeof Audio === 'undefined') return
    const audio = new Audio()
    audio.preload = 'metadata'
    audioRef.current = audio

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime)
    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration)
      }
    }
    const handleEnded = () => nextTrackRef.current?.()

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
      audioRef.current = null
      loadedSongIdRef.current = null
    }
  }, [])

  return {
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
  }
}
