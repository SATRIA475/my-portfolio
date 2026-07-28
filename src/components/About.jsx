import React from 'react'
import { useTheme } from '../context/ThemeContext'

export default function About() {
  const { isDark, colors } = useTheme()

  const highlights = [
    "Siswa Rekayasa Perangkat Lunak (RPL)",
    "Pengembangan Web & Mobile Fullstack",
    "Clean Code & User Experience Focus",
    "Eksplorasi Teknologi Modern & AI"
  ]

  return (
    <section
      id="about"
      style={{ backgroundColor: colors.bg }}
      className="py-24 pt-32 px-6 transition-colors duration-300 relative overflow-hidden"
    >
      {/* Background decorative circles */}
      <div
        style={{ borderColor: `${colors.border}40` }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border rounded-full opacity-30"
      />
      <div
        style={{ borderColor: `${colors.border}30` }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border rounded-full opacity-20"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <h2
          style={{ color: colors.text }}
          className="text-3xl font-bold mb-16 flex items-center gap-4 transition-colors"
        >
          <span
            style={{ backgroundColor: colors.accent }}
            className="w-8 h-[3px] rounded-full transition-colors"
          />
          About Me
        </h2>

        {/* Content Grid */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* LEFT: Foto */}
          <div className="w-full sm:w-2/3 md:w-1/2 lg:w-5/12 max-w-sm">
            <div className="relative group mx-auto">
              {/* Shadow effect */}
              <div
                style={{
                  borderColor: colors.accent,
                  backgroundColor: `${colors.accent}15`
                }}
                className="absolute inset-0 rounded-2xl border-2 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300 ease-out"
              />
              
              {/* Foto container */}
              <div
                style={{
                  borderColor: colors.border,
                  backgroundColor: isDark ? 'rgba(30, 41, 59, 0.5)' : 'rgba(255, 255, 255, 0.8)'
                }}
                className="relative aspect-square rounded-2xl overflow-hidden border z-10 backdrop-blur-sm shadow-xl transition-all duration-300"
              >
                <img
                  src="/fotome/foto_me.jpg"
                  alt="Satria Arief Wibowo"
                  className="w-full h-full object-cover filter grayscale contrast-105 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-out"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Content */}
          <div className="w-full lg:w-7/12 space-y-6">
            <p
              style={{ color: colors.text }}
              className="text-lg leading-relaxed transition-colors font-normal"
            >
              Halo! Saya <strong style={{ color: colors.accent }} className="font-semibold">Satria Arief Wibowo</strong>, seorang pelajar Rekayasa Perangkat Lunak (RPL) yang berdedikasi dalam membangun aplikasi web dan mobile modern. Saya berfokus pada ekosistem JavaScript/TypeScript seperti{' '}
              <span
                style={{
                  backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
                  color: colors.accent
                }}
                className="px-2 py-0.5 rounded font-medium"
              >
                React, Next.js, Node.js, Express, dan MySQL
              </span>
              .
            </p>

            <p style={{ color: colors.textSecondary }} className="text-base leading-relaxed">
              Saya menyukai tantangan pembuatan sistem fullstack, integrasi API, hingga optimasi UI/UX agar aplikasi tidak hanya berjalan lancar, tetapi juga nyaman digunakan.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span
                    style={{ color: colors.accent }}
                    className="text-sm font-bold flex-shrink-0"
                  >
                    ▹
                  </span>
                  <span
                    style={{ color: colors.textSecondary }}
                    className="text-sm transition-colors"
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Download CV Button */}
            <div className="pt-6 flex flex-wrap items-center gap-4">
              <a
                href="/cv-satria/CV SATRIA ARIEF.W..pdf"
                download="CV_Satria_Arief_Wibowo.pdf"
                style={{
                  backgroundColor: colors.accent,
                  color: '#ffffff'
                }}
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl font-medium text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 group-hover:translate-y-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Download CV
              </a>

              <span
                style={{ color: colors.textSecondary }}
                className="text-xs tracking-wide opacity-80"
              >
                *Format PDF
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
