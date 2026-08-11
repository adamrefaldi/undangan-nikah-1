import React, { useState, useEffect } from 'react';

export function CountdownTimer({ targetDate = "2026-10-24T09:00:00" }) {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isExpired: false
      };
    } else {
      timeLeft = {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isExpired: true
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (timeLeft.isExpired) {
    return (
      <div className="w-full max-w-md mx-auto my-6 p-6 rounded-2xl bg-amber-200/10 border border-amber-200/30 backdrop-blur-md text-center shadow-xl animate-fade-in">
        <span className="text-xs uppercase tracking-[0.25em] text-amber-200 font-medium block mb-1">
          Momen Spesial
        </span>
        <h3 className="text-xl md:text-2xl font-serif text-white font-semibold">
          Acara Sedang Berlangsung!
        </h3>
        <p className="text-xs text-stone-300 mt-1">
          Terima kasih atas doa dan restu Bapak/Ibu/Saudara/i
        </p>
      </div>
    );
  }

  const timeUnits = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds }
  ];

  return (
    <div className="w-full max-w-xl mx-auto my-6 animate-fade-in">
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4 text-center">
        {timeUnits.map((unit, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md shadow-lg transition-all duration-300"
          >
            <span className="text-2xl sm:text-4xl font-serif font-light text-amber-200 tracking-wider">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-stone-400 font-medium mt-1">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
