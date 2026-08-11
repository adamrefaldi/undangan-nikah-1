import React from 'react';
import { Calendar, Clock, MapPin, ExternalLink, CalendarPlus, Heart } from 'lucide-react';

export function EventSection() {
  const events = [
    {
      title: 'Akad Nikah',
      day: 'Sabtu',
      date: '24 Oktober 2026',
      time: '08.00 - 10.00 WIB',
      location: 'Masjid Raya Jakarta',
      address: 'Jl. Utama No. 1, Senayan, Kebayoran Baru, Jakarta Selatan',
      mapsUrl: 'https://maps.google.com/?q=Masjid+Raya+Jakarta',
      calendarUrl: 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Akad+Nikah+Habib+%26+Adiba&dates=20261024T010000Z/20261024T030000Z&details=Acara+Akad+Nikah+Habib+Ahmad+%26+Adiba+Khanza&location=Masjid+Raya+Jakarta',
    },
    {
      title: 'Resepsi Nikah',
      day: 'Sabtu',
      date: '24 Oktober 2026',
      time: '11.00 - 14.00 WIB',
      location: 'Grand Ballroom Hotel Mulia',
      address: 'Jl. Asia Afrika No. 8, Senayan, Jakarta Pusat',
      mapsUrl: 'https://maps.google.com/?q=Hotel+Mulia+Senayan+Jakarta',
      calendarUrl: 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Resepsi+Nikah+Habib+%26+Adiba&dates=20261024T040000Z/20261024T070000Z&details=Acara+Resepsi+Pernikahan+Habib+Ahmad+%26+Adiba+Khanza&location=Grand+Ballroom+Hotel+Mulia+Jakarta',
    },
  ];

  return (
    <section className="py-20 px-6 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-12 relative z-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200/10 border border-amber-200/20 text-amber-200 text-xs tracking-widest uppercase font-medium">
            <Heart className="w-3.5 h-3.5 fill-amber-200/40 text-amber-200" />
            <span>Waktu & Lokasi</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-stone-100 font-light">
            Jadwal Rangkaian Acara
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-md mx-auto">
            Insya Allah rangkaian acara pernikahan kami akan diselenggarakan pada waktu dan tempat berikut:
          </p>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((evt, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between p-8 rounded-3xl bg-stone-900/60 border border-amber-200/15 hover:border-amber-200/40 transition duration-500 backdrop-blur-md shadow-2xl space-y-8 group"
            >
              {/* Event Header */}
              <div className="space-y-6">
                <div className="inline-block border-b border-amber-200/30 pb-2">
                  <h3 className="font-serif text-2xl sm:text-3xl text-amber-200 font-medium">
                    {evt.title}
                  </h3>
                </div>

                {/* Details List */}
                <div className="space-y-4">
                  {/* Date */}
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-amber-200/10 text-amber-200 border border-amber-200/20 shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-stone-400 font-medium">Hari & Tanggal</p>
                      <p className="text-sm font-semibold text-stone-100">{evt.day}, {evt.date}</p>
                    </div>
                  </div>

                  {/* Time */}
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-amber-200/10 text-amber-200 border border-amber-200/20 shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-stone-400 font-medium">Waktu</p>
                      <p className="text-sm font-semibold text-stone-100">{evt.time}</p>
                    </div>
                  </div>

                  {/* Location & Address */}
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-amber-200/10 text-amber-200 border border-amber-200/20 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-stone-400 font-medium">Tempat</p>
                      <p className="text-sm font-semibold text-stone-100">{evt.location}</p>
                      <p className="text-xs text-stone-400 mt-1 leading-relaxed">{evt.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/5">
                {/* Google Maps Button */}
                <a
                  href={evt.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-200 text-stone-950 font-semibold text-xs hover:bg-amber-100 transition duration-300 shadow-lg shadow-amber-200/10"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Lihat Lokasi</span>
                </a>

                {/* Save to Calendar Button */}
                <a
                  href={evt.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-amber-200/10 hover:border-amber-200/40 text-stone-200 hover:text-amber-200 font-medium text-xs transition duration-300"
                >
                  <CalendarPlus className="w-4 h-4 text-amber-200" />
                  <span>Simpan Kalender</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
