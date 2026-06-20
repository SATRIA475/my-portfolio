import React from 'react';
// 1. Import useTheme dari context lu
import { useTheme } from '../context/ThemeContext';

export default function About() {
  // 2. Ambil data colors dari context
  const { colors } = useTheme();

  return (
    <section
      id="about"
      style={{
        // Gunakan dinamis color dari context, jangan pakai bg-... atau text-... di className
        backgroundColor: colors.bg,
        color: colors.text,
        transition: 'all 0.5s ease'
      }}
      // Jurus fleksibel: grid-cols-1 di HP, md:grid-cols-2 di laptop
      className="w-full py-16 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* Sisi Kiri: Foto/Ilustrasi (Otomatis di atas kalau di HP) */}
        <div className="flex justify-center">
          <div
            style={{ borderColor: colors.accent }}
            className="w-64 h-64 md:w-80 md:h-80 rounded-2xl border-4 shadow-xl overflow-hidden"
          >
            <div className="w-full h-full bg-slate-500/10 flex items-center justify-center">
              {/* Gambar Lu */}
              <span className="text-sm opacity-50">Foto Satria</span>
            </div>
          </div>
        </div>

        {/* Sisi Kanan: Teks Tentang Saya */}
        <div className="space-y-4 text-center md:text-left">
          <h2
            style={{ color: colors.text }}
            className="text-3xl md:text-4xl font-bold tracking-tight"
          >
            Tentang Saya
          </h2>
          <p
            style={{ color: colors.textSecondary }}
            className="text-base md:text-lg leading-relaxed opacity-90"
          >
            Silakan masukkan deskripsi diri lu di sini. Teks ini otomatis fleksibel
            dan warnanya bakal ikut berubah smooth pas sakelar tema diklik!
          </p>
        </div>

      </div>
    </section>
  );
}