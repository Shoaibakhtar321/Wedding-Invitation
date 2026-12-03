# Royal Pakistani & Islamic Wedding Invitation

A frontend-only, customizable wedding invitation website designed with a **Pakistani & Islamic Luxury** aesthetic—blending Mughal architectural arches, Islamic geometric *jaali* patterns, emerald green, bridal crimson, antique gold, and warm ivory.

Built as a reusable commercial template: **edit one configuration file** (`src/config/wedding.config.ts`) to customize the entire website for each new couple.

---

## Features

- **Mughal Arch Hero**: Bismillah heading, Urdu greeting, couple names, wedding date & venue, and GSAP entrance choreography.
- **Live Wedding Countdown**: Deep emerald countdown timer (Days, Hours, Minutes, Seconds) with one-click **Save the Date (`.ics`)** calendar download.
- **Couple Introduction**: Symmetrical Bride & Groom portraits in Mughal arch frames—rendered in a **2-column side-by-side grid on mobile** so guests see both in one view.
- **Islamic & Cultural Blessings**: Accurate Arabic & English Quranic verse (Surah Ar-Rum 30:21), Bismillah, and Urdu invitation greeting (`Noto Nastaliq Urdu` & `Amiri` RTL typography).
- **Our Journey & Gallery**: Arch-framed story chapters and a responsive photo gallery with a keyboard-accessible lightbox.
- **Pakistani Wedding Events**: Dedicated themed cards for **Mehndi**, **Nikah**, **Baraat**, and **Walima**.
- **Venue & Hospitality**: Mughal arch venue card with Google Maps directions, valet parking, transit, and traditional dress code details.
- **Celebratory RSVP**: Conditional guest count, per-guest Dawat meal selection, form validation, and pre-filled **Send via WhatsApp** and **Send via Email** buttons (no backend required).
- **Calm Background Music Player**: Floating play/pause control supporting custom MP3 files with a built-in serene Web Audio ambient melody fallback.
- **Animated Love Scenery**: Subtle drifting hearts, rose petals, and gold sparkles (automatically respects `prefers-reduced-motion`).

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 8
- **Styling**: Tailwind CSS v4 (`src/tokens/index.css`)
- **Animations**: Framer Motion + GSAP (ScrollTrigger & SplitText)
- **Icons**: Lucide React
- **Fonts**: Playfair Display, Lato, Amiri (Arabic), Noto Nastaliq Urdu

---

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview the production build locally**
   ```bash
   npm run preview
   ```

---

## How to Customize for a Customer

1. **Update Couple & Event Details**  
   Open [`src/config/wedding.config.ts`](src/config/wedding.config.ts) and replace the placeholder data:
   - `couple`: Partner names, display names, monogram, hashtag, tagline
   - `islamic`: Bismillah, Urdu greetings, Quranic verse, closing dua
   - `coupleProfiles`: Bride & Groom full names, parents' names, bios, and portrait URLs
   - `event`: `dateDisplay`, `dateISO` (drives the countdown & `.ics` file), `timeDisplay`, `venueShort`
   - `timeline.events`: Mehndi, Nikah, Baraat, and Walima dates, times, and locations
   - `venue`: Venue name, full address, Google Maps URL, parking, directions, dress code
   - `gallery.images`: Couple & event photos
   - `rsvp`: RSVP deadline, `whatsappNumber` (digits only with country code, e.g. `923001234567`), `email`, and `mealOptions`
   - `music`: Track title, artist, and `audioUrl` (e.g. `'/music/song.mp3'` placed in `public/music/`)

2. **Update the Browser Tab Title**  
   Edit `<title>` in [`index.html`](index.html) to match the couple's names.

3. **Client Intake**  
   Use [`CLIENT_INTAKE_CHECKLIST.md`](CLIENT_INTAKE_CHECKLIST.md) to collect all required text, dates, and photos from your client before starting customization.

---

## Project Structure

```text
├── index.html                        # Fonts & page title
├── package.json                      # Dependencies & scripts
├── vite.config.ts                    # Vite configuration
├── CLIENT_INTAKE_CHECKLIST.md        # Questionnaire for wedding clients
└── src/
    ├── config/wedding.config.ts      # Single-file customer configuration
    ├── tokens/                       # Color palette & typography tokens
    ├── providers/                    # Theme & ReducedMotion providers
    └── app/
        ├── InvitationApp.tsx         # Main page composition
        ├── layout/layout.tsx         # Top navigation bar
        ├── components/               # IslamicOrnaments, LoveSceneryBg, MusicPlayer
        └── sections/                 # Hero, Countdown, Couple, Blessings, Story,
                                      # Timeline (Events), Venue, Gallery, RSVP, Gifts, Footer
```

---

## Deployment

Since this is a 100% static frontend app, run `npm run build` and deploy the `dist/` folder to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**.
