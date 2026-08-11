import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { QuoteSection } from '../components/quote/QuoteSection';
import { ProfileSection } from '../components/profile/ProfileSection';
import { EventSection } from '../components/event/EventSection';
import { LoveStorySection } from '../components/story/LoveStorySection';
import { GallerySection } from '../components/gallery/GallerySection';

export function MainLayout() {
  return (
    <main className="min-h-screen w-full bg-stone-950 text-stone-100 font-sans overflow-x-hidden">
      <HeroSection />
      <QuoteSection />
      <ProfileSection />
      <LoveStorySection />
      <EventSection />
      <GallerySection />
    </main>
  );
}


