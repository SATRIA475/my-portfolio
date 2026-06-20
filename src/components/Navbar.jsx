import React from 'react';
// Jalur naik 1 tingkat ke folder src, lalu masuk ke folder context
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
        backgroundColor: colors.card,
        borderBottom: `1px solid ${colors.border}`,
        transition: 'all 0.3s ease'
      }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md"
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Logo */}
        <a href="#" style={{ color: colors.text }} className="text-2xl font-bold tracking-tight">
          Satria<span style={{ color: colors.accent }}>.Dev</span>
        </a>

        {/* Menu & Tombol Sakelar */}
        <div className="flex items-center gap-8">
          {/* Menu Desktop */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                style={{ color: colors.textTertiary }}
                className="text-sm font-medium hover:text-cyan-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Tombol Sakelar Dark/Light Mode */}
          <button
            onClick={toggleTheme}
            style={{
              backgroundColor: isDark ? '#1e293b' : '#B4EBE6',
              color: colors.text,
              border: `1px solid ${colors.border}`,
            }}
            className="px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 cursor-pointer shadow-sm hover:scale-105 transition-all duration-300"
          >
            {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>
      </div>
    </nav>
  );
}