import React from 'react';
import { Heart } from 'lucide-react';

function InstagramIcon({ className }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

export function ProfileSection() {
  const groom = {
    name: 'Habib Ahmad, S.T.',
    nickName: 'Habib',
    parents: 'Putra Pertama dari Bapak Ahmad Hidayat & Ibu Rahmawati',
    order: 'Anak Pertama dari 3 Bersaudara',
    instagram: 'https://instagram.com/habib_ahmad',
    image: '/images/groom.png',
  };

  const bride = {
    name: 'Adiba Khanza, S.Ked.',
    nickName: 'Adiba',
    parents: 'Putri Kedua dari Bapak Ir. Bambang Sugianto & Ibu Siti Aminah',
    order: 'Anak Kedua dari 2 Bersaudara',
    instagram: 'https://instagram.com/adiba_khanza',
    image: '/images/bride.png',
  };

  return (
    <section className="py-20 px-6 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-12 relative z-10">
        {/* Section Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200/10 border border-amber-200/20 text-amber-200 text-xs tracking-widest uppercase font-medium">
            <Heart className="w-3.5 h-3.5 fill-amber-200/40 text-amber-200" />
            <span>Mempelai Bahagia</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-stone-100 font-light">
            Mempelai Pria <span className="italic text-amber-200">&amp;</span> Wanita
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-md mx-auto">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri pernikahan kami.
          </p>
        </div>

        {/* Profile Cards Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Groom Profile */}
          <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-stone-900/50 border border-amber-200/10 hover:border-amber-200/30 transition duration-500 backdrop-blur-md shadow-xl group">
            {/* Image Frame */}
            <div className="relative mb-6">
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-amber-200/40 via-amber-200/10 to-amber-200/40 blur-md opacity-70 group-hover:opacity-100 transition duration-500" />
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-2 border-amber-200/40 shadow-2xl">
                <img
                  src={groom.image}
                  onError={(e) => {
                    e.target.src = '/images/couple_hero.png';
                  }}
                  alt={groom.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Info */}
            <span className="text-xs uppercase tracking-widest text-amber-200 font-semibold mb-1">Mempelai Pria</span>
            <h3 className="font-serif text-2xl sm:text-3xl text-stone-100 font-normal mb-2">{groom.name}</h3>
            <p className="text-stone-300 text-sm max-w-xs leading-relaxed mb-1">{groom.parents}</p>
            <p className="text-stone-400 text-xs italic mb-6">{groom.order}</p>

            {/* Social Media Link */}
            <a
              href={groom.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-stone-200 hover:text-amber-200 hover:border-amber-200/40 hover:bg-amber-200/10 text-xs font-medium transition duration-300"
            >
              <InstagramIcon className="w-4 h-4 text-amber-200" />
              <span>@{groom.nickName.toLowerCase()}</span>
            </a>
          </div>

          {/* Bride Profile */}
          <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-stone-900/50 border border-amber-200/10 hover:border-amber-200/30 transition duration-500 backdrop-blur-md shadow-xl group">
            {/* Image Frame */}
            <div className="relative mb-6">
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-amber-200/40 via-amber-200/10 to-amber-200/40 blur-md opacity-70 group-hover:opacity-100 transition duration-500" />
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-2 border-amber-200/40 shadow-2xl">
                <img
                  src={bride.image}
                  onError={(e) => {
                    e.target.src = '/images/couple_hero.png';
                  }}
                  alt={bride.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Info */}
            <span className="text-xs uppercase tracking-widest text-amber-200 font-semibold mb-1">Mempelai Wanita</span>
            <h3 className="font-serif text-2xl sm:text-3xl text-stone-100 font-normal mb-2">{bride.name}</h3>
            <p className="text-stone-300 text-sm max-w-xs leading-relaxed mb-1">{bride.parents}</p>
            <p className="text-stone-400 text-xs italic mb-6">{bride.order}</p>

            {/* Social Media Link */}
            <a
              href={bride.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-stone-200 hover:text-amber-200 hover:border-amber-200/40 hover:bg-amber-200/10 text-xs font-medium transition duration-300"
            >
              <InstagramIcon className="w-4 h-4 text-amber-200" />
              <span>@{bride.nickName.toLowerCase()}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
