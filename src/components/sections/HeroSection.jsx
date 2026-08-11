import React from 'react';
import { Calendar, MapPin, Heart } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 bg-stone-950 text-white overflow-hidden">
      {/* Background Image & Soft Gradients */}
      <div className="absolute inset-0 -z-10 opacity-25">
        <img
          src="/images/cover_bg.png"
          alt="Background"
          className="w-full h-full object-cover filter grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-950/80 to-stone-950" />
      </div>

      <div className="max-w-3xl mx-auto flex flex-col items-center gap-6 animate-fade-in z-10">
        {/* Top Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200/10 border border-amber-200/20 text-amber-200 text-xs tracking-widest uppercase font-medium">
          <Heart className="w-3.5 h-3.5 fill-amber-200/40 text-amber-200" />
          <span>Walimatul 'Ursy</span>
        </div>

        {/* Main Title */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-wide text-white">
          Habib <span className="italic text-amber-200/90">&amp;</span> Adiba
        </h1>

        {/* Subtitle / Qur'an Quote */}
        <p className="text-stone-300 font-serif italic text-base md:text-lg max-w-lg leading-relaxed">
          "Dan di antara tanda-tanda (kebesaran-Nya) ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya."
        </p>

        {/* Couple Main Photo Frame */}
        <div className="relative my-4 group">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-200/30 via-amber-200/10 to-amber-200/30 blur-md opacity-70 group-hover:opacity-100 transition duration-500" />
          <div className="relative w-56 h-72 sm:w-64 sm:h-80 rounded-2xl overflow-hidden border-2 border-amber-200/30 shadow-2xl">
            <img
              src="/images/couple_hero.png"
              onError={(e) => {
                e.target.src = '/images/cover_bg.png';
              }}
              alt="Habib & Adiba"
              className="w-full h-full object-cover object-center filter brightness-95 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
          </div>
        </div>

        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-amber-200/50 to-transparent my-1" />

        {/* Event Date & Location Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md text-left">
            <div className="p-2.5 rounded-lg bg-amber-200/10 text-amber-200">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-stone-400 font-medium">Tanggal Acara</p>
              <p className="text-sm font-semibold text-stone-100">Sabtu, 24 Oktober 2026</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md text-left">
            <div className="p-2.5 rounded-lg bg-amber-200/10 text-amber-200">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-stone-400 font-medium">Lokasi Acara</p>
              <p className="text-sm font-semibold text-stone-100">Jakarta, Indonesia</p>
            </div>
          </div>
        </div>

        {/* Realtime Countdown Timer Component */}
        <div className="w-full mt-4">
          <p className="text-xs uppercase tracking-[0.2em] text-stone-400 font-medium mb-3">
            Menghitung Hari Menuju Hari Bahagia
          </p>
          <CountdownTimer targetDate="2026-10-24T09:00:00" />
        </div>
      </div>
    </section>
  );
}
