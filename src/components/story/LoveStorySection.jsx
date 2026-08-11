import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, HeartHandshake, Calendar } from 'lucide-react';

export function LoveStorySection() {
  const stories = [
    {
      year: '15 Maret 2021',
      title: 'Pertama Kali Bertemu',
      description: 'Takdir mempertemukan kami pertama kali pada sebuah seminar kampus. Berawal dari diskusi singkat yang berlanjut menjadi pertemanan hangat.',
      icon: Sparkles,
    },
    {
      year: '20 Agustus 2022',
      title: 'Menjalin Komitmen',
      description: 'Setelah saling mengenal dan merasa cocok satu sama lain, kami memutuskan untuk berkomitmen melangkah bersama membangun impian.',
      icon: Heart,
    },
    {
      year: '10 Januari 2026',
      title: 'Hari Pertunangan',
      description: 'Di hadapan kedua keluarga besar, kami mengikat janji suci pertunangan dan memohon restu untuk melangkah ke jenjang pernikahan.',
      icon: HeartHandshake,
    },
    {
      year: '24 Oktober 2026',
      title: 'Menuju Pelaminan',
      description: 'Hari yang kami nantikan tiba. Kami siap mengucap janji suci dan mengarungi bahtera rumah tangga dalam ikatan suci pernikahan.',
      icon: Calendar,
    },
  ];

  return (
    <section className="py-20 px-6 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200/10 border border-amber-200/20 text-amber-200 text-xs tracking-widest uppercase font-medium">
            <Heart className="w-3.5 h-3.5 fill-amber-200/40 text-amber-200" />
            <span>Kisah Cinta</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-stone-100 font-light">
            Perjalanan Asmara Kami
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-md mx-auto">
            Setiap momen indah membawa kami semakin dekat hingga menyatu dalam ikatan suci pernikahan.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-amber-200/20 ml-4 sm:ml-32 space-y-12 py-4">
          {stories.map((story, idx) => {
            const IconComponent = story.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative pl-8 sm:pl-12 group"
              >
                {/* Node Icon */}
                <div className="absolute -left-[17px] top-0 flex items-center justify-center w-8 h-8 rounded-full bg-stone-900 border-2 border-amber-200 text-amber-200 group-hover:scale-110 group-hover:bg-amber-200 group-hover:text-stone-950 transition duration-300 shadow-md">
                  <IconComponent className="w-4 h-4" />
                </div>

                {/* Content Box */}
                <div className="bg-stone-900/50 border border-amber-200/10 hover:border-amber-200/30 p-6 sm:p-8 rounded-2xl backdrop-blur-md transition duration-300 shadow-xl space-y-2">
                  <span className="text-xs font-semibold tracking-widest uppercase text-amber-200/90">
                    {story.year}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-stone-100 font-normal">
                    {story.title}
                  </h3>
                  <p className="text-stone-300 text-sm leading-relaxed">
                    {story.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
