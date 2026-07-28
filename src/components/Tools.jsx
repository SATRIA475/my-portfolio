import React from 'react'
import { useTheme } from '../context/ThemeContext'

export default function Tools() {
  const { colors, isDark } = useTheme()

  // Jalur 1 (Framework, Mobile, & Core Tech)
  const row1Tools = [
    { name: 'Next.js', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
    { name: 'React Native', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Tailwind CSS', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'TypeScript', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'JavaScript', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'HTML5', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  ]

  // Jalur 2 (Backend, Database, & Dev Tools)
  const row2Tools = [
    { name: 'Express.js', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
    { name: 'MySQL', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    { name: 'Supabase', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
    { name: 'Docker', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
    { name: 'GitHub', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
    { name: 'Figma', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  ]

  // Dupikasi item agar loop berjalan mulus
  const doubleRow1 = [...row1Tools, ...row1Tools, ...row1Tools, ...row1Tools]
  const doubleRow2 = [...row2Tools, ...row2Tools, ...row2Tools, ...row2Tools]

  return (
    <section id="tools" className="py-20 overflow-hidden relative">
      {/* Keyframes Animasi Langsung Di Komponen */}
      <style>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-track-left {
          animation: marqueeLeft 25s linear infinite;
        }
        .animate-track-right {
          animation: marqueeRight 25s linear infinite;
        }
      `}</style>

      {/* Judul Section */}
      <div className="max-w-6xl mx-auto px-6 mb-12 text-center">
        <h2
          style={{ color: colors.text }}
          className="text-3xl font-extrabold tracking-tight transition-colors duration-300"
        >
          Tools & Technologies
        </h2>
        <p
          style={{ color: colors.textSecondary }}
          className="mt-2 text-sm max-w-md mx-auto transition-colors duration-300"
        >
          Ekosistem dan perangkat lunak yang saya gunakan untuk membangun solusi digital.
        </p>
      </div>

      {/* Wrapper Marquee dengan Fade Gradient Edge */}
      <div className="relative w-full overflow-hidden space-y-4 py-4">
        {/* Overlay Fade Efek Kiri & Kanan */}
        <div
          className="absolute inset-y-0 left-0 w-20 md:w-32 z-10 pointer-events-none"
          style={{
            background: `linear-gradient(to right, ${colors.bg}, transparent)`
          }}
        />
        <div
          className="absolute inset-y-0 right-0 w-20 md:w-32 z-10 pointer-events-none"
          style={{
            background: `linear-gradient(to left, ${colors.bg}, transparent)`
          }}
        />

        {/* JALUR 1: Kiri (Kanan ke Kiri) */}
        <div className="flex w-max animate-track-left hover:[animation-play-state:paused] gap-4">
          {doubleRow1.map((tool, idx) => (
            <div
              key={`row1-${idx}`}
              style={{
                backgroundColor: colors.card,
                borderColor: colors.border,
                color: colors.text
              }}
              className="flex items-center gap-3 px-5 py-3.5 rounded-xl border shadow-sm hover:scale-105 transition-all duration-300 cursor-pointer whitespace-nowrap min-w-[150px]"
            >
              <img
                src={tool.image}
                alt={tool.name}
                style={{
                  filter:
                    isDark && (tool.name === 'Next.js' || tool.name === 'Express.js' || tool.name === 'GitHub')
                      ? 'invert(1) brightness(2)'
                      : 'none'
                }}
                className="w-7 h-7 object-contain flex-shrink-0"
              />
              <span className="text-sm font-semibold">{tool.name}</span>
            </div>
          ))}
        </div>

        {/* JALUR 2: Kanan (Kiri ke Kanan) */}
        <div className="flex w-max animate-track-right hover:[animation-play-state:paused] gap-4">
          {doubleRow2.map((tool, idx) => (
            <div
              key={`row2-${idx}`}
              style={{
                backgroundColor: colors.card,
                borderColor: colors.border,
                color: colors.text
              }}
              className="flex items-center gap-3 px-5 py-3.5 rounded-xl border shadow-sm hover:scale-105 transition-all duration-300 cursor-pointer whitespace-nowrap min-w-[150px]"
            >
              <img
                src={tool.image}
                alt={tool.name}
                style={{
                  filter:
                    isDark && (tool.name === 'Next.js' || tool.name === 'Express.js' || tool.name === 'GitHub')
                      ? 'invert(1) brightness(2)'
                      : 'none'
                }}
                className="w-7 h-7 object-contain flex-shrink-0"
              />
              <span className="text-sm font-semibold">{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}