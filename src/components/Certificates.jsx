import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function Certificates() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [activeImgIdx, setActiveImgIdx] = useState(0)
  const { isDark, colors } = useTheme()

  const certificates = [
    {
      title: "Membangun Aplikasi Gen AI dengan Microsoft Azure",
      issuer: "Dicoding x Microsoft",
      date: "Juni 2026",
      images: [
        "/certificates/apresiasi.jpg",
        "/certificates/membangun_aplikasi_gen_ai (1).png",
        "/certificates/membangun_aplikasi_gen_ai (2).png",
        "/certificates/membangun_aplikasi_gen_ai (3).png"
      ]
    },
    {
      title: "Memulai Pemrograman dengan Python",
      issuer: "Dicoding",
      date: "Juli 2026",
      images: [
        "/certificates/belajar_python (1).png",
        "/certificates/belajar_python (2).png",
        "/certificates/belajar_python (3).png"
      ]
    },
    {
      title: "Spec-Driven Development dengan Kiro",
      issuer: "Kiro",
      date: "Juli 2026",
      images: [
        "/certificates/Pengembangan_kiro (1).png",
        "/certificates/Pengembangan_kiro (2).png",
        "/certificates/Pengembangan_kiro (3).png"
      ]
    }
  ]

  // Reset indeks gambar ke halaman pertama tiap kali user ganti sertifikat
  useEffect(() => {
    setActiveImgIdx(0)
  }, [activeIdx])

  const currentCert = certificates[activeIdx]

  return (
    <section
      id="certificates"
      style={{ backgroundColor: colors.bg }}
      className="py-24 px-6 transition-colors duration-300 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <span style={{ color: colors.accent }} className="text-xs font-bold tracking-widest uppercase">
            Kredensial & Kompetensi
          </span>
          <h2
            style={{ color: colors.text }}
            className="text-3xl md:text-4xl font-extrabold mt-1 flex items-center gap-4 transition-colors"
          >
            Verified Achievements
          </h2>
        </div>

        {/* Core Layout Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* SISI KIRI: Minimalist Interactive Timeline List (40% Width) */}
          <div className="lg:col-span-5 flex flex-col gap-4 order-2 lg:order-1">
            {certificates.map((cert, idx) => {
              const isActive = idx === activeIdx
              return (
                <div
                  key={idx}
                  onClick={() => setActiveIdx(idx)}
                  style={{
                    backgroundColor: isActive
                      ? (isDark ? 'rgba(128, 203, 196, 0.08)' : 'rgba(180, 235, 230, 0.25)')
                      : (isDark ? colors.card : '#FFFFFF'),
                    borderColor: isActive ? colors.accent : colors.border,
                  }}
                  className="border p-5 rounded-2xl cursor-pointer transition-all duration-300 flex gap-4 items-start relative group shadow-sm hover:shadow-md"
                >
                  {/* Indikator Garis Aktif */}
                  <div
                    style={{
                      backgroundColor: isActive ? colors.accent2 : 'transparent',
                    }}
                    className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl transition-all duration-300"
                  />

                  {/* Penomoran / Indeks */}
                  <div
                    style={{
                      color: isActive ? colors.accent : colors.textTertiary,
                      backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'
                    }}
                    className="text-xs font-bold w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  >
                    0{idx + 1}
                  </div>

                  {/* Detail Konten Teks */}
                  <div className="flex-grow">
                    <div className="flex justify-between items-baseline gap-2 mb-1">
                      <span style={{ color: colors.textSecondary }} className="text-xs font-medium tracking-wide">
                        {cert.issuer}
                      </span>
                      <span style={{ color: colors.accent2 }} className="text-[11px] font-bold uppercase whitespace-nowrap">
                        {cert.date}
                      </span>
                    </div>
                    <h3
                      style={{ color: colors.text }}
                      className={`text-sm md:text-base font-semibold leading-snug transition-colors ${isActive ? 'text-[#80CBC4]' : 'group-hover:text-[#80CBC4]'
                        }`}
                    >
                      {cert.title}
                    </h3>
                  </div>
                </div>
              )
            })}
          </div>

          {/* SISI KANAN: The Live Dynamic Preview Stage (60% Width) */}
          <div className="lg:col-span-7 order-1 lg:order-2 lg:sticky lg:top-28">
            <div
              style={{
                backgroundColor: isDark ? colors.card : '#FFFFFF',
                borderColor: colors.border
              }}
              className="border rounded-3xl p-4 md:p-6 shadow-xl relative group overflow-hidden transition-all duration-300"
            >
              {/* Bingkai Layar Sertifikat */}
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-950/5 dark:bg-black/20 border border-black/5 dark:border-white/5 relative flex items-center justify-center">
                <img
                  src={currentCert.images[activeImgIdx]}
                  alt={`${currentCert.title} - Page ${activeImgIdx + 1}`}
                  className="w-full h-full object-contain transition-all duration-500 animate-fadeIn"
                  key={activeIdx + '-' + activeImgIdx} // Trigger re-animation on change
                />

                {/* Badge Total Halaman Dokumen */}
                <div
                  className="absolute top-4 right-4 bg-black/70 backdrop-blur-md text-[11px] font-bold text-white px-3 py-1.5 rounded-full border border-white/10"
                >
                  Halaman {activeImgIdx + 1} dari {currentCert.images.length}
                </div>
              </div>

              {/* Kontrol Navigasi Halaman di Bawah Gambar */}
              <div className="mt-5 flex justify-between items-center px-2">
                <div className="flex flex-col">
                  <span style={{ color: colors.textSecondary }} className="text-[11px] uppercase tracking-wider font-bold">
                    Sedang Dilihat
                  </span>
                  <span style={{ color: colors.text }} className="text-xs font-medium line-clamp-1 max-w-[220px] md:max-w-xs">
                    {currentCert.title}
                  </span>
                </div>

                {/* Tombol Panah Pager */}
                <div className="flex items-center gap-2">
                  <button
                    disabled={activeImgIdx === 0}
                    onClick={() => setActiveImgIdx(prev => prev - 1)}
                    style={{
                      borderColor: colors.border,
                      backgroundColor: activeImgIdx === 0 ? 'transparent' : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'),
                      color: colors.text
                    }}
                    className="w-9 h-9 border rounded-xl flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-all"
                  >
                    ←
                  </button>
                  <button
                    disabled={activeImgIdx === currentCert.images.length - 1}
                    onClick={() => setActiveImgIdx(prev => prev + 1)}
                    style={{
                      borderColor: colors.border,
                      backgroundColor: activeImgIdx === currentCert.images.length - 1 ? 'transparent' : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'),
                      color: colors.text
                    }}
                    className="w-9 h-9 border rounded-xl flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-all"
                  >
                    →
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}