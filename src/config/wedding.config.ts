import bridal from '../assets/Bridal.png'
import groom from '../assets/Groom.png'
import image1 from '../assets/1st-our-story.png'

import g1 from '../assets/gallery image/Slice 1.png'
import g2 from '../assets/gallery image/Slice 2.png'
import g3 from '../assets/gallery image/Slice 3.png'
import g4 from '../assets/gallery image/Slice 4.png'
import g5 from '../assets/gallery image/Slice 5.png'
import g6 from '../assets/gallery image/Slice 6.png'

export interface StoryChapter {
  title: string
  date?: string
  image: string
  text: string
  reverse?: boolean
}

export type WeddingEventVariant = 'mehndi' | 'nikah' | 'baraat' | 'walima'

export interface TimelineEvent {
  variant?: WeddingEventVariant
  date?: string
  time: string
  title: string
  description: string
  location: string
  icon: string
}

export interface GalleryImage {
  src: string
  alt: string
  caption?: string
  credit?: string
}

export interface GiftItem {
  name: string
  description: string
  url: string
  icon: string
}

export interface CoupleProfile {
  role: string
  fullName: string
  parentsLine: string
  bio: string
  image: string
}

export interface WeddingConfig {
  couple: {
    partnerOne: string
    partnerTwo: string
    /** Displayed in Hero & Footer, e.g. "Zainab & Hamza" */
    displayNames: string
    /** Short monogram for crests/nav, e.g. "Z & H" */
    monogram: string
    /** Wedding hashtag, e.g. "#ZainabKiHamza" */
    hashtag: string
    /** Short romantic subtitle shown in the Hero */
    tagline: string
  }
  islamic: {
    bismillahArabic: string
    urduGreeting: string
    urduInvitationLine: string
    quranVerseArabic: string
    quranVerseTranslation: string
    quranVerseReference: string
    closingDuaArabic: string
    closingDuaTranslation: string
  }
  coupleProfiles: {
    heading: string
    subheading: string
    bride: CoupleProfile
    groom: CoupleProfile
  }
  event: {
    /** Human-readable wedding date, e.g. "November 21, 2026" */
    dateDisplay: string
    /** ISO 8601 date-time string for the live countdown timer */
    dateISO: string
    /** Ceremony start time display */
    timeDisplay: string
    /** Short venue summary shown in the Hero */
    venueShort: string
  }
  hero: {
    backgroundImage: string
    /** Warm welcome message above the names */
    welcomeNote: string
  }
  music: {
    enabled: boolean
    trackTitle: string
    artist: string
    /**
     * Direct URL to an MP3/audio file (e.g., placed in /public/music/song.mp3).
     * Leave empty or use a remote URL; if unavailable, a gentle synthesized melody plays.
     */
    audioUrl: string
  }
  story: {
    heading: string
    subheading: string
    chapters: StoryChapter[]
  }
  timeline: {
    heading: string
    subheading: string
    events: TimelineEvent[]
  }
  venue: {
    heading: string
    subheading: string
    name: string
    address: string
    mapUrl: string
    parking: string
    transport: string
    dressCode: string
  }
  gallery: {
    heading: string
    subheading: string
    images: GalleryImage[]
  }
  rsvp: {
    heading: string
    subheading: string
    deadline: string
    /** Phone number with country code, digits only (e.g. "923001234567") for WhatsApp RSVP sharing */
    whatsappNumber: string
    /** Email address for pre-filled RSVP emails */
    email: string
    mealOptions: { value: string; label: string }[]
  }
  gifts: {
    heading: string
    subheading: string
    note: string
    items: GiftItem[]
  }
  footer: {
    loveNote: string
    urduFarewell: string
    email: string
    phone: string
    instagram: string
    website: string
  }
}

/**
 * ============================================================================
 * CUSTOMER WEDDING CONFIGURATION
 * Edit this single file to customize the invitation for each couple.
 * ============================================================================
 */
