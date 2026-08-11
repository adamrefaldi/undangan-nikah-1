import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Maximize2, Camera } from 'lucide-react';
import { LightboxModal } from './LightboxModal';

export function GallerySection() {
  const images = [
    {
      src: '/images/gallery_1.png',
      fallback: '/images/couple_hero.png',
      alt: 'Momen Pre-wedding 1',
      caption: 'Langkah pertama menuju masa depan bersama.',
    },
    {
      src: '/images/gallery_2.png',
      fallback: '/images/couple_hero.png',
      alt: 'Momen Pre-wedding 2',
      caption: 'Tawa dan kebahagiaan dalam kesederhanaan.',
    },
    {
      src: '/images/gallery_3.png',
      fallback: '/images/couple_hero.png',
      alt: 'Momen Pre-wedding 3',
      caption: 'Janji suci yang selalu kita jaga.',
    },
    {
      src: '/images/couple_hero.png',
      fallback: '/images/cover_bg.png',
      alt: 'Momen Pre-wedding 4',
      caption: 'Menatap masa depan dengan satu tujuan.',
    },
  ];

  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <section className="py-20 px-6 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200/10 border border-amber-200/20 text-amber-200 text-xs tracking-widest uppercase font-medium">
            <Camera className="w-3.5 h-3.5 text-amber-200" />
            <span>Galeri Foto</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-stone-100 font-light">
            Momen Bahagia Kami
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-md mx-auto">
            Kumpulan kenangan indah dan dokumentasi perjalanan cinta kami.
          </p>
        </motion.div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setLightboxIndex(idx)}
              className="relative group cursor-pointer overflow-hidden rounded-2xl border border-amber-200/15 bg-stone-900 shadow-xl aspect-[3/4]"
            >
              {/* Image */}
              <img
                src={img.src}
                onError={(e) => {
                  e.target.src = img.fallback;
                }}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 filter brightness-95 group-hover:brightness-105"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                <div className="self-end p-2.5 rounded-full bg-amber-200 text-stone-950 shadow-lg">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-serif italic text-amber-200">{img.caption}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxIndex !== null}
        images={images}
        currentIndex={lightboxIndex || 0}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </section>
  );
}
