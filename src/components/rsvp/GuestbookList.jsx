import React from 'react';
import { MessageSquare, CheckCircle2, XCircle, HelpCircle } from 'lucide-react';

export function GuestbookList({ guests }) {
  const getBadgeStyle = (status) => {
    switch (status) {
      case 'Hadir':
        return {
          bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          icon: CheckCircle2,
        };
      case 'Tidak Hadir':
        return {
          bg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
          icon: XCircle,
        };
      default:
        return {
          bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          icon: HelpCircle,
        };
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-amber-200/10 pb-3">
        <h3 className="font-serif text-lg text-stone-100 font-normal flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-amber-200" />
          <span>Ucapan &amp; Doa Restu</span>
        </h3>
        <span className="text-xs font-mono text-stone-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
          {guests.length} Pesan
        </span>
      </div>

      <div className="max-h-[420px] overflow-y-auto space-y-3.5 pr-2 custom-scrollbar">
        {guests.length === 0 ? (
          <p className="text-center py-8 text-stone-500 text-sm italic">
            Belum ada ucapan. Jadilah yang pertama memberikan doa restu!
          </p>
        ) : (
          guests.map((item, idx) => {
            const badge = getBadgeStyle(item.attendance);
            const Icon = badge.icon;

            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-stone-900/40 border border-white/5 hover:border-amber-200/20 transition duration-300 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-stone-100">{item.name}</span>
                    <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border font-medium ${badge.bg}`}>
                      <Icon className="w-3 h-3" />
                      <span>{item.attendance}</span>
                    </span>
                  </div>
                  <span className="text-[11px] text-stone-500">{item.timestamp}</span>
                </div>

                <p className="text-xs text-stone-300 leading-relaxed font-sans">{item.message}</p>
                {item.guestCount > 1 && (
                  <p className="text-[10px] text-stone-500 italic">Jumlah Tamu: {item.guestCount} orang</p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
