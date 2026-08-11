import React from 'react';
import { Calendar, MapPin, Heart } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 bg-stone-950 text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <img
          src="/images/cover_bg.png"
          alt="Background"
          className="w-full h-full object-cover filter grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-950/80 to-stone-950" />
      </div>

      <div className="max-w-2xl mx-auto flex flex-col items-center gap-6 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200/10 border border-amber-200/20 text-amber-200 text-xs tracking-widest uppercase font-medium">
          <Heart className="w-3.5 h-3.5 fill-amber-200/30" />
          <span>Walimatul 'Ursy</span>
        </div>

        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light tracking-wide text-white">
          Habib <span className="italic text-amber-200/80">&amp;</span> Adiba
        </h1>

        <p className="text-stone-300 font-serif italic text-lg md:text-xl max-w-md">
          "Dan di antara tanda-tanda (kebesaran-Nya) ialah Dia menciptakan pasangan-pasangan untukmu dari meksukmu sendiri..."
        </p>

        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-amber-200/40 to-transparent my-4" />

        {/* Date & Location Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg mt-2">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm text-left">
            <div className="p-2.5 rounded-lg bg-amber-200/10 text-amber-200">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-stone-400 font-medium">Tanggal Acara</p>
              <p className="text-sm font-semibold text-stone-100">Sabtu, 24 Oktober 2026</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm text-left">
            <div className="p-2.5 rounded-lg bg-amber-200/10 text-amber-200">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-stone-400 font-medium">Lokasi</p>
              <p className="text-sm font-semibold text-stone-100">Jakarta, Indonesia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
