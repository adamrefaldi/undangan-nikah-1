import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, CreditCard, Copy, Check, MapPin, Heart } from 'lucide-react';

export function DigitalGift() {
  const [copiedAccount, setCopiedAccount] = useState(null);

  const bankAccounts = [
    {
      bank: 'BCA',
      accountNumber: '1234567890',
      accountHolder: 'Habib Ahmad',
      logoText: 'BCA',
    },
    {
      bank: 'Bank Mandiri',
      accountNumber: '0987654321',
      accountHolder: 'Adiba Khanza',
      logoText: 'MANDIRI',
    },
  ];

  const giftAddress = {
    recipient: 'Habib & Adiba',
    phone: '+62 812-3456-7890',
    address: 'Jl. Asia Afrika No. 8, Senayan, Kebayoran Baru, Jakarta Selatan, 12190',
  };

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(key);
    setTimeout(() => {
      setCopiedAccount(null);
    }, 2500);
  };

  return (
    <section className="py-20 px-6 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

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
            <Gift className="w-3.5 h-3.5 text-amber-200" />
            <span>Amplop Digital</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-stone-100 font-light">
            Hadiah &amp; Tanda Kasih
          </h2>
          <p className="text-stone-400 text-sm sm:text-base max-w-lg mx-auto">
            Doa restu Anda merupakan karunia terindah bagi kami. Namun jika Anda ingin memberikan hadiah, kami menyediakan amplop digital berikut:
          </p>
        </motion.div>

        {/* Bank Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {bankAccounts.map((account, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-8 rounded-3xl bg-stone-900/60 border border-amber-200/15 hover:border-amber-200/40 transition duration-500 backdrop-blur-md shadow-2xl flex flex-col justify-between space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-xl font-bold tracking-wider text-amber-200">
                  {account.logoText}
                </span>
                <CreditCard className="w-6 h-6 text-stone-400" />
              </div>

              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-stone-400 font-medium">Nomor Rekening</p>
                <p className="text-2xl font-mono tracking-widest font-semibold text-stone-100">
                  {account.accountNumber}
                </p>
                <p className="text-sm text-stone-300">a.n. {account.accountHolder}</p>
              </div>

              <button
                onClick={() => handleCopy(account.accountNumber, account.bank)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-amber-200/10 hover:border-amber-200/40 text-stone-200 hover:text-amber-200 font-medium text-xs transition duration-300 cursor-pointer"
              >
                {copiedAccount === account.bank ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Nomor Rekening Disalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-amber-200" />
                    <span>Salin Rekening</span>
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Physical Gift Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="p-8 rounded-3xl bg-stone-900/60 border border-amber-200/15 backdrop-blur-md shadow-2xl space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-200/10 text-amber-200 border border-amber-200/20 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg text-stone-100 font-normal">Kirim Kado Fisik</h3>
              <p className="text-xs text-stone-400">Alamat Pengiriman Kado Pernikahan</p>
            </div>
          </div>

          <div className="pl-12 space-y-1 text-sm text-stone-300 leading-relaxed">
            <p className="font-semibold text-stone-100">{giftAddress.recipient} ({giftAddress.phone})</p>
            <p>{giftAddress.address}</p>
          </div>

          <div className="pl-12 pt-2">
            <button
              onClick={() => handleCopy(`${giftAddress.recipient}\n${giftAddress.phone}\n${giftAddress.address}`, 'address')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-amber-200/10 hover:border-amber-200/40 text-stone-200 hover:text-amber-200 font-medium text-xs transition duration-300 cursor-pointer"
            >
              {copiedAccount === 'address' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Alamat Disalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-amber-200" />
                  <span>Salin Alamat</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {copiedAccount && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full bg-amber-200 text-stone-950 text-xs font-semibold shadow-2xl flex items-center gap-2 border border-amber-300"
          >
            <Check className="w-4 h-4" />
            <span>Berhasil disalin ke clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
