import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { isDark, toggleTheme, colors } = useTheme();

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Tools", href: "#tools" },
    { name: "Project", href: "#projects" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      style={{
        // Menggunakan background ultra-transparan agar warna & elemen Hero menyatu total ke atas
        backgroundColor: isDark ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255, 255, 255, 0.08)',
        // Di-set ke 0.5s agar barengan dengan efek transisi warna milik Hero
        transition: 'all 0.5s ease'
      }}
      // Menggunakan backdrop-blur-xl untuk efek bauran kaca yang tebal dan halus
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl"
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Logo */}
        <a href="#" style={{ color: colors.text }} className="text-2xl font-bold tracking-tight">
          Satria
          {/* Bagian .Dev diatur agar bernilai hitam (#000) saat Light Mode & putih (#fff) saat Dark Mode */}
          <span
            style={{ color: isDark ? '#FFFFFF' : '#000000' }}
            className="transition-colors duration-300"
          >
            .Dev
          </span>
        </a>

        {/* Menu & Tombol Sakelar */}
        <div className="flex items-center gap-8">
          {/* Menu Desktop */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                style={{ color: colors.textSecondary }}
                className="text-sm font-medium transition-colors duration-300 opacity-80 hover:opacity-100"
                onMouseEnter={(e) => e.currentTarget.style.color = colors.accent}
                onMouseLeave={(e) => e.currentTarget.style.color = colors.textSecondary}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Tombol Sakelar Dark/Light Mode (Hanya Ikon) */}
          <button
            onClick={toggleTheme}
            style={{
              backgroundColor: isDark ? 'rgba(30, 41, 59, 0.6)' : 'rgba(180, 235, 230, 0.6)',
              color: colors.text,
              borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
            }}
            className="w-10 h-10 rounded-full text-lg flex items-center justify-center cursor-pointer shadow-sm border hover:scale-105 transition-all duration-300 backdrop-blur-sm"
            aria-label="Toggle Theme"
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  );
}