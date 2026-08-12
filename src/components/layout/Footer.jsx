import React from 'react';
import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-16 px-6 bg-stone-950 text-stone-100 border-t border-amber-200/10 relative overflow-hidden text-center">
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto space-y-6 relative z-10">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-amber-200 font-semibold">
            Terima Kasih
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-stone-100">
            Habib <span className="italic text-amber-200">&amp;</span> Adiba
          </h2>
        </div>

        <p className="text-stone-400 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kami.
        </p>

        <p className="text-stone-500 text-xs italic">
          Kami yang berbahagia,<br />
          Keluarga Besar Bpk. Ahmad Hidayat &amp; Ibu Rahmawati<br />
          Keluarga Besar Bpk. Ir. Bambang Sugianto &amp; Ibu Siti Aminah
        </p>

        <div className="pt-8 border-t border-white/5 flex flex-col items-center gap-2">
          <p className="text-[11px] text-stone-500 flex items-center gap-1.5 font-sans">
            <span>Made by</span>
            <span className="text-stone-300 font-medium">Adam Refaldi</span>
          </p>
          <p className="text-[10px] text-stone-600">
            &copy; 2026 Habib &amp; Adiba Wedding Invitation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