export const weddingConfig: WeddingConfig = {
  couple: {
    partnerOne: 'Zainab',
    partnerTwo: 'Hamza',
    displayNames: 'Zainab & Hamza',
    monogram: 'Z & H',
    hashtag: '#ZainabAndHamza2026',
    tagline:
      'With the blessings of Allah (SWT) and our beloved families, we invite you to share in the joy of our wedding celebrations.',
  },
  islamic: {
    bismillahArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
    urduGreeting: 'شادی کی پرمسرت تقریب میں خوش آمدید',
    urduInvitationLine:
      'اللہ تعالیٰ کے فضل و کرم سے ہمارے خاندان آپ کو اس بابرکت موقع پر شرکت کی دعوت دیتے ہیں',
    quranVerseArabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    quranVerseTranslation:
      'And among His signs is that He created for you spouses from among yourselves so that you may find tranquility in them, and He placed between you affection and mercy.',
    quranVerseReference: 'Surah Ar-Rum (30:21)',
    closingDuaArabic: 'بَارَكَ اللّٰهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    closingDuaTranslation:
      'May Allah bless you both, shower His blessings upon you, and unite you together in goodness.',
  },
  coupleProfiles: {
    heading: 'The Bride & Groom',
    subheading: 'Two hearts united by faith, family, and a shared journey ahead.',
    bride: {
      role: 'The Bride',
      fullName: 'Zainab Tariq',
      parentsLine: 'Daughter of Mr. Tariq Mahmood & Mrs. Ayesha Tariq',
      bio: 'An architect with a love for Mughal heritage, poetry, and warm family gatherings.',
      image: bridal
    },
    groom: {
      role: 'The Groom',
      fullName: 'Hamza Siddiqui',
      parentsLine: 'Son of Mr. Salman Siddiqui & Mrs. Nadia Salman',
      bio: 'A physician who finds joy in quiet mornings, travel, and bringing smiles to everyone around him.',
      image: groom
    },
  },
  event: {
    dateDisplay: 'December 12, 2026',
    dateISO: '2026-11-21T16:00:00',
    timeDisplay: '4:00 PM',
    venueShort: 'Pearl Continental Lawn & Royal Marquee, Lahore',
  },
  hero: {
    backgroundImage:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1920&q=85',
    welcomeNote: 'In the Name of Allah, the Most Gracious, the Most Merciful',
  },
  music: {
    enabled: true,
    trackTitle: 'Instrumental Sufi & Oud Melody',
    artist: 'Traditional Wedding Ambience',
    // Replace with '/music/your-song.mp3' in the public folder for a custom track
    audioUrl: '',
  },
  story: {
    heading: 'Our Journey',
    subheading: 'Written by fate, nurtured with prayers, and celebrated with our loved ones.',
    chapters: [
      {
        title: 'Where Paths Crossed',
        date: 'Spring 2023',
        image: image1,
        text: 'What began as a warm introduction between two families in Lahore quickly turned into effortless conversations over chai, shared values, and a quiet certainty that felt like home.',
        reverse: false,
      },
      {
        title: 'Baat Pakki & Blessings',
        date: 'Winter 2025',
        image:
          'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
        text: 'Surrounded by elders’ duas, mithai, and joyful laughter, our families came together to formalize our bond with gratitude and excitement.',
        reverse: true,
      },
    ],
  },
  timeline: {
    heading: 'Wedding Festivities',
    subheading: 'Each celebration holds its own tradition, warmth, and cherished memories.',
    events: [
      {
        variant: 'mehndi',
        date: 'Friday, December 11, 2026',
        time: '7:00 PM',
        title: 'Mehndi',
        description:
          'An evening of marigold garlands, henna artistry, dholki songs, and vibrant traditional festivities.',
        location: 'Chinar Courtyard, Gulberg, Lahore',
        icon: '🌼',
      },
      {
        variant: 'nikah',
        date: 'Saturday, December 12, 2026',
        time: '4:00 PM',
        title: 'Nikah',
        description:
          'The sacred solemnization of our marriage with Quran recitation, duas, and heartfelt blessings.',
        location: 'Badshahi Heritage Pavilion, Lahore',
        icon: '🕌',
      },
      {
        variant: 'baraat',
        date: 'Sunday, December 13, 2026',
        time: '7:30 PM',
        title: 'Baraat',
        description:
          'A royal evening welcoming the groom’s procession with rose petals, traditional cuisine, and Rukhsati.',
        location: 'Royal Palm Grand Marquee, Lahore',
        icon: '🌹',
      },
      {
        variant: 'walima',
        date: 'Monday, December 14, 2026',
        time: '2:00 PM',
        title: 'Walima',
        description:
          'A graceful Sunnah reception hosted by the groom’s family to celebrate our new beginning together.',
        location: 'Pearl Continental Grand Ballroom, Lahore',
        icon: '✨',
      },
    ],
  },
  venue: {
    heading: 'Venue & Hospitality',
    subheading: 'We look forward to welcoming you with warmth and traditional Pakistani hospitality.',
    name: 'Royal Palm Grand Marquee',
    address: '52 Canal Bank Road, Mughalpura, Lahore 54000, Pakistan',
    mapUrl: 'https://maps.google.com/?q=Lahore+Pakistan',
    parking:
      'Complimentary valet parking is arranged at the main marquee gate for all guests.',
    transport:
      'Easily accessible via Canal Bank Road; dedicated family concierge available at the entrance.',
    dressCode: 'Traditional Pakistani Formal — Sharara, Gharara, Lehenga, or Sherwani & Waistcoat.',
  },
  gallery: {
    heading: 'Captured Moments',
    subheading: 'Pre-wedding portraits, heirloom details, and moments of celebration.',
    images: [
      {
        src: g1,
        alt: 'Traditional wedding portrait',
        caption: 'Timeless elegance & grace',
        credit: 'Noor Studio',
      },
      {
        src: g2,
        alt: 'Floral wedding stage decor',
        caption: 'Roses, marigolds & candlelight',
        credit: 'Noor Studio',
      },
      {
        src: g3,
        alt: 'Couple walking together',
        caption: 'Walking into forever',
        credit: 'Noor Studio',
      },
      {
        src: g4,
        alt: 'Joyful celebration moment',
        caption: 'Surrounded by prayers & joy',
        credit: 'Noor Studio',
      },
      {
        src: g5,
        alt: 'Engagement keepsake',
        caption: 'A promise sealed with faith',
        credit: 'Noor Studio',
      },
      {
        src: g6,
        alt: 'Evening wedding lights',
        caption: 'Under the Lahore night sky',
        credit: 'Noor Studio',
      },
    ],
  },
  rsvp: {
    heading: 'Kindly Respond',
    subheading: 'Your presence and duas are the greatest blessing to our families.',
    deadline: 'December 5, 2026',
    whatsappNumber: '+923060227767',
    email: 'shoaibsakhtar6@gmail.com',
    mealOptions: [
      { value: 'traditional-dawat', label: 'Traditional Lahori Dawat (Halal)' },
      { value: 'mutton-kunna', label: 'Shahi Mutton Kunna & Naan (Halal)' },
      { value: 'chicken-biryani', label: 'Zafrani Chicken Biryani & Kebabs (Halal)' },
      { value: 'vegetarian-thali', label: 'Vegetarian Royal Feast' },
    ],
  },
  gifts: {
    heading: 'Duas & Well Wishes',
    subheading:
      'No boxed gifts please — your warm presence and heartfelt prayers mean the world to us.',
    note: 'For loved ones joining from afar who wish to send a blessing, options are shared below.',
    items: [
      {
        name: 'Sadaqah & Charity',
        description: 'Contribute to a local education & clean water initiative in our honor.',
        url: 'https://example.com/charity',
        icon: '🤲',
      },
      {
        name: 'Umrah & Honeymoon Fund',
        description: 'Bless our first journey together as husband and wife.',
        url: 'https://example.com/journey',
        icon: '🕋',
      },
      {
        name: 'New Home Blessings',
        description: 'Warm wishes as we build our home together with love and faith.',
        url: 'https://example.com/home',
        icon: '🏡',
      },
      {
        name: 'Send a Personal Dua',
        description: 'Share a handwritten blessing or memory for our wedding keepsake book.',
        url: '#rsvp',
        icon: '💌',
      },
    ],
  },
  footer: {
    loveNote: 'With gratitude to Allah (SWT) and our beloved families.',
    urduFarewell: 'آپ کی دعاؤں کے طلبگار',
    email: 'hello@zainabandhamza.com',
    phone: '+92 300 123 4567',
    instagram: '@zainabhamza2026',
    website: 'zainabandhamza.com',
  },
}
