import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarPlus } from 'lucide-react'
import { weddingConfig } from '@/config/wedding.config'
import {
  CrescentMotif,
  JaaliPatternBg,
  OrnamentalDivider,
} from '@/app/components/IslamicOrnaments'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now()
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  }
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(weddingConfig.event.dateISO)
  )

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingConfig.event.dateISO))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const handleDownloadICS = () => {
    const startDate = new Date(weddingConfig.event.dateISO)
    const endDate = new Date(startDate.getTime() + 6 * 60 * 60 * 1000)

    const formatICSDate = (d: Date) =>
      d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Wedding Invitation//EN',
      'BEGIN:VEVENT',
      `DTSTART:${formatICSDate(startDate)}`,
      `DTEND:${formatICSDate(endDate)}`,
      `SUMMARY:${weddingConfig.couple.displayNames} Wedding`,
      `LOCATION:${weddingConfig.venue.name}, ${weddingConfig.venue.address}`,
      `DESCRIPTION:${weddingConfig.couple.tagline}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n')

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${weddingConfig.couple.displayNames.replace(/\s+/g, '-')}-Wedding.ics`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ]

  return (
    <section
      id="countdown"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-emerald text-parchment border-y border-gold/35 overflow-hidden"
      aria-label="Wedding countdown"
    >
      <JaaliPatternBg color="#E5D3A3" opacity={0.07} />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center justify-center gap-2 mb-3">
          <CrescentMotif color="#E5D3A3" className="w-6 h-6" />
        </div>

        <h2 className="font-display text-3xl sm:text-4xl text-parchment mb-3">
          {timeLeft.isPast
            ? 'Alhamdulillah — Celebrating Our Union'
            : `${weddingConfig.event.dateDisplay} at ${weddingConfig.event.timeDisplay}`}
        </h2>
        <p className="text-champagne/85 text-base max-w-xl mx-auto mb-6">
          {weddingConfig.event.venueShort}
        </p>

        <OrnamentalDivider light className="mb-10" />

        {!timeLeft.isPast && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto mb-10">
            {units.map((unit) => (
              <motion.div
                key={unit.label}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl bg-emerald-royal/80 border border-gold/45 px-4 py-6 shadow-lg shadow-black/15"
              >
                <div className="font-display text-4xl sm:text-5xl text-gold font-normal tabular-nums mb-1">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="text-sm text-champagne/90 font-medium">{unit.label}</div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.button
          type="button"
          onClick={handleDownloadICS}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-gold/70 bg-parchment px-7 py-3 text-sm font-medium text-emerald shadow-md transition-colors hover:bg-champagne"
        >
          <CalendarPlus className="h-4 w-4 text-gold-dim" />
          <span>Save the Date to Calendar</span>
        </motion.button>
      </div>
    </section>
  )
}
