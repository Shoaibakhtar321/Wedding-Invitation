import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Heart, Mail, MessageCircle, RotateCcw, Sparkles } from 'lucide-react'
import { weddingConfig } from '@/config/wedding.config'
import { CornerFiligree, OrnamentalDivider } from '@/app/components/IslamicOrnaments'
import { LoveSceneryBg } from '@/app/components/LoveSceneryBg'

interface RSVPFormData {
  attending: 'yes' | 'no' | ''
  guests: number
  guestNames: string[]
  meals: Record<number, string>
  allergies: string
  note: string
  email: string
}

export const RSVPSection = () => {
  const { heading, subheading, deadline, whatsappNumber, email: coupleEmail, mealOptions } =
    weddingConfig.rsvp

  const [step, setStep] = useState<'form' | 'success'>('form')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState<RSVPFormData>({
    attending: '',
    guests: 1,
    guestNames: [''],
    meals: { 0: mealOptions[0]?.value || '' },
    allergies: '',
    note: '',
    email: '',
  })

  const handleGuestCountChange = (count: number) => {
    const newCount = Math.max(1, Math.min(8, count))
    setFormData((prev) => {
      const nextNames = [...prev.guestNames]
      const nextMeals = { ...prev.meals }

      if (newCount > prev.guests) {
        for (let i = prev.guests; i < newCount; i++) {
          nextNames[i] = ''
          nextMeals[i] = mealOptions[0]?.value || ''
        }
      } else {
        nextNames.length = newCount
        Object.keys(nextMeals).forEach((k) => {
          if (Number(k) >= newCount) delete nextMeals[Number(k)]
        })
      }

      return { ...prev, guests: newCount, guestNames: nextNames, meals: nextMeals }
    })
  }

  const validate = () => {
    const nextErrors: Record<string, string> = {}
    if (!formData.attending) {
      nextErrors.attending = 'Please let us know if you can join us.'
    }
    if (!formData.guestNames[0]?.trim()) {
      nextErrors.guestName0 = 'Please enter your name.'
    }
    if (formData.attending === 'yes') {
      formData.guestNames.forEach((name, idx) => {
        if (!name.trim()) nextErrors[`guestName${idx}`] = 'Guest name is required.'
      })
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStep('success')
  }

  const handleReset = () => {
    setFormData({
      attending: '',
      guests: 1,
      guestNames: [''],
      meals: { 0: mealOptions[0]?.value || '' },
      allergies: '',
      note: '',
      email: '',
    })
    setErrors({})
    setStep('form')
  }

  const buildShareMessage = () => {
    const statusText =
      formData.attending === 'yes'
        ? `Joyfully Accepts (${formData.guests} ${formData.guests === 1 ? 'guest' : 'guests'})`
        : 'Regretfully Declines'

    const guestDetails =
      formData.attending === 'yes'
        ? formData.guestNames
            .map((name, idx) => {
              const mealLabel =
                mealOptions.find((m) => m.value === formData.meals[idx])?.label || 'Standard'
              return `- ${name}: ${mealLabel}`
            })
            .join('\n')
        : `- ${formData.guestNames[0]}`

    return [
      `Assalamu Alaikum — Wedding RSVP for ${weddingConfig.couple.displayNames}`,
      `Status: ${statusText}`,
      `Guests:\n${guestDetails}`,
      formData.allergies ? `Dietary Notes: ${formData.allergies}` : null,
      formData.note ? `Duas / Note: ${formData.note}` : null,
      formData.email ? `Reply Email: ${formData.email}` : null,
    ]
      .filter(Boolean)
      .join('\n\n')
  }

  const whatsappHref = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    buildShareMessage()
  )}`
  const mailtoHref = `mailto:${coupleEmail}?subject=${encodeURIComponent(
    `RSVP: ${formData.guestNames[0] || 'Guest'} — ${weddingConfig.couple.displayNames}`
  )}&body=${encodeURIComponent(buildShareMessage())}`

  return (
    <section
      id="rsvp"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-parchment overflow-hidden"
      aria-labelledby="rsvp-heading"
    >
      <LoveSceneryBg opacity={0.18} />
      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-display italic text-lg text-gold-dim mb-2">With warm regards</p>
          <h2 id="rsvp-heading" className="font-display text-4xl sm:text-5xl text-ink mb-4">
            {heading}
          </h2>
          <OrnamentalDivider className="mb-4" />
          <p className="text-muted text-lg mb-2">{subheading}</p>
          <p className="text-sm text-emerald-royal font-medium">Kindly reply by {deadline}</p>
        </div>

        <div className="relative rounded-3xl bg-cream/65 border border-gold/55 p-6 sm:p-11 shadow-xl shadow-emerald/10">
          <CornerFiligree position="top-left" />
          <CornerFiligree position="top-right" />
          <CornerFiligree position="bottom-left" />
          <CornerFiligree position="bottom-right" />

          <AnimatePresence mode="wait">
            {step === 'form' ? (
              <motion.form
                key="rsvp-form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                onSubmit={handleSubmit}
                className="relative z-10 space-y-7"
                noValidate
              >
                {/* Attendance Choice */}
                <div>
                  <label className="block text-sm font-medium text-ink mb-3">
                    Will you be gracing us with your presence?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, attending: 'yes' }))}
                      className={`flex items-center justify-center gap-2.5 rounded-2xl border px-5 py-4 text-sm font-medium transition-all ${
                        formData.attending === 'yes'
                          ? 'border-gold bg-crimson text-parchment shadow-md shadow-crimson/25'
                          : 'border-gold/35 bg-parchment text-ink hover:border-crimson/50'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${formData.attending === 'yes' ? 'fill-champagne text-champagne' : 'text-crimson'}`} />
                      <span>Joyfully Accepts</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, attending: 'no' }))}
                      className={`flex items-center justify-center gap-2.5 rounded-2xl border px-5 py-4 text-sm font-medium transition-all ${
                        formData.attending === 'no'
                          ? 'border-burgundy bg-burgundy text-parchment shadow-md'
                          : 'border-gold/35 bg-parchment text-ink hover:border-burgundy/50'
                      }`}
                    >
                      <span>Regretfully Declines</span>
                    </button>
                  </div>
                  {errors.attending && (
                    <p className="mt-2 text-xs text-burgundy font-medium">{errors.attending}</p>
                  )}
                </div>

                {/* Primary Name when not attending or undecided */}
                {formData.attending !== 'yes' && (
                  <div>
                    <label htmlFor="primary-name" className="block text-sm font-medium text-ink mb-2">
                      Your Full Name
                    </label>
                    <input
                      id="primary-name"
                      type="text"
                      value={formData.guestNames[0]}
                      onChange={(e) => {
                        const next = [...formData.guestNames]
                        next[0] = e.target.value
                        setFormData((prev) => ({ ...prev, guestNames: next }))
                      }}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-gold/40 bg-parchment px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-emerald focus:outline-none"
                    />
                    {errors.guestName0 && (
                      <p className="mt-1.5 text-xs text-burgundy font-medium">{errors.guestName0}</p>
                    )}
                  </div>
                )}

                {/* Conditional Guest Details when Attending */}
                <AnimatePresence>
                  {formData.attending === 'yes' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-6 overflow-hidden"
                    >
                      <div>
                        <label htmlFor="guest-count" className="block text-sm font-medium text-ink mb-2">
                          Number of Guests in Your Family / Party
                        </label>
                        <select
                          id="guest-count"
                          value={formData.guests}
                          onChange={(e) => handleGuestCountChange(Number(e.target.value))}
                          className="w-full rounded-xl border border-gold/40 bg-parchment px-4 py-3 text-sm text-ink focus:border-emerald focus:outline-none"
                        >
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? 'Guest' : 'Guests'}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-4">
                        {formData.guestNames.map((name, idx) => (
                          <div
                            key={idx}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-parchment/90 p-4 border border-gold/30"
                          >
                            <div>
                              <label
                                htmlFor={`guest-name-${idx}`}
                                className="block text-xs font-medium text-muted mb-1.5"
                              >
                                Guest {idx + 1} Full Name
                              </label>
                              <input
                                id={`guest-name-${idx}`}
                                type="text"
                                value={name}
                                onChange={(e) => {
                                  const next = [...formData.guestNames]
                                  next[idx] = e.target.value
                                  setFormData((prev) => ({ ...prev, guestNames: next }))
                                }}
                                placeholder="Full name"
                                className="w-full rounded-xl border border-gold/35 bg-parchment px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-emerald focus:outline-none"
                              />
                              {errors[`guestName${idx}`] && (
                                <p className="mt-1 text-xs text-burgundy font-medium">
                                  {errors[`guestName${idx}`]}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor={`guest-meal-${idx}`}
                                className="block text-xs font-medium text-muted mb-1.5"
                              >
                                Dawat Preference
                              </label>
                              <select
                                id={`guest-meal-${idx}`}
                                value={formData.meals[idx] || ''}
                                onChange={(e) =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    meals: { ...prev.meals, [idx]: e.target.value },
                                  }))
                                }
                                className="w-full rounded-xl border border-gold/35 bg-parchment px-3.5 py-2.5 text-sm text-ink focus:border-emerald focus:outline-none"
                              >
                                {mealOptions.map((opt) => (
                                  <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div>
                        <label htmlFor="allergies" className="block text-sm font-medium text-ink mb-2">
                          Dietary Requirements or Allergies (Optional)
                        </label>
                        <input
                          id="allergies"
                          type="text"
                          value={formData.allergies}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, allergies: e.target.value }))
                          }
                          placeholder="e.g., nut allergy, low spice"
                          className="w-full rounded-xl border border-gold/40 bg-parchment px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-emerald focus:outline-none"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rsvp-email" className="block text-sm font-medium text-ink mb-2">
                      Your Email (Optional)
                    </label>
                    <input
                      id="rsvp-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gold/40 bg-parchment px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-emerald focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-burgundy font-medium">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="rsvp-note" className="block text-sm font-medium text-ink mb-2">
                      Duas &amp; Wishes for the Couple (Optional)
                    </label>
                    <input
                      id="rsvp-note"
                      type="text"
                      value={formData.note}
                      onChange={(e) => setFormData((prev) => ({ ...prev, note: e.target.value }))}
                      placeholder="May Allah bless your union..."
                      className="w-full rounded-xl border border-gold/40 bg-parchment px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-emerald focus:outline-none"
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-full bg-emerald py-4 px-8 text-sm font-medium text-parchment border border-gold/50 shadow-lg shadow-emerald/20 transition-colors hover:bg-emerald-royal"
                >
                  Confirm RSVP
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="rsvp-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative z-10 py-6 text-center space-y-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald text-gold border border-gold/60"
                >
                  {formData.attending === 'yes' ? (
                    <Sparkles className="w-7 h-7" />
                  ) : (
                    <Check className="w-7 h-7" />
                  )}
                </motion.div>

                <div>
                  <p className="font-display italic text-xl text-gold-dim mb-1">
                    {formData.attending === 'yes'
                      ? 'JazakAllah Khair — We look forward to welcoming you!'
                      : 'Thank you for your warm wishes'}
                  </p>
                  <h3 className="font-display text-3xl text-ink mb-2">
                    {formData.attending === 'yes'
                      ? `Delighted to celebrate with you, ${formData.guestNames[0]}`
                      : `You will be remembered in our duas, ${formData.guestNames[0]}`}
                  </h3>
                  <p className="text-muted text-sm max-w-md mx-auto">
                    Send your pre-filled RSVP directly to the families of{' '}
                    {weddingConfig.couple.displayNames} via WhatsApp or Email below.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-emerald px-6 py-3.5 text-sm font-medium text-parchment border border-gold/50 shadow-md transition-colors hover:bg-emerald-royal"
                  >
                    <MessageCircle className="w-4 h-4 text-gold" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <a
                    href={mailtoHref}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-gold bg-parchment px-6 py-3.5 text-sm font-medium text-emerald transition-colors hover:bg-cream"
                  >
                    <Mail className="w-4 h-4 text-gold-dim" />
                    <span>Send via Email</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-emerald transition-colors pt-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Submit another response</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
