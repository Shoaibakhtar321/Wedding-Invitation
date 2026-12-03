import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Music, Pause, Play, Volume2 } from 'lucide-react'
import { weddingConfig } from '@/config/wedding.config'

/**
 * Floating calm wedding ambience music player.
 * Plays `weddingConfig.music.audioUrl` if provided, or falls back to a serene,
 * slow-paced Web Audio ambient piano/pad melody.
 */
export function MusicPlayer() {
  const { enabled, trackTitle, artist, audioUrl } = weddingConfig.music
  const [isPlaying, setIsPlaying] = useState(false)
  const [showInfo, setShowInfo] = useState(false)

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    if (!audioUrl) return
    const audio = new Audio(audioUrl)
    audio.loop = true
    audio.volume = 0.4
    audioRef.current = audio
    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [audioUrl])

  useEffect(() => {
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [])

  if (!enabled) return null

  const startCalmAmbience = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return

    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new AudioCtx()
    }
    const ctx = audioCtxRef.current
    if (ctx.state === 'suspended') {
      ctx.resume()
    }

    // Serene, slow Dmaj9 -> Gmaj7 -> Bm7 -> A6 ambient melody (Hz)
    const melody = [
      293.66, // D4
      369.99, // F#4
      440.0,  // A4
      554.37, // C#5
      440.0,  // A4
      392.0,  // G4
      493.88, // B4
      587.33, // D5
      493.88, // B4
      329.63, // E4
      440.0,  // A4
      554.37, // C#5
    ]
    let step = 0

    const playCalmTone = (freq: number) => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return
      const now = ctx.currentTime

      // Soft warm fundamental sine + subtle octave-down warmth
      const osc = ctx.createOscillator()
      const subOsc = ctx.createOscillator()
      const filter = ctx.createBiquadFilter()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)

      subOsc.type = 'triangle'
      subOsc.frequency.setValueAtTime(freq * 0.5, now)

      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(900, now)

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.linearRampToValueAtTime(0.032, now + 0.35)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2)

      osc.connect(filter)
      subOsc.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      subOsc.start(now)
      osc.stop(now + 3.3)
      subOsc.stop(now + 3.3)
    }

    playCalmTone(melody[0])
    step = 1
    intervalRef.current = window.setInterval(() => {
      playCalmTone(melody[step % melody.length])
      step += 1
    }, 1150)
  }

  const stopCalmAmbience = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend().catch(() => {})
    }
  }

  const togglePlay = async () => {
    if (audioUrl && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        try {
          await audioRef.current.play()
          setIsPlaying(true)
        } catch {
          startCalmAmbience()
          setIsPlaying(true)
        }
      }
      return
    }

    if (isPlaying) {
      stopCalmAmbience()
      setIsPlaying(false)
    } else {
      startCalmAmbience()
      setIsPlaying(true)
    }
  }

  return (
    <div
      className="fixed bottom-6 left-6 z-40 flex items-center gap-3"
      onMouseEnter={() => setShowInfo(true)}
      onMouseLeave={() => setShowInfo(false)}
    >
      <motion.button
        type="button"
        onClick={togglePlay}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-label={isPlaying ? 'Pause calm wedding music' : 'Play calm wedding music'}
        className="group relative flex h-12 items-center gap-3 rounded-full border border-gold/60 bg-emerald/95 px-4 text-parchment shadow-lg shadow-black/20 backdrop-blur-md transition-colors hover:bg-emerald-royal"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-crimson/85 text-champagne">
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
        </span>

        <div className="flex items-center gap-2 pr-1">
          {isPlaying ? (
            <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
              <span className="w-0.5 bg-gold animate-pulse h-2" />
              <span
                className="w-0.5 bg-champagne animate-pulse h-3.5"
                style={{ animationDelay: '150ms' }}
              />
              <span
                className="w-0.5 bg-gold animate-pulse h-2.5"
                style={{ animationDelay: '300ms' }}
              />
            </span>
          ) : (
            <Music className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
          )}
          <span className="text-sm font-medium text-parchment">
            {isPlaying ? 'Playing' : 'Calm Music'}
          </span>
        </div>
      </motion.button>

      <AnimatePresence>
        {(showInfo || isPlaying) && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            className="hidden sm:flex items-center gap-2 rounded-full border border-gold/40 bg-parchment/95 px-3.5 py-2 text-xs text-muted shadow-md backdrop-blur-md"
          >
            <Volume2 className="h-3.5 w-3.5 text-crimson" />
            <span className="font-medium text-ink">{trackTitle}</span>
            <span>·</span>
            <span>{artist}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
