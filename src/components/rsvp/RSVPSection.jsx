import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle, Users } from 'lucide-react';
import { GuestbookList } from './GuestbookList';

export function RSVPSection() {
  const [guests, setGuests] = useState([
    {
      name: 'Budi Santoso & Keluarga',
      attendance: 'Hadir',
      guestCount: 2,
      message: 'Selamat untuk Habib & Adiba! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Aamiin.',
      timestamp: '1 jam yang lalu',
    },
    {
      name: 'Rina Wijaya',
      attendance: 'Hadir',
      guestCount: 1,
      message: 'Happy wedding Adiba & Habib! Lancar sampai hari H yaa 🎉✨',
      timestamp: '3 jam yang lalu',
    },
    {
      name: 'Dimas Prasetyo',
      attendance: 'Ragu-ragu',
      guestCount: 1,
      message: 'Selamat bro! Semoga acaranya sukses dan berkah selalu.',
      timestamp: '5 jam yang lalu',
    },
  ]);

  const [formData, setFormData] = useState({
    name: '',
    attendance: 'Hadir',
    guestCount: 1,
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newEntry = {
        name: formData.name,
        attendance: formData.attendance,
        guestCount: Number(formData.guestCount),
        message: formData.message,
        timestamp: 'Baru saja',
      };

      setGuests([newEntry, ...guests]);
      setFormData({
        name: '',
        attendance: 'Hadir',
        guestCount: 1,
        message: '',
      });
      setIsSubmitting(false);
      setShowSuccess(true);

      setTimeout(() => setShowSuccess(false), 4000);
    }, 600);
  };

  return (
    <section className="py-20 px-6 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200/10 border border-amber-200/20 text-amber-200 text-xs tracking-widest uppercase font-medium">
            <Mail className="w-3.5 h-3.5 text-amber-200" />
            <span>Konfirmasi Kehadiran</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-stone-100 font-light">
            RSVP &amp; Buku Tamu
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-md mx-auto">
            Mohon konfirmasi kehadiran Anda serta berikan doa restu hangat untuk kedua mempelai.
          </p>
        </motion.div>

        {/* Grid: Form & List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-3xl bg-stone-900/60 border border-amber-200/15 backdrop-blur-md shadow-2xl space-y-6"
          >
            <h3 className="font-serif text-xl text-stone-100 font-normal border-b border-amber-200/10 pb-3">
              Isi Kehadiran &amp; Ucapan
            </h3>

            {showSuccess && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Terima kasih! Pesan dan konfirmasi Anda berhasil dikirim.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="block text-stone-300 font-medium">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  placeholder="Masukkan nama Anda"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-stone-950/70 border border-white/10 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-200/50 transition"
                />
              </div>

              {/* Attendance */}
              <div className="space-y-1.5">
                <label className="block text-stone-300 font-medium">Konfirmasi Kehadiran *</label>
                <select
                  value={formData.attendance}
                  onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-stone-950/70 border border-white/10 text-stone-100 focus:outline-none focus:border-amber-200/50 transition cursor-pointer"
                >
                  <option value="Hadir">Hadir</option>
                  <option value="Tidak Hadir">Tidak Hadir</option>
                  <option value="Ragu-ragu">Ragu-ragu</option>
                </select>
              </div>

              {/* Guest Count */}
              {formData.attendance === 'Hadir' && (
                <div className="space-y-1.5">
                  <label className="block text-stone-300 font-medium">Jumlah Tamu (Orang)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={formData.guestCount}
                    onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-stone-950/70 border border-white/10 text-stone-100 focus:outline-none focus:border-amber-200/50 transition"
                  />
                </div>
              )}

              {/* Message */}
              <div className="space-y-1.5">
                <label className="block text-stone-300 font-medium">Ucapan &amp; Doa Restu *</label>
                <textarea
                  rows="4"
                  required
                  placeholder="Tuliskan harapan dan doa restu Anda..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-stone-950/70 border border-white/10 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-200/50 transition resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-amber-200 hover:bg-amber-100 text-stone-950 font-semibold text-xs transition duration-300 shadow-lg shadow-amber-200/10 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Mengirim...' : 'Kirim Konfirmasi & Ucapan'}</span>
              </button>
            </form>
          </motion.div>

          {/* Guestbook List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-3xl bg-stone-900/60 border border-amber-200/15 backdrop-blur-md shadow-2xl"
          >
            <GuestbookList guests={guests} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
