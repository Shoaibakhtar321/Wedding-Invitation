import { InviteLayout } from '@/app/layout'
import { HeroSection } from '@/app/sections/hero'
import { CountdownSection } from '@/app/sections/countdown'
import { CoupleSection } from '@/app/sections/couple'
import { BlessingsSection } from '@/app/sections/blessings'
// import { StorySection } from '@/app/sections/story'
import { TimelineSection } from '@/app/sections/timeline'
import { VenueSection } from '@/app/sections/venue'
import { GallerySection } from '@/app/sections/gallery'
import { RSVPSection } from '@/app/sections/rsvp'
// import { GiftsSection } from '@/app/sections/gifts'
import { Footer } from '@/app/sections/footer'
import { MusicPlayer } from '@/app/components/MusicPlayer'

export function InvitationApp() {
  return (
    <InviteLayout>
      <HeroSection />
      <CoupleSection />
      <CountdownSection />
      <BlessingsSection />
      {/* <StorySection /> */}
      <TimelineSection />
      <GallerySection />
      <VenueSection />
      <RSVPSection />
      {/* <GiftsSection /> */}
      <Footer />
      <MusicPlayer />
    </InviteLayout>
  )
}
