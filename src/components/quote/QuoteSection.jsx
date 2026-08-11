import React from 'react';
import { Quote } from 'lucide-react';

export function QuoteSection() {
  return (
    <section className="py-16 px-6 bg-stone-950 text-stone-100 flex justify-center items-center relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl w-full text-center relative z-10 space-y-6 bg-stone-900/60 border border-amber-200/10 p-8 sm:p-12 rounded-3xl backdrop-blur-md shadow-2xl">
        {/* Quote Icon */}
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-200/10 text-amber-200 border border-amber-200/20 mb-2">
          <Quote className="w-6 h-6 rotate-180" />
        </div>

        {/* Arabic Text (Optional Elegant Visual) */}
        <p className="font-serif text-2xl sm:text-3xl text-amber-200/90 leading-loose tracking-wide dir-rtl" lang="ar">
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
        </p>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 my-4">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-amber-200/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-amber-200/60" />
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-amber-200/40" />
        </div>

        {/* Indonesian Translation Quote */}
        <p className="text-stone-300 font-serif italic text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
          "Dan di antara tanda-tanda (kebesaran-Nya) ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."
        </p>

        {/* Reference Surah */}
        <div className="pt-2">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-amber-200/80 bg-amber-200/5 border border-amber-200/15">
            Q.S. Ar-Rum: 21
          </span>
        </div>
      </div>
    </section>
  );
}
