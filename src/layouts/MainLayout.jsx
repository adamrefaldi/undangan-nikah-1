import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';

export function MainLayout() {
  return (
    <main className="min-h-screen w-full bg-stone-950 text-stone-100 font-sans">
      <HeroSection />
    </main>
  );
}
