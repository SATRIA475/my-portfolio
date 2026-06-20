import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Tools() {
  const { colors, isDark } = useTheme();

  // Daftar tools lengkap dengan URL foto/logo SVG resmi
  const toolsList = [
    { name: 'Next.js', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
    { name: 'React Native', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Tailwind CSS', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'MySQL', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    { name: 'Supabase', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
    { name: 'Express.js', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
    { name: 'Docker', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
    { name: 'GitHub', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
    { name: 'Figma', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  ];

  const doubleTools = [...toolsList, ...toolsList];

  return (
    <section id="tools" className="py-20 overflow-hidden">
      {/* Judul Section */}
      <div className="max-w-6xl mx-auto px-6 mb-16 text-center">
        <h2 style={{ color: colors.text }} className="text-3xl font-extrabold tracking-tight transition-colors duration-300">
          Tools & Technologies
        </h2>
        <p style={{ color: colors.textSecondary }} className="mt-2 text-sm max-w-md mx-auto transition-colors duration-300">
          Persenjataan teknologi yang saya gunakan untuk merancang dan membangun aplikasi.
        </p>
      </div>

      {/* Pembungkus Slider */}
      <div 
        style={{ 
          borderTop: `1px solid ${colors.border}`, 
          borderBottom: `1px solid ${colors.border}`,
          backgroundColor: colors.bg 
        }} 
        className="w-full py-8 flex overflow-x-hidden relative transition-colors duration-300"
      >
        {/* Track Jalur Gerak Marquee */}
        <div className="animate-marquee flex gap-6 whitespace-nowrap pr-6">
          {doubleTools.map((tool, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: colors.card,
                border: `1px solid ${colors.border}`,
                color: colors.text,
              }}
              // flex-col membuat foto di atas dan teks di bawah
              // items-center & text-center membuat posisinya presisi di tengah
              className="flex flex-col items-center justify-center p-6 rounded-2xl shadow-sm min-w-[140px] h-[150px] hover:scale-105 hover:shadow-md transition-all duration-300 cursor-pointer text-center"
            >
              {/* Wadah Foto/Logo */}
              <img
                src={tool.image}
                alt={tool.name}
                style={{
                  // Trik pintar: jika dark mode aktif dan ini logo Next.js, balik warnanya jadi putih agar kelihatan kontras
                  filter: isDark && tool.name === 'Next.js' ? 'invert(1) brightness(2)' : 'none'
                }}
                className="w-14 h-14 object-contain mb-4 transition-all duration-300"
              />

              {/* Tulisan di Bawah Foto */}
              <span className="text-xs font-bold tracking-wide block">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}