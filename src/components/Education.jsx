import React from 'react'
import { useTheme } from '../context/ThemeContext'

// Data Sekolah Sesuai Gambar
const EDUCATION_DATA = [
  {
    id: 1,
    schoolName: 'SDN SUKATANI 4 DEPOK',
    degree: 'Primary School',
    major: 'Primary School',
    period: '2015 - 2021',
    location: 'Depok, Indonesia',
    logoUrl: '/logo sekolah/SDN 4.png' // Masukkan file logo di public/logos/
  },
  {
    id: 2,
    schoolName: 'SMP Negeri 11 Depok',
    degree: 'Middle School',
    major: 'Middle School',
    period: '2021 - 2024',
    location: 'Depok, Indonesia',
    logoUrl: '/logo sekolah/smp 11.jpg'
  },
  {
    id: 3,
    schoolName: 'Smk Taruna Bhakti',
    degree: 'High School',
    major: 'Software Engineering',
    period: '2024 - 2027',
    location: 'Depok, Indonesia',
    logoUrl: '/logo sekolah/tb.jpg'
  }
]

export default function Education() {
  const { isDark, colors } = useTheme()

  return (
    <section
      id="education"
      style={{ backgroundColor: colors.bg }}
      className="py-12 px-6 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header Seksi (Judul + Deskripsi Singkat) */}
        <div className="mb-8">
          <h2
            style={{ color: colors.text }}
            className="text-2xl md:text-3xl font-bold flex items-center gap-3 mb-2"
          >
            {/* Icon Topi Toga (Education Icon) */}
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 14l9-5-9-5-9 5 9 5z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
              />
            </svg>
            Education
          </h2>
          <p style={{ color: colors.textSecondary }} className="text-base">
            My educational background.
          </p>
        </div>

        {/* Daftar Kartu Pendidikan */}
        <div className="space-y-4">
          {EDUCATION_DATA.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: isDark ? 'rgba(30, 41, 59, 0.5)' : '#f5f5f5',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#e5e5e5'
              }}
              className="p-6 rounded-2xl border flex items-center gap-6 transition-all duration-300 hover:shadow-sm"
            >
              {/* Box Logo Sekolah */}
              <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 flex items-center justify-center overflow-hidden rounded-lg">
                <img
                  src={item.logoUrl}
                  alt={item.schoolName}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    // Fallback jika logo belum ada
                    e.currentTarget.src =
                      'https://via.placeholder.com/80?text=School'
                  }}
                />
              </div>

              {/* Detail Sekolah */}
              <div className="flex-1 min-w-0">
                <h3
                  style={{ color: colors.text }}
                  className="text-lg md:text-xl font-medium mb-1 truncate"
                >
                  {item.schoolName}
                </h3>

                {/* Subtitle: Jenjang & Jurusan */}
                <p
                  style={{ color: colors.textSecondary }}
                  className="text-sm md:text-base mb-2 flex items-center gap-2"
                >
                  <span>{item.degree}</span>
                  <span className="text-xs opacity-60">•</span>
                  <span>{item.major}</span>
                </p>

                {/* Periode & Lokasi */}
                <p
                  style={{ color: colors.textSecondary }}
                  className="text-xs md:text-sm opacity-80 flex items-center gap-2"
                >
                  <span>{item.period}</span>
                  <span className="text-xs opacity-60">•</span>
                  <span>{item.location}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}