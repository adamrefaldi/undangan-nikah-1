import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { QuoteSection } from '../components/quote/QuoteSection';
import { ProfileSection } from '../components/profile/ProfileSection';
import { EventSection } from '../components/event/EventSection';
import { LoveStorySection } from '../components/story/LoveStorySection';
import { GallerySection } from '../components/gallery/GallerySection';
import { DigitalGift } from '../components/gift/DigitalGift';
import { RSVPSection } from '../components/rsvp/RSVPSection';
import { Footer } from '../components/layout/Footer';

export function MainLayout() {
  return (
    <main className="min-h-screen w-full bg-stone-950 text-stone-100 font-sans overflow-x-hidden">
      <HeroSection />
      <QuoteSection />
      <ProfileSection />
      <LoveStorySection />
      <EventSection />
      <GallerySection />
      <DigitalGift />
      <RSVPSection />
      <Footer />
    </main>
  );
}



