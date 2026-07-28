import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function Certificates() {
  const [selectedFilter, setSelectedFilter] = useState('Semua')
  const [activeIdx, setActiveIdx] = useState(0)
  const [activeImgIdx, setActiveImgIdx] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { isDark, colors } = useTheme()

  const certificates = [
    {
      title: "Membangun Aplikasi Gen AI dengan Microsoft Azure",
      issuer: "Dicoding x Microsoft",
      category: "Event",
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
      category: "Dicoding",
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
      category: "Event Lainnya",
      date: "Juli 2026",
      images: [
        "/certificates/Pengembangan_kiro (1).png",
        "/certificates/Pengembangan_kiro (2).png",
        "/certificates/Pengembangan_kiro (3).png"
      ]
    },
    {
      title: "Sertifikat Dalam Proses",
      issuer: "—",
      category: "Dicoding",
      date: "Segera",
      images: [],
      pending: true
    },
    {
      title: "Sertifikat Dalam Proses",
      issuer: "—",
      category: "Event Lainnya",
      date: "Segera",
      images: [],
      pending: true
    }
  ]

  const filters = ['Semua', 'Dicoding', 'Event', 'Event Lainnya']

  const filteredCertificates = certificates.filter(cert => {
    if (selectedFilter === 'Semua') return true
    return cert.category === selectedFilter
  })

  useEffect(() => {
    setActiveIdx(0)
    setActiveImgIdx(0)
  }, [selectedFilter])

  useEffect(() => {
    setActiveImgIdx(0)
  }, [activeIdx])

  const currentCert = filteredCertificates.filter(c => !c.pending)[activeIdx] || filteredCertificates.find(c => !c.pending)

  return (
    <section
      id="certificates"
      style={{ backgroundColor: colors.bg }}
      className="py-20 px-6 transition-colors duration-300 relative"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span style={{ color: colors.accent }} className="text-xs font-bold tracking-widest uppercase">
              Kredensial & Kompetensi
            </span>
            <h2
              style={{ color: colors.text }}
              className="text-3xl md:text-4xl font-extrabold mt-1 tracking-tight"
            >
              Verified Achievements
            </h2>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const isActive = selectedFilter === filter
              return (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  style={{
                    backgroundColor: isActive
                      ? colors.accent
                      : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'),
                    color: isActive
                      ? '#FFFFFF'
                      : colors.textSecondary,
                    borderColor: isActive ? colors.accent : colors.border
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 border hover:opacity-90 active:scale-95"
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </div>

        {/* Content */}
        {filteredCertificates.length === 0 ? (
          <div className="text-center py-20 px-6 border-2 border-dashed rounded-3xl opacity-60" style={{ borderColor: colors.border }}>
            <p style={{ color: colors.text }}>
              Belum ada sertifikat di kategori <span className="font-bold">{selectedFilter}</span>.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* LEFT: List */}
            <div className="lg:col-span-5 flex flex-col gap-3 order-2 lg:order-1">
              {filteredCertificates.map((cert, idx) => {
                const isActive = idx === activeIdx

                if (cert.pending) {
                  return (
                    <div
                      key={idx}
                      style={{
                        backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                        borderColor: colors.border
                      }}
                      className="p-4 rounded-2xl border-2 border-dashed flex gap-4 items-center opacity-60 cursor-default"
                    >
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: 'transparent' }} />
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-center gap-2 mb-1">
                          <span style={{ color: colors.textSecondary }} className="text-xs font-medium truncate opacity-50">
                            Segera Hadir
                          </span>
                          <span
                            style={{ color: '#F59E0B', backgroundColor: 'rgba(251,191,36,0.1)', borderColor: 'rgba(251,191,36,0.3)' }}
                            className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border flex items-center gap-1"
                          >
                            <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
                            Proses
                          </span>
                        </div>
                        <div
                          style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)' }}
                          className="h-3.5 rounded-md animate-pulse w-4/5"
                        />
                      </div>
                    </div>
                  )
                }

                return (
                  <div
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      backgroundColor: isActive
                        ? (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.9)')
                        : (isDark ? colors.card : '#FFFFFF'),
                      borderColor: isActive ? colors.accent : colors.border,
                    }}
                    className={`p-4 rounded-2xl cursor-pointer transition-all duration-200 border flex gap-4 items-center relative group ${
                      isActive ? 'shadow-lg scale-[1.01]' : 'hover:border-slate-400 dark:hover:border-slate-600 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div
                      style={{ backgroundColor: isActive ? colors.accent : 'transparent' }}
                      className="w-2 h-2 rounded-full transition-all duration-300 flex-shrink-0"
                    />
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between items-center gap-2 mb-1">
                        <span style={{ color: colors.textSecondary }} className="text-xs font-medium truncate">
                          {cert.issuer}
                        </span>
                        <span style={{ color: colors.accent2 }} className="text-[10px] font-bold uppercase tracking-wider bg-black/5 dark:bg-white/5 px-2 py-0.5 rounded-md">
                          {cert.category}
                        </span>
                      </div>
                      <h3
                        style={{ color: colors.text }}
                        className="text-sm font-semibold truncate leading-snug"
                      >
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* RIGHT: Preview */}
            {currentCert && (
              <div className="lg:col-span-7 order-1 lg:order-2 lg:sticky lg:top-24">
                <div
                  style={{
                    backgroundColor: isDark ? colors.card : '#FFFFFF',
                    borderColor: colors.border
                  }}
                  className="border rounded-3xl p-5 shadow-2xl relative transition-all duration-300"
                >
                  {/* Top Bar */}
                  <div className="flex justify-between items-center mb-4 pb-3 border-b border-black/5 dark:border-white/5">
                    <div className="pr-4">
                      <h4 style={{ color: colors.text }} className="text-sm font-bold line-clamp-1">
                        {currentCert.title}
                      </h4>
                      <p style={{ color: colors.textSecondary }} className="text-xs mt-1">
                        {currentCert.date}
                      </p>
                    </div>
                    <button
                      onClick={() => setIsModalOpen(true)}
                      style={{ color: colors.textSecondary }}
                      className="p-2 flex-shrink-0 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                      title="Lihat Ukuran Penuh"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                    </button>
                  </div>

                  {/* Image Canvas */}
                  <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 dark:bg-black/40 border border-black/5 dark:border-white/5 relative group flex items-center justify-center">
                    <img
                      src={currentCert.images[activeImgIdx]}
                      alt={`${currentCert.title} - Halaman ${activeImgIdx + 1}`}
                      className="w-full h-full object-contain transition-all duration-300"
                      key={`${activeIdx}-${activeImgIdx}`}
                    />
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-[10px] font-medium text-white px-2.5 py-1 rounded-full border border-white/10">
                      {activeImgIdx + 1} / {currentCert.images.length}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="flex gap-2 overflow-x-auto py-1 max-w-[70%] no-scrollbar">
                      {currentCert.images.map((img, pageIdx) => (
                        <button
                          key={pageIdx}
                          onClick={() => setActiveImgIdx(pageIdx)}
                          className={`relative w-12 h-9 rounded-lg overflow-hidden border transition-all flex-shrink-0 ${
                            activeImgIdx === pageIdx
                              ? 'ring-2 ring-emerald-400 border-transparent scale-105'
                              : 'opacity-50 hover:opacity-100 border-black/10 dark:border-white/10'
                          }`}
                        >
                          <img src={img} alt="thumb" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        disabled={activeImgIdx === 0}
                        onClick={() => setActiveImgIdx(prev => prev - 1)}
                        style={{ borderColor: colors.border, color: colors.text }}
                        className="w-8 h-8 border rounded-lg flex items-center justify-center disabled:opacity-20 hover:bg-black/5 dark:hover:bg-white/5 active:scale-95 transition-all text-xs font-bold"
                      >
                        ←
                      </button>
                      <button
                        disabled={activeImgIdx === currentCert.images.length - 1}
                        onClick={() => setActiveImgIdx(prev => prev + 1)}
                        style={{ borderColor: colors.border, color: colors.text }}
                        className="w-8 h-8 border rounded-lg flex items-center justify-center disabled:opacity-20 hover:bg-black/5 dark:hover:bg-white/5 active:scale-95 transition-all text-xs font-bold"
                      >
                        →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && currentCert && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setIsModalOpen(false)}
        >
          <div className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2 text-white/80 hover:text-white bg-white/10 p-2 rounded-full backdrop-blur-sm transition-colors"
            >
              ✕
            </button>
            <img
              src={currentCert.images[activeImgIdx]}
              alt={currentCert.title}
              className="max-h-[85vh] max-w-full object-contain rounded-lg"
            />
            <p className="text-white/80 text-xs mt-4 font-medium">
              {currentCert.title} — Halaman {activeImgIdx + 1} dari {currentCert.images.length}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
