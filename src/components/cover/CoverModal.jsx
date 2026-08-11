import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { MailOpen } from 'lucide-react';
import { useGuestName } from '../../hooks/useGuestName';

export function CoverModal({ isOpen, onOpen }) {
  const guestName = useGuestName('Tamu Undangan');
  const [isFading, setIsFading] = useState(false);

  if (!isOpen) return null;

  const handleOpenInvitation = () => {
    // 1. Trigger confetti burst
    try {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.8 },
        colors: ['#D4AF37', '#ffffff', '#E2C799', '#f5f5f5'],
        disableForReducedMotion: true
      });
    } catch (err) {
      console.log('Confetti effect trigger:', err);
    }

    // 2. Start smooth fade out transition
    setIsFading(true);

    // 3. Notify parent after animation completes
    setTimeout(() => {
      onOpen();
    }, 900);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between p-6 text-center select-none transition-all duration-1000 ease-in-out ${
        isFading
          ? 'opacity-0 scale-105 pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
    >
      {/* Background Image with Dark Luxury Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-stone-950">
        <img
          src="/images/cover_bg.png"
          alt="Habib & Adiba"
          className="w-full h-full object-cover object-center filter brightness-90"
        />
        {/* Soft Vignette & Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-stone-950/20 to-stone-950/90" />
        <div className="absolute inset-0 bg-radial from-transparent via-stone-950/30 to-stone-950/80" />
      </div>

      {/* Top Header Decorative Element */}
      <div className="pt-12 md:pt-16 animate-fade-in">
        <p className="font-serif italic text-white/80 text-lg md:text-xl tracking-widest font-light">
          The Wedding of
        </p>
      </div>

      {/* Center Couple Names & Guest Invitation Card */}
      <div className="my-auto py-8 max-w-lg w-full flex flex-col items-center gap-6 animate-fade-in">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-light tracking-wider drop-shadow-lg leading-tight">
          Habib <span className="font-serif italic font-normal text-amber-200/90">&amp;</span> Adiba
        </h1>

        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-amber-200/50 to-transparent my-2" />

        {/* Guest Personalized Greeting Box */}
        <div className="flex flex-col items-center gap-1.5 px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-2xl max-w-sm w-full">
          <span className="text-xs uppercase tracking-[0.25em] text-white/70 font-medium">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </span>
          <h2 className="text-xl md:text-2xl font-semibold text-white tracking-wide font-sans">
            {guestName}
          </h2>
          <span className="text-[11px] text-white/50 italic tracking-wider">
            Di Tempat
          </span>
        </div>

        {/* Open Invitation Button */}
        <button
          onClick={handleOpenInvitation}
          disabled={isFading}
          className="group relative mt-4 inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-white/15 hover:bg-white text-white hover:text-stone-900 border border-white/40 hover:border-white text-xs md:text-sm font-medium tracking-[0.2em] uppercase backdrop-blur-md transition-all duration-500 shadow-xl hover:shadow-white/20 active:scale-95 cursor-pointer"
        >
          <MailOpen className="w-4 h-4 transition-transform duration-500 group-hover:scale-110" />
          <span>Buka Undangan</span>
        </button>
      </div>

      {/* Bottom Footer Subtitle */}
      <div className="pb-8 text-white/60 text-xs tracking-widest uppercase font-light">
        #HabibAdibaWedding
      </div>
    </div>
  );
}
